// fichier pour récupèrer les données avec l'api

import { apiUrl } from "./config.js";
import { errorModal } from "./utils.js";

// fonction pour récupérer tous les pokemons
export async function getAllPokemons () {
  try {
    const httpResponse = await fetch(`${apiUrl}/pokemons`);

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur dans la requête vers l'API. Réessayez plus tard.");
    }
    const pokemons = await httpResponse.json();
    // console.log(pokemons);
    // On retourne nos pokemons
    return pokemons;

  } catch (error) {
    console.error(error);
    return null;
  }
}
// fonction pour récup 1 pokemon
export async function getOnePokemonWithDetails(id) {
  try {
    const httpResponse = await fetch(`${apiUrl}/pokemons/${id}`);

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur dans la requête vers l'API. Réessayez plus tard.");
    }
    const pokemon = await httpResponse.json();
 
    return pokemon;

  } catch (error) {
    console.error(error);
    return null;
  }
}
// fonction pour récupérer tous les types
export async function getAllTypes() {
  try {
    const httpResponse = await fetch(`${apiUrl}/types`);

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur dans la requête vers l'API. Réessayez plus tard.");
    }
  
    const types = await httpResponse.json();
    return types;

  } catch (error) {
    console.error(error);
    return null;
  }
}

// fonction qui recup un type avec ses pokemons associés
export async function getOneTypeById(id) {
  try {
    const httpResponse = await fetch(`${apiUrl}/types/${id}`);

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur dans la requête vers l'API. Réessayez plus tard.");
    }
  
    const type = await httpResponse.json();
    return type;

  } catch (error) {
    console.error(error);
    return null;
  }
}

//fonction qui recup toutes les teams avec leurs pokemons associés
export async function getAllTeams() {
  try {
    const httpResponse = await fetch(`${apiUrl}/teams`);

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur dans la requête vers l'API. Réessayez plus tard.");
    }
  
    const teams = await httpResponse.json();
    return teams;

  } catch (error) {
    console.error(error);
    return null;
  }
}
// fct qui recup une team par son id avec ces pokemons associés
export async function getOneTeamById(id) {
  try {
    const httpResponse = await fetch(`${apiUrl}/teams/${id}`);

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur dans la requête vers l'API. Réessayez plus tard.");
    }
  
    const team = await httpResponse.json();
    return team;

  } catch (error) {
    console.error(error);
    return null;
  }
}
// fct pour ajouter une team
export async function createTeam(formData) {
  try {
    
    const httpResponse = await fetch(`${apiUrl}/teams`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur lors de l'envoi de vos données. Réessayez plus tard");
    }

    const data = await httpResponse.json();
    return data;
    
  } catch (error) {
    console.error(error);
    return;
  }
}
// fonction pour modifier une team
export async function editTeam(formData, idTeam) {
  try {
    
    const httpResponse = await fetch(`${apiUrl}/teams/${idTeam}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur lors de l'envoi de vos données. Réessayez plus tard");
    }

    const data = await httpResponse.json();
    return data;
    
  } catch (error) {
    console.error(error);
    return;
  }
}
// fct supprimer une team
export async function deleteTeam(idTeam) {
  try {
    
    const httpResponse = await fetch(`${apiUrl}/teams/${idTeam}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur lors de l'envoi de vos données. Réessayez plus tard");
    }

    const data = { success: true };
    return data;
    
  } catch (error) {
    console.error(error);
    return;
  }
}

export async function deleteAssociationPokemonTeam(idTeam, idPokemon) {
  try {
    const httpResponse = await fetch(`${apiUrl}/teams/${idTeam}/pokemons/${idPokemon}`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
    });

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur lors de l'envoi de vos données. Réessayez plus tard");
    }

    const data = { success: true };
    return data;
    
  } catch (error) {
    console.error(error);
    return;
  }
}
// fct fetch pour ajouter un pokemon à une team
export async function addPokemonToTeam(idTeam, idPokemon) {
  try {
    const httpResponse = await fetch(`${apiUrl}/teams/${idTeam}/pokemons/${idPokemon}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
    });

    if (!httpResponse.ok) {
      errorModal.showModal();
      throw new Error("Erreur lors de l'envoi de vos données. Réessayez plus tard");
    }

    const data = { success: true };
    return data;
    
  } catch (error) {
    console.error(error);
    return;
  }
}