const express = require('express');
const router = express.Router();
const { login, logout, getMe } = require('../controllers/newAuthController');
const { authenticate } = require('../middleware/newAuthMiddleware');

// @route   POST /api/auth/login
// @desc    Login user
// @access  Public
router.post('/login', login);

// @route   POST /api/auth/logout
// @desc    Logout user
// @access  Public
router.post('/logout', logout);

// @route   GET /api/auth/me
// @desc    Get current user
// @access  Private
router.get('/me', authenticate, getMe);

module.exports = router;
