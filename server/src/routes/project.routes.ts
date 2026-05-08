import { Router } from 'express';
import { getProjects, createProject, getProjectById, editProject, deleteProject } from '../controllers/project.controller.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';
import { createProjectSchema, editProjectSchema } from '../validations/project.validation.js';
import { validateBody } from '../middlewares/validate.middleware.js';
import { validateQuery } from '../middlewares/validateQuery.middleware.js';
import { paginationQuerySchema } from '../validations/pagination.validation.js';

const router = Router();

router.get('/', authMiddleware, validateQuery(paginationQuerySchema), getProjects);
router.post('/', authMiddleware, validateBody(createProjectSchema), createProject);
router.get('/:id', authMiddleware, getProjectById);
router.put('/:id', authMiddleware, validateBody(editProjectSchema), editProject);
router.delete('/:id', authMiddleware, deleteProject);


export default router;