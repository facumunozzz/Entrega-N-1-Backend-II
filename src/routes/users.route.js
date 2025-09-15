import { Router } from "express";
import { UserModel } from "../models/user.model.js";

const route = Router();

// Obtener todos los usuarios
route.get("/", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.json({ status: "success", payload: users });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// Obtener usuario por ID
route.get("/:id", async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);
    if (!user) return res.status(404).json({ status: "error", message: "Usuario no encontrado" });

    res.json({ status: "success", payload: user });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// Crear usuario (hash automático si viene en texto plano)
route.post("/", async (req, res) => {
  try {
    const user = await UserModel.create(req.body);
    res.status(201).json({ status: "success", payload: user });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// Actualizar usuario
route.put("/:id", async (req, res) => {
  try {
    const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!user) return res.status(404).json({ status: "error", message: "Usuario no encontrado" });

    res.json({ status: "success", payload: user });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// Eliminar usuario
route.delete("/:id", async (req, res) => {
  try {
    const user = await UserModel.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ status: "error", message: "Usuario no encontrado" });

    res.json({ status: "success", message: "Usuario eliminado" });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

export default route;
