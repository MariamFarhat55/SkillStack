import Course from "../models/Course.js";
import Enrollment from "../models/Enrollment.js";

// Create Course (instructor only)
export const createCourse = async (req, res, next) => {
  try {
    const { title, description, category, price, imageUrl } = req.body;

const course = await Course.create({
  title,
  description,
  category,
  price,
  imageUrl,
  instructor: req.user.id,
});
    res.status(201).json({
      success: true,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Courses (with Search + Pagination + Filter)
export const getAllCourses = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 10,
      search,
      category,
      sort = "-createdAt",
    } = req.query;

    const filter = {};

    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    if (category) {
      filter.category = { $regex: category, $options: "i" };
    }

    const skip = (page - 1) * limit;
    const total = await Course.countDocuments(filter);

    const courses = await Course.find(filter)
      .populate("instructor", "name email")
      .sort(sort)
      .skip(skip)
      .limit(Number(limit));

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Course
export const getCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id)
  .populate("instructor", "name email")
  .populate("ratings.user", "name");

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    res.status(200).json({ success: true, data: course });
  } catch (error) {
    next(error);
  }
};

// Update Course (owner instructor only)
export const updateCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this course",
      });
    }

    const updated = await Course.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Course updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Course (owner instructor only)
export const deleteCourse = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this course",
      });
    }

    await Course.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

// Rate Course (enrolled student only)
export const rateCourse = async (req, res, next) => {
  try {
    const { rating, review } = req.body;

    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: req.params.id,
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "You must be enrolled to rate this course",
      });
    }

    const course = await Course.findById(req.params.id);

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    const existingRating = course.ratings.find(
      (r) => r.user.toString() === req.user.id
    );

    if (existingRating) {
      existingRating.rating = rating;
      existingRating.review = review;
    } else {
      course.ratings.push({ user: req.user.id, rating, review });
    }

    const total = course.ratings.reduce((sum, r) => sum + r.rating, 0);
    course.averageRating = (total / course.ratings.length).toFixed(1);
    course.totalRatings = course.ratings.length;

    await course.save();

    res.status(200).json({
      success: true,
      message: "Course rated successfully",
      data: {
        averageRating: course.averageRating,
        totalRatings: course.totalRatings,
      },
    });
  } catch (error) {
    next(error);
  }
};