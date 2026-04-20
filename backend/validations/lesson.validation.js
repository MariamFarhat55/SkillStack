import { body } from "express-validator";

export const createLessonValidation = [
  body("title")
    .notEmpty().withMessage("Title is required")
    .isLength({ min: 3 }).withMessage("Title must be at least 3 characters"),

  body("content")
    .notEmpty().withMessage("Content is required"),

  body("videoUrl")
  .optional()
  .custom((value) => {
    if (value && value.trim() !== '') {
      try {
        new URL(value);
        return true;
      } catch {
        throw new Error('Please enter a valid URL');
      }
    }
    return true;
  }),

  body("order")
    .optional()
    .isNumeric().withMessage("Order must be a number"),
];