import api from './api'

export const userService = {
  async updateProfile(userId, profileData) {
    const response = await api.put(`/v1/users/${userId}`, profileData)
    return response.data
  },

  async changePassword(userId, passwordData) {
    const response = await api.post(`/v1/users/${userId}/change-password`, passwordData)
    return response.data
  }
}
