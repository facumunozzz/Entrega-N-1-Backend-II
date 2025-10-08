import { Schema, model } from "mongoose";

const resetTokenSchema = new Schema({
  email: { type: String, required: true },
  token: { type: String, required: true },
  expires: { type: Date, required: true },
});

export const ResetTokenModel = model("resetTokens", resetTokenSchema);
