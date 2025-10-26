// src/utils/error-handler.ts
import { Response } from "express";

// Traduções / nomes legíveis das entidades
const ENTITY_NAMES: Record<string, string> = {
  USER: "Utilizador",
  GESTANTE: "Mentor",
  OTP: "Código OTP",
  TOKEN: "Token",
  PASSWORD: "Palavra-passe",
  EMAIL: "Email",
  SESSION: "Sessão",
  ACCOUNT: "Conta",
};

export function handleControllerError(err: any, res: Response) {
  const code = typeof err.message === "string" ? err.message : "INTERNAL_ERROR";
  const parts = code.split("_"); // Ex: ["USER", "NOT", "FOUND"]

  const entityKey = parts[0]?.toUpperCase();
  const action = parts.slice(1).join("_").toUpperCase();

  const entityName = ENTITY_NAMES[entityKey] || "Recurso";

  let status = 500;
  let message = ` Erro interno do servidor. \n${err.message}`;

  switch (action) {
    case "NOT_FOUND":
      status = 404;
      message = `${entityName} não encontrado.`;
      break;
    case "ALREADY_EXISTS":
    case "ALREADY_IN_USE":
      status = 409;
      message = `${entityName} já existe ou está em uso.`;
      break;
    case "INVALID":
      status = 400;
      message = `${entityName} inválido.`;
      break;
    case "FAILED":
      status = 500;
      message = `Falha ao processar ${entityName.toLowerCase()}.`;
      break;
    case "UNAUTHORIZED":
    case "FORBIDDEN":
      status = 401;
      message = `Não autorizado a aceder a este ${entityName.toLowerCase()}.`;
      break;
    case "MISSING":
      status = 400;
      message = `${entityName} em falta.`;
      break;
    case "EXPIRED":
      status = 410;
      message = `${entityName} expirado.`;
      break;
  }

  return res.status(status).json({
    message,
    code, // opcional, para logs
  });
}
