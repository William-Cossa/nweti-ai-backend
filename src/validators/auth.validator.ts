// @ts-ignore
import { body } from "express-validator";

export const forgotPasswordValidator = [
  body("email").isEmail().withMessage("Email inválido"),
];

export const resetPasswordValidator = [
  body("email").isEmail().withMessage("Email inválido"),
  body("otp").notEmpty().withMessage("OTP é obrigatório"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Senha deve ter pelo menos 6 caracteres"),
];

export const resendOTPValidator = [
  body("email").isEmail().withMessage("Email inválido"),
];
