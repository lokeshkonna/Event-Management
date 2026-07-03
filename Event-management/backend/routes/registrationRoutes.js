import { Router } from 'express';
import {
  registerForEvent,
  getRegistrations,
  deleteRegistration,
  exportRegistrations,
} from '../controllers/registrationController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.post('/register', registerForEvent);
router.get('/', authMiddleware, getRegistrations);
router.get('/export', authMiddleware, exportRegistrations);
router.delete('/:id', authMiddleware, deleteRegistration);

export default router;
