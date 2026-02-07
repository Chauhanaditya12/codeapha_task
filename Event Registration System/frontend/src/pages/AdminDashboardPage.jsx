import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboardPage = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();

  const [eventRequests, setEventRequests] = useState([]);
  const [events, setEvents] = useState([]);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [errorRequests, setErrorRequests] = useState(null);
  const [errorEvents, setErrorEvents] = useState(null);
  const [activeTab, setActiveTab] = useState('requests'); // 'requests', 'events'

  const [newEvent, setNewEvent] = useState({
    title: '',
    description: '',
    date: '',
    location: '',
    capacity: '',
    category: 'Other',
    image: '',
  });
  const [editingEventId, setEditingEventId] = useState(null);
  const [eventFormError, setEventFormError] = useState(null);
  const [eventFormLoading, setEventFormLoading] = useState(false);

  useEffect(() => {
    if (!user || !isAdmin) {
      navigate('/');
    }

    fetchEventRequests();
    fetchEvents();
  }, [user, isAdmin, navigate]);

  const fetchEventRequests = async () => {
    try {
      setLoadingRequests(true);
      const response = await api.get('/requests');
      setEventRequests(response.data);
    } catch (err) {
      setErrorRequests(err.message || 'Failed to fetch event requests');
    } finally {
      setLoadingRequests(false);
    }
  };

  const fetchEvents = async () => {
    try {
      setLoadingEvents(true);
      const response = await api.get('/events');
      setEvents(response.data);
    } catch (err) {
      setErrorEvents(err.message || 'Failed to fetch events');
    } finally {
      setLoadingEvents(false);
    }
  };

  const handleRequestStatusChange = async (requestId, status) => {
    try {
      await api.put(`/requests/${requestId}/status`, { status });
      fetchEventRequests(); // Refresh requests
    } catch (err) {
      console.error('Error updating request status:', err);
      alert(err.message || 'Failed to update request status');
    }
  };

  const handleEventFormChange = (e) => {
    setNewEvent({ ...newEvent, [e.target.name]: e.target.value });
  };

  const handleEventFormSubmit = async (e) => {
    e.preventDefault();
    setEventFormLoading(true);
    setEventFormError(null);

    try {
      const eventData = { ...newEvent, capacity: Number(newEvent.capacity) };
      if (editingEventId) {
        await api.put(`/events/${editingEventId}`, eventData);
      } else {
        await api.post('/events', eventData);
      }
      setNewEvent({
        title: '',
        description: '',
        date: '',
        location: '',
        capacity: '',
        category: 'Other',
        image: '',
      });
      setEditingEventId(null);
      fetchEvents(); // Refresh events
    } catch (err) {
      setEventFormError(err.message || 'Failed to save event');
    } finally {
      setEventFormLoading(false);
    }
  };

  const handleEditEvent = (eventToEdit) => {
    setNewEvent({
      title: eventToEdit.title,
      description: eventToEdit.description,
      date: new Date(eventToEdit.date).toISOString().slice(0, 16), // Format for datetime-local
      location: eventToEdit.location,
      capacity: eventToEdit.capacity,
      category: eventToEdit.category,
      image: eventToEdit.image,
    });
    setEditingEventId(eventToEdit._id);
    setActiveTab('events'); // Switch to events tab to show form
  };

  const handleDeleteEvent = async (eventId) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      try {
        await api.delete(`/events/${eventId}`);
        fetchEvents(); // Refresh events
      } catch (err) {
        console.error('Error deleting event:', err);
        alert(err.message || 'Failed to delete event');
      }
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className="bg-slate-50 py-8 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-8 text-center">Admin Dashboard</h1>

        <div className="mb-8 border-b border-slate-200">
          <ul className="flex flex-wrap -mb-px text-base font-medium text-center" role="tablist">
            <li className="mr-2" role="presentation">
              <button
                className={`inline-block p-4 border-b-2 rounded-t-lg ${
                  activeTab === 'requests'
                    ? 'text-indigo-600 border-indigo-600'
                    : 'text-slate-500 hover:text-indigo-600 hover:border-indigo-300'
                } transition-colors duration-200`}
                onClick={() => setActiveTab('requests')}
                type="button"
                role="tab"
              >
                Event Requests
              </button>
            </li>
            <li className="mr-2" role="presentation">
              <button
                className={`inline-block p-4 border-b-2 rounded-t-lg ${
                  activeTab === 'events'
                    ? 'text-indigo-600 border-indigo-600'
                    : 'text-slate-500 hover:text-indigo-600 hover:border-indigo-300'
                } transition-colors duration-200`}
                onClick={() => setActiveTab('events')}
                type="button"
                role="tab"
              >
                Manage Events
              </button>
            </li>
          </ul>
        </div>

        {activeTab === 'requests' && (
          <section className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 mb-8">
            <h2 className="text-3xl font-semibold text-slate-900 mb-6">Pending Event Requests</h2>
            {loadingRequests ? (
              <div className="text-center text-slate-600">Loading requests...</div>
            ) : errorRequests ? (
              <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4">
                {errorRequests}
              </div>
            ) : eventRequests.filter(req => req.status === 'pending').length === 0 ? (
              <p className="text-slate-600 text-lg">No pending event requests.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-slate-200 rounded-lg">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 uppercase text-sm leading-normal">
                      <th className="py-3 px-6 text-left">Title</th>
                      <th className="py-3 px-6 text-left">Requested By</th>
                      <th className="py-3 px-6 text-left">Date</th>
                      <th className="py-3 px-6 text-left">Location</th>
                      <th className="py-3 px-6 text-left">Audience</th>
                      <th className="py-3 px-6 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 text-sm font-light">
                    {eventRequests
                      .filter(req => req.status === 'pending')
                      .map((request) => (
                        <tr key={request._id} className="border-b border-slate-200 hover:bg-slate-50">
                          <td className="py-3 px-6 text-left whitespace-nowrap">{request.title}</td>
                          <td className="py-3 px-6 text-left">{request.requestedBy.name}</td>
                          <td className="py-3 px-6 text-left">{formatDate(request.date)}</td>
                          <td className="py-3 px-6 text-left">{request.location}</td>
                          <td className="py-3 px-6 text-left">{request.expectedAudience}</td>
                          <td className="py-3 px-6 text-center">
                            <button
                              onClick={() => handleRequestStatusChange(request._id, 'approved')}
                              className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-1 px-3 rounded-md text-xs mr-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-white transition-colors duration-200"
                            >
                              Approve
                            </button>
                            <button
                              onClick={() => handleRequestStatusChange(request._id, 'rejected')}
                              className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-white transition-colors duration-200"
                            >
                              Reject
                            </button>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}

        {activeTab === 'events' && (
          <section className="bg-white p-6 rounded-lg shadow-lg border border-slate-200 mb-8">
            <h2 className="text-3xl font-semibold text-slate-900 mb-6">{editingEventId ? 'Edit Event' : 'Create New Event'}</h2>
            {eventFormError && (
              <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4">
                {eventFormError}
              </div>
            )}
            <form onSubmit={handleEventFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div>
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventTitle">Title</label>
                <input
                  type="text"
                  id="eventTitle"
                  name="title"
                  value={newEvent.title}
                  onChange={handleEventFormChange}
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventDate">Date & Time</label>
                <input
                  type="datetime-local"
                  id="eventDate"
                  name="date"
                  value={newEvent.date}
                  onChange={handleEventFormChange}
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventDescription">Description</label>
                <textarea
                  id="eventDescription"
                  name="description"
                  value={newEvent.description}
                  onChange={handleEventFormChange}
                  rows="3"
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventLocation">Location</label>
                <input
                  type="text"
                  id="eventLocation"
                  name="location"
                  value={newEvent.location}
                  onChange={handleEventFormChange}
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventCapacity">Capacity</label>
                <input
                  type="number"
                  id="eventCapacity"
                  name="capacity"
                  value={newEvent.capacity}
                  onChange={handleEventFormChange}
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                />
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventCategory">Category</label>
                <select
                  id="eventCategory"
                  name="category"
                  value={newEvent.category}
                  onChange={handleEventFormChange}
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                >
                  <option value="Tech">Tech</option>
                  <option value="Music">Music</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Hackathon">Hackathon</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 text-sm font-semibold mb-2" htmlFor="eventImage">Image URL</label>
                <input
                  type="url"
                  id="eventImage"
                  name="image"
                  value={newEvent.image}
                  onChange={handleEventFormChange}
                  className="shadow-sm appearance-none border border-slate-300 rounded-md w-full py-2 px-3 text-slate-700 leading-tight focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-opacity-50"
                  required
                />
              </div>
              <div className="md:col-span-2">
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white w-full transition-colors duration-200"
                  disabled={eventFormLoading}
                >
                  {eventFormLoading ? 'Processing...' : (editingEventId ? 'Update Event' : 'Create Event')}
                </button>
              </div>
            </form>

            <h3 className="text-2xl font-semibold text-slate-900 mb-4">All Created Events</h3>
            {loadingEvents ? (
              <div className="text-center text-slate-600">Loading events...</div>
            ) : errorEvents ? (
              <div className="bg-red-50 border border-red-400 text-red-700 px-4 py-3 rounded-md relative mb-4">
                {errorEvents}
              </div>
            ) : events.length === 0 ? (
              <p className="text-slate-600 text-lg">No events created yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="min-w-full bg-white border border-slate-200 rounded-lg">
                  <thead>
                    <tr className="bg-slate-100 text-slate-700 uppercase text-sm leading-normal">
                      <th className="py-3 px-6 text-left">Title</th>
                      <th className="py-3 px-6 text-left">Date</th>
                      <th className="py-3 px-6 text-left">Location</th>
                      <th className="py-3 px-6 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="text-slate-700 text-sm font-light">
                    {events.map((event) => (
                      <tr key={event._id} className="border-b border-slate-200 hover:bg-slate-50">
                        <td className="py-3 px-6 text-left whitespace-nowrap">{event.title}</td>
                        <td className="py-3 px-6 text-left">{formatDate(event.date)}</td>
                        <td className="py-3 px-6 text-left">{event.location}</td>
                        <td className="py-3 px-6 text-center">
                          <button
                            onClick={() => handleEditEvent(event)}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-1 px-3 rounded-md text-xs mr-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-white transition-colors duration-200"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteEvent(event._id)}
                            className="bg-red-600 hover:bg-red-700 text-white font-bold py-1 px-3 rounded-md text-xs focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-white transition-colors duration-200"
                          >
                            Delete
                          </button>
                          {/* Potentially add a button to view registrations for this event */}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default AdminDashboardPage;