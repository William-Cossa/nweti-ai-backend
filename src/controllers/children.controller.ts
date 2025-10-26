
import { Request, Response } from "express";
import childrenService from "../services/children.service";
import { handleControllerError } from "../utils/error-handler";

export class ChildrenController {
  static async create(req: Request, res: Response) {
    try {
      const child = await childrenService.create(req.body);
      res.status(201).json(child);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const children = await childrenService.getAll();
      res.json(children);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const child = await childrenService.getById(req.params.id);
      if (!child) {
        return res.status(404).json({ message: "Child not found" });
      }
      res.json(child);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const child = await childrenService.update(req.params.id, req.body);
      res.json(child);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await childrenService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
