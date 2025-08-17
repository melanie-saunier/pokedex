import { z } from "zod";

// schema de validation des données d'ajout d'une team
export const teamSchema = z.object({
  // name et description doit être une string non vide, avec min 1 caract
  name: z.string().trim().min(1),
  // descritpion n'est pas obligatoire
  description: z.string().trim().optional(),
});

export const editTeamSchema = teamSchema.partial();

export const teamPokemonSchema = z.object({
  idTeam: z.coerce.number().int().positive(),
  idPokemon: z.coerce.number().int().positive(),
});