const mongoose = require('mongoose');

const WeatherCacheSchema = new mongoose.Schema({
    locationKey: {
        type: String, // e.g., "lat,lon" or "cityname" (lowercase)
        required: true,
        unique: true,
        index: true
    },
    data: {
        type: Object, // Store the full API response
        required: true
    },
    lastUpdated: {
        type: Date,
        default: Date.now
    }
});

// Create a TTL index to expire documents after 15 minutes (900 seconds)
WeatherCacheSchema.index({ lastUpdated: 1 }, { expireAfterSeconds: 900 });

module.exports = mongoose.model('WeatherCache', WeatherCacheSchema);
