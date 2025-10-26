import { Router } from "express";
import { ReminderController } from "../controllers/reminder.controller";
import { validate } from "../middleware/validate.middleware";
import { createReminderValidator, updateReminderValidator } from "../validators/reminder.validator";

const router = Router();

router.post(
  "/",
  createReminderValidator,
  validate,
  ReminderController.create
);

router.get("/", ReminderController.getAll);

router.get("/child/:childId", ReminderController.getByChildId);

router.get("/:id", ReminderController.getById);

router.put(
  "/:id",
  updateReminderValidator,
  validate,
  ReminderController.update
);

router.delete("/:id", ReminderController.delete);

export default router;