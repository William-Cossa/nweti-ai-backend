
import { body } from "express-validator";

export const createReminderValidator = [
    body("childId").notEmpty().withMessage("Child ID is required"),
    body("title").notEmpty().withMessage("Title is required"),
    body("type").notEmpty().withMessage("Type is required"),
    body("dateTime").isISO8601().toDate().withMessage("Invalid date time"),
    body("isCompleted").optional().isBoolean().withMessage("Invalid isCompleted value"),
    body("isRecurring").optional().isBoolean().withMessage("Invalid isRecurring value"),
    body("notificationEnabled").optional().isBoolean().withMessage("Invalid notificationEnabled value"),
];

export const updateReminderValidator = [
    body("title").optional().notEmpty().withMessage("Title is required"),
    body("type").optional().notEmpty().withMessage("Type is required"),
    body("dateTime").optional().isISO8601().toDate().withMessage("Invalid date time"),
    body("isCompleted").optional().isBoolean().withMessage("Invalid isCompleted value"),
    body("isRecurring").optional().isBoolean().withMessage("Invalid isRecurring value"),
    body("notificationEnabled").optional().isBoolean().withMessage("Invalid notificationEnabled value"),
];
