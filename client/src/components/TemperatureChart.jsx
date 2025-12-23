import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useWeather } from '../context/WeatherContext';
import { format } from 'date-fns';

const TemperatureChart = ({ forecast }) => {
    const { preferences } = useWeather();
    const isImperial = preferences.unit === 'imperial';

    if (!forecast || !forecast.list) return null;

    // Filter to get next 24 hours (8 * 3h = 24h)
    const next24h = forecast.list.slice(0, 9);

    const data = next24h.map(item => ({
        time: format(new Date(item.dt * 1000), 'h a'),
        temp: isImperial ? Math.round(item.main.temp * 9 / 5 + 32) : Math.round(item.main.temp)
    }));

    return (
        <div className="bg-white dark:bg-slate-800 p-6 rounded-3xl shadow-xl mt-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-6">Temperature Trend (24h)</h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                        <XAxis dataKey="time" stroke="#94a3b8" tickLine={false} axisLine={false} />
                        <YAxis stroke="#94a3b8" tickLine={false} axisLine={false} unit="°" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        />
                        <Area type="monotone" dataKey="temp" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorTemp)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default TemperatureChart;
