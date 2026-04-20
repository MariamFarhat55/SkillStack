import Enrollment from "../models/Enrollment.js";
import Course from "../models/Course.js";
import Lesson from "../models/Lesson.js";

// Enroll a student in a course
export const enrollCourse = async (req, res, next) => {
  try {
    // Find the course by ID
    const course = await Course.findById(req.params.courseId);

    // Check if course exists
    if (!course) {
      return res.status(404).json({ success: false, message: "Course not found" });
    }

    // Check if the student is already enrolled in the course
    const existing = await Enrollment.findOne({
      student: req.user.id,
      course: req.params.courseId,
    });

    // If already enrolled, return error
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "You are already enrolled in this course",
      });
    }

    // Create a new enrollment
    const enrollment = await Enrollment.create({
      student: req.user.id,
      course: req.params.courseId,
    });

    // Send success response
    res.status(201).json({
      success: true,
      message: "Enrolled successfully",
      data: enrollment,
    });
  } catch (error) {
    // Pass error to middleware
    next(error);
  }
};

// Get all courses the current user is enrolled in
export const getMyEnrollments = async (req, res, next) => {
  try {
    // Find enrollments for the logged-in student and populate course + instructor details
    const enrollments = await Enrollment.find({ student: req.user.id })
      .populate("course", "title description category price instructor")
      .populate({ path: "course", populate: { path: "instructor", select: "name email" } });

    // Send response with enrollments data
    res.status(200).json({
      success: true,
      total: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

// Unenroll a student from a course
export const unenrollCourse = async (req, res, next) => {
  try {
    // Find and delete the enrollment
    const enrollment = await Enrollment.findOneAndDelete({
      student: req.user.id,
      course: req.params.courseId,
    });

    // If enrollment not found, return error
    if (!enrollment) {
      return res.status(404).json({
        success: false,
        message: "You are not enrolled in this course",
      });
    }

    // Send success response
    res.status(200).json({ success: true, message: "Unenrolled successfully" });
  } catch (error) {
    next(error);
  }
};

// Mark a lesson as completed for a student
export const markLessonCompleted = async (req, res, next) => {
  try {
    // Extract course and lesson IDs from request params
    const { courseId, lessonId } = req.params;

    // Find the lesson
    const lesson = await Lesson.findById(lessonId);

    // Check if lesson exists
    if (!lesson) {
      return res.status(404).json({ success: false, message: "Lesson not found" });
    }

    // Check if the student is enrolled in the course
    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: courseId,
    });

    // If not enrolled, return error
    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course",
      });
    }

    // Check if lesson is already marked as completed
   if (enrollment.completedLessons.some(id => id.toString() === lessonId)) {
  return res.status(400).json({
    success: false,
    message: "Lesson already marked as completed",
  });
}

    // Add lesson to completed lessons
    enrollment.completedLessons.push(lessonId);

    // Get total number of lessons in the course
   
const totalLessons = await Lesson.countDocuments({ course: courseId });

enrollment.progress = totalLessons === 0 ? 0 : Math.min(100, Math.round(
  (enrollment.completedLessons.length / totalLessons) * 100
));

    // Calculate progress percentage
    enrollment.progress = totalLessons === 0 ? 0 : Math.round(
      (enrollment.completedLessons.length / totalLessons) * 100
    );

    // Save updated enrollment
    await enrollment.save();

    // Send response with progress details
    res.status(200).json({
      success: true,
      message: "Lesson marked as completed",
      data: {
        completedLessons: enrollment.completedLessons.length,
        totalLessons,
        progress: `${enrollment.progress}%`,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get progress of a student in a specific course
export const getCourseProgress = async (req, res, next) => {
  try {
    // Find enrollment and populate completed lessons
    const enrollment = await Enrollment.findOne({
      student: req.user.id,
      course: req.params.courseId,
    }).populate("completedLessons", "title order");

    // Check if student is enrolled
    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course",
      });
    }

    // Get total number of lessons in the course
    const totalLessons = await Lesson.countDocuments({
      course: enrollment.course,
    });

    // Calculate progress
    const progress = totalLessons === 0 ? 0 : Math.round(
      (enrollment.completedLessons.length / totalLessons) * 100
    );

    // Send progress data
    res.status(200).json({
      success: true,
      data: {
        progress: `${progress}%`,
        completedLessons: enrollment.completedLessons,
        totalLessons,
      },
    });
  } catch (error) {
    next(error);
  }
};

// Get all students enrolled in a specific course
export const getCourseStudents = async (req, res, next) => {
  try {
    // Find enrollments and populate student info
    const enrollments = await Enrollment.find({ course: req.params.courseId })
      .populate("student", "name email");

    // Send response with students data
    res.status(200).json({
      success: true,
      total: enrollments.length,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};