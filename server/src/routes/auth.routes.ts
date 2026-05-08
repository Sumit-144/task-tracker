// routes/auth.routes.ts
import { Router } from "express";
import { validateBody } from "../middlewares/validate.middleware.js";
import { loginSchema } from "../validations/auth.validation.js";
import { login, register } from "../controllers/auth.controller.js";
import { registerSchema } from "../validations/auth.validation.js";

const authRouter = Router();
authRouter.post("/login-test", (req, res) => {
  res.json({ message: "test works" });
});
authRouter.post("/login", validateBody(loginSchema), login);
authRouter.post(
  "/register",
  validateBody(registerSchema),
  register
);

export default authRouter;