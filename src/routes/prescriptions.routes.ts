import { Router } from "express";
import { PrescriptionController } from "../controllers/prescription.controller";
import { validate } from "../middleware/validate.middleware";
import { createPrescriptionValidator, updatePrescriptionValidator } from "../validators/prescription.validator";

const router = Router();

router.post(
  "/",
  createPrescriptionValidator,
  validate,
  PrescriptionController.create
);

router.get("/", PrescriptionController.getAll);

router.get("/child/:childId", PrescriptionController.getByChildId);

router.get("/:id", PrescriptionController.getById);

router.put(
  "/:id",
  updatePrescriptionValidator,
  validate,
  PrescriptionController.update
);

router.delete("/:id", PrescriptionController.delete);

export default router;