import { model, Schema } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";

const productosCollections = "productos";

const productoSchema = new Schema({
  nombre: {
    type: String,
    required: true,
  },
  categoria: {
    type: String,
    required: true,
  },
  precio: {
    type: Number,
    required: true,
  },
  stock: {
    type: Number,
    required: true,
  },
});

productoSchema.plugin(mongoosePaginate);

export const ProductosModel = model(productosCollections, productoSchema);
