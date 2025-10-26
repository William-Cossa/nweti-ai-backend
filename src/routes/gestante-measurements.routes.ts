
import { Router } from "express";
import { GestanteMeasurementController } from "../controllers/gestante-measurement.controller";
import { validate } from "../middleware/validate.middleware";
import { createGestanteMeasurementValidator, updateGestanteMeasurementValidator } from "../validators/gestante-measurement.validator";

const router = Router();

router.post(
  "/",
  createGestanteMeasurementValidator,
  validate,
  GestanteMeasurementController.create
);

router.get("/", GestanteMeasurementController.getAll);

router.get("/gestante/:gestanteId", GestanteMeasurementController.getByGestanteId);

router.get("/:id", GestanteMeasurementController.getById);

router.put(
  "/:id",
  updateGestanteMeasurementValidator,
  validate,
  GestanteMeasurementController.update
);

router.delete("/:id", GestanteMeasurementController.delete);

export default router;
