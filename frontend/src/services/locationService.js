import api from './api'

export const locationService = {
  async getRegions() {
    const response = await api.get('/locations/regions')
    return response.data
  },

  async getRegion(id) {
    const response = await api.get(`/locations/regions/${id}`)
    return response.data
  },

  async createRegion(data) {
    const response = await api.post('/locations/regions', data)
    return response.data
  },

  async updateRegion(id, data) {
    const response = await api.put(`/locations/regions/${id}`, data)
    return response.data
  },

  async deleteRegion(id) {
    const response = await api.delete(`/locations/regions/${id}`)
    return response.data
  },

  async getCities() {
    const response = await api.get('/locations/cities')
    return response.data
  },

  async getCitiesByRegion(regionId) {
    const response = await api.get(`/locations/cities/region/${regionId}`)
    return response.data
  },

  async getCity(id) {
    const response = await api.get(`/locations/cities/${id}`)
    return response.data
  },

  async createCity(data) {
    const response = await api.post('/locations/cities', data)
    return response.data
  },

  async updateCity(id, data) {
    const response = await api.put(`/locations/cities/${id}`, data)
    return response.data
  },

  async deleteCity(id) {
    const response = await api.delete(`/locations/cities/${id}`)
    return response.data
  }
}
