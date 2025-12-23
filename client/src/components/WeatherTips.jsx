import React from 'react';
import { SparklesIcon } from '@heroicons/react/24/solid';

const getTips = (weather) => {
    const tips = [];
    if (!weather) return tips;

    const temp = weather.main.temp;
    const condition = weather.weather[0].main.toLowerCase();

    if (condition.includes('rain')) tips.push("Don't forget an umbrella!");
    if (temp > 25) tips.push("Stay hydrated and wear sunscreen.");
    if (temp < 10) tips.push("Wear a warm jacket.");
    if (condition.includes('snow')) tips.push("Drive carefully due to slippery roads.");
    if (condition.includes('clear')) tips.push("Great day for a walk!");

    return tips;
};

const WeatherTips = ({ weather }) => {
    const tips = getTips(weather);

    if (tips.length === 0) return null;

    return (
        <div className="bg-gradient-to-r from-violet-500 to-fuchsia-500 p-6 rounded-3xl shadow-xl mt-8 text-white relative overflow-hidden">
            <div className="absolute right-0 top-0 opacity-20 transform translate-x-1/4 -translate-y-1/4">
                <SparklesIcon className="h-48 w-48" />
            </div>
            <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                <SparklesIcon className="h-6 w-6" />
                Weather Tips
            </h3>
            <ul className="space-y-2 relative z-10">
                {tips.map((tip, idx) => (
                    <li key={idx} className="font-medium">• {tip}</li>
                ))}
            </ul>
        </div>
    );
};

export default WeatherTips;
