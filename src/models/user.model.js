import { Schema, model } from "mongoose";

const userCollection = "users";

const userSchema = new Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  age: { type: Number, required: true },
  password: { type: String, required: true }, // hash con bcrypt
  cart: { type: Schema.Types.ObjectId, ref: "carritos" }, // referencia a Carts
  role: { type: String, default: "user" } // "user" o "admin"
});

export const UserModel = model(userCollection, userSchema);
