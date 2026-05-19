// routes/auth.routes.ts
import { Router } from "express";
import { validateBody } from "../middlewares/validate.middleware.js";
import { loginSchema } from "../validations/auth.validation.js";
import { login, logout, refresh, register } from "../controllers/auth.controller.js";
import { registerSchema } from "../validations/auth.validation.js";

const authRouter = Router();

authRouter.post("/login", validateBody(loginSchema), login);
authRouter.post(
  "/register",
  validateBody(registerSchema),
  register
);

authRouter.post('/logout', logout);
authRouter.post('/refresh', refresh);

export default authRouter;