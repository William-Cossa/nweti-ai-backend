import { PrismaClient } from "@prisma/client";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma";

class AuthService {
  async register(data: any) {
    const { name, email, password, phone, role } = data;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        phone,
        // role,
      },
    });

    return user;
  }

  async login(data: any) {
    const { email, password } = data;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error("User not found");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
      throw new Error("Invalid password");
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET as string, {
      expiresIn: "7d",
    });

    return { user, token };
  }

  async forgotPassword(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("USER_NOT_FOUND");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutos

    await prisma.user.update({
      where: { id: user.id },
      data: { otp, otpExpires },
    });

    // Aqui você enviaria o OTP por email para o usuário
    console.log(`OTP para ${email}: ${otp}`);

    return "OTP enviado para o email cadastrado";
  }

  async resendOTP(email: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("USER_NOT_FOUND");

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const otpExpires = new Date(Date.now() + 15 * 60 * 1000); // 15 minutos

    await prisma.user.update({
      where: { id: user.id },
      data: { otp, otpExpires },
    });

    // Aqui você enviaria o OTP por email para o usuário
    console.log(`OTP reenviado para ${email}: ${otp}`);

    return "OTP reenviado para o email cadastrado";
  }

  async resetPassword(email: string, otp: string, password: string) {
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) throw new Error("USER_NOT_FOUND");
    if (!user.otp || !user.otpExpires)
      throw new Error("Nenhum OTP encontrado, solicite novamente");

    if (user.otp !== otp) throw new Error("OTP_INVALID");
    if (user.otpExpires < new Date()) throw new Error("OTP_EXPIRED");

    user.password = password;
    user.otp = null;
    user.otpExpires = null;
    await prisma.user.update({
      where: { id: user.id },
      data: {
        otp: null,
        otpExpires: null,
        password: await bcrypt.hash(password, 10),
      },
    });

    return "Senha redefinida com sucesso";
  }
}

export default new AuthService();
