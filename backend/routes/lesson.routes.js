import { Router } from "express";
import {
  createLesson,
  getCourseLessons,
  getLesson,
  updateLesson,
  deleteLesson,
} from "../controller/lesson.controller.js";
import { verifyToken, allowTo } from "../middlewares/auth.js";
import { createLessonValidation } from "../validations/lesson.validation.js";
import { validate } from "../middlewares/validate.js";

const router = Router({ mergeParams: true });

router.get("/", getCourseLessons);
router.get("/:id", getLesson);
router.post("/", verifyToken, allowTo("instructor"), createLessonValidation, validate, createLesson);
router.put("/:id", verifyToken, allowTo("instructor"), updateLesson);
router.delete("/:id", verifyToken, allowTo("instructor"), deleteLesson);

export default router;