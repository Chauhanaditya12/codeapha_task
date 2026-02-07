import React, { useState, useEffect } from 'react';
import api from '../services/api';
import EventCard from '../components/events/EventCard';

const UpcomingEventsPage = () => {
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUpcomingEvents = async () => {
      try {
        const response = await api.get('/events/upcoming');
        setUpcomingEvents(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUpcomingEvents();
  }, []);

  if (loading) return <div className="text-center text-xl mt-8">Loading upcoming events...</div>;
  if (error) return <div className="text-center text-xl mt-8 text-red-500">Error: {error}</div>;

  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Upcoming Events</h1>

      {upcomingEvents.length === 0 ? (
        <p className="text-gray-600 text-center text-lg">No upcoming events found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {upcomingEvents.map((event) => (
            <EventCard key={event._id} event={event} />
          ))}
        </div>
      )}
    </div>
  );
};

export default UpcomingEventsPage;
