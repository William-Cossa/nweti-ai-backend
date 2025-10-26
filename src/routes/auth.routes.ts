import { Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { validate } from "../middleware/validate.middleware";
import {
  createUserValidator,
  loginUserValidator,
} from "../validators/user.validator";
import {
  forgotPasswordValidator,
  resendOTPValidator,
  resetPasswordValidator,
} from "../validators/auth.validator";

const router = Router();

// Auth endpoints
router.post(
  "/register",
  createUserValidator,
  validate,
  AuthController.register
);

router.post("/login", loginUserValidator, validate, AuthController.login);

router.post(
  "/forgot-password",
  forgotPasswordValidator,
  validate,
  AuthController.forgotPassword
);
router.post(
  "/reset-password",
  resetPasswordValidator,
  validate,
  AuthController.resetPassword
);
router.post(
  "/resend-otp",
  resendOTPValidator,
  validate,
  AuthController.resendOTP
);

export default router;
