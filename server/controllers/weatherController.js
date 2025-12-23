const { getWeatherData } = require('../services/weatherService');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get weather by city name
// @route   GET /api/weather/city/:city
// @access  Public
exports.getWeatherByCity = async (req, res, next) => {
    try {
        const city = req.params.city;
        if (!city) {
            return next(new ErrorResponse('Please provide a city name', 400));
        }

        const data = await getWeatherData('city', city);
        res.status(200).json({
            success: true,
            data: data
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get weather by coordinates
// @route   GET /api/weather/coords?lat=x&lon=y
// @access  Public
exports.getWeatherByCoords = async (req, res, next) => {
    try {
        const { lat, lon } = req.query;
        if (!lat || !lon) {
            return next(new ErrorResponse('Please provide latitude and longitude', 400));
        }

        const queryValue = `${lat},${lon}`;
        const data = await getWeatherData('coords', queryValue);
        
        res.status(200).json({
            success: true,
            data: data
        });
    } catch (error) {
        next(error);
    }
};
