import chai from "chai";
import supertest from "supertest";
const expect = chai.expect;

const requester = supertest("http://localhost:8080");

describe("🧪 Test Funcionales - Adoption Router", () => {

  it("GET /api/adoptions debe devolver todas las adopciones", async () => {
    const { statusCode, body } = await requester.get("/api/adoptions");
    expect(statusCode).to.equal(200);
    expect(body).to.have.property("payload");
  });

  it("POST /api/adoptions debe crear una nueva adopción", async () => {
    const adoptionData = {
      userId: "6754b2cabc1234567890",
      petId: "6754b2cabc9876543210",
    };
    const { statusCode, body } = await requester
      .post("/api/adoptions")
      .send(adoptionData);
    expect(statusCode).to.equal(201);
    expect(body).to.have.property("message");
  });

  it("GET /api/adoptions/:id debe devolver una adopción específica", async () => {
    const { statusCode } = await requester.get(
      "/api/adoptions/6754b2cabc1234567890"
    );
    expect([200, 404]).to.include(statusCode);
  });

  it("DELETE /api/adoptions/:id debe eliminar una adopción", async () => {
    const { statusCode } = await requester.delete(
      "/api/adoptions/6754b2cabc1234567890"
    );
    expect([200, 404]).to.include(statusCode);
  });
});
