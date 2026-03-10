const express = require('express');
const router = express.Router();
const { scanQRCode } = require('../controllers/gateController');

// This route can be protected with a specific role, like 'Security' or accessible overall
router.post('/scan', scanQRCode);

module.exports = router;
