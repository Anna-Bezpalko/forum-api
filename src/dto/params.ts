import { z } from "zod";

export const idParamsSchema = z.object({
  id: z.string().regex(/^[1-9]\d*$/, "Invalid id"),
});

export type IdParams = z.infer<typeof idParamsSchema>;
