const express = require('express');
const router = express.Router();
const technicianController = require('../controllers/technicianController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Protected routes (technician only) - must come before /:id
router.get('/my/profile', authMiddleware, roleMiddleware(['technician']), technicianController.getMyProfile);

// Public routes
router.get('/', technicianController.getAllTechnicians);
router.get('/:id', technicianController.getTechnicianById);
router.get('/:id/reviews', technicianController.getTechnicianReviews);
router.get('/:id/stats', technicianController.getTechnicianStats);

// Protected routes (technician only)
router.put('/:id', authMiddleware, roleMiddleware(['technician', 'admin']), technicianController.updateTechnician);
router.patch('/:id/availability', authMiddleware, roleMiddleware(['technician', 'admin']), technicianController.updateAvailability);

module.exports = router;

