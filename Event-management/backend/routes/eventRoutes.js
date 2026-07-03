import { Router } from 'express';
import {
  getEvents,
  getAllEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
  getFeaturedEvents,
  getCategories,
} from '../controllers/eventController.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/featured', getFeaturedEvents);
router.get('/categories', getCategories);
router.get('/', getEvents);
router.get('/admin/all', authMiddleware, getAllEvents);
router.get('/:id', getEventById);
router.post('/', authMiddleware, createEvent);
router.put('/:id', authMiddleware, updateEvent);
router.delete('/:id', authMiddleware, deleteEvent);

export default router;
