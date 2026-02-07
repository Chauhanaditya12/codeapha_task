import asyncHandler from 'express-async-handler';
import Registration from '../models/Registration.js';
import Event from '../models/Event.js';
import User from '../models/User.js';

// @desc    Register user for an event
// @route   POST /api/registrations/:eventId
// @access  Private
const registerForEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const userId = req.user._id;

  const event = await Event.findById(eventId);

  if (!event) {
    res.status(404);
    throw new Error('Event not found');
  }

  // Check if already registered
  const alreadyRegistered = await Registration.findOne({
    user: userId,
    event: eventId,
  });

  if (alreadyRegistered) {
    res.status(400);
    throw new Error('You have already registered for this event');
  }

  const registration = new Registration({
    user: userId,
    event: eventId,
  });

  const createdRegistration = await registration.save();
  res.status(201).json(createdRegistration);
});

// @desc    Get all registrations for a specific event (admin only)
// @route   GET /api/registrations/event/:eventId
// @access  Private/Admin
const getRegistrationsForEvent = asyncHandler(async (req, res) => {
  const { eventId } = req.params;

  const registrations = await Registration.find({ event: eventId })
    .populate('user', 'name email')
    .populate('event', 'title date');

  res.json(registrations);
});

// @desc    Get all events a user is registered for
// @route   GET /api/registrations/myregistrations
// @access  Private
const getMyRegistrations = asyncHandler(async (req, res) => {
  const registrations = await Registration.find({ user: req.user._id }).populate(
    'event',
    'title date location image'
  );
  res.json(registrations);
});

// @desc    Check if user is registered for an event
// @route   GET /api/registrations/:eventId/status
// @access  Private
const getRegistrationStatus = asyncHandler(async (req, res) => {
  const { eventId } = req.params;
  const userId = req.user._id;

  const registration = await Registration.findOne({
    user: userId,
    event: eventId,
  });

  if (registration) {
    res.json({ registered: true });
  } else {
    res.json({ registered: false });
  }
});

export { registerForEvent, getRegistrationsForEvent, getMyRegistrations, getRegistrationStatus };