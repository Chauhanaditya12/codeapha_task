import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const eventDate = new Date(event.date).toLocaleDateString();

  return (
    <div className="bg-gray-700 p-4 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
      <h3 className="text-xl font-bold text-white mb-2">{event.title}</h3>
      <p className="text-gray-300 text-sm mb-1">Date: {eventDate}</p>
      <p className="text-gray-300 text-sm mb-2">Location: {event.location}</p>
      <p className="text-gray-400 text-sm mb-4 line-clamp-3">{event.description}</p>
      <Link
        to={`/events/${event._id}`}
        className="inline-block bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded"
      >
        View Details
      </Link>
    </div>
  );
};

export default EventCard;
