const mongoose = require('mongoose');

const PreferenceSchema = new mongoose.Schema({
    userId: {
        type: String, // Anonymous ID or session ID
        required: true,
        unique: true,
        index: true
    },
    unit: {
        type: String,
        enum: ['metric', 'imperial'],
        default: 'metric'
    },
    theme: {
        type: String,
        enum: ['light', 'dark'],
        default: 'light'
    },
    lastCity: {
        type: String,
        default: null
    }
}, { timestamps: true });

module.exports = mongoose.model('Preference', PreferenceSchema);
