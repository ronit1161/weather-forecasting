const express = require('express');
const router = express.Router();
const { getPreferences, updatePreferences } = require('../controllers/preferenceController');

router.get('/', getPreferences);
router.put('/', updatePreferences);

module.exports = router;
