import React from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/solid';
import { useWeather } from '../context/WeatherContext';

const ThemeToggle = () => {
    const { preferences, updatePreference } = useWeather();
    const isDark = preferences.theme === 'dark';

    const toggleTheme = () => {
        updatePreference({ theme: isDark ? 'light' : 'dark' });
    };

    return (
        <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-slate-200 dark:bg-slate-700 transition-colors"
            title="Toggle Theme"
        >
            {isDark ?
                <SunIcon className="h-6 w-6 text-yellow-400" /> :
                <MoonIcon className="h-6 w-6 text-slate-600" />
            }
        </button>
    );
};

export default ThemeToggle;
