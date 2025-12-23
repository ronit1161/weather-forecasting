const Preference = require('../models/Preference');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Get user preferences
// @route   GET /api/preferences
// @access  Public (with user ID header)
exports.getPreferences = async (req, res, next) => {
    try {
        const userId = req.headers['x-user-id'];
        
        if (!userId) {
            // If no ID, return defaults
             return res.status(200).json({
                success: true,
                data: { unit: 'metric', theme: 'light', lastCity: null }
            });
        }

        let preference = await Preference.findOne({ userId });

        if (!preference) {
             // Create default if not exists
             preference = await Preference.create({ userId });
        }

        res.status(200).json({
            success: true,
            data: preference
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user preferences
// @route   PUT /api/preferences
// @access  Public (with user ID header)
exports.updatePreferences = async (req, res, next) => {
    try {
        const userId = req.headers['x-user-id'];
        if (!userId) {
            return next(new ErrorResponse('User ID header missing', 400));
        }

        const { unit, theme, lastCity } = req.body;

        let preference = await Preference.findOne({ userId });

        if (!preference) {
            preference = new Preference({ userId });
        }

        if (unit) preference.unit = unit;
        if (theme) preference.theme = theme;
        if (lastCity) preference.lastCity = lastCity;

        await preference.save();

        res.status(200).json({
            success: true,
            data: preference
        });
    } catch (error) {
        next(error);
    }
};
