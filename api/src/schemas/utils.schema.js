import { z } from "zod";

// schema validation d'un id
export const idSchema = z.object({
  id: z.coerce.number().int().positive(), 
});