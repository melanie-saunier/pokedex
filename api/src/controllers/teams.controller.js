import { Pokemon } from "../models/associations.js";
import { Team } from "../models/associations.js";
import { editTeamSchema, teamPokemonSchema, teamSchema } from "../schemas/team.schema.js";
import { idSchema } from "../schemas/utils.schema.js";

export const teamsController = {
  // fct qui recup toutes les teams avec leurs pokemons
  async getAll(req, res){
    const teams = await Team.findAll({
      include: "pokemonsTeam",
    });

    res.json(teams);
  },
  // fct qui recup une team avec ces pokemons associées
  async getOneById(req, res) {
    // recup id
    // verifier que c'est un nombre
    const { id } = idSchema.parse(req.params);

    // recup en bdd la team avec cet id
    const team = await Team.findByPk(id, {
      include: "pokemonsTeam",
    });
    // si n'existe pas 404
    if(!team) {
      return res.status(404).json({ "error": "Team not found. Please verify the provided ID." });
    }
    res.json(team);
  },
  // fct pour créer une team
  async addTeam(req, res) {
    // on récup les données fournies et on les valides
    const data = teamSchema.parse(req.body);
    // on crée la team en bdd
    const team = await Team.create(data);

    res.status(201).json(team);
  },
  async editTeam (req, res) {
    // recup les infos de modif fournis:
    const data = editTeamSchema.parse(req.body);

    // recup l'id à modifier
    const { id } = idSchema.parse(req.params);
    // on récup la team concernée:
    const team = await Team.findByPk(id);

    if (!team) {
      return res.status(404).json({ "error": "Team not found. Please verify the provided ID." });
    }
    // on modifie la team avec les données fournies
    await team.update(data);

    res.json(team);
  },
  async deleteTeam (req, res) {
    const { id } = idSchema.parse(req.params);
    // recup la team à supprimer
    const team = await Team.findByPk(id);
    if (!team) {
      return res.status(404).json({ "error": "Team not found. Please verify the provided ID." });
    }
    await team.destroy();
    res.status(204).json();
  },
  // supprimer l'assoc d'un pokemon avec une equipe
  async deletePokemonOfTeam(req, res) {
    // on recup l'id de la team:
    // on recup l'id du pokemon à supprimer
    const { idTeam, idPokemon } = teamPokemonSchema.parse(req.params);
  

    // on vérifie si la team existe
    // si existe pas 404
    const team = await Team.findByPk(idTeam);
    if (!team) {
      return res.status(404).json({ "error": "Team not found. Please verify the provided ID." });
    }
    // on verif si le pokemon existe
    // si existe pas 404
    const pokemon = await Pokemon.findByPk(idPokemon);
    if (!pokemon) {
      return res.status(404).json({ "error": "Pokemon not found. Please verify the provided ID." });
    }
    // on supprime l'association de ce pokemon avec la team
    await pokemon.removeTeam(team);
    
    // on renvoie un status 200
    res.status(200).json();
  },
  async addPokemonToTeam(req, res) {
    // on recup l'id de la team:
    // on recup l'id du pokemon à associer
    const { idTeam, idPokemon } = teamPokemonSchema.parse(req.params);
    // on vérifie si la team existe
    // si existe pas 404
    const team = await Team.findByPk(idTeam, {
      include: "pokemonsTeam"
    });
    if (!team) {
      return res.status(404).json({ "error": "Team not found. Please verify the provided ID." });
    }
    // on verif si le pokemon existe
    // si existe pas 404
    const pokemon = await Pokemon.findByPk(idPokemon);
    if (!pokemon) {
      return res.status(404).json({ "error": "Pokemon not found. Please verify the provided ID." });
    }
    // on doit vérifier si cette association existe : 
    // si elle existe on n'ajoute pas le pokemon
    const pokemonToTeam = await pokemon.hasTeam(team);
    if(pokemonToTeam) {
      return res.status(400).json({"error": "Association also exists"});
    }
    // une equipe de doit pas avoir plus de 6 pokemons
    // si une equipe à 6 pokemons, on n'ajoute pas le pokemon
    if(team.pokemonsTeam.length === 6 ) {
      return res.status(400).json({"error": "limit 6 pokemons by team !"});
    }
    await pokemon.addTeam(team);

    res.status(200).json({
      message: "Pokemon successfully added to Team.",
      idTeam: team.id,
      idPokemon: pokemon.id,
    });
   
  }
};

