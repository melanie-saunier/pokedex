// fonctionnalités pour comparer deux pokemons
// ---------BONUS-----------------------

import { getAllPokemons, getAllTeams, getOnePokemonWithDetails } from "./api.js";
import { firstContainer, pkmContainer } from "./utils.js";

// afficher le form de comparaison:
export function listenClickComparePkm () {
  // quand on click sur le btn nav de comparaison
  const comparePkmButtonNav = document.querySelector("#nav-item-compare-pkm");
  // ajout le contenu au container first: form select options
  comparePkmButtonNav.addEventListener("click", async() => {
    // on recupe le template et on le clone
    const formCompareTemplate = document.querySelector("#compare-form-template");
    const formCompareClone = formCompareTemplate.content.cloneNode(true);
    
    // on récup tous les noms des pokemons et on les insère dans les deux selects
    const pokemons = await getAllPokemons();
    // console.log(pokemons)
    const firstSelectElement = formCompareClone.querySelector("#pokemon-one");
    const secondSelectElement = formCompareClone.querySelector("#pokemon-two");
    
    // pour chaque pokemon on insère un clone du template option dans les 
    // on insère le clone dans la div first container selects
    for(const pokemon of pokemons) {
      const optionTemplate = document.querySelector("#option-template");
      // select1
      const optionClone = optionTemplate.content.cloneNode(true);
      optionClone.querySelector("option").setAttribute("value", pokemon.id);
      optionClone.querySelector("option").textContent = pokemon.name;
      firstSelectElement.appendChild(optionClone);

      // select 2
      const optionClone2 = optionTemplate.content.cloneNode(true);
      optionClone2.querySelector("option").setAttribute("value", pokemon.id);
      optionClone2.querySelector("option").textContent = pokemon.name;
      secondSelectElement.appendChild(optionClone2);
    }
    // recup le form
  const formComparePkm = formCompareClone.querySelector("#form-compare-pkm");
  // console.log(formComparePkm)
  // ecouter sa soumission
  formComparePkm.addEventListener("submit", async(event) => {
    event.preventDefault();
    // recup les données du fomulaire (id des pokemons)
    const idPkmOne = formComparePkm.querySelector("#pokemon-one").value;
    const idPkTwo = formComparePkm.querySelector("#pokemon-two").value;
    // console.log(idPkmOne);
    // console.log(idPkTwo);
    // vider le container pkm
    pkmContainer.replaceChildren();
    // créer les deux cards à comparée
    const cloneCardOne = await createCloneCardPkm(idPkmOne);
    const cloneCardTwo = await createCloneCardPkm(idPkTwo);
    // afficher les deux cards dans le containers pkm
    pkmContainer.appendChild(cloneCardOne);
    pkmContainer.appendChild(cloneCardTwo);

  });
    firstContainer.appendChild(formCompareClone);
  })
  
}

// générer le clone d'une card de pokemon
async function createCloneCardPkm(id) {
  // recup en fetch des 2 pokemons
  const pokemon = await getOnePokemonWithDetails(id);
  // afficher un template de chaque pokemons avec caractéristiques dans le containers pokemon
  // recup le template de la card
  const templatePkmCard = document.querySelector("#template-details-pokemon");
  // pour pkoneOne on  fait un clone:
  const clonePkmCard = templatePkmCard.content.cloneNode(true);
    clonePkmCard.querySelector(".pkm_name").textContent = pokemon.name;
    clonePkmCard.querySelector(".pkm_img_card").setAttribute("src",`./assets/img/${pokemon.id}.webp`);
    clonePkmCard.querySelector(".pkm_img_card").setAttribute("alt", pokemon.name);
    clonePkmCard.querySelector("#pokemon_hp").setAttribute("value", pokemon.hp);
    clonePkmCard.querySelector("#pokemon_atk").setAttribute("value", pokemon.atk);
    clonePkmCard.querySelector("#pokemon_def").setAttribute("value", pokemon.def);
    clonePkmCard.querySelector("#pokemon_atkspe").setAttribute("value", pokemon.atk_spe);
    clonePkmCard.querySelector("#pokemon_defspe").setAttribute("value", pokemon.def_spe);
    clonePkmCard.querySelector("#pokemon_speed").setAttribute("value", pokemon.speed);

    return clonePkmCard;

}