const requestService = require('../services/requestService');
const supabase = require('../config/database');

class RequestController {
  async getAllRequests(req, res) {
    try {
      const filters = {
        client_id: req.query.client_id,
        technician_id: req.query.technician_id,
        status: req.query.status,
        page: req.query.page ? parseInt(req.query.page) : undefined,
        limit: req.query.limit ? parseInt(req.query.limit) : undefined
      };

      const requests = await requestService.getAllRequests(filters);

      res.status(200).json({
        success: true,
        data: requests
      });
    } catch (error) {
      console.error('Error fetching requests:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async getRequestById(req, res) {
    try {
      const { id } = req.params;
      const request = await requestService.getRequestById(id);

      if (!request) {
        return res.status(404).json({
          success: false,
          error: 'Request not found'
        });
      }

      res.status(200).json({
        success: true,
        data: request
      });
    } catch (error) {
      console.error('Error fetching request:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }

  async createRequest(req, res) {
    try {
      const requestData = req.body;
      const request = await requestService.createRequest(requestData);

      res.status(201).json({
        success: true,
        data: request,
        message: 'Request created successfully'
      });
    } catch (error) {
      console.error('Error creating request:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateRequestStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      const validStatuses = ['Pending', 'Accepted', 'In Progress', 'Completed', 'Cancelled'];
      if (!validStatuses.includes(status)) {
        return res.status(400).json({
          success: false,
          error: 'Invalid status'
        });
      }

      const request = await requestService.updateRequestStatus(id, status);

      res.status(200).json({
        success: true,
        data: request,
        message: 'Request status updated successfully'
      });
    } catch (error) {
      console.error('Error updating request status:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async updateRequest(req, res) {
    try {
      const { id } = req.params;
      const requestData = req.body;
      const request = await requestService.updateRequest(id, requestData);

      res.status(200).json({
        success: true,
        data: request,
        message: 'Request updated successfully'
      });
    } catch (error) {
      console.error('Error updating request:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async deleteRequest(req, res) {
    try {
      const { id } = req.params;
      const request = await requestService.deleteRequest(id);

      res.status(200).json({
        success: true,
        data: request,
        message: 'Request deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting request:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async getMyRequests(req, res) {
    try {
      const userId = req.user.id;
      const role = req.user.role;
      const filters = {
        status: req.query.status
      };

      let requests;
      if (role === 'technician') {
        // Get technician ID from user ID
        const { data: technician } = await supabase
          .from('technicians')
          .select('id')
          .eq('user_id', userId)
          .single();

        if (!technician) {
          return res.status(404).json({
            success: false,
            error: 'Technician profile not found'
          });
        }

        requests = await requestService.getRequestsByTechnician(technician.id, filters);
      } else if (role === 'client') {
        // Get client ID from user ID
        const { data: client } = await supabase
          .from('clients')
          .select('id')
          .eq('user_id', userId)
          .single();

        if (!client) {
          return res.status(404).json({
            success: false,
            error: 'Client profile not found'
          });
        }

        requests = await requestService.getRequestsByClient(client.id, filters);
      } else {
        return res.status(403).json({
          success: false,
          error: 'Unauthorized'
        });
      }

      res.status(200).json({
        success: true,
        data: requests
      });
    } catch (error) {
      console.error('Error fetching my requests:', error);
      res.status(500).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new RequestController();
