// src/middlewares/validate.middleware.ts
import { Request, Response, NextFunction } from "express";
// @ts-ignore
import { validationResult } from "express-validator";

export const validate = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const firstMessage = errors.array()[0].msg;
    return res.status(400).json({ message: firstMessage });
  }
  next();
};
