import React, { useEffect } from 'react';
import { useWeather } from '../context/WeatherContext';
import SearchBar from './SearchBar';
import WeatherCard from './WeatherCard';
import ForecastList from './ForecastList';
import TemperatureChart from './TemperatureChart';
import WeatherTips from './WeatherTips';
import ThemeToggle from './ThemeToggle';

const Dashboard = () => {
    const { weather, loading, error, fetchWeatherByCity, fetchWeatherByCoords, preferences } = useWeather();

    // Geolocation on load
    useEffect(() => {
        // If we have a last searched city, maybe load that?
        // But requested: "Use Browser Geolocation ... on first load"

        if (!weather && !preferences.lastCity) { // Only if no data yet
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
                    },
                    (err) => {
                        console.error("Geolocation denied or failed", err);
                        // If denied, maybe default to London or check prefs
                        if (preferences.lastCity) {
                            fetchWeatherByCity(preferences.lastCity);
                        }
                    }
                );
            }
        } else if (!weather && preferences.lastCity) {
            fetchWeatherByCity(preferences.lastCity);
        }
    }, [preferences.lastCity]); // Depend on lastCity to load it if geo failed previously or wasn't tried? 
    // Actually simpler: Run once on mount.

    useEffect(() => {
        // This effect runs on mount to try Geo first, then fallback to prefs
        const init = async () => {
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        fetchWeatherByCoords(position.coords.latitude, position.coords.longitude);
                    },
                    () => {
                        // Fallback
                        if (preferences.lastCity) fetchWeatherByCity(preferences.lastCity);
                    }
                );
            } else {
                if (preferences.lastCity) fetchWeatherByCity(preferences.lastCity);
            }
        };
        // only run if no weather data
        if (!weather) init();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 p-4 md:p-8">
            <header className="max-w-6xl mx-auto flex justify-between items-center mb-8">
                <h1 className="text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight">
                    Sky<span className="text-primary">Cast</span>
                </h1>
                <ThemeToggle />
            </header>

            <main className="max-w-6xl mx-auto">
                <div className="mb-8">
                    <SearchBar onSearch={fetchWeatherByCity} />
                </div>

                {loading && (
                    <div className="text-center py-20">
                        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                        <p className="mt-4 text-slate-500">Loading weather...</p>
                    </div>
                )}

                {error && (
                    <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6 text-center">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}

                {!loading && weather && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="lg:col-span-1 space-y-8">
                            <WeatherCard data={weather.current} />
                            <WeatherTips weather={weather.current} />
                        </div>
                        <div className="lg:col-span-2 space-y-8">
                            <TemperatureChart forecast={weather.forecast} />
                            <ForecastList forecast={weather.forecast} />
                        </div>
                    </div>
                )}

                {!loading && !weather && !error && (
                    <div className="text-center py-20 text-slate-400">
                        <p>Allow location access or search for a city to get started.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;
