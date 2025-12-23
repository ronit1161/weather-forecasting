import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5000/api', // Hardcoded for now, typically env var
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add a request interceptor to attach user ID if available
api.interceptors.request.use((config) => {
    const userId = localStorage.getItem('weather_dashboard_uid');
    if (userId) {
        config.headers['x-user-id'] = userId;
    }
    return config;
});

export default api;
