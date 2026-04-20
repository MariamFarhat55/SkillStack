import { body } from "express-validator";

export const updateProfileValidation = [
  body("name")
    .optional()
    .isLength({ min: 3 }).withMessage("Name must be at least 3 characters"),

  body("email")
    .optional()
    .isEmail().withMessage("Please enter a valid email"),
];

export const changePasswordValidation = [
  body("currentPassword")
    .notEmpty().withMessage("Current password is required"),

  body("newPassword")
    .notEmpty().withMessage("New password is required")
    .isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
    .matches(/[A-Z]/).withMessage("Must contain at least one uppercase letter")
    .matches(/[a-z]/).withMessage("Must contain at least one lowercase letter")
    .matches(/[0-9]/).withMessage("Must contain at least one number")
    .matches(/[@$!%*?&#]/).withMessage("Must contain at least one special character"),
];