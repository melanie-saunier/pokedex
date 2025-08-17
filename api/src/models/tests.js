import { Pokemon, sequelize, Team, Type } from "./associations.js";




// try {
//   await sequelize.authenticate();
//   console.log("Connection has been established successfully.");
//   // récup tous les pokemons
//   const allPokemons = await Pokemon.findAll();
//   console.log(JSON.stringify(allPokemons, null, 2));
//   await sequelize.close();
// } catch (error) {
//   console.error("Unable to connect to the database:", error);
// }

// récup tous les pokemons
// const allPokemons = await Pokemon.findAll();
// console.log(JSON.stringify(allPokemons, null, 2));

// recup tous les types
// const allTypes = await Type.findAll();
// console.log(JSON.stringify(allTypes, null, 2));

// recup team avec pokemon
// const allTeamsWithPokemons = await Team.findAll({
//   include: "pokemonsTeam",
// });
// console.log(JSON.stringify(allTeamsWithPokemons, null, 2));

// recup pokemon avec leur types
// const pokemonWithType = await Pokemon.findByPk(1, {
//   include:"types",
// });

// console.log(JSON.stringify(pokemonWithType, null, 2));

// recup les pokemon d'un type
// const typeWithPokemons = await Type.findByPk(1, {
//   include: "pokemonsType",
// });
// console.log(JSON.stringify(typeWithPokemons, null, 2));
// fermer la connexion
// sequelize.close();