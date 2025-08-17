import { Type } from "../models/associations.js";
import { idSchema } from "../schemas/utils.schema.js";

export const typesController = {
  async getAll (req, res) {
    const types = await Type.findAll();

    res.json(types);
  },
  async getOneById(req, res) {
    // recup l'id 
    // verifier que c'est un nombre
    const { id } = idSchema.parse(req.params);
  
    // recup en bdd le pokemon avec cet id
    const type = await Type.findByPk(id, {
      include: "pokemonsType",
    });
    // si il n'existe pas : 404
    if(!type) {
      return res.status(404).json({ "error": "Type not found. Please verify the provided ID." });
    }
  
    res.json(type);
  }
};