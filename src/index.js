import express from 'express'
import handlebars from 'express-handlebars'
import path from 'node:path'
import VistaRoute from './routes/vistas.router.js'
import ProductsRoute from './routes/products.route.js'
import CarritoRoute from './routes/carts.route.js'
import connectToMongo from './connections/mongo.js'
import dotenv from 'dotenv'
import passport from 'passport'
import initializePassport from "./config/passport.config.js";
import SessionsRoute from "./routes/sessions.route.js";
import UsersRoute from "./routes/users.route.js";
import MocksRoute from "./routes/mocks.router.js";
import { swaggerSpecs, swaggerUi } from "./config/swagger.js";

dotenv.config()

const app = express()

app.engine('handlebars', handlebars.engine())
app.set('views', path.join(process.cwd(),'src','views'))
app.set('view engine', 'handlebars')

app.use(express.static(path.join(process.cwd(),'src','public')))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use('/api/products',ProductsRoute)
app.use('/api/carrito',CarritoRoute)
app.use('/', VistaRoute)
app.use("/api/users", UsersRoute);
app.use("/api/mocks", MocksRoute);
app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

initializePassport();
app.use(passport.initialize());

app.use("/api/sessions", SessionsRoute);

connectToMongo()

app.listen(8080, () => {
    console.log('Servidor ON en el puerto 8080')
})