
import { Request, Response } from "express";
import reminderService from "../services/reminder.service";
import { handleControllerError } from "../utils/error-handler";

export class ReminderController {
  static async create(req: Request, res: Response) {
    try {
      const reminder = await reminderService.create(req.body);
      res.status(201).json(reminder);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAll(req: Request, res: Response) {
    try {
      const reminders = await reminderService.getAll();
      res.json(reminders);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getById(req: Request, res: Response) {
    try {
      const reminder = await reminderService.getById(req.params.id);
      if (!reminder) {
        return res.status(404).json({ message: "Reminder not found" });
      }
      res.json(reminder);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async update(req: Request, res: Response) {
    try {
      const reminder = await reminderService.update(req.params.id, req.body);
      res.json(reminder);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async delete(req: Request, res: Response) {
    try {
      await reminderService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getByChildId(req: Request, res: Response) {
    try {
      const reminders = await reminderService.getByChildId(req.params.childId);
      res.json(reminders);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
