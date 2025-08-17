import { getAllPokemons } from "./api.js";
import { listenClickComparePkm } from "./comparepkm.js";
import { addPokemonsToContainer, listenSubmitToAddPokemonToTeam } from "./pokemon.js";
import { listenClickAddTeamPage, listenClickTeamsPage, listenToSubmitDeletePokemonToTeam, listenToSubmitOnAddTeamForm, listenToSubmitOnDeleteTeam, listenToSubmitOnEditTeam } from "./teams.js";
import { listenClickTypesPage } from "./types.js";
import { handleClickNavBarToResetContainer, handleClickToCloseModals, listenClickHome, listenInputSearchPokemon } from "./utils.js";

console.log("hello ca marche!")

document.addEventListener("DOMContentLoaded", () => {
  addPokemonsToContainer(getAllPokemons());
  handleClickNavBarToResetContainer();
  listenClickHome();
  handleClickToCloseModals();
  listenClickTypesPage();
  listenClickTeamsPage();
  listenClickAddTeamPage();
  listenToSubmitOnAddTeamForm();
  listenToSubmitOnEditTeam();
  listenToSubmitDeletePokemonToTeam();
  listenSubmitToAddPokemonToTeam();
  listenToSubmitOnDeleteTeam();
  // listenSubmitToSearchAPokemon();
  listenClickComparePkm();
  listenInputSearchPokemon();
});