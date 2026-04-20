import { Router } from "express";
import {
  getProfile,
  updateProfile,
  changePassword,
  deleteAccount,
} from "../controller/user.controller.js";
import { verifyToken } from "../middlewares/auth.js";
import {
  updateProfileValidation,
  changePasswordValidation,
} from "../validations/user.validation.js";
import { validate } from "../middlewares/validate.js";

const router = Router();

router.get("/me", verifyToken, getProfile);
router.put("/me", verifyToken, updateProfileValidation, validate, updateProfile);
router.patch("/me/change-password", verifyToken, changePasswordValidation, validate, changePassword);
router.delete("/me", verifyToken, deleteAccount);

export default router;