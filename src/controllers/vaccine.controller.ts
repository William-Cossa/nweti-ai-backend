
import { Request, Response } from "express";
import vaccineService from "../services/vaccine.service";
import { handleControllerError } from "../utils/error-handler";

export class VaccineController {
  // Vaccine methods
  static async createVaccine(req: Request, res: Response) {
    try {
      const vaccine = await vaccineService.createVaccine(req.body);
      res.status(201).json(vaccine);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getAllVaccines(req: Request, res: Response) {
    try {
      const vaccines = await vaccineService.getAllVaccines();
      res.json(vaccines);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getVaccineById(req: Request, res: Response) {
    try {
      const vaccine = await vaccineService.getVaccineById(req.params.id);
      if (!vaccine) {
        return res.status(404).json({ message: "Vaccine not found" });
      }
      res.json(vaccine);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async updateVaccine(req: Request, res: Response) {
    try {
      const vaccine = await vaccineService.updateVaccine(req.params.id, req.body);
      res.json(vaccine);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async deleteVaccine(req: Request, res: Response) {
    try {
      await vaccineService.deleteVaccine(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  // VaccinationRecord methods
  static async createVaccinationRecord(req: Request, res: Response) {
    try {
      const record = await vaccineService.createVaccinationRecord(req.body);
      res.status(201).json(record);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getVaccinationRecordsByChild(req: Request, res: Response) {
    try {
      const records = await vaccineService.getVaccinationRecordsByChild(req.params.childId);
      res.json(records);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async getVaccinationRecordById(req: Request, res: Response) {
    try {
      const record = await vaccineService.getVaccinationRecordById(req.params.id);
      if (!record) {
        return res.status(404).json({ message: "Vaccination record not found" });
      }
      res.json(record);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async updateVaccinationRecord(req: Request, res: Response) {
    try {
      const record = await vaccineService.updateVaccinationRecord(req.params.id, req.body);
      res.json(record);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async deleteVaccinationRecord(req: Request, res: Response) {
    try {
      await vaccineService.deleteVaccinationRecord(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
