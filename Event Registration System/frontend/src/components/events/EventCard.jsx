import React from 'react';
import { Link } from 'react-router-dom';

const EventCard = ({ event }) => {
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-200 overflow-hidden">
      <img src={event.image} alt={event.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold text-slate-900 mb-2">{event.title}</h3>
        <p className="text-slate-600 text-sm mb-1">{formatDate(event.date)}</p>
        <p className="text-slate-700 text-sm mb-2">{event.location}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {event.category}
          </span>
          {/* Add more tags if available in event object */}
        </div>
        <Link
          to={`/events/${event._id}`}
          className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white transition-colors duration-200"
        >
          View Details
        </Link>
      </div>
    </div>
  );
};

export default EventCard;