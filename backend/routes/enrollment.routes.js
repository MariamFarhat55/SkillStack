import { Router } from "express";
import {
  enrollCourse,
  getMyEnrollments,
  unenrollCourse,
  markLessonCompleted,
  getCourseProgress,
  getCourseStudents,
} from "../controller/enrollment.controller.js";
import { verifyToken, allowTo } from "../middlewares/auth.js";

const router = Router({ mergeParams: true });

router.post("/", verifyToken, allowTo("student"), enrollCourse);
router.get("/my", verifyToken, allowTo("student"), getMyEnrollments);
router.delete("/", verifyToken, allowTo("student"), unenrollCourse);
router.post(
  "/:courseId/lessons/:lessonId/complete",
  verifyToken,
  allowTo("student"),
  markLessonCompleted
);
router.get(
  "/:courseId/progress",
  verifyToken,
  allowTo("student"),
  getCourseProgress
);

router.get("/:courseId/students", 
  verifyToken, 
  allowTo("instructor"),
   getCourseStudents
  );

export default router;