import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { format } from 'date-fns';

const ForecastList = ({ forecast }) => {
    const { preferences } = useWeather();
    const isImperial = preferences.unit === 'imperial';

    if (!forecast || !forecast.list) return null;

    // Filter to get daily forecasts (approx every 24h, or 12:00 PM items)
    const dailyForecast = forecast.list.filter(item => item.dt_txt.includes('12:00:00'));

    return (
        <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">5-Day Forecast</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {dailyForecast.map((item) => {
                    const temp = Math.round(item.main.temp);
                    const displayTemp = isImperial ? Math.round(temp * 9 / 5 + 32) : temp;
                    const date = new Date(item.dt * 1000);

                    return (
                        <div key={item.dt} className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-md flex flex-col items-center justify-center">
                            <p className="text-slate-500 dark:text-slate-400 text-sm mb-2">{format(date, 'EEE, MMM d')}</p>
                            <img
                                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                                alt={item.weather[0].description}
                                className="h-10 w-10 mb-2"
                            />
                            <p className="font-bold text-slate-800 dark:text-white text-lg">{displayTemp}°</p>
                            <p className="text-xs text-slate-400 capitalize">{item.weather[0].main}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ForecastList;
