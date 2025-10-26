
import { Request, Response } from "express";
import prescriptionService from "../services/prescription.service";
import { handleControllerError } from "../utils/error-handler";

export class PrescriptionController {
  static async create(req: Request, res: Response) {
    try {
      const prescription = await prescriptionService.create(req.body);
      res.status(201).json(prescription);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const prescriptions = await prescriptionService.getAll();
      res.json(prescriptions);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const prescription = await prescriptionService.getById(req.params.id);
      if (!prescription) {
        return res.status(404).json({ message: "Prescription not found" });
      }
      res.json(prescription);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const prescription = await prescriptionService.update(req.params.id, req.body);
      res.json(prescription);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await prescriptionService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getByChildId(req: Request, res: Response) {
    try {
      const prescriptions = await prescriptionService.getByChildId(req.params.childId);
      res.json(prescriptions);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
