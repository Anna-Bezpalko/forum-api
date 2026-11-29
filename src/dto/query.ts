import { z } from "zod";

export const postsQuerySchema = z.object({
  category: z.string().optional(),
  take: z.coerce.number().int().nonnegative().optional(),
});

export type PostsQuery = z.infer<typeof postsQuerySchema>;
