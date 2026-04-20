// Import validation result handler from express-validator
import { validationResult } from "express-validator";

// Validate request data and return errors if validation fails
export const validate = (req, res, next) => {
  const errors = validationResult(req);

  // Check if there are validation errors
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation error",
      errors: errors.array().map((err) => ({
        field: err.path,
        message: err.msg,
      })),
    });
  }

  // Proceed to next middleware if no errors
  next();
};