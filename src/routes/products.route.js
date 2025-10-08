import { Router } from "express";
import { ProductosDao } from "../models/dao/productos.dao.js";
import { ProductosModel } from "../models/productos.model.js";
import passport from "passport";
import { authorization } from "../middlewares/authorization.js";


const route = Router();

const ProductosService = new ProductosDao(ProductosModel);

// Obtener todos los productos
route.get("/", async (req, res) => {
  const result = await ProductosService.getAll();
  res.status(200).json({ mensaje: "get products", payload: result });
});

// Obtener producto por ID
route.get("/:id", async (req, res) => {
  const { id } = req.params;
  const result = await ProductosService.getById(id);
  res.status(200).json({ mensaje: "get by id", payload: result });
});

// Crear producto
route.post("/", async (req, res) => {
  const { nombre, categoria, precio, stock } = req.body;
  const result = await ProductosService.create({
    nombre,
    categoria,
    precio,
    stock,
  });

  res.status(201).json({ mensaje: "se creó el producto", payload: result });
});

route.post(
  "/",
  passport.authenticate("jwt", { session: false }),
  authorization(["admin"]),
  async (req, res) => {
    const { nombre, categoria, precio, stock } = req.body;
    const result = await ProductosService.create({
      nombre,
      categoria,
      precio,
      stock,
    });
    res.status(201).json({ mensaje: "Producto creado", payload: result });
  }
);

// Actualizar producto
route.put("/:id", async (req, res) => {
  const newProducto = req.body;
  const { id } = req.params;
  const result = await ProductosService.update(id, newProducto);
  res.status(200).json({ mensaje: "se actualizó un producto", payload: result });
});

// Eliminar producto
route.delete(
  "/:id",
  passport.authenticate("jwt", { session: false }),
  authorization(["admin"]),
  async (req, res) => {
    const { id } = req.params;
    await ProductosService.delete(id);
    res.status(200).json({ mensaje: "Producto eliminado" });
  }
);

export default route;
