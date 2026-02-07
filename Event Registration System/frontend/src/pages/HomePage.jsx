import React, { useState, useEffect } from 'react';
import api from '../services/api';
import EventCard from '../components/events/EventCard';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [events, setEvents] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const [allEventsRes, upcomingEventsRes] = await Promise.all([
          api.get('/events'),
          api.get('/events/upcoming'),
        ]);
        setEvents(allEventsRes.data);
        setUpcomingEvents(upcomingEventsRes.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <div className="text-center text-xl mt-8 text-slate-700">Loading events...</div>;
  if (error) return <div className="text-center text-xl mt-8 text-red-600">Error: {error}</div>;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero Section */}
      <section className="bg-indigo-600 text-white py-16 px-4 mb-12 shadow-lg">
        <div className="container mx-auto text-center max-w-4xl">
          <h1 className="text-5xl font-extrabold leading-tight mb-4">
            Discover & Experience Unforgettable Events
          </h1>
          <p className="text-xl font-light opacity-90 mb-8">
            Find everything from tech conferences to music festivals, or host your own.
            Your next great experience is just a click away.
          </p>
          <Link
            to="/host-event"
            className="inline-block bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 px-8 rounded-full text-lg shadow-lg transform hover:scale-105 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-300 focus:ring-offset-2 focus:ring-offset-indigo-600"
          >
            Host Your Event
          </Link>
        </div>
      </section>

      <div className="container mx-auto p-4 max-w-7xl">
        <section className="mb-12">
          <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">Upcoming Events</h2>
          {upcomingEvents.length === 0 ? (
            <p className="text-slate-600 text-center text-lg">No upcoming events found. Be the first to host one!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {upcomingEvents.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="text-4xl font-bold text-slate-900 mb-8 text-center">All Events</h2>
          {events.length === 0 ? (
            <p className="text-slate-600 text-center text-lg">No events found. Start exploring or create your own!</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {events.map((event) => (
                <EventCard key={event._id} event={event} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default HomePage;
