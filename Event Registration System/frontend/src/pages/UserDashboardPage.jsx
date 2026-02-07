import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const UserDashboardPage = () => {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [myRegistrations, setMyRegistrations] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loadingRegistrations, setLoadingRegistrations] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [errorRegistrations, setErrorRegistrations] = useState(null);
  const [errorRequests, setErrorRequests] = useState(null);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/login');
      return;
    }
    if (user) {
      fetchMyRegistrations();
      fetchMyRequests();
    }
  }, [user, authLoading, navigate]);

  const fetchMyRegistrations = async () => {
    try {
      setLoadingRegistrations(true);
      const response = await api.get('/registrations/myregistrations');
      setMyRegistrations(response.data);
    } catch (err) {
      setErrorRegistrations(err.response?.data?.message || err.message);
    } finally {
      setLoadingRegistrations(false);
    }
  };

  const fetchMyRequests = async () => {
    try {
      setLoadingRequests(true);
      const response = await api.get('/requests/myrequests');
      setMyRequests(response.data);
    } catch (err) {
      setErrorRequests(err.response?.data?.message || err.message);
    } finally {
      setLoadingRequests(false);
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  if (authLoading) return <div className="text-center text-xl mt-8">Loading profile...</div>;
  if (!user) return null; // Should be redirected by PrivateRoute

  return (
    <div className="py-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Welcome, {user.name}!</h1>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Your Profile</h2>
        <div className="bg-white p-6 rounded-lg shadow-md">
          <p className="text-lg mb-2"><strong>Name:</strong> {user.name}</p>
          <p className="text-lg mb-2"><strong>Email:</strong> {user.email}</p>
          <p className="text-lg"><strong>Role:</strong> {user.role}</p>
        </div>
      </section>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Your Registered Events</h2>
        {loadingRegistrations ? (
          <div>Loading registrations...</div>
        ) : errorRegistrations ? (
          <div className="text-red-500">{errorRegistrations}</div>
        ) : myRegistrations.length === 0 ? (
          <p className="text-gray-600">You haven't registered for any events yet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {myRegistrations.map((registration) => (
              <div key={registration._id} className="bg-white rounded-lg shadow-md overflow-hidden">
                <img src={registration.event?.image || 'https://via.placeholder.com/150'} alt={registration.event?.title || 'Event Image'} className="w-full h-48 object-cover" />
                <div className="p-4">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{registration.event.title}</h3>
                  <p className="text-gray-600 text-sm mb-1">{formatDate(registration.event.date)}</p>
                  <p className="text-gray-700 text-sm mb-2">{registration.event.location}</p>
                  <Link
                    to={`/events/${registration.event._id}`}
                    className="inline-block bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors duration-200"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <h2 className="text-3xl font-semibold text-gray-800 mb-6">Your Event Hosting Requests</h2>
        {loadingRequests ? (
          <div>Loading requests...</div>
        ) : errorRequests ? (
          <div className="text-red-500">{errorRequests}</div>
        ) : myRequests.length === 0 ? (
          <p className="text-gray-600">You haven't submitted any event hosting requests yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full bg-white border border-gray-200">
              <thead>
                <tr className="bg-gray-100 text-gray-600 uppercase text-sm leading-normal">
                  <th className="py-3 px-6 text-left">Title</th>
                  <th className="py-3 px-6 text-left">Proposed Date</th>
                  <th className="py-3 px-6 text-left">Location</th>
                  <th className="py-3 px-6 text-left">Status</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 text-sm font-light">
                {myRequests.map((request) => (
                  <tr key={request._id} className="border-b border-gray-200 hover:bg-gray-100">
                    <td className="py-3 px-6 text-left whitespace-nowrap">{request.title}</td>
                    <td className="py-3 px-6 text-left">{formatDate(request.date)}</td>
                    <td className="py-3 px-6 text-left">{request.location}</td>
                    <td className="py-3 px-6 text-left">
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-semibold ${
                          request.status === 'pending'
                            ? 'bg-yellow-100 text-yellow-800'
                            : request.status === 'approved'
                            ? 'bg-green-100 text-green-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default UserDashboardPage;
