const supabase = require('../config/database');

class LocationService {
  async getAllRegions() {
    const { data, error } = await supabase
      .from('regions')
      .select('*')
      .order('name');

    if (error) throw error;
    return data;
  }

  async getCitiesByRegion(regionId) {
    const { data, error } = await supabase
      .from('cities')
      .select('*')
      .eq('region_id', regionId)
      .order('name');

    if (error) throw error;
    return data;
  }

  async getAllCities() {
    const { data, error } = await supabase
      .from('cities')
      .select(`
        *,
        regions(id, name)
      `)
      .order('name');

    if (error) throw error;
    return data;
  }

  async getRegionById(id) {
    const { data, error } = await supabase
      .from('regions')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async getCityById(id) {
    const { data, error } = await supabase
      .from('cities')
      .select(`
        *,
        regions(id, name)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async createRegion(regionData) {
    const { name } = regionData;
    if (!name?.trim()) {
      throw new Error('Region name is required');
    }

    const { data, error } = await supabase
      .from('regions')
      .insert({ name: name.trim() })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateRegion(id, regionData) {
    const { name } = regionData;
    if (!name?.trim()) {
      throw new Error('Region name is required');
    }

    const { data, error } = await supabase
      .from('regions')
      .update({ name: name.trim() })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteRegion(id) {
    const { error } = await supabase
      .from('regions')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }

  async createCity(cityData) {
    const { name, region_id } = cityData;
    if (!name?.trim()) {
      throw new Error('City name is required');
    }
    if (!region_id) {
      throw new Error('Region is required');
    }

    const { data, error } = await supabase
      .from('cities')
      .insert({ name: name.trim(), region_id })
      .select(`
        *,
        regions(id, name)
      `)
      .single();

    if (error) throw error;
    return data;
  }

  async updateCity(id, cityData) {
    const updates = {};
    if (cityData.name !== undefined) {
      if (!cityData.name?.trim()) {
        throw new Error('City name is required');
      }
      updates.name = cityData.name.trim();
    }
    if (cityData.region_id !== undefined) {
      if (!cityData.region_id) {
        throw new Error('Region is required');
      }
      updates.region_id = cityData.region_id;
    }

    const { data, error } = await supabase
      .from('cities')
      .update(updates)
      .eq('id', id)
      .select(`
        *,
        regions(id, name)
      `)
      .single();

    if (error) throw error;
    return data;
  }

  async deleteCity(id) {
    const { error } = await supabase
      .from('cities')
      .delete()
      .eq('id', id);

    if (error) throw error;
    return true;
  }
}

module.exports = new LocationService();
