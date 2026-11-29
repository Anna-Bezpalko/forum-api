import { Router } from "express";
import { ROUTES } from "../constants/index.js";
import { createCategorySchema } from "../dto/category.js";
import { idParamsSchema } from "../dto/params.js";
import { createCategoryHandlers } from "../handlers/category.js";
import { validate } from "../middleware/validate.js";
import type { CategoryService } from "../services/category.js";

export function createCategoryRouter(service: CategoryService) {
  const router = Router();

  const { getAllCategories, getCategory, postCategory } =
    createCategoryHandlers(service);

  router.get(ROUTES.categories, getAllCategories);

  router.get(
    `${ROUTES.categories}/:id`,
    validate({ params: idParamsSchema }),
    getCategory,
  );

  router.post(
    ROUTES.categories,
    validate({ body: createCategorySchema }),
    postCategory,
  );
  return router;
}
