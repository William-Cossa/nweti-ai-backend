import { Router } from "express";
import { ChildrenController } from "../controllers/children.controller";
import { validate } from "../middleware/validate.middleware";
import { createChildValidator, updateChildValidator } from "../validators/children.validator";

const router = Router();

router.post(
  "/",
  createChildValidator,
  validate,
  ChildrenController.create
);

router.get("/", ChildrenController.getAll);

router.get("/:id", ChildrenController.getById);

router.put(
  "/:id",
  updateChildValidator,
  validate,
  ChildrenController.update
);

router.delete("/:id", ChildrenController.delete);

export default router;