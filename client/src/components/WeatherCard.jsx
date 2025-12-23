import React from 'react';
import { SunIcon, CloudIcon, CloudArrowDownIcon, BoltIcon, SparklesIcon, MoonIcon } from '@heroicons/react/24/solid';
import { useWeather } from '../context/WeatherContext';

const WeatherIcon = ({ condition, className }) => {
    // Simple mapping based on condition string or ID
    // OpenWeatherMap returns condition codes.
    // Assuming we pass the generic condition string for now or map properly.
    const lowerCondition = condition?.toLowerCase() || '';

    if (lowerCondition.includes('clear')) return <SunIcon className={`text-yellow-400 ${className}`} />;
    if (lowerCondition.includes('cloud')) return <CloudIcon className={`text-gray-400 ${className}`} />;
    if (lowerCondition.includes('rain') || lowerCondition.includes('drizzle')) return <CloudArrowDownIcon className={`text-blue-400 ${className}`} />;
    if (lowerCondition.includes('thunder')) return <BoltIcon className={`text-purple-400 ${className}`} />;
    if (lowerCondition.includes('snow')) return <SparklesIcon className={`text-white ${className}`} />;

    return <SunIcon className={`text-yellow-400 ${className}`} />;
};

const WeatherCard = ({ data }) => {
    const { preferences } = useWeather();
    if (!data) return null;

    const { name, main, weather, wind, sys } = data;
    const temp = Math.round(main?.temp);
    const feelsLike = Math.round(main?.feels_like);
    const condition = weather?.[0]?.main;
    const description = weather?.[0]?.description;

    const isImperial = preferences.unit === 'imperial';
    const unitSymbol = isImperial ? '°F' : '°C';

    // Convert if necessary (API returns metric by default as requested in service)
    // If user wants imperial, we need to convert.
    const displayTemp = isImperial ? Math.round(temp * 9 / 5 + 32) : temp;
    const displayFeelsLike = isImperial ? Math.round(feelsLike * 9 / 5 + 32) : feelsLike;

    return (
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-8 shadow-xl text-center transform hover:scale-105 transition-transform duration-300">
            <h2 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">{name}, {sys?.country}</h2>
            <p className="text-slate-500 dark:text-slate-400 capitalize mb-6">{description}</p>

            <div className="flex justify-center items-center mb-6">
                <WeatherIcon condition={condition} className="h-24 w-24 animate-pulse-slow" />
            </div>

            <div className="text-6xl font-black text-slate-900 dark:text-white mb-2">
                {displayTemp}{unitSymbol}
            </div>
            <p className="text-slate-500 dark:text-slate-400 mb-8">Feels like {displayFeelsLike}{unitSymbol}</p>

            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-xl">
                    <p className="text-slate-500 dark:text-slate-400 mb-1">Humidity</p>
                    <p className="font-bold text-slate-800 dark:text-white text-lg">{main?.humidity}%</p>
                </div>
                <div className="bg-slate-100 dark:bg-slate-700 p-4 rounded-xl">
                    <p className="text-slate-500 dark:text-slate-400 mb-1">Wind Speed</p>
                    <p className="font-bold text-slate-800 dark:text-white text-lg">{typeof wind?.speed === 'number' ? wind.speed.toFixed(2) : wind?.speed} m/s</p>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;
