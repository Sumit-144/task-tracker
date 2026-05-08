import { type RequestHandler } from "express";
import { z, type ZodType } from "zod";

export const validateBody = <Schema extends ZodType>(
  schema: Schema
): RequestHandler<any, any, z.infer<Schema>, any> => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Validation failed",
        issues: result.error.flatten().fieldErrors,
      });
    }

    req.body = result.data;
    next();
  };
};