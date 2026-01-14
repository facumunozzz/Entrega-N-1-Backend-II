import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";

const swaggerOptions = {
  definition: {
    openapi: "3.0.1",
    info: {
      title: "Ecommerce Backend - API Documentation",
      version: "1.0.0",
      description:
        "Documentación del módulo Users y endpoints principales del proyecto final Backend Coderhouse",
    },
    servers: [
      {
        url: "http://localhost:8080",
      },
    ],
  },
  apis: ["./src/routes/*.js"], // rutas donde pondremos las anotaciones
};

export const swaggerSpecs = swaggerJSDoc(swaggerOptions);
export { swaggerUi };
