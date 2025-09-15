import { Router } from "express";
import { ProductosModel } from "../models/productos.model.js";

const route = Router();

route.get("/", async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;

    const result = await ProductosModel.paginate({}, { limit, page, sort: {} });

    res.json({
      status: "success",
      payload: result.docs, 
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? `/api/products?page=${result.prevPage}` : null,
      nextLink: result.hasNextPage ? `/api/products?page=${result.nextPage}` : null,
    });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

export default route;
