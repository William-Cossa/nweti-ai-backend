import { Request, Response } from "express";
import authService from "../services/auth.service";
import { handleControllerError } from "../utils/error-handler";

export class AuthController {
  static async register(req: Request, res: Response) {
    try {
      const user = await authService.register(req.body);
      res.status(201).json(user);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
  static async login(req: Request, res: Response) {
    try {
      const result = await authService.login(req.body);
      res.json(result);
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
  static async forgotPassword(req: Request, res: Response) {
    try {
      const { email } = req.body;
      const result = await authService.forgotPassword(email);
      res.status(200).json({ message: result });
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async resetPassword(req: Request, res: Response) {
    try {
      const { email, otp, password } = req.body;
      const result = await authService.resetPassword(email, otp, password);
      res.json({ message: result });
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }

  static async resendOTP(req: Request, res: Response) {
    try {
      const { email } = req.body;
      const result = await authService.resendOTP(email);
      res.json({ message: result });
    } catch (err: any) {
      handleControllerError(err, res);
    }
  }
}
