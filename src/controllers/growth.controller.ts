
import { Request, Response } from "express";
import growthService from "../services/growth.service";
import { handleControllerError } from "../utils/error-handler";

export class GrowthController {
  static async create(req: Request, res: Response) {
    try {
      const growthRecord = await growthService.create(req.body);
      res.status(201).json(growthRecord);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const growthRecords = await growthService.getAll();
      res.json(growthRecords);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const growthRecord = await growthService.getById(req.params.id);
      if (!growthRecord) {
        return res.status(404).json({ message: "Growth record not found" });
      }
      res.json(growthRecord);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const growthRecord = await growthService.update(req.params.id, req.body);
      res.json(growthRecord);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await growthService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getByChildId(req: Request, res: Response) {
    try {
      const growthRecords = await growthService.getByChildId(req.params.childId);
      res.json(growthRecords);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
