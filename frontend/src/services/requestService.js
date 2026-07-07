import api from './api'

export const requestService = {
  async getMyRequests(filters = {}) {
    const params = new URLSearchParams()
    if (filters.status) params.append('status', filters.status)
    const response = await api.get(`/requests/my?${params.toString()}`)
    return response.data
  },

  async createRequest(requestData) {
    const response = await api.post('/requests', requestData)
    return response.data
  },

  async updateRequestStatus(requestId, status) {
    const response = await api.put(`/requests/${requestId}/status`, { status })
    return response.data
  },

  async updateRequest(requestId, requestData) {
    const response = await api.put(`/requests/${requestId}`, requestData)
    return response.data
  },

  async deleteRequest(requestId) {
    const response = await api.delete(`/requests/${requestId}`)
    return response.data
  },

  async getRequestById(requestId) {
    const response = await api.get(`/requests/${requestId}`)
    return response.data
  }
}
