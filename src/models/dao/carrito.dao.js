import { Common } from "./common.dao.js";

export class CarritoDao extends Common {
  async getById(id) {
    try {
      const result = await this.model.findById(id); 
      return result;
    } catch (e) {
      console.error("Error en getById:", e.message);
      return null;
    }
  }
}

