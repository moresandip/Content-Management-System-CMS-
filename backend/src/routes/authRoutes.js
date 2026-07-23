const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/authController');
const protectRoute = require('../middleware/authMiddleware');

router.post('/login', login);
router.get('/me', protectRoute, getMe);

module.exports = router;
