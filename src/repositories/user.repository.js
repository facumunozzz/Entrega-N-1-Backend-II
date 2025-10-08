import { UserDao } from "../models/dao/user.dao.js";
import { createHash, isValidPassword } from "../utils/hash.js";

export class UserRepository {
  constructor() {
    this.dao = new UserDao();
  }

  // obtener usuario por email
  async getUserByEmail(email) {
    return await this.dao.getByEmail(email);
  }

  // registrar usuario
  async registerUser(data) {
    const { first_name, last_name, email, age, password } = data;
    const exist = await this.dao.getByEmail(email);
    if (exist) throw new Error("El usuario ya existe");

    const hashedPass = createHash(password);
    return await this.dao.create({
      first_name,
      last_name,
      email,
      age,
      password: hashedPass,
    });
  }

  // validar login
  async validateUser(email, password) {
    const user = await this.dao.getByEmail(email);
    if (!user) throw new Error("Usuario no encontrado");

    const valid = isValidPassword(user, password);
    if (!valid) throw new Error("Contraseña incorrecta");

    return user;
  }

  async updateUser(id, data) {
    return await this.dao.update(id, data);
  }

  async deleteUser(id) {
    return await this.dao.delete(id);
  }
}
