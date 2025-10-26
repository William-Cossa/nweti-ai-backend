
import { body } from "express-validator";

export const createGestanteMeasurementValidator = [
    body("gestanteId").notEmpty().withMessage("Gestante ID is required"),
    body("date").isISO8601().toDate().withMessage("Invalid date"),
    body("weight").isFloat({ min: 0 }).withMessage("Invalid weight"),
    body("bloodPressureSystolic").isInt({ min: 0 }).withMessage("Invalid systolic blood pressure"),
    body("bloodPressureDiastolic").isInt({ min: 0 }).withMessage("Invalid diastolic blood pressure"),
    body("heartRate").isInt({ min: 0 }).withMessage("Invalid heart rate"),
    body("fetalHeartRate").optional().isInt({ min: 0 }).withMessage("Invalid fetal heart rate"),
    body("fundalHeight").optional().isFloat({ min: 0 }).withMessage("Invalid fundal height"),
];

export const updateGestanteMeasurementValidator = [
    body("date").optional().isISO8601().toDate().withMessage("Invalid date"),
    body("weight").optional().isFloat({ min: 0 }).withMessage("Invalid weight"),
    body("bloodPressureSystolic").optional().isInt({ min: 0 }).withMessage("Invalid systolic blood pressure"),
    body("bloodPressureDiastolic").optional().isInt({ min: 0 }).withMessage("Invalid diastolic blood pressure"),
    body("heartRate").optional().isInt({ min: 0 }).withMessage("Invalid heart rate"),
    body("fetalHeartRate").optional().isInt({ min: 0 }).withMessage("Invalid fetal heart rate"),
    body("fundalHeight").optional().isFloat({ min: 0 }).withMessage("Invalid fundal height"),
];
