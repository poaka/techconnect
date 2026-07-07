const express = require('express');
const router = express.Router();
const favoriteController = require('../controllers/favoriteController');
const authMiddleware = require('../middlewares/authMiddleware');

// All favorite routes require authentication
router.use(authMiddleware);

// Add technician to favorites
router.post('/technicians/:technicianId', favoriteController.addFavorite);

// Remove technician from favorites
router.delete('/technicians/:technicianId', favoriteController.removeFavorite);

// Get all favorites for the authenticated client
router.get('/', favoriteController.getFavorites);

// Check if a technician is in favorites
router.get('/technicians/:technicianId/check', favoriteController.checkFavorite);

module.exports = router;
