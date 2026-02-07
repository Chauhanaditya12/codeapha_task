import express from 'express';
const router = express.Router();
import {
  registerForEvent,
  getRegistrationsForEvent,
  getMyRegistrations,
  getRegistrationStatus,
} from '../controllers/registrationController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

// User gets their own registrations - MUST COME BEFORE /:eventId
router.route('/myregistrations').get(protect, getMyRegistrations);

// Admin gets all registrations for a specific event
router.route('/event/:eventId').get(protect, admin, getRegistrationsForEvent);

// User registers for an event, and checks registration status
router.route('/:eventId')
  .post(protect, registerForEvent)
  .get(protect, getRegistrationStatus); // Check if user is registered for a specific event

export default router;