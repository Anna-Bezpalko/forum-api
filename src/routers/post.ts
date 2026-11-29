import { Router } from "express";
import { ROUTES } from "../constants/index.js";
import { idParamsSchema } from "../dto/params.js";
import { createPostSchema } from "../dto/post.js";
import { postsQuerySchema } from "../dto/query.js";
import { createPostHandlers } from "../handlers/post.js";
import { createRequireAuth } from "../middleware/requireAuth.js";
import { validate } from "../middleware/validate.js";
import type { PostService } from "../services/types.js";
import type { JwtService } from "../utils/jwt.js";

export function createPostRouter(service: PostService, jwtService: JwtService) {
  const router = Router();
  const requireAuth = createRequireAuth(jwtService);

  const { getAllPosts, getPost, postPost } = createPostHandlers(service);

  router.get(ROUTES.posts, validate({ query: postsQuerySchema }), getAllPosts);

  router.get(
    `${ROUTES.posts}/:id`,
    validate({ params: idParamsSchema }),
    getPost,
  );

  router.post(
    ROUTES.posts,
    requireAuth,
    validate({ body: createPostSchema }),
    postPost,
  );
  return router;
}
