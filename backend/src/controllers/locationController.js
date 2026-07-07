const locationService = require('../services/locationService');

class LocationController {
  async getAllRegions(req, res) {
    try {
      const regions = await locationService.getAllRegions();

      res.status(200).json({
        success: true,
        data: regions,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getCitiesByRegion(req, res) {
    try {
      const { regionId } = req.params;
      const cities = await locationService.getCitiesByRegion(regionId);

      res.status(200).json({
        success: true,
        data: cities,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getAllCities(req, res) {
    try {
      const cities = await locationService.getAllCities();

      res.status(200).json({
        success: true,
        data: cities,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getRegionById(req, res) {
    try {
      const { id } = req.params;
      const region = await locationService.getRegionById(id);

      if (!region) {
        return res.status(404).json({
          success: false,
          error: 'Region not found'
        });
      }

      res.status(200).json({
        success: true,
        data: region,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getCityById(req, res) {
    try {
      const { id } = req.params;
      const city = await locationService.getCityById(id);

      if (!city) {
        return res.status(404).json({
          success: false,
          error: 'City not found'
        });
      }

      res.status(200).json({
        success: true,
        data: city,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async createRegion(req, res) {
    try {
      const region = await locationService.createRegion(req.body);

      res.status(201).json({
        success: true,
        data: region,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateRegion(req, res) {
    try {
      const { id } = req.params;
      const region = await locationService.updateRegion(id, req.body);

      res.status(200).json({
        success: true,
        data: region,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteRegion(req, res) {
    try {
      const { id } = req.params;
      await locationService.deleteRegion(id);

      res.status(200).json({
        success: true,
        data: { message: 'Region deleted successfully' },
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async createCity(req, res) {
    try {
      const city = await locationService.createCity(req.body);

      res.status(201).json({
        success: true,
        data: city,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateCity(req, res) {
    try {
      const { id } = req.params;
      const city = await locationService.updateCity(id, req.body);

      res.status(200).json({
        success: true,
        data: city,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteCity(req, res) {
    try {
      const { id } = req.params;
      await locationService.deleteCity(id);

      res.status(200).json({
        success: true,
        data: { message: 'City deleted successfully' },
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new LocationController();
