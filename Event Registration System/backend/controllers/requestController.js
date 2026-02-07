import asyncHandler from 'express-async-handler';
import EventRequest from '../models/EventRequest.js';

// @desc    Create new event request
// @route   POST /api/requests
// @access  Private
const createEventRequest = asyncHandler(async (req, res) => {
  const { title, description, date, location, expectedAudience } = req.body;

  if (!title || !description || !date || !location || !expectedAudience) {
    res.status(400);
    throw new Error('Please fill all fields');
  }

  const eventRequest = new EventRequest({
    requestedBy: req.user._id,
    title,
    description,
    date,
    location,
    expectedAudience,
  });

  const createdRequest = await eventRequest.save();
  res.status(201).json(createdRequest);
});

// @desc    Get all event requests (for admin)
// @route   GET /api/requests
// @access  Private/Admin
const getAllEventRequests = asyncHandler(async (req, res) => {
  const requests = await EventRequest.find({}).populate('requestedBy', 'name email');
  res.json(requests);
});

// @desc    Get event requests by logged in user
// @route   GET /api/requests/myrequests
// @access  Private
const getMyEventRequests = asyncHandler(async (req, res) => {
  const requests = await EventRequest.find({ requestedBy: req.user._id });
  res.json(requests);
});

// @desc    Update event request status (approve/reject)
// @route   PUT /api/requests/:id/status
// @access  Private/Admin
const updateEventRequestStatus = asyncHandler(async (req, res) => {
  const { status } = req.body; // 'approved' or 'rejected'

  const eventRequest = await EventRequest.findById(req.params.id);

  if (eventRequest) {
    eventRequest.status = status;
    const updatedRequest = await eventRequest.save();
    res.json(updatedRequest);
  } else {
    res.status(404);
    throw new Error('Event request not found');
  }
});

export {
  createEventRequest,
  getAllEventRequests,
  getMyEventRequests,
  updateEventRequestStatus,
};
