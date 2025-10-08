import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { Strategy as JWTStrategy, ExtractJwt } from "passport-jwt";
import { UserRepository } from "../repositories/user.repository.js";

const userRepo = new UserRepository();

const initializePassport = () => {
  passport.use(
    "register",
    new LocalStrategy(
      { usernameField: "email", passReqToCallback: true, session: false },
      async (req, email, password, done) => {
        try {
          const { first_name, last_name, age } = req.body;

          // Usa el repository en lugar del modelo directo
          const newUser = await userRepo.registerUser({
            first_name,
            last_name,
            email,
            age,
            password,
          });

          return done(null, newUser);
        } catch (err) {
          // Si el usuario ya existe o hay error de validación
          return done(null, false, { message: err.message });
        }
      }
    )
  );

  passport.use(
    "login",
    new LocalStrategy(
      { usernameField: "email", session: false },
      async (email, password, done) => {
        try {
          // Validación de login con el repository
          const user = await userRepo.validateUser(email, password);
          return done(null, user);
        } catch (err) {
          return done(null, false, { message: err.message });
        }
      }
    )
  );

  passport.use(
    "jwt",
    new JWTStrategy(
      {
        jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
        secretOrKey: process.env.JWT_SECRET || "claveSecretaJWT",
      },
      async (jwt_payload, done) => {
        try {
          // El token contiene al usuario completo, lo retornamos directamente
          return done(null, jwt_payload.user);
        } catch (err) {
          return done(err, false);
        }
      }
    )
  );
};

export default initializePassport;
