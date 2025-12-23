import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { v4 as uuidv4 } from 'uuid'; // Need to install uuid if not present, or use simple random string

// Fallback random ID generator if uuid not available
const generateId = () => Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);

const WeatherContext = createContext();

export const useWeather = () => useContext(WeatherContext);

export const WeatherProvider = ({ children }) => {
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [preferences, setPreferences] = useState({ unit: 'metric', theme: 'light' });

    // Initialize User
    useEffect(() => {
        let uid = localStorage.getItem('weather_dashboard_uid');
        if (!uid) {
            uid = generateId();
            localStorage.setItem('weather_dashboard_uid', uid);
        }
        fetchPreferences();
    }, []);

    const fetchPreferences = async () => {
        try {
            const res = await api.get('/preferences');
            if (res.data.success) {
                setPreferences(res.data.data);
                // Apply theme immediately
                if (res.data.data.theme === 'dark') {
                    document.documentElement.classList.add('dark');
                } else {
                    document.documentElement.classList.remove('dark');
                }
            }
        } catch (err) {
            console.error('Failed to fetch preferences', err);
        }
    };

    const updatePreference = async (newPrefs) => {
        try {
            // Optimistic update
            setPreferences(prev => ({ ...prev, ...newPrefs }));

            if (newPrefs.theme) {
                if (newPrefs.theme === 'dark') document.documentElement.classList.add('dark');
                else document.documentElement.classList.remove('dark');
            }

            await api.put('/preferences', newPrefs);
        } catch (err) {
            console.error('Failed to update preferences', err);
            // Revert?
        }
    };

    const fetchWeatherByCity = async (city) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get(`/weather/city/${city}`);
            setWeather(res.data.data);
            // Update last city in prefs
            updatePreference({ lastCity: city });
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch weather');
        } finally {
            setLoading(false);
        }
    };

    const fetchWeatherByCoords = async (lat, lon) => {
        setLoading(true);
        setError(null);
        try {
            const res = await api.get(`/weather/coords?lat=${lat}&lon=${lon}`);
            setWeather(res.data.data);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to fetch weather');
        } finally {
            setLoading(false);
        }
    };

    return (
        <WeatherContext.Provider value={{
            weather,
            loading,
            error,
            preferences,
            updatePreference,
            fetchWeatherByCity,
            fetchWeatherByCoords
        }}>
            {children}
        </WeatherContext.Provider>
    );
};
