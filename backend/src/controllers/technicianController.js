const technicianService = require('../services/technicianService');

class TechnicianController {
  async getAllTechnicians(req, res) {
    try {
      const filters = {
        category_id: req.query.category_id,
        city_id: req.query.city_id,
        is_available: req.query.is_available === 'true' ? true : req.query.is_available === 'false' ? false : undefined,
        min_rating: req.query.min_rating,
        search: req.query.search,
        sort_by: req.query.sort_by,
        sort_order: req.query.sort_order,
        page: req.query.page ? parseInt(req.query.page) : undefined,
        limit: req.query.limit ? parseInt(req.query.limit) : undefined
      };

      const technicians = await technicianService.getAllTechnicians(filters);

      res.status(200).json({
        success: true,
        data: technicians,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getTechnicianById(req, res) {
    try {
      const { id } = req.params;
      const technician = await technicianService.getTechnicianById(id);

      if (!technician) {
        return res.status(404).json({
          success: false,
          error: 'Technician not found'
        });
      }

      res.status(200).json({
        success: true,
        data: technician,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getMyProfile(req, res) {
    try {
      const userId = req.user.id;
      const technician = await technicianService.getTechnicianByUserId(userId);

      if (!technician) {
        return res.status(404).json({
          success: false,
          error: 'Technician profile not found'
        });
      }

      res.status(200).json({
        success: true,
        data: technician,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async createTechnician(req, res) {
    try {
      const technicianData = req.body;
      const technician = await technicianService.createTechnician(technicianData);

      res.status(201).json({
        success: true,
        data: technician,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateTechnician(req, res) {
    try {
      const { id } = req.params;
      const technicianData = req.body;
      const technician = await technicianService.updateTechnician(id, technicianData);

      res.status(200).json({
        success: true,
        data: technician,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateAvailability(req, res) {
    try {
      const { id } = req.params;
      const { is_available } = req.body;
      const technician = await technicianService.updateAvailability(id, is_available);

      res.status(200).json({
        success: true,
        data: technician,
        error: null
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getTechnicianReviews(req, res) {
    try {
      const { id } = req.params;
      const reviews = await technicianService.getTechnicianReviews(id);

      res.status(200).json({
        success: true,
        data: reviews,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getTechnicianStats(req, res) {
    try {
      const { id } = req.params;
      const stats = await technicianService.getTechnicianStats(id);

      res.status(200).json({
        success: true,
        data: stats,
        error: null
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new TechnicianController();
