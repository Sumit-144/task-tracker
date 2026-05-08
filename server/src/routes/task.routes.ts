import { Router } from "express";
import { createTaskSchema, editTaskSchema } from '../validations/task.validation.js';
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { validateBody } from "../middlewares/validate.middleware.js";
import { createTask, editTask, deleteTask, getTasks } from "../controllers/task.controller.js";
import { validateQuery } from "../middlewares/validateQuery.middleware.js";
import { cursorPaginationQuerySchema } from "../validations/pagination.validation.js";

const router = Router();

router.get('/:projectId', authMiddleware, validateQuery(cursorPaginationQuerySchema) , getTasks);
router.post("/:projectId", authMiddleware, validateBody(createTaskSchema), createTask);
router.patch("/:taskId", authMiddleware, validateBody(editTaskSchema), editTask);
router.delete("/:taskId", authMiddleware, deleteTask);

export default router;