import "dotenv/config";
import express from "express";
import corsParser from "./src/middlewares/cors.middleware.js";
import { xss } from "express-xss-sanitizer";
import { router } from "./src/router.js";


const app = express();
const PORT = process.env.PORT || 3000;

// cors
app.use(corsParser);

// bodyparsers:
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// protection attaque xss
app.use(xss());

// router
app.use(router);

app.listen(PORT, () => {
  console.log(`🚀 l'api a démarré sur http://localhost:${PORT}/api`);
});