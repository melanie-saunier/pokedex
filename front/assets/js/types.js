import { getAllTypes, getOneTypeById } from "./api.js";
import { createPokemonArticleWithDetails } from "./pokemon.js";
import { firstContainer, pkmContainer } from "./utils.js";

// quand on clique sur le bouton Types on veut afficher tous les types de pokemons
export function listenClickTypesPage() {
  // recup le btn types:
  const buttonTypes = document.querySelector("#nav-item-type");
  buttonTypes.addEventListener("click", async() => {
    // console.log("clique!");
    // on recup les types
    const types = await getAllTypes();

    // pour chaque type on affiche un bouton
    for(const type of types) {
      createButtonTypes(type)
    }
  });
}
// creation du btn d'une team et affichage des pokemons liés au type quand on clique
function createButtonTypes(type) {
  // recup le template
  const typeTemplate = document.querySelector("#type-template");
  // clone
  const typeClone = typeTemplate.content.cloneNode(true);
  // ajoute la couleur et name
  typeClone.querySelector('[slot="type"]').textContent = type.name;
  typeClone.querySelector('[slot="type"]').setAttribute("style",`background-color: ${type.color}`);

  // On écoute le click sur le bouton et on affiche les pokemons associés à ce type
  const buttonOneType = typeClone.querySelector('[slot="type"]');
  // on écoute son click
  buttonOneType.addEventListener("click", async() => {
    // console.log(`on clique sur le type ${type.name}`);
    // on récupère les pokemons qui ont ce type:
    const typeWithPokemons = await getOneTypeById(type.id);
    
    // on reset le container de pkm
    pkmContainer.replaceChildren();
    
    // on ajoute un titre avec le type de pokemon selectionnés
    const typeTitle = document.createElement("h2");
    typeTitle.textContent = `Type : ${type.name}`;
    typeTitle.classList.add("column");
    typeTitle.classList.add("is-full");
    typeTitle.classList.add("title_center");

    pkmContainer.appendChild(typeTitle);
    // affiché chaque pokemon qui ont ce type:
    for(const pokemon of typeWithPokemons.pokemonsType) {
      const pokemonClone = createPokemonArticleWithDetails(pokemon);
      pkmContainer.appendChild(pokemonClone);
    }
  });
  // ajoute au container
  firstContainer.appendChild(typeClone);
}