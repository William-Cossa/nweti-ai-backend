
import { Router } from "express";
import { GestantesController } from "../controllers/gestantes.controller";
import { validate } from "../middleware/validate.middleware";
import { createGestanteValidator, updateGestanteValidator } from "../validators/gestantes.validator";

const router = Router();

router.post(
  "/",
  createGestanteValidator,
  validate,
  GestantesController.create
);

router.get("/", GestantesController.getAll);

router.get("/:id", GestantesController.getById);

router.put(
  "/:id",
  updateGestanteValidator,
  validate,
  GestantesController.update
);

router.delete("/:id", GestantesController.delete);

export default router;
