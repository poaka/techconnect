const supabase = require('../config/database');

class FavoriteService {
  async addFavorite(clientId, technicianId) {
    const { data, error } = await supabase
      .from('favorites')
      .insert({
        client_id: clientId,
        technician_id: technicianId
      })
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async removeFavorite(clientId, technicianId) {
    const { data, error } = await supabase
      .from('favorites')
      .delete()
      .eq('client_id', clientId)
      .eq('technician_id', technicianId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getFavoritesByClient(clientId) {
    const { data, error } = await supabase
      .from('favorites')
      .select(`
        *,
        technicians (
          id,
          user_id,
          category_id,
          city_id,
          years_experience,
          description,
          price_min,
          price_max,
          whatsapp,
          working_hours,
          is_available,
          is_validated,
          avg_rating,
          users (
            id,
            first_name,
            last_name,
            email,
            phone,
            avatar_url
          ),
          categories (
            id,
            name
          ),
          cities (
            id,
            name,
            regions (
              name
            )
          )
        )
      `)
      .eq('client_id', clientId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async isFavorite(clientId, technicianId) {
    const { data, error } = await supabase
      .from('favorites')
      .select('*')
      .eq('client_id', clientId)
      .eq('technician_id', technicianId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return !!data;
  }
}

module.exports = new FavoriteService();
