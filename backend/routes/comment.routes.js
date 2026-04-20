import { Router } from "express";
import {
  addComment,
  getLessonComments,
  updateComment,
  deleteComment,
} from "../controller/comment.controller.js";
import { verifyToken, allowTo } from "../middlewares/auth.js";

const router = Router({ mergeParams: true });

router.get("/", getLessonComments);
router.post("/", verifyToken, allowTo("student"), addComment);
router.put("/:id", verifyToken, updateComment);
router.delete("/:id", verifyToken, deleteComment);

export default router;