
import { Request, Response } from "express";
import gestanteMeasurementService from "../services/gestante-measurement.service";
import { handleControllerError } from "../utils/error-handler";

export class GestanteMeasurementController {
  static async create(req: Request, res: Response) {
    try {
      const measurement = await gestanteMeasurementService.create(req.body);
      res.status(201).json(measurement);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const measurements = await gestanteMeasurementService.getAll();
      res.json(measurements);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const measurement = await gestanteMeasurementService.getById(req.params.id);
      if (!measurement) {
        return res.status(404).json({ message: "Measurement not found" });
      }
      res.json(measurement);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const measurement = await gestanteMeasurementService.update(req.params.id, req.body);
      res.json(measurement);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await gestanteMeasurementService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getByGestanteId(req: Request, res: Response) {
    try {
      const measurements = await gestanteMeasurementService.getByGestanteId(req.params.gestanteId);
      res.json(measurements);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
