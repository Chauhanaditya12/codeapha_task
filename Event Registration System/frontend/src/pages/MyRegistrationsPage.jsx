import React, { useEffect, useState } from 'react';
import registrationService from '../services/registrationService';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const MyRegistrationsPage = () => {
  const [registrations, setRegistrations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { user } = useAuth();

  useEffect(() => {
    if (!user) {
      setError('Please log in to view your registrations.');
      setLoading(false);
      return;
    }

    const fetchMyRegistrations = async () => {
      try {
        const data = await registrationService.getMyRegistrations(user.token);
        setRegistrations(data);
      } catch (err) {
        setError('Failed to fetch your registrations.');
      } finally {
        setLoading(false);
      }
    };
    fetchMyRegistrations();
  }, [user]);

  const handleCancelRegistration = async (id) => {
    if (window.confirm('Are you sure you want to cancel this registration?')) {
      try {
        await registrationService.cancelRegistration(id, user.token);
        setRegistrations(registrations.filter((reg) => reg._id !== id));
      } catch (err) {
        setError(err || 'Failed to cancel registration.');
      }
    }
  };

  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <div className="text-center text-red-500 mt-4">{error}</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold text-white mb-6 text-center">My Registrations</h1>
      {registrations.length === 0 ? (
        <p className="text-white text-center">You have no registrations yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {registrations.map((reg) => (
            <div key={reg._id} className="bg-gray-700 p-4 rounded-lg shadow-md flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold text-white">{reg.eventId.title}</h2>
                <p className="text-gray-300">Date: {new Date(reg.eventId.date).toLocaleDateString()}</p>
                <p className="text-gray-300">Location: {reg.eventId.location}</p>
                <p className="text-gray-400">Status: {reg.status}</p>
              </div>
              <button
                onClick={() => handleCancelRegistration(reg._id)}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded"
              >
                Cancel
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRegistrationsPage;
