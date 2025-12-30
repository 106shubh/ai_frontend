import axios from 'axios';

// Create an instance of axios with the base URL
const api = axios.create({
  baseURL: "https://aibackend-production-e0f8.up.railway.app"
});

export default api;