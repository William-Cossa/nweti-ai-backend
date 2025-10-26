// @ts-ignore
import { body } from "express-validator";

export const createUserValidator = [
  body("nome").notEmpty().withMessage("Nome é obrigatório"),
  body("apelido").notEmpty().withMessage("Apelido é obrigatório"),
  body("email").isEmail().withMessage("Email inválido"),
  body("password")
    .isLength({ min: 6 })
    .withMessage("Senha deve ter pelo menos 6 caracteres"),
];

export const updateUserValidator = [
  body("nome").optional().notEmpty().withMessage("Nome não pode ser vazio"),
  body("apelido")
    .optional()
    .notEmpty()
    .withMessage("Apelido não pode ser vazio"),
  body("email").optional().isEmail().withMessage("Email inválido"),
  body("password")
    .optional()
    .isLength({ min: 6 })
    .withMessage("Senha deve ter pelo menos 6 caracteres"),
];

export const loginUserValidator = [
  body("email").isEmail().withMessage("Email inválido"),
  body("password").notEmpty().withMessage("Senha é obrigatória"),
];
