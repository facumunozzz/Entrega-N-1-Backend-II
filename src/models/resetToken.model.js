import { Schema, model } from "mongoose";

const resetTokenCollection = "resetTokens";

const resetTokenSchema = new Schema({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "users",
    required: true,
  },
  token: {
    type: String,
    required: true,
  },
  expiresAt: {
    type: Date,
    required: true,
  },
});

export const ResetTokenModel = model(resetTokenCollection, resetTokenSchema);
