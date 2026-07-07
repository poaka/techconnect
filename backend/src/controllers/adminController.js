const adminService = require('../services/adminService');
const supabase = require('../config/database');

class AdminController {
  async getAllUsers(req, res) {
    try {
      const filters = {
        role: req.query.role,
        is_active: req.query.is_active === 'true' ? true : req.query.is_active === 'false' ? false : undefined
      };

      const users = await adminService.getAllUsers(filters);

      res.status(200).json({
        success: true,
        data: users
      });
    } catch (error) {
      console.error('Error fetching users:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async suspendUser(req, res) {
    try {
      const { userId } = req.params;
      const user = await adminService.suspendUser(userId);

      res.status(200).json({
        success: true,
        data: user,
        message: 'User suspended successfully'
      });
    } catch (error) {
      console.error('Error suspending user:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async activateUser(req, res) {
    try {
      const { userId } = req.params;
      const user = await adminService.activateUser(userId);

      res.status(200).json({
        success: true,
        data: user,
        message: 'User activated successfully'
      });
    } catch (error) {
      console.error('Error activating user:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteUser(req, res) {
    try {
      const { userId } = req.params;
      const user = await adminService.deleteUser(userId);

      res.status(200).json({
        success: true,
        data: user,
        message: 'User deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getPendingTechnicians(req, res) {
    try {
      const technicians = await adminService.getPendingTechnicians();

      res.status(200).json({
        success: true,
        data: technicians
      });
    } catch (error) {
      console.error('Error fetching pending technicians:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async validateTechnician(req, res) {
    try {
      const { technicianId } = req.params;
      const { isValidated } = req.body;

      const technician = await adminService.validateTechnician(technicianId, isValidated);

      res.status(200).json({
        success: true,
        data: technician,
        message: isValidated ? 'Technician validated successfully' : 'Technician validation revoked'
      });
    } catch (error) {
      console.error('Error validating technician:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getPlatformStats(req, res) {
    try {
      const stats = await adminService.getPlatformStats();

      res.status(200).json({
        success: true,
        data: stats
      });
    } catch (error) {
      console.error('Error fetching platform stats:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new AdminController();
