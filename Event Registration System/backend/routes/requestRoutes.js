import express from 'express';
const router = express.Router();
import {
  createEventRequest,
  getAllEventRequests,
  getMyEventRequests,
  updateEventRequestStatus,
} from '../controllers/requestController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

router.route('/')
  .post(protect, createEventRequest)
  .get(protect, admin, getAllEventRequests); // Admin gets all requests

router.route('/myrequests').get(protect, getMyEventRequests); // User gets their own requests

router.route('/:id/status').put(protect, admin, updateEventRequestStatus); // Admin approves/rejects

export default router;
