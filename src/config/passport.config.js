import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";
import { UserModel } from "../models/user.model.js";
import { createHash, isValidPassword } from "../utils/hash.js";

const initializePassport = () => {
  passport.use(
    "register",
    new LocalStrategy(
      { usernameField: "email", passReqToCallback: true, session: false },
      async (req, email, password, done) => {
        try {
          const { first_name, last_name, age } = req.body;
          let user = await UserModel.findOne({ email });
          if (user) return done(null, false, { message: "Usuario ya existe" });

          const newUser = await UserModel.create({
            first_name,
            last_name,
            email,
            age,
            password: createHash(password),
          });

          return done(null, newUser);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // 📌 Estrategia para login
  passport.use(
    "login",
    new LocalStrategy(
      { usernameField: "email", session: false },
      async (email, password, done) => {
        try {
          const user = await UserModel.findOne({ email });
          if (!user) return done(null, false, { message: "Usuario no encontrado" });

          if (!isValidPassword(user, password))
            return done(null, false, { message: "Contraseña incorrecta" });

          return done(null, user);
        } catch (err) {
          return done(err);
        }
      }
    )
  );

  // 📌 Estrategia JWT
  passport.use(
    "jwt",
    new JWTStrategy(
      {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: process.env.JWT_SECRET || "claveSecretaJWT",
      },
      async (jwt_payload, done) => {
        try {
          return done(null, jwt_payload.user);
        } catch (err) {
          return done(err, false);
        }
      }
    )
  );
};

export default initializePassport;
