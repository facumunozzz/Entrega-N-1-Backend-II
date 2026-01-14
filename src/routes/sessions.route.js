import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import UserDTO from "../dto/user.dto.js";
import { v4 as uuidv4 } from "uuid";
import bcrypt from "bcrypt";
import { sendRecoveryEmail } from "../utils/mailer.js";
import { UserModel } from "../models/user.model.js";
import { ResetTokenModel } from "../models/resetToken.model.js";

const route = Router();

route.post(
  "/register",
  passport.authenticate("register", { session: false }),
  (req, res) => {
    res.json({ status: "success", message: "Usuario registrado" });
  }
);

route.post(
  "/login",
  passport.authenticate("login", { session: false }),
  (req, res) => {
    const user = req.user;
    const token = jwt.sign({ user }, process.env.JWT_SECRET || "claveSecretaJWT", {
      expiresIn: "1h",
    });
    res.json({ status: "success", token });
  }
);

route.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    try {
      const safeUser = new UserDTO(req.user);
      res.json({ status: "success", user: safeUser });
    } catch (error) {
      res.status(500).json({ status: "error", message: error.message });
    }
  }
);

route.post("/recover", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await UserModel.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado" });

    // Generar token único
    const token = uuidv4();
    const expires = new Date(Date.now() + 60 * 60 * 1000); // 1 hora

    await ResetTokenModel.create({ email, token, expires });

    const link = `${process.env.FRONTEND_URL}/api/sessions/reset/${token}`;
    await sendRecoveryEmail(email, link);

    res.json({ message: "Correo de recuperación enviado" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//Restablecer contraseña
route.post("/reset/:token", async (req, res) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    // Buscar token en la DB
    const tokenData = await ResetTokenModel.findOne({ token });
    if (!tokenData)
      return res.status(400).json({ message: "Token inválido" });

    if (Date.now() > new Date(tokenData.expires).getTime()) {
      await ResetTokenModel.deleteOne({ token });
      return res.status(400).json({ message: "Token expirado" });
    }

    // Buscar usuario
    const user = await UserModel.findOne({ email: tokenData.email });
    if (!user)
      return res.status(404).json({ message: "Usuario no encontrado" });

    // Verificar que la nueva contraseña sea distinta
    const same = bcrypt.compareSync(password, user.password);
    if (same)
      return res
        .status(400)
        .json({ message: "Debe ser distinta a la anterior" });

    // Actualizar contraseña
    user.password = bcrypt.hashSync(password, 10);
    await user.save();

    // Eliminar token usado
    await ResetTokenModel.deleteOne({ token });

    res.json({ message: "Contraseña actualizada correctamente" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

/**
 * @swagger
 * /api/sessions/register:
 *   post:
 *     summary: Registra un nuevo usuario
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: Usuario creado correctamente
 *       400:
 *         description: Error de validación
 */

/**
 * @swagger
 * /api/sessions/login:
 *   post:
 *     summary: Inicia sesión y devuelve un token JWT
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Token JWT generado
 *       401:
 *         description: Credenciales inválidas
 */


export default route;
