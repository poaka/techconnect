import api from './api'

export const adminService = {
  async getAllUsers(filters = {}) {
    const params = new URLSearchParams()
    if (filters.role) params.append('role', filters.role)
    if (filters.is_active !== undefined) params.append('is_active', filters.is_active)
    
    const response = await api.get(`/admin/users?${params}`)
    return response.data
  },

  async suspendUser(userId) {
    const response = await api.patch(`/admin/users/${userId}/suspend`)
    return response.data
  },

  async activateUser(userId) {
    const response = await api.patch(`/admin/users/${userId}/activate`)
    return response.data
  },

  async deleteUser(userId) {
    const response = await api.delete(`/admin/users/${userId}`)
    return response.data
  },

  async getPendingTechnicians() {
    const response = await api.get('/admin/technicians/pending')
    return response.data
  },

  async validateTechnician(technicianId, isValidated) {
    const response = await api.patch(`/admin/technicians/${technicianId}/validate`, { isValidated })
    return response.data
  },

  async getPlatformStats() {
    const response = await api.get('/admin/stats')
    return response.data
  }
}
