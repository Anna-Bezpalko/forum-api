import type { RequestHandler } from "express";
import type { z } from "zod";

type ValidationSchemas = {
  body?: z.ZodType;
  params?: z.ZodType;
  query?: z.ZodType;
};

export function validate(schemas: ValidationSchemas): RequestHandler {
  return (req, res, next) => {
    const errors: Record<string, string[]> = {};

    for (const key of ["body", "params", "query"] as const) {
      const schema = schemas[key];

      if (!schema) {
        continue;
      }

      const result = schema.safeParse(req[key]);

      if (!result.success) {
        errors[key] = result.error.issues.map((issue) => issue.message);
      } else {
        Object.assign(req[key], result.data);
      }
    }

    if (Object.keys(errors).length > 0) {
      const hasBodyError = Boolean(errors.body);

      return res.status(hasBodyError ? 422 : 400).json({
        message: "Validation failed",
        errors,
      });
    }

    next();
  };
}
