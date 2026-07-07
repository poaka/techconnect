import api from './api'

export const favoriteService = {
  async addFavorite(technicianId) {
    const response = await api.post(`/favorites/technicians/${technicianId}`)
    return response.data
  },

  async removeFavorite(technicianId) {
    const response = await api.delete(`/favorites/technicians/${technicianId}`)
    return response.data
  },

  async getFavorites() {
    const response = await api.get('/favorites')
    return response.data
  },

  async checkFavorite(technicianId) {
    const response = await api.get(`/favorites/technicians/${technicianId}/check`)
    return response.data
  }
}
