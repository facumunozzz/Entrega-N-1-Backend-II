import { UserModel } from "../user.model.js";

export class UserDao {
  async getByEmail(email) {
    try {
      return await UserModel.findOne({ email });
    } catch (error) {
      console.error("Error en getByEmail:", error.message);
      throw error;
    }
  }

  async getById(id) {
    try {
      return await UserModel.findById(id);
    } catch (error) {
      console.error("Error en getById:", error.message);
      throw error;
    }
  }

  async create(userData) {
    try {
      return await UserModel.create(userData);
    } catch (error) {
      console.error("Error en create:", error.message);
      throw error;
    }
  }

  async update(id, data) {
    try {
      return await UserModel.findByIdAndUpdate(id, data, { new: true });
    } catch (error) {
      console.error("Error en update:", error.message);
      throw error;
    }
  }

  async delete(id) {
    try {
      return await UserModel.findByIdAndDelete(id);
    } catch (error) {
      console.error("Error en delete:", error.message);
      throw error;
    }
  }
}
