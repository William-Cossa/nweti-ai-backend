
import { body } from "express-validator";

export const createPrescriptionValidator = [
    body("childId").notEmpty().withMessage("Child ID is required"),
    body("medicationName").notEmpty().withMessage("Medication name is required"),
    body("dosage").notEmpty().withMessage("Dosage is required"),
    body("frequency").notEmpty().withMessage("Frequency is required"),
    body("startDate").isISO8601().toDate().withMessage("Invalid start date"),
    body("endDate").optional().isISO8601().toDate().withMessage("Invalid end date"),
    body("isActive").optional().isBoolean().withMessage("Invalid isActive value"),
];

export const updatePrescriptionValidator = [
    body("medicationName").optional().notEmpty().withMessage("Medication name is required"),
    body("dosage").optional().notEmpty().withMessage("Dosage is required"),
    body("frequency").optional().notEmpty().withMessage("Frequency is required"),
    body("startDate").optional().isISO8601().toDate().withMessage("Invalid start date"),
    body("endDate").optional().isISO8601().toDate().withMessage("Invalid end date"),
    body("isActive").optional().isBoolean().withMessage("Invalid isActive value"),
];
