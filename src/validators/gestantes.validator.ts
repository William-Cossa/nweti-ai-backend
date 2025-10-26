
import { body } from "express-validator";

export const createGestanteValidator = [
  body("userId").notEmpty().withMessage("User ID is required"),
  body("estimatedDueDate").isISO8601().toDate().withMessage("Invalid estimated due date"),
  body("gestationalAgeWeeks").isInt({ min: 0 }).withMessage("Invalid gestational age"),
  body("bloodType").optional().isString().withMessage("Invalid blood type"),
  body("riskLevel").optional().isString().withMessage("Invalid risk level"),
  body("prenatalVisits").optional().isInt({ min: 0 }).withMessage("Invalid prenatal visits"),
  body("complications").optional().isString().withMessage("Invalid complications"),
  body("notes").optional().isString().withMessage("Invalid notes"),
];

export const updateGestanteValidator = [
    body("estimatedDueDate").optional().isISO8601().toDate().withMessage("Invalid estimated due date"),
    body("gestationalAgeWeeks").optional().isInt({ min: 0 }).withMessage("Invalid gestational age"),
    body("bloodType").optional().isString().withMessage("Invalid blood type"),
    body("riskLevel").optional().isString().withMessage("Invalid risk level"),
    body("prenatalVisits").optional().isInt({ min: 0 }).withMessage("Invalid prenatal visits"),
    body("complications").optional().isString().withMessage("Invalid complications"),
    body("notes").optional().isString().withMessage("Invalid notes"),
];
