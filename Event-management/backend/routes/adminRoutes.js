import { Router } from 'express';
import { login, getDashboard } from '../controllers/adminController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/login', login);
router.get('/dashboard', authMiddleware, getDashboard);

export default router;
