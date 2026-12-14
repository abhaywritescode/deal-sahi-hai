const express = require('express');
const router = express.Router();
const authMiddleware = require('../middlewares/auth');
const { dashboard, track } = require('../controllers/dashboard');

router.get('/', authMiddleware, dashboard);
router.post('/track', authMiddleware, track);

module.exports = router;