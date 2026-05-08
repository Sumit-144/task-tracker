// middlewares/validateQuery.middleware.ts
import { type RequestHandler } from "express";
import { z, type ZodType } from "zod";

export const validateQuery = <Schema extends ZodType>(
  schema: Schema
): RequestHandler => {
  return (req, res, next) => {
    const result = schema.safeParse(req.query);

    if (!result.success) {
      return res.status(400).json({
        error: "Query validation failed",
        issues: result.error.flatten().fieldErrors,
      });
    }

    req.validatedQuery = result.data;
    next();
  };
};