const axios = require('axios');
const WeatherCache = require('../models/WeatherCache');
const ErrorResponse = require('../utils/errorResponse');

const API_KEY = process.env.WEATHERAPI_KEY;
const BASE_URL = 'http://api.weatherapi.com/v1';

const getWeatherData = async (queryType, queryValue) => {
    // Generate a unique cache key
    const cacheKey = `${queryType}:${queryValue.toLowerCase()}`;

    // 1. Check Cache
    const cached = await WeatherCache.findOne({ locationKey: cacheKey });
    if (cached) {
        return cached.data;
    }

    // 2. Fetch from WeatherAPI
    // We can use forecast.json to get both current and forecast data in one call
    let requestUrl = `${BASE_URL}/forecast.json?key=${API_KEY}&days=5&aqi=no&alerts=no`;

    if (queryType === 'city') {
        requestUrl += `&q=${queryValue}`;
    } else if (queryType === 'coords') {
        // queryValue is "lat,lon" which works for WeatherAPI too
        requestUrl += `&q=${queryValue}`;
    }

    try {
        const response = await axios.get(requestUrl);
        const data = response.data;

        // 3. Transform Data to match OpenWeatherMap format for Frontend
        const weatherData = transformData(data);

        // 4. Save to Cache
        await WeatherCache.create({
            locationKey: cacheKey,
            data: weatherData,
            lastUpdated: new Date()
        });

        return weatherData;
    } catch (error) {
         if (error.response) {
            if (error.response.status === 400 || error.response.status === 404) {
               throw new ErrorResponse('Location not found', 404);
            }
            throw new ErrorResponse(error.response.data.error?.message || 'Weather API Error', error.response.status);
        }
        throw new ErrorResponse('Server Error', 500);
    }
};

// Helper: Transform WeatherAPI response to OpenWeatherMap structure
const transformData = (data) => {
    const { location, current, forecast } = data;

    // Map Current Weather
    const currentMapped = {
        name: location.name,
        sys: { country: location.country, sunrise: 0, sunset: 0 }, // Sunrise/set not in basic current obj, strictly necessary? Frontend uses name/country.
        main: {
            temp: current.temp_c,
            feels_like: current.feelslike_c,
            humidity: current.humidity,
            pressure: current.pressure_mb,
            temp_min: current.temp_c, // Approx
            temp_max: current.temp_c  // Approx
        },
        weather: [
            {
                main: mapConditionText(current.condition.text),
                description: current.condition.text,
                icon: '01d' // Placeholder, frontend seems to use description for icons now.
            }
        ],
        wind: {
            speed: current.wind_kph / 3.6, // km/h to m/s
            deg: current.wind_degree
        },
        dt: current.last_updated_epoch
    };

    // Map Forecast
    // OpenWeatherMap 'list' is array of 3-hour Intervals.
    // WeatherAPI 'forecastday' is array of days, each with 'hour' array.
    // We will flattening the 'hour' arrays to mimic OWM list, picking every 3rd hour to simulate 3hr steps?
    // OR just mapping the daily forecasts if the frontend mostly looks for "12:00:00" strings (which ForecastList.jsx does!).
    
    // ForecastList.jsx filters for item.dt_txt.includes('12:00:00')
    // So we just need to provide items that look like that.
    
    const list = [];
    
    forecast.forecastday.forEach(day => {
        // We can just use the day's noon hour data if available, or construct a fake one.
        // Actually forecastday has 'hour' array. Let's find 12:00 index.
        const noonHour = day.hour.find(h => h.time.endsWith('12:00'));
        
        if (noonHour) {
            list.push({
                dt: noonHour.time_epoch,
                dt_txt: noonHour.time + ":00", // "2023-10-25 12:00" -> "2023-10-25 12:00:00"
                main: {
                    temp: noonHour.temp_c,
                    humidity: noonHour.humidity
                },
                weather: [
                    {
                        main: mapConditionText(noonHour.condition.text),
                        description: noonHour.condition.text,
                        icon: '01d'
                    }
                ]
            });
        }
        
        // Also frontend TemperatureChart might want more data points?
        // TemperatureChart.jsx takes 'forecast'. If it just plots the list provided, then 1 point per day is 5 points.
        // OWM provides 40 points (5 days * 8 chunks).
        // Let's create a denser list using the 'hour' array, picking every 3rd hour to match OWM roughly.
        
        day.hour.forEach((h, index) => {
             // 0, 3, 6, 9, 12, 15, 18, 21
             if (index % 3 === 0) {
                 // Avoid duplicates if we already pushed noon?
                 // Actually easier to just rebuild 'list' fully with 3-hour steps.
                 list.push({
                    dt: h.time_epoch,
                    dt_txt: h.time + ":00",
                    main: {
                        temp: h.temp_c,
                        humidity: h.humidity
                    },
                     weather: [
                        {
                            main: mapConditionText(h.condition.text),
                            description: h.condition.text,
                            icon: '01d'
                        }
                    ]
                 });
             }
        });
    });

    // Deduplicate logic if needed (noon push vs loop push). 
    // Actually the ForecastList.jsx specifically looks for '12:00:00'. The loop (index%3==0) includes 12 (noon).
    // So we only need the loop.
    
    // Clean up list: we blindly pushed both specific noon check and loop? 
    // Let's rewrite the loop above to just be the one source of truth.
    
    const refinedList = [];
    forecast.forecastday.forEach(day => {
        day.hour.forEach((h, index) => {
             if (index % 3 === 0) {
                 refinedList.push({
                    dt: h.time_epoch,
                    dt_txt: h.time + ":00",
                    main: {
                        temp: h.temp_c,
                        humidity: h.humidity
                    },
                     weather: [
                        {
                            main: mapConditionText(h.condition.text),
                            description: h.condition.text,
                            icon: '01d'
                        }
                    ]
                 });
             }
        });
    });

    return {
        current: currentMapped,
        forecast: {
            list: refinedList
        }
    };
};

const mapConditionText = (text) => {
    // Simple mapper to map WeatherAPI text to generic OWM 'Main' like Rain, Snow, Clouds, Clear
    const t = text.toLowerCase();
    if (t.includes('sunny') || t.includes('clear')) return 'Clear';
    if (t.includes('cloud') || t.includes('overcast')) return 'Clouds';
    if (t.includes('rain') || t.includes('drizzle')) return 'Rain';
    if (t.includes('snow') || t.includes('ice') || t.includes('blizzard')) return 'Snow';
    if (t.includes('thunder')) return 'Thunderstorm';
    if (t.includes('fog') || t.includes('mist')) return 'Mist';
    return 'Clouds'; // Default
};

module.exports = {
    getWeatherData
};
