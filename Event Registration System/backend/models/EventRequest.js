import mongoose from 'mongoose';

const eventRequestSchema = mongoose.Schema(
  {
    requestedBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    location: {
        type: String,
        required: true,
    },
    expectedAudience: {
        type: Number,
        required: true,
    },
    status: {
      type: String,
      required: true,
      enum: ['pending', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  {
    timestamps: true,
  }
);

const EventRequest = mongoose.model('EventRequest', eventRequestSchema);

export default EventRequest;
