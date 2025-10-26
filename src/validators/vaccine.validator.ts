
import { body } from "express-validator";

export const createVaccineValidator = [
    body("name").notEmpty().withMessage("Name is required"),
    body("recommendedAge").isInt({ min: 0 }).withMessage("Invalid recommended age"),
    body("ageInMonths").isInt({ min: 0 }).withMessage("Invalid age in months"),
    body("dosesRequired").isInt({ min: 1 }).withMessage("Invalid doses required"),
    body("diseases").isArray().withMessage("Diseases must be an array"),
    body("sideEffects").isArray().withMessage("Side effects must be an array"),
];

export const updateVaccineValidator = [
    body("name").optional().notEmpty().withMessage("Name is required"),
    body("recommendedAge").optional().isInt({ min: 0 }).withMessage("Invalid recommended age"),
    body("ageInMonths").optional().isInt({ min: 0 }).withMessage("Invalid age in months"),
    body("dosesRequired").optional().isInt({ min: 1 }).withMessage("Invalid doses required"),
    body("diseases").optional().isArray().withMessage("Diseases must be an array"),
    body("sideEffects").optional().isArray().withMessage("Side effects must be an array"),
];

export const createVaccinationRecordValidator = [
    body("childId").notEmpty().withMessage("Child ID is required"),
    body("vaccineId").notEmpty().withMessage("Vaccine ID is required"),
    body("vaccineName").notEmpty().withMessage("Vaccine name is required"),
    body("status").notEmpty().withMessage("Status is required"),
    body("dateAdministered").optional().isISO8601().toDate().withMessage("Invalid date administered"),
    body("nextDoseDate").optional().isISO8601().toDate().withMessage("Invalid next dose date"),
];

export const updateVaccinationRecordValidator = [
    body("status").optional().notEmpty().withMessage("Status is required"),
    body("dateAdministered").optional().isISO8601().toDate().withMessage("Invalid date administered"),
    body("nextDoseDate").optional().isISO8601().toDate().withMessage("Invalid next dose date"),
];
