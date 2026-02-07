import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

const EventDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isRegistered, setIsRegistered] = useState(false);
  const [registering, setRegistering] = useState(false);
  const [registrationError, setRegistrationError] = useState(null);

  useEffect(() => {
    const fetchEventDetails = async () => {
      try {
        const response = await api.get(`/events/${id}`);
        setEvent(response.data);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEventDetails();
  }, [id]);

  useEffect(() => {
    const checkRegistrationStatus = async () => {
      if (user && event) {
        try {
          const response = await api.get(`/registrations/${event._id}/status`);
          setIsRegistered(response.data.registered);
        } catch (err) {
          console.error('Error checking registration status:', err);
        }
      }
    };
    checkRegistrationStatus();
  }, [user, event]);

  const handleRegister = async () => {
    if (!user) {
      navigate('/login');
      return;
    }
    setRegistering(true);
    setRegistrationError(null);
    try {
      await api.post(`/registrations/${event._id}`);
      setIsRegistered(true);
      alert('Successfully registered for the event!');
    } catch (err) {
      setRegistrationError(err.response?.data?.message || err.message);
    } finally {
      setRegistering(false);
    }
  };

  if (loading || authLoading) return <div className="text-center text-xl mt-8">Loading event details...</div>;
  if (error) return <div className="text-center text-xl mt-8 text-red-500">Error: {error}</div>;
  if (!event) return <div className="text-center text-xl mt-8">Event not found.</div>;

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg overflow-hidden my-8">
      <img src={event.image} alt={event.title} className="w-full h-96 object-cover" />
      <div className="p-6">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">{event.title}</h1>
        <p className="text-gray-600 text-lg mb-4">{event.description}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <p className="text-gray-700 font-semibold">Date & Time:</p>
            <p className="text-gray-800">{formatDate(event.date)}</p>
          </div>
          <div>
            <p className="text-gray-700 font-semibold">Location:</p>
            <p className="text-gray-800">{event.location}</p>
          </div>
          <div>
            <p className="text-gray-700 font-semibold">Capacity:</p>
            <p className="text-gray-800">{event.capacity}</p>
          </div>
          <div>
            <p className="text-gray-700 font-semibold">Category:</p>
            <p className="text-gray-800">{event.category}</p>
          </div>
          <div>
            <p className="text-gray-700 font-semibold">Organizer:</p>
            <p className="text-gray-800">{event.createdBy.name}</p>
          </div>
        </div>

        {registrationError && <div className="text-red-500 mb-4">{registrationError}</div>}

        {user && (
          <div className="mt-6">
            {isRegistered ? (
              <button
                className="bg-gray-500 text-white px-6 py-3 rounded-lg text-lg font-semibold cursor-not-allowed"
                disabled
              >
                Already Registered
              </button>
            ) : (
              <button
                onClick={handleRegister}
                className="bg-green-600 text-white px-6 py-3 rounded-lg text-lg font-semibold hover:bg-green-700 transition-colors duration-200"
                disabled={registering}
              >
                {registering ? 'Registering...' : 'Register for Event'}
              </button>
            )}
          </div>
        )}
        {!user && (
          <p className="mt-6 text-gray-600">
            <Link to="/login" className="text-indigo-600 hover:underline">
              Log in
            </Link>{' '}
            to register for this event.
          </p>
        )}
      </div>
    </div>
  );
};

export default EventDetailsPage;