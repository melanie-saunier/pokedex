import { Pokemon } from "./pokemon.js";
import { sequelize } from "./sequelize.js";
import { Team } from "./team.js";
import { Type } from "./type.js";

// associations

// pokemon et type
// many to many

Pokemon.belongsToMany(Type, {
  through: "pokemon_type",
  foreignKey: "pokemon_id",
  otherKey: "type_id",
  as: "types",
});
Type.belongsToMany(Pokemon, {
  through: "pokemon_type",
  foreignKey: "type_id",
  otherKey: "pokemon_id",
  as: "pokemonsType",
});

// associations pokemon et teams
Pokemon.belongsToMany(Team, {
  through: "team_pokemon",
  foreignKey:"pokemon_id",
  otherKey: "team_id",
  as: "teams",
});
Team.belongsToMany(Pokemon, {
  through: "team_pokemon",
  foreignKey: "team_id",
  otherKey: "pokemon_id",
  as: "pokemonsTeam",
});



export {
  sequelize,
  Pokemon,
  Type,
  Team,
};