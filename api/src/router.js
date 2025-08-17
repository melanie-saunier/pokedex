import { Router } from "express";
import { pokemonsController } from "./controllers/pokemons.controller.js";
import { error404Middleware, errorMiddleware } from "./middlewares/errors.middleware.js";
import { typesController } from "./controllers/types.controller.js";
import { teamsController } from "./controllers/teams.controller.js";

export const router = Router();


// Routes pokemons
router.get("/pokemons", pokemonsController.getAll);
router.get("/pokemons/:id", pokemonsController.getOneById);

// routes types de pokemons
router.get("/types", typesController.getAll);
router.get("/types/:id", typesController.getOneById);

// routes teams
router.get("/teams", teamsController.getAll);
router.get("/teams/:id", teamsController.getOneById);
router.post("/teams", teamsController.addTeam);
router.patch("/teams/:id", teamsController.editTeam);
router.delete("/teams/:id", teamsController.deleteTeam);

// route supprimer un pokemon d'une team:
router.delete("/teams/:idTeam/pokemons/:idPokemon", teamsController.deletePokemonOfTeam);
// pour créer un association entre un pokemon et une team
router.patch("/teams/:idTeam/pokemons/:idPokemon", teamsController.addPokemonToTeam);

// middleware pour erreur 500:
router.use(errorMiddleware);

// middleware erreur 404:
router.use(error404Middleware);