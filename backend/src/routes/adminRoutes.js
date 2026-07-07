const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// All admin routes require authentication and admin role
router.use(authMiddleware, roleMiddleware('admin'));

// User management
router.get('/users', adminController.getAllUsers);
router.patch('/users/:userId/suspend', adminController.suspendUser);
router.patch('/users/:userId/activate', adminController.activateUser);
router.delete('/users/:userId', adminController.deleteUser);

// Technician validation
router.get('/technicians/pending', adminController.getPendingTechnicians);
router.patch('/technicians/:technicianId/validate', adminController.validateTechnician);

// Platform analytics
router.get('/stats', adminController.getPlatformStats);

module.exports = router;
