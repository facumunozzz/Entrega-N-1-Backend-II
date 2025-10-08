import { Router } from "express";
import { CarritoModel } from "./../models/carrito.model.js";
import { CarritoDao } from "../models/dao/carrito.dao.js";
import passport from "passport";
import { authorization } from "../middlewares/authorization.js";
import { ProductosModel } from "../models/productos.model.js";
import { TicketModel } from "../models/ticket.model.js";
import { ProductosModel } from "../models/productos.model.js";

const route = Router();
const CarritoService = new CarritoDao(CarritoModel);

route.post(
  "/:cid/product/:pid",
  passport.authenticate("jwt", { session: false }),
  authorization(["user"]),
  async (req, res) => {
    try {
      const { cid, pid } = req.params;

      // Buscar el carrito
      const carrito = await CarritoService.getById(cid);
      if (!carrito)
        return res.status(404).json({ mensaje: "Carrito no encontrado" });

      // Buscar el producto
      const producto = await ProductosModel.findById(pid);
      if (!producto)
        return res.status(404).json({ mensaje: "Producto no encontrado" });

      // Buscar si ya existe el producto en el carrito
      const index = carrito.productos.findIndex(
        (p) => p.productoId.toString() === pid
      );

      if (index !== -1) {
        // Ya existe → aumentar cantidad
        carrito.productos[index].cantidad += 1;
      } else {
        // No existe → agregar nuevo
        carrito.productos.push({ productoId: pid, cantidad: 1 });
      }

      const result = await carrito.save();

      res.status(200).json({
        mensaje: "Producto agregado al carrito correctamente",
        payload: result,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
        mensaje: "Error al agregar producto al carrito",
        error: error.message,
      });
    }
  }
);

route.get('/:cid', async (req, res) => {
    const { cid } = req.params;
    const result = await CarritoService.getById(cid).populate('productos.productoId'); 
    
    if (!result) return res.status(500).json({ mensaje: 'Error en la consulta a la BBDD' });

    res.status(200).json({ mensaje: 'get by id with populate', payload: result });
});

route.delete('/:cid/products/:pid', async (req, res) => {
    const { cid, pid } = req.params;
    
    const carrito = await CarritoService.getById(cid);
    if (!carrito) return res.status(404).json({ mensaje: 'Carrito no encontrado' });

    carrito.productos = carrito.productos.filter(p => p.productoId.toString() !== pid);
    const result = await carrito.save();

    if (!result) return res.status(500).json({ mensaje: 'Error al eliminar el producto del carrito' });
    res.status(200).json({ mensaje: 'Producto eliminado del carrito', payload: result });
});

route.put('/:cid', async (req, res) => {
    const { cid } = req.params;
    const { productos } = req.body; 

    const carrito = await CarritoService.getById(cid);
    if (!carrito) return res.status(404).json({ mensaje: 'Carrito no encontrado' });

    carrito.productos = productos; 
    const result = await carrito.save();

    if (!result) return res.status(500).json({ mensaje: 'Error al actualizar el carrito' });
    res.status(200).json({ mensaje: 'Carrito actualizado', payload: result });
});

route.put('/:cid/products/:pid', async (req, res) => {
    const { cid, pid } = req.params;
    const { cantidad } = req.body; 

    const carrito = await CarritoService.getById(cid);
    if (!carrito) return res.status(404).json({ mensaje: 'Carrito no encontrado' });

    const productoIndex = carrito.productos.findIndex(p => p.productoId.toString() === pid);
    if (productoIndex === -1) return res.status(404).json({ mensaje: 'Producto no encontrado en el carrito' });

    carrito.productos[productoIndex].cantidad = cantidad; 
    const result = await carrito.save();

    if (!result) return res.status(500).json({ mensaje: 'Error al actualizar la cantidad del producto' });
    res.status(200).json({ mensaje: 'Cantidad del producto actualizada', payload: result });
});

route.delete('/:cid', async (req, res) => {
    const { cid } = req.params;

    const carrito = await CarritoService.getById(cid);
    if (!carrito) return res.status(404).json({ mensaje: 'Carrito no encontrado' });

    carrito.productos = []; 
    const result = await carrito.save();

    if (!result) return res.status(500).json({ mensaje: 'Error al eliminar los productos del carrito' });
    res.status(200).json({ mensaje: 'Todos los productos eliminados del carrito', payload: result });
});

route.post(
  "/:cid/purchase",
  passport.authenticate("jwt", { session: false }),
  authorization(["user"]),
  async (req, res) => {
    try {
      const { cid } = req.params;
      const carrito = await CarritoService.getById(cid);

      if (!carrito)
        return res.status(404).json({ message: "Carrito no encontrado" });

      if (carrito.productos.length === 0)
        return res.status(400).json({ message: "El carrito está vacío" });

      let total = 0;
      const productosSinStock = [];

      // Recorremos cada producto del carrito
      for (const item of carrito.productos) {
        const producto = await ProductosModel.findById(item.productoId);

        if (!producto) continue;

        if (producto.stock >= item.cantidad) {
          // descontar stock
          producto.stock -= item.cantidad;
          await producto.save();

          // sumar al total
          total += producto.precio * item.cantidad;
        } else {
          productosSinStock.push(producto.nombre);
        }
      }

      // Si no hay nada disponible
      if (total === 0) {
        return res.status(400).json({
          message: "No hay productos disponibles para comprar",
          productosSinStock,
        });
      }

      // Crear ticket
      const ticket = await TicketModel.create({
        amount: total,
        purchaser: req.user.email,
      });

      // Limpiar carrito
      carrito.productos = carrito.productos.filter((p) =>
        productosSinStock.includes(p.nombre)
      );
      await carrito.save();

      res.status(200).json({
        message: "Compra procesada correctamente",
        ticket,
        productosSinStock,
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Error al procesar la compra" });
    }
  }
);

export default route;
