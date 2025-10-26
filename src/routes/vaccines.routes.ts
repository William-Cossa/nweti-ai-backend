import { Router } from "express";
import { VaccineController } from "../controllers/vaccine.controller";
import { validate } from "../middleware/validate.middleware";
import {
  createVaccineValidator,
  updateVaccineValidator,
  createVaccinationRecordValidator,
  updateVaccinationRecordValidator,
} from "../validators/vaccine.validator";

const router = Router();

// Vaccine routes
router.post(
  "/",
  createVaccineValidator,
  validate,
  VaccineController.createVaccine
);
router.get("/", VaccineController.getAllVaccines);
router.get("/:id", VaccineController.getVaccineById);
router.put("/:id", updateVaccineValidator, validate, VaccineController.updateVaccine);
router.delete("/:id", VaccineController.deleteVaccine);

// VaccinationRecord routes
router.post(
  "/records",
  createVaccinationRecordValidator,
  validate,
  VaccineController.createVaccinationRecord
);
router.get("/records/child/:childId", VaccineController.getVaccinationRecordsByChild);
router.get("/records/:id", VaccineController.getVaccinationRecordById);
router.put(
  "/records/:id",
  updateVaccinationRecordValidator,
  validate,
  VaccineController.updateVaccinationRecord
);
router.delete("/records/:id", VaccineController.deleteVaccinationRecord);

export default router;