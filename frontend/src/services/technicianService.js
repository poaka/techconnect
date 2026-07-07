import api from './api'

export const technicianService = {
  async getAllTechnicians(filters = {}) {
    const params = new URLSearchParams()
    Object.keys(filters).forEach(key => {
      if (filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key])
      }
    })
    
    const response = await api.get(`/technicians?${params}`)
    return response.data
  },

  async getMyProfile() {
    const response = await api.get('/technicians/my/profile')
    return response.data
  },

  async updateProfile(technicianId, profileData) {
    const response = await api.put(`/technicians/${technicianId}`, profileData)
    return response.data
  },

  async updateAvailability(technicianId, isAvailable) {
    const response = await api.patch(`/technicians/${technicianId}/availability`, { is_available: isAvailable })
    return response.data
  },

  async getTechnicianById(technicianId) {
    const response = await api.get(`/technicians/${technicianId}`)
    return response.data
  },

  async getTechnicianReviews(technicianId) {
    const response = await api.get(`/technicians/${technicianId}/reviews`)
    return response.data
  },

  async getTechnicianStats(technicianId) {
    const response = await api.get(`/technicians/${technicianId}/stats`)
    return response.data
  }
}
