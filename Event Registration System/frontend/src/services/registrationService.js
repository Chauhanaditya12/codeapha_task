import axios from 'axios';

const API_URL = 'http://localhost:5000/api/registrations/';

const createRegistration = async (eventId, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.post(API_URL, { eventId }, config);
  return response.data;
};

const getMyRegistrations = async (token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.get(API_URL + 'me', config);
  return response.data;
};

const cancelRegistration = async (id, token) => {
  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
  const response = await axios.delete(API_URL + id, config);
  return response.data;
};

const registrationService = {
  createRegistration,
  getMyRegistrations,
  cancelRegistration,
};

export default registrationService;
