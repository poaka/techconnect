const express = require('express');
const router = express.Router();
const requestController = require('../controllers/requestController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Protected routes
router.get('/my', authMiddleware, roleMiddleware(['client', 'technician']), requestController.getMyRequests);
router.post('/', authMiddleware, roleMiddleware(['client']), requestController.createRequest);
router.put('/:id/status', authMiddleware, roleMiddleware(['technician', 'client']), requestController.updateRequestStatus);
router.put('/:id', authMiddleware, roleMiddleware(['client', 'technician']), requestController.updateRequest);
router.delete('/:id', authMiddleware, roleMiddleware(['client', 'technician']), requestController.deleteRequest);

// Admin routes
router.get('/', authMiddleware, roleMiddleware(['admin']), requestController.getAllRequests);
router.get('/:id', authMiddleware, roleMiddleware(['admin', 'client', 'technician']), requestController.getRequestById);

module.exports = router;
