// types/express.d.ts
import "express";
import type { PaginationQuery, CursorPaginationQuery } from "../validations/pagination.validation";

declare global {
  namespace Express {
    interface Request {
      user?: { id: string };
      validatedQuery?: PaginationQuery | CursorPaginationQuery;
    }
  }
}

export {};