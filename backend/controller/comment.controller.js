import Comment from "../models/Comment.js";
import Lesson from "../models/Lesson.js";
import Enrollment from "../models/Enrollment.js";

// Add Comment
export const addComment = async (req, res, next) => {
  try {
    const lesson = await Lesson.findById(req.params.lessonId);

    if (!lesson) {
      return res.status(404).json({ success: false, message: "Lesson not found" });
    }

    // Check if the student enrolled in the course
    const enrolled = await Enrollment.findOne({
      student: req.user.id,
      course: lesson.course,
    });

    if (!enrolled) {
      return res.status(403).json({
        success: false,
        message: "You must be enrolled in this course to comment",
      });
    }

    const comment = await Comment.create({
      content: req.body.content,
      user: req.user.id,
      lesson: req.params.lessonId,
    });

    await comment.populate("user", "name email");

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Get Lesson Comments
export const getLessonComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ lesson: req.params.lessonId })
      .populate("user", "name email")
      .sort("-createdAt");

    res.status(200).json({
      success: true,
      total: comments.length,
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

// Update Comment (owner only)
export const updateComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to update this comment",
      });
    }

    comment.content = req.body.content;
    await comment.save();

    res.status(200).json({
      success: true,
      message: "Comment updated successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Delete Comment (owner only)
export const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.id);

    if (!comment) {
      return res.status(404).json({ success: false, message: "Comment not found" });
    }

    if (comment.user.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this comment",
      });
    }

    await Comment.findByIdAndDelete(req.params.id);

    res.status(200).json({ success: true, message: "Comment deleted successfully" });
  } catch (error) {
    next(error);
  }
};