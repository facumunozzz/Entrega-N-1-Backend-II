import { Common } from "./common.dao.js";

export class ProductosDao extends Common {
  async getPaginated(query = {}, options = { page: 1, limit: 10 }) {
    try {
      return await this.model.paginate(query, options);
    } catch (e) {
      console.error("Error en getPaginated:", e.message);
      return null;
    }
  }
}


