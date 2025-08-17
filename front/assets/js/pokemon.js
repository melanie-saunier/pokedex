import { addPokemonToTeam, getAllTeams, getOnePokemonWithDetails, getOneTeamById } from "./api.js";
import { errorModal, pkmContainer, pokemonDetailModal } from "./utils.js";

// fonction pour afficher tous les pokemons dans le container pkm
export async function addPokemonsToContainer (pokemonsData) {
  // récupérer les pokemons
  const pokemons = await pokemonsData;

  // on vide le container pour reset
  pkmContainer.replaceChildren();
  // pour chaque pokemon, on crée un clone du template et on l'insère dans le container
  for(const pokemon of pokemons) {  
    const pokemonClone = await createPokemonArticleWithDetails(pokemon);
    // on ajoute le clone au container
    pkmContainer.appendChild(pokemonClone)
  }
};

// fct pour créer la carte d'un pokemon
export  function createPokemonArticleWithDetails(pokemon) {
  // on recup le template
  const pokemonTemplate = document.querySelector("#pokemon-template");
  // on crée un clone
  const pokemonClone = pokemonTemplate.content.cloneNode(true);
  // on ajoute le nom du pokemon
  pokemonClone.querySelector('[slot="name-pokemon"]').textContent = pokemon.name;
  //on recup son img 
  pokemonClone.querySelector('[slot="img-pokemon"]').setAttribute("src", `./assets/img/${pokemon.id}.webp`);
  pokemonClone.querySelector('[slot="img-pokemon"]').setAttribute("alt", pokemon.name);

  // on ecoute le click sur le pokemon et on ouvre une modale
  const pokemonDetailBtn = pokemonClone.querySelector('[slot="display-pokemon-detail"]');
  pokemonDetailBtn.addEventListener("click", async () => {
    pokemonDetailModal.showModal();  
    displayDetailsPokemonOnModal(pokemon.id);

  });

  
  return pokemonClone;
}

// fct pour créer la modale de détails d'un pokemon
async function displayDetailsPokemonOnModal(pokemonId) {
  const pokemonDetail = await getOnePokemonWithDetails(pokemonId);
  pokemonDetailModal.querySelector(".pkm_name").textContent = pokemonDetail.name;
  pokemonDetailModal.querySelector(".pkm_img_modal").setAttribute("src",`./assets/img/${pokemonDetail.id}.webp`);
  pokemonDetailModal.querySelector(".pkm_img_modal").setAttribute("alt", pokemonDetail.name);
  pokemonDetailModal.querySelector("#pkm_hp").setAttribute("value", pokemonDetail.hp);
  pokemonDetailModal.querySelector("#pkm_atk").setAttribute("value", pokemonDetail.atk);
  pokemonDetailModal.querySelector("#pkm_def").setAttribute("value", pokemonDetail.def);
  pokemonDetailModal.querySelector("#pkm_atk-spe").setAttribute("value", pokemonDetail.atk_spe);
  pokemonDetailModal.querySelector("#pkm_def-spe").setAttribute("value", pokemonDetail.def_spe);
  pokemonDetailModal.querySelector("#pkm_speed").setAttribute("value", pokemonDetail.speed);
  pokemonDetailModal.querySelector("#form_add_pkm_team").dataset.idPokemon = pokemonDetail.id;
  
  // on doit insérer dans le select les teams
  // on récup la balise select:
  const selectInput = pokemonDetailModal.querySelector(".select");
  // on le vide
  selectInput.replaceChildren();
  // on récupère les teams:
  const teams = await getAllTeams();
  // on crée un clone du template pour chaque teams
  for(const team of teams) {
    // on recup template + clone
    const templateOption = document.querySelector("#option-template");
    const cloneOption = templateOption.content.cloneNode(true);
    const optionBaliseClone = cloneOption.querySelector("option");
    optionBaliseClone.setAttribute("value", team.id);
    optionBaliseClone.textContent = team.name;

    // on insère le clone
    selectInput.appendChild(cloneOption);
  }
}

// fct pour ecouter la soumission d'ajout d'un pokemon a une team
export function listenSubmitToAddPokemonToTeam() {
  // récupère le from de soumission
  const addPokemonToTeamForm = document.querySelector("#form_add_pkm_team");
  // ecoute sa soumission
  addPokemonToTeamForm.addEventListener("submit", async(event) => {
    event.preventDefault();
    // récupère l'id du pokemon
    const idPokemon = addPokemonToTeamForm.dataset.idPokemon;
    // console.log(idPokemon);
    // récupère l'id de la team selectionnée
    const selectElement = addPokemonToTeamForm.querySelector(".select");
    const idTeam = selectElement.value;
    // console.log(idTeam);
    // si la team a déja 6 pokemons on met une modale d'erreur
      const team = await getOneTeamById(idTeam);
      console.log(team)
      if(team.pokemonsTeam.length === 6) {
        errorModal.querySelector("#error-content").textContent = "Une équipe ne peut pas avoir plus de 6 pokemons !";
        errorModal.showModal()
        return;
      }
      // un pokemon ne peut pas être deux fois dans l'équipe
      const pokemonAlreadyInTeam = team.pokemonsTeam.some(pokemon => pokemon.id == idPokemon);
      if(pokemonAlreadyInTeam) {
        errorModal.querySelector("#error-content").textContent = "Ce pokemon fait déjà partie de l'équipe !";
        errorModal.showModal()
        return;
      }
    // fourni les données à l'api
    await addPokemonToTeam(idTeam, idPokemon);
    // ferme la modale
    pokemonDetailModal.close();
  })  
}