
import { body } from "express-validator";

export const createGrowthRecordValidator = [
    body("childId").notEmpty().withMessage("Child ID is required"),
    body("date").isISO8601().toDate().withMessage("Invalid date"),
    body("weight").isFloat({ min: 0 }).withMessage("Invalid weight"),
    body("height").isFloat({ min: 0 }).withMessage("Invalid height"),
    body("headCircumference").optional().isFloat({ min: 0 }).withMessage("Invalid head circumference"),
];

export const updateGrowthRecordValidator = [
    body("date").optional().isISO8601().toDate().withMessage("Invalid date"),
    body("weight").optional().isFloat({ min: 0 }).withMessage("Invalid weight"),
    body("height").optional().isFloat({ min: 0 }).withMessage("Invalid height"),
    body("headCircumference").optional().isFloat({ min: 0 }).withMessage("Invalid head circumference"),
];
