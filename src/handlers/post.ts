import type { Request, Response } from "express";
import type { CreatePostDto } from "../dto/post.js";
import type { PostService } from "../services/types.js";

export function createPostHandlers(service: PostService) {
  return {
    async getAllPosts(req: Request, res: Response) {
      const { category, take } = req.query;
      const limit = take === undefined ? undefined : Number(take);

      const posts = await service.getPosts(
        typeof category === "string" ? category : undefined,
        limit,
      );

      return res.status(200).json(posts);
    },

    async getPost(req: Request, res: Response) {
      const id = Number(req.params.id);

      const post = await service.getPostById(id);

      if (!post) {
        return res.status(404).json({
          message: "Post not found",
        });
      }

      return res.status(200).json(post);
    },

    async postPost(req: Request<object, object, CreatePostDto>, res: Response) {
      const { title, content, categoryId } = req.body;

      const newPost = {
        title: title.trim(),
        content: content.trim(),
        authorId: res.locals.userId,
        categoryId,
      };

      const post = await service.createPost(newPost);

      return res.status(201).json(post);
    },
  };
}
