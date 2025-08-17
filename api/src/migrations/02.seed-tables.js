import { Pokemon, Type, Team, sequelize } from "../models/associations.js";

console.log("🚧 seeding des tables");

const types = [
  { name: "Acier", color: "#aaaabb" },
  { name: "Combat", color: "#bb5544" },
  { name: "Dragon", color: "#7766ee" },
  { name: "Eau", color: "#3399ff" },
];

for (const type of types) {
  await Type.create({
    id: type.id,
    name: type.name,
    color: type.color,
  });
}

const pokemons = [
  { name: "Bulbizarre", hp: 45, atk: 49, def: 49, atk_spe: 65, def_spe: 65, speed: 45, types: [10, 11] },
  { name: "Herbizarre", hp: 60, atk: 62, def: 63, atk_spe: 80, def_spe: 80, speed: 60, types: [10, 11] },
  { name: "Florizarre", hp: 80, atk: 82, def: 83, atk_spe: 100, def_spe: 100, speed: 80, types: [10, 11] },
  { name: "Salameche", hp: 39, atk: 52, def: 43, atk_spe: 60, def_spe: 50, speed: 65, types: [6] },
  { name: "Reptincel", hp: 58, atk: 64, def: 58, atk_spe: 80, def_spe: 65, speed: 80, types: [6] },
  { name: "Dracaufeu", hp: 78, atk: 84, def: 78, atk_spe: 109, def_spe: 85, speed: 100, types: [6, 17] },
  { name: "Carapuce", hp: 44, atk: 48, def: 65, atk_spe: 50, def_spe: 64, speed: 43, types: [4] },
  { name: "Carabaffe", hp: 59, atk: 63, def: 80, atk_spe: 65, def_spe: 80, speed: 58, types: [4] },
  { name: "Tortank", hp: 79, atk: 83, def: 100, atk_spe: 85, def_spe: 105, speed: 78, types: [4] },
  { name: "Chenipan", hp: 45, atk: 30, def: 35, atk_spe: 20, def_spe: 20, speed: 45, types: [10] },
  { name: "Chrysacier", hp: 50, atk: 20, def: 55, atk_spe: 25, def_spe: 25, speed: 30, types: [10] },
  { name: "Papilusion", hp: 60, atk: 45, def: 50, atk_spe: 80, def_spe: 80, speed: 70, types: [10, 11] }
];

for (const pokemon of pokemons) {
  try {
    const newPokemon = await Pokemon.create({
      id: pokemon.id,
      name: pokemon.name,
      hp: pokemon.hp,
      atk: pokemon.atk,
      def: pokemon.def,
      atk_spe: pokemon.atk_spe,
      def_spe: pokemon.def_spe,
      speed: pokemon.speed,
    });
  
    for (const typeId of pokemon.types) {
      const type = await Type.findByPk(typeId);
      await newPokemon.addType(type);
    }
  } catch (err) {
    console.log("Error with pokemon:", pokemon.name);
    console.error(err);
  }
}

const teams = [
  { name: "Ultimate Team", description: "La meilleure team du monde", pokemons: [3, 6, 9, 12, 15, 34] },
  { name: "La Team de l'enfer", description: "Le feuuuuu", pokemons: [6, 38, 59, 126, 136, 146] },
  { name: "Squad fofolle", description: "Pour tout gagner", pokemons: [151, 150, 149, 146, 145, 144] },
];

for (const team of teams) {
  const newTeam = await Team.create({
    name: team.name,
    description: team.description,
  });

  for (const pokemonId of team.pokemons) {
    const pokemon = await Pokemon.findByPk(pokemonId);
    await newTeam.addPokemonsTeam(pokemon);
  }
}


console.log("✅ Seeding done!");

await sequelize.close();