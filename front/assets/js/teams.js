// fct pour afficher les teams

import { createTeam, deleteAssociationPokemonTeam, deleteTeam, editTeam, getAllTeams, getOnePokemonWithDetails, getOneTeamById } from "./api.js";
import { showToast } from "./toast.js";

import { addTeamModal, deletePokemonModal, deleteTeamModal, detailsTeamModal, editTeamModal, errorModal, firstContainer, pkmContainer, teamContainer } from "./utils.js";
// fct qui ecoute le click sur le btn Teams
export function listenClickTeamsPage() {
  // quand on clique sur le btn equipe
    // recup le btn equipe
  const teamsBtn = document.querySelector("#nav-item-team");
  teamsBtn.addEventListener("click", async() => {

    await renderAllTeams();
  });
}
// fonction pour fournir toutes les teams:
async function renderAllTeams() {
  // vide les containers
  pkmContainer.replaceChildren();
  firstContainer.replaceChildren();
  teamContainer.replaceChildren();
  // on récupère les teams avec leurs pokemons associés
  const teams = await getAllTeams();
  // on affiche pour chaque equipe un clone du template team
  for(const team of teams) {
    const teamClone = createSectionTeam(team);
    // on ajoute le clone au container team
    teamContainer.appendChild(teamClone);
  }
}
// fct pour créer l'élement representant une team
function createSectionTeam(team) {
  // on recup le template
  const teamTemplate = document.querySelector("#team-general-template");
  // on le clone
  const teamClone = teamTemplate.content.cloneNode(true);
  // on dynamise le clone avec les infos de la team
  teamClone.querySelector('[slot="team-title"]').textContent = team.name;
  teamClone.querySelector('[slot="team-description"]').textContent = team.description;

  // pour chaque pokemon de la team on affiche leur images
  for (const pokemon of team.pokemonsTeam) {
    // on recup le container de figure
    const figureContainer = teamClone.querySelector(".imgContainer");
    // on recup le template figure
    const figureTemplate = teamClone.querySelector("#figure-template");
    // on le clone
    const figureClone = figureTemplate.content.cloneNode(true);
    figureClone.querySelector('[slot="img-pokemon-team"]').setAttribute("src", `./assets/img/${pokemon.id}.webp`);
    figureClone.querySelector('[slot="img-pokemon-team"]').setAttribute("alt", pokemon.name);
    // on insere le clone
    figureContainer.appendChild(figureClone);
  }
  // on récupère le bouton administrer et on écoute son click
  const btnDetailsTeam = teamClone.querySelector('[slot="btn-details-team"]');
  btnDetailsTeam.addEventListener("click", async() => {
    // on affiche la modale
    detailsTeamModal.showModal();

    // on ajout l'id de la team en dataset sur la modale
    detailsTeamModal.dataset.idTeam = team.id;
    await createModalDetailTeamInModal(team.id);
  });

  return teamClone;
}


// fct pour voir la modale de création d'une équipe
export function listenClickAddTeamPage() {
  // on ecoute le click sur le bouton 
  const addTeamBtn = document.querySelector("#nav-item-add-team");
  addTeamBtn.addEventListener("click", () => {
    addTeamModal.showModal();
  });
}

// fct pour gérer la soumission du formulaire d'ajout d'une team
export function listenToSubmitOnAddTeamForm() {
  // on récup le form dans la modal d'ajout
  const addTeamForm = document.querySelector("#add_team_modal form");
  // on ecoute sa soumission
  addTeamForm.addEventListener("submit", async(event) => {
    // inhibe le rechargement par défaut
    event.preventDefault();
    // console.log("on ajoute une team");
    // on récup les infos du formulaire
    let formData = Object.fromEntries(new FormData(addTeamForm));
    // console.log(formData);
    // si le name de la team est déjà utiliser on met une modale d'erreur
    const teams = await getAllTeams();
    const nameAlreadyUse = teams.some(team => team.name == formData.name);
    if(nameAlreadyUse) {
      errorModal.querySelector("#error-content").textContent = "Cette équipe existe déjà !!";
      errorModal.showModal()
      return;
    }
    // on fait la creation en bdd
    const teamcreate = await createTeam(formData);
    if(teamcreate) {
      showToast();
    }
    // console.log(teamcreate);
    // afficher les teams à jour
    await renderAllTeams();
    
    // on ferme la modale
    addTeamModal.close();
    //on reset le form
    addTeamForm.reset();
  });
}

//afficher les caractéristiques des pokemons d'une team dans une modal
async function createModalDetailTeamInModal(teamId) {
  // recup la balise où on insère le tableau
  const arrayContainer = document.querySelector("#tbody_team");
  // on reset le container
  arrayContainer.replaceChildren();
  // on récup la team et ces pokemons:
  const team = await getOneTeamById(teamId);

  // console.log(team);
  // pour chaque pokemon de la team on affiche ces caractéristiques
  for (const pokemon of team.pokemonsTeam) {
    //je récupère le template , je le clone, je l'insère dans le tableau
    const arrayTeamTemplate = document.querySelector("#details-team-template");
    const arrayTeamClone = arrayTeamTemplate.content.cloneNode(true);
    // je récupère les infos du pokemon avec son type en bdd:
    const pokemonDetail = await getOnePokemonWithDetails(pokemon.id);
    // j'ajoute les infos au clone
    arrayTeamClone.querySelector('[slot="pokemon-name"]').textContent = pokemonDetail.name;
    arrayTeamClone.querySelector('[slot="pokemon-hp"]').textContent = pokemonDetail.hp;
    arrayTeamClone.querySelector('[slot="pokemon-atk"]').textContent = pokemonDetail.atk;
    arrayTeamClone.querySelector('[slot="pokemon-def"]').textContent = pokemonDetail.def;
    arrayTeamClone.querySelector('[slot="pokemon-atk_spe"]').textContent = pokemonDetail.atk_spe;
    arrayTeamClone.querySelector('[slot="pokemon-def_spe"]').textContent = pokemonDetail.def_spe;
    arrayTeamClone.querySelector('[slot="pokemon-speed"]').textContent = pokemonDetail.speed;
    for(const type of pokemonDetail.types) {
      arrayTeamClone.querySelector('[slot="pokemon-types"]').textContent = type.name;
    }
    
    // on récupère la poubelle pour supprimer un pokemon:
    const deletePokemonIcon = arrayTeamClone.querySelector(".fa-trash");
    deletePokemonIcon.addEventListener("click", () => {
      detailsTeamModal.close();
      // ajout du nom du pokemon à supprimer dans la modale:
      deletePokemonModal.querySelector(".modal-card-title").textContent = `Voules supprimer ${pokemonDetail.name} ?`;
      deletePokemonModal.showModal();
      deletePokemonModal.dataset.idPokemon = pokemon.id;
      deletePokemonModal.dataset.idTeam = team.id;
    });
  
    arrayContainer.appendChild(arrayTeamClone);
  }

  // on récup le crayon pour l'édition d'une team
  const editeTeamIcon = detailsTeamModal.querySelector(".fa-pencil");
  editeTeamIcon.addEventListener("click", () => {
    // on enlève la modale de détails
    detailsTeamModal.close();
    // on affiche la modal pour éditer une team 
    editTeamModal.showModal();
    // on recup l'id de la team à modifier et on lajoute à la modal;
    editTeamModal.dataset.id = team.id;
  });
  // on recup la poubelle de supression d'une team
  const deleteTeamIcon = detailsTeamModal.querySelector("header .fa-trash");
  deleteTeamIcon.addEventListener("click", () => {
    // on enlève la modale de détails
    detailsTeamModal.close();
    deleteTeamModal.showModal();
    deleteTeamModal.dataset.id = team.id;

  });
}

// fct modifier une team
export function listenToSubmitOnEditTeam() {
  // on récupère le formulaire de modif d'une team
  const editTeamForm = document.querySelector("#edit_team_modal form");
  // on ecoute sa soumission
  editTeamForm.addEventListener("submit", async(event) => {
    event.preventDefault();
    // on récupère l'id de la team dans les dataset de la modal
    const teamId = editTeamModal.dataset.id;
    console.log(` id de la team: ${teamId}`);
    // on récupère les infos du formulaire
    const teamData = Object.fromEntries(new FormData(editTeamForm));
    console.log(teamData)
    if(teamData.name === "") {
      delete teamData.name;
    }
    if(teamData.description === "") {
      delete teamData.description;
    }
    // on utilise la fct editTeam 
    await editTeam(teamData, teamId);
    // on met à jour l'affichage des teams
    await renderAllTeams();
    // on ferme la modale
    editTeamModal.close();
    // on vide le formulaire 
    editTeamForm.reset();
  })
}
// fct pour supprimer une team
export function listenToSubmitOnDeleteTeam() {
  const deleteTeamForm = document.querySelector("#delete-team-modal form");
  deleteTeamForm.addEventListener("submit", async(event) => {
    event.preventDefault();
    const teamId = deleteTeamModal.dataset.id;
    // console.log(teamId);
    await deleteTeam(teamId);
    // on met à jour l'affichage des teams
    await renderAllTeams();
    // on ferme la modale
    deleteTeamModal.close();
  });
}
// fonction pour soumettre la supression d'un pokemon d'une team
export function listenToSubmitDeletePokemonToTeam () {
  const deletePokemonForm = document.querySelector("#delete-pokemon-modal form");

  deletePokemonForm.addEventListener("submit", async(event) => {
    event.preventDefault();
    const pokemonId = deletePokemonModal.dataset.idPokemon;
    const teamId = deletePokemonModal.dataset.idTeam;
    // console.log(pokemonId);
    // console.log(teamId);
    await deleteAssociationPokemonTeam(teamId, pokemonId);
    // on met à jour l'affichage des teams
    await renderAllTeams();
    // on ferme la modale
    deletePokemonModal.close();

  });
}