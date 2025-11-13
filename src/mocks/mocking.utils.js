import { faker } from "@faker-js/faker";
import bcrypt from "bcrypt";

const hashedPassword = bcrypt.hashSync("coder123", 10);

export const generateMockUser = () => {
  return {
    _id: faker.database.mongodbObjectId(),
    first_name: faker.person.firstName(),
    last_name: faker.person.lastName(),
    email: faker.internet.email(),
    password: hashedPassword,
    role: faker.helpers.arrayElement(["user", "admin"]),
    pets: [],
  };
};

export const generateMockPet = () => {
  return {
    _id: faker.database.mongodbObjectId(),
    name: faker.animal.dog(),
    specie: faker.animal.type(),
    adopted: faker.datatype.boolean(),
  };
};
