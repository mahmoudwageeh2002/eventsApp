import axios from 'axios';

// Create axios instance for general API calls
export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com', // Dummy API for auth
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Create axios instance for events API
export const eventsApiClient = axios.create({
  baseURL: 'https://68fb760294ec960660261f40.mockapi.io',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  config => {
    // In a real app, you'd get the token from AsyncStorage or Redux state
    // For now, we'll handle this in the auth slice
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  response => response,
  error => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      // You could dispatch a logout action here
    }
    return Promise.reject(error);
  },
);

eventsApiClient.interceptors.response.use(
  response => response,
  error => {
    return Promise.reject(error);
  },
);
