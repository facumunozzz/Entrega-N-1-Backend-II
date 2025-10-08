export const authorization = (roles = []) => {
  return (req, res, next) => {
    try {
      if (!req.user) {
        return res
          .status(401)
          .json({ status: "error", message: "Usuario no autenticado" });
      }

      if (!roles.includes(req.user.role)) {
        return res
          .status(403)
          .json({ status: "error", message: "No autorizado para esta acción" });
      }

      next();
    } catch (error) {
      res
        .status(500)
        .json({ status: "error", message: "Error en la autorización" });
    }
  };
};
