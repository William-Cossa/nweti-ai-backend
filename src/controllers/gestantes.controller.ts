
import { Request, Response } from "express";
import gestanteService from "../services/gestantes.service";
import { handleControllerError } from "../utils/error-handler";

export class GestantesController {
  static async create(req: Request, res: Response) {
    try {
      const gestante = await gestanteService.create(req.body);
      res.status(201).json(gestante);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const gestantes = await gestanteService.getAll();
      res.json(gestantes);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const gestante = await gestanteService.getById(req.params.id);
      if (!gestante) {
        return res.status(404).json({ message: "Gestante not found" });
      }
      res.json(gestante);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const gestante = await gestanteService.update(req.params.id, req.body);
      res.json(gestante);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await gestanteService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
