const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// Protected routes
router.put('/:userId', authMiddleware, userController.updateProfile);
router.post('/:userId/change-password', authMiddleware, userController.changePassword);

module.exports = router;
