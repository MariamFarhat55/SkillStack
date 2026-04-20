import { body, query } from "express-validator";

export const createCourseValidation = [
  body("title")
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 3 }).withMessage("Title must be at least 3 characters"),

  body("description")
    .notEmpty().withMessage("Description is required")
    .isLength({ min: 10 }).withMessage("Description must be at least 10 characters"),

  body("category")
    .notEmpty().withMessage("Category is required"),

  body("price")
    .optional()
    .isNumeric().withMessage("Price must be a number")
    .isFloat({ min: 0 }).withMessage("Price must be 0 or more"),
];

export const updateCourseValidation = [
  body("title")
    .optional()
    .isLength({ min: 3 }).withMessage("Title must be at least 3 characters"),

  body("description")
    .optional()
    .isLength({ min: 10 }).withMessage("Description must be at least 10 characters"),

  body("price")
    .optional()
    .isNumeric().withMessage("Price must be a number")
    .isFloat({ min: 0 }).withMessage("Price must be 0 or more"),
];