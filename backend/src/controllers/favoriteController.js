const favoriteService = require('../services/favoriteService');

class FavoriteController {
  async addFavorite(req, res) {
    try {
      const clientId = req.user.id;
      const { technicianId } = req.params;

      const favorite = await favoriteService.addFavorite(clientId, technicianId);

      res.status(201).json({
        success: true,
        data: favorite,
        message: 'Technician added to favorites'
      });
    } catch (error) {
      console.error('Error adding favorite:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to add favorite'
      });
    }
  }

  async removeFavorite(req, res) {
    try {
      const clientId = req.user.id;
      const { technicianId } = req.params;

      const favorite = await favoriteService.removeFavorite(clientId, technicianId);

      res.status(200).json({
        success: true,
        data: favorite,
        message: 'Technician removed from favorites'
      });
    } catch (error) {
      console.error('Error removing favorite:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to remove favorite'
      });
    }
  }

  async getFavorites(req, res) {
    try {
      const clientId = req.user.id;

      const favorites = await favoriteService.getFavoritesByClient(clientId);

      res.status(200).json({
        success: true,
        data: favorites
      });
    } catch (error) {
      console.error('Error fetching favorites:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to fetch favorites'
      });
    }
  }

  async checkFavorite(req, res) {
    try {
      const clientId = req.user.id;
      const { technicianId } = req.params;

      const isFavorite = await favoriteService.isFavorite(clientId, technicianId);

      res.status(200).json({
        success: true,
        data: { isFavorite }
      });
    } catch (error) {
      console.error('Error checking favorite:', error);
      res.status(500).json({
        success: false,
        error: error.message || 'Failed to check favorite'
      });
    }
  }
}

module.exports = new FavoriteController();
