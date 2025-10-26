
import { body } from "express-validator";

export const createChildValidator = [
  body("name").notEmpty().withMessage("Name is required"),
  body("dateOfBirth").isISO8601().toDate().withMessage("Invalid date of birth"),
  body("gender").notEmpty().withMessage("Gender is required"),
  body("userId").notEmpty().withMessage("User ID is required"),
  body("weight").optional().isFloat({ min: 0 }).withMessage("Invalid weight"),
  body("height").optional().isFloat({ min: 0 }).withMessage("Invalid height"),
  body("medicalNotes").optional().isString().withMessage("Invalid medical notes"),
];

export const updateChildValidator = [
    body("name").optional().notEmpty().withMessage("Name is required"),
    body("dateOfBirth").optional().isISO8601().toDate().withMessage("Invalid date of birth"),
    body("gender").optional().notEmpty().withMessage("Gender is required"),
    body("weight").optional().isFloat({ min: 0 }).withMessage("Invalid weight"),
    body("height").optional().isFloat({ min: 0 }).withMessage("Invalid height"),
    body("medicalNotes").optional().isString().withMessage("Invalid medical notes"),
];
