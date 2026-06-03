const express = require('express');
const router = express.Router();
const { compensateDiet } = require('../controllers/dietController');
const { protect } = require('../middleware/auth');

router.post('/compensate', protect, compensateDiet);

module.exports = router;
