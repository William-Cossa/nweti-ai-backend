import { Router } from "express";
import { GrowthController } from "../controllers/growth.controller";
import { validate } from "../middleware/validate.middleware";
import { createGrowthRecordValidator, updateGrowthRecordValidator } from "../validators/growth.validator";

const router = Router();

router.post(
  "/",
  createGrowthRecordValidator,
  validate,
  GrowthController.create
);

router.get("/", GrowthController.getAll);

router.get("/child/:childId", GrowthController.getByChildId);

router.get("/:id", GrowthController.getById);

router.put(
  "/:id",
  updateGrowthRecordValidator,
  validate,
  GrowthController.update
);

router.delete("/:id", GrowthController.delete);

export default router;