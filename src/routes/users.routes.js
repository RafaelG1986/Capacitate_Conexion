import { Router } from 'express';
import { authMiddleware } from '../middlewares/auth.js';
import { requireRole } from '../middlewares/roles.js';
import { listUsers, createUser } from '../controllers/users.controller.js';

const router = Router();

// Todas estas rutas requieren ser admin
router.use(authMiddleware, requireRole('admin'));

router.get('/', listUsers);
router.post('/', createUser);

export default router;
