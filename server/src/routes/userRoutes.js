const express = require('express');
const router = express.Router();
const { syncUser, getProfile, updateProfile } = require('../controllers/userController');
const { verifyToken } = require('../middleware/auth');

// Sync user on login
router.post('/sync', verifyToken, syncUser);

// Get user profile by ID (public)
router.get('/:id', getProfile);

// Update user profile (private)
router.put('/', verifyToken, updateProfile);

module.exports = router;
