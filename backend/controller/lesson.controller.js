import Lesson from "../models/Lesson.js";
import Course from "../models/Course.js";

// Create Lesson
export const createLesson = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    if (course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to add lessons to this course",
      });
    }

    const lesson = await Lesson.create({
      ...req.body,
      course: req.params.courseId,
    });

    res.status(201).json({
      success: true,
      message: "Lesson created successfully",
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

// Get All Lessons for a Course
export const getCourseLessons = async (req, res, next) => {
  try {
    const course = await Course.findById(req.params.courseId);

    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    const lessons = await Lesson.find({ course: req.params.courseId }).sort("order");

    res.status(200).json({
      success: true,
      total: lessons.length,
      data: lessons,
    });
  } catch (error) {
    next(error);
  }
};

// Get Single Lesson
export const getLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate("course", "title");

    if (!lesson) {
      return res.status(404).json({ success: false, message: "Lesson not found" });
    }

    res.status(200).json({ success: true, data: lesson });
  } catch (error) {
    next(error);
  }
};

// Update Lesson
export const updateLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate("course");

    if (!lesson) {
      return res.status(404).json({ success: false, message: "Lesson not found" });
    }

    if (lesson.course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this lesson",
      });
    }

    const updated = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Lesson updated successfully",
      data: updated,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Lesson
export const deleteLesson = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.id).populate("course");

    if (!lesson) {
      return res.status(404).json({ success: false, message: "Lesson not found" });
    }

    if (lesson.course.instructor.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this lesson",
      });
    }

    await Lesson.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: "Lesson deleted successfully" });
  } catch (error) {
    next(error);
  }
};