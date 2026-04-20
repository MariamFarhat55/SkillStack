import { Router } from "express";
import {
  createCourse,
  getAllCourses,
  getCourse,
  updateCourse,
  deleteCourse,
  rateCourse 
} from "../controller/course.controller.js";
import { verifyToken, allowTo } from "../middlewares/auth.js";
import {
  createCourseValidation,
  updateCourseValidation,
} from "../validations/course.validation.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

router.get("/", getAllCourses);
router.get("/:id", getCourse);
router.post("/", verifyToken, allowTo("instructor"), createCourseValidation, validate, createCourse);
router.put("/:id", verifyToken, allowTo("instructor"), updateCourseValidation, validate, updateCourse);
router.delete("/:id", verifyToken, allowTo("instructor"), deleteCourse);
router.post("/:id/rate", verifyToken, allowTo("student"), rateCourse);


export default router;