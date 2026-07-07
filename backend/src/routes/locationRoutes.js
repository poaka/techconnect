const express = require('express');
const router = express.Router();
const locationController = require('../controllers/locationController');
const authMiddleware = require('../middlewares/authMiddleware');
const roleMiddleware = require('../middlewares/roleMiddleware');

// Public routes
router.get('/', locationController.getAllRegions);
router.get('/regions', locationController.getAllRegions);
router.get('/regions/:id', locationController.getRegionById);
router.get('/cities', locationController.getAllCities);
router.get('/cities/region/:regionId', locationController.getCitiesByRegion);
router.get('/cities/:id', locationController.getCityById);

// Protected routes (admin only)
router.post('/regions', authMiddleware, roleMiddleware('admin'), locationController.createRegion);
router.put('/regions/:id', authMiddleware, roleMiddleware('admin'), locationController.updateRegion);
router.delete('/regions/:id', authMiddleware, roleMiddleware('admin'), locationController.deleteRegion);

router.post('/cities', authMiddleware, roleMiddleware('admin'), locationController.createCity);
router.put('/cities/:id', authMiddleware, roleMiddleware('admin'), locationController.updateCity);
router.delete('/cities/:id', authMiddleware, roleMiddleware('admin'), locationController.deleteCity);

module.exports = router;
