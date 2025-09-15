import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";

const route = Router();

// Registro
route.post(
  "/register",
  passport.authenticate("register", { session: false }),
  (req, res) => {
    res.json({ status: "success", message: "Usuario registrado" });
  }
);

// Login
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

// Ruta protegida con JWT
route.get(
  "/current",
  passport.authenticate("jwt", { session: false }),
  (req, res) => {
    res.json({ status: "success", user: req.user });
  }
);

export default route;
