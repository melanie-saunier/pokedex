import { getAllPokemons } from "./api.js";
import { addPokemonsToContainer, createPokemonArticleWithDetails } from "./pokemon.js";

//  recup le container pkm
export const pkmContainer = document.querySelector("#pkm-container");
// recup le container des types de pkm
export const firstContainer = document.querySelector("#first-container");
// container pour les teams
export const teamContainer = document.querySelector("#team-container");
// recup la modal pour les détails d'un pokemon
export const pokemonDetailModal = document.querySelector("#pkm_detail");
// recup la modal pour ajouter une team
export const addTeamModal = document.querySelector("#add_team_modal");
// recup la modal pour voir le détails d'une team
export const detailsTeamModal = document.querySelector("#team_modal");
// recup modal d'édition d'une équipe
export const editTeamModal = document.querySelector("#edit_team_modal");
// recup modal de supression d'une équipe
export const deleteTeamModal = document.querySelector("#delete-team-modal");
// recup modal de supression d'un pokemon d'une team
export const deletePokemonModal = document.querySelector("#delete-pokemon-modal");
// recup modal de gestion d'erreur avec l'api notamment
export const errorModal = document.querySelector("#error-modal");


// quand on clique sur le bouton home ça affiche tous les pokemons
export function listenClickHome () {
  // on récupère le bouton home
  const homeButton = document.querySelector("#nav-item-home");
  // on écoute son click 
  homeButton.addEventListener("click", () =>{
    console.log('ca clique');
    // on fait fait la fonction addPokemonsToContainer
    addPokemonsToContainer(getAllPokemons());
  });
}

//fonction pour fermer les modales:
export function handleClickToCloseModals() {
  // recup les boutons class close
  const closeBtns = document.querySelectorAll(".close");
  // ecouter le click pour chque btns
  for(const button of closeBtns) {
    button.addEventListener("click", (event) => {
      pokemonDetailModal.close();
      addTeamModal.close();
      detailsTeamModal.close();
      editTeamModal.close();
      deletePokemonModal.close();
      errorModal.close();
      deleteTeamModal.close();
    });

  }
}

// fonction pour reset les containers quand on clique sur un des boutons de la navbar
// sauf celui ajouter une team car ouvre une modale
export function handleClickNavBarToResetContainer() {
  // on recup tous les boutons
  const buttonsNavBar = document.querySelectorAll("#nav-item-home, #nav-item-type, #nav-item-team, #nav-item-compare-pkm");
  // pour chaque btn on ecoute le click et on reset les containers
  for(const button of buttonsNavBar) {
    button.addEventListener("click", () => {
      pkmContainer.replaceChildren();
      firstContainer.replaceChildren();
      teamContainer.replaceChildren();
    })
  }
}

// VERSION 1:fct de recherche d'un pokemon avec validation par bouton 
// export function listenSubmitToSearchAPokemon () {
//   // recup le form de recherche
//   const searchPokemonForm = document.querySelector("#form-search-pkm");
//   // ecouter la soumission
//   searchPokemonForm.addEventListener("submit", async(event) => {
//     //prevent default
//     event.preventDefault();
//     // vider les containers
//     pkmContainer.replaceChildren();
//     firstContainer.replaceChildren();
//     teamContainer.replaceChildren();
//     // recup les données de l'input
//     const searcInput = document.querySelector("#search-pkm");
//     const dataSearch = searcInput.value.toLowerCase();
//     // recup tous les pokemons
//     const pokemons = await getAllPokemons();
//     // filter avec la données de l'input
//     const filteredPokemons = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(dataSearch));
//     console.log(filteredPokemons);
//     // créer les cartes avec les pokemons filtrés
//     for(const pokemon of filteredPokemons) {
//       const pokemonClone = createPokemonArticleWithDetails(pokemon);
//       pkmContainer.appendChild(pokemonClone);
//     }
//     // vider le form
//     searchPokemonForm.reset();
//   });
// }


// VERSION 2:barre de recherche d'un pokemon: version qui affiche la recherche à chaque fois que l'on écrit dans l'input
export function listenInputSearchPokemon() {
  const inputSearchPokemon = document.querySelector("#search-pkm");
  inputSearchPokemon.addEventListener("input", async() => {
    pkmContainer.replaceChildren();
    firstContainer.replaceChildren();
    teamContainer.replaceChildren();
    const dataSearch = inputSearchPokemon.value.toLowerCase();
    // recup les pokemons
    const pokemons = await getAllPokemons();
       // filter avec la données de l'input
    const filteredPokemons = pokemons.filter(pokemon => pokemon.name.toLowerCase().includes(dataSearch));
       //     console.log(filteredPokemons);
    // créer les cartes avec les pokemons filtrés
    for(const pokemon of filteredPokemons) {
      const pokemonClone = createPokemonArticleWithDetails(pokemon);
      pkmContainer.appendChild(pokemonClone);
    }
  });
}