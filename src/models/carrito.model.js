import { model, Schema } from "mongoose";
import mongoosePaginate from "mongoose-paginate-v2";  

const carritoCollections = "carritos";

const carritoSchema = new Schema({
  descripcion: {
    type: String,
    required: true,
  },
  productos: [
    {
      productoId: { type: Schema.Types.ObjectId, ref: "productos" }, 
      cantidad: { type: Number, default: 1 },
    },
  ],
});

carritoSchema.plugin(mongoosePaginate);
export const CarritoModel = model(carritoCollections, carritoSchema);


