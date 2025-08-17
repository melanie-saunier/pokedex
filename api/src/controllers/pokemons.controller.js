import { Pokemon } from "../models/associations.js";
import { idSchema } from "../schemas/utils.schema.js";

export const pokemonsController = {
  async getAll (req, res) {
    const pokemons = await Pokemon.findAll();

    res.json(pokemons);
  },
  async getOneById(req, res) {
    // recup l'id 
    // verifier que c'est un nombre
    const { id } = idSchema.parse(req.params);

    // recup en bdd le pokemon avec cet id
    const pokemon = await Pokemon.findByPk(id, {
      include: "types",
    });
    // si il n'existe pas : 404
    if(!pokemon) {
      return res.status(404).json({ "error": "Pokemon not found. Please verify the provided ID." });
    }

    res.json(pokemon);
  }
};