import { z } from "zod";

export const createPostSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  content: z.string().trim().min(1, "Content is required"),
  categoryId: z.number().int().positive(),
});

export type CreatePostDto = z.infer<typeof createPostSchema>;
