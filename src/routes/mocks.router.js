import { Router } from "express";
import { generateMockUser, generateMockPet } from "../mocks/mocking.utils.js";
import { UserModel } from "../models/user.model.js";
import { ProductosModel } from "../models/productos.model.js"; 
import bcrypt from "bcrypt";

const route = Router();

route.get("/mockingusers", async (req, res) => {
  try {
    const users = Array.from({ length: 50 }, generateMockUser);
    res.status(200).json({
      status: "success",
      payload: users,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error generando usuarios de prueba" });
  }
});

route.get("/mockingpets", async (req, res) => {
  try {
    const pets = Array.from({ length: 20 }, generateMockPet);
    res.status(200).json({
      status: "success",
      payload: pets,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error generando mascotas de prueba" });
  }
});

route.post("/generateData", async (req, res) => {
  try {
    const { users = 0, pets = 0 } = req.body;

    const newUsers = Array.from({ length: users }, generateMockUser);
    const newPets = Array.from({ length: pets }, generateMockPet);

    if (users > 0) await UserModel.insertMany(newUsers);
    if (pets > 0) await ProductosModel.insertMany(newPets); 

    res.status(201).json({
      message: "Datos generados correctamente",
      inserted: {
        users: users,
        pets: pets,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al generar datos en la base" });
  }
});

export default route;
