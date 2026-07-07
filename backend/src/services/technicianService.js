const supabase = require('../config/database');

class TechnicianService {
  async getAllTechnicians(filters = {}) {
    let query = supabase
      .from('technicians')
      .select(`
        *,
        users(id, first_name, last_name, email, avatar_url),
        categories(id, name),
        cities(id, name, regions(id, name))
      `);

    // Apply filters
    if (filters.category_id) {
      query = query.eq('category_id', filters.category_id);
    }
    if (filters.city_id) {
      query = query.eq('city_id', filters.city_id);
    }
    if (filters.is_available !== undefined) {
      query = query.eq('is_available', filters.is_available);
    }
    if (filters.min_rating) {
      query = query.gte('avg_rating', filters.min_rating);
    }
    
    // Only show validated technicians by default (unless admin requests all)
    if (filters.is_validated !== undefined) {
      query = query.eq('is_validated', filters.is_validated);
    } else {
      query = query.eq('is_validated', true);
    }

    // Search
    if (filters.search) {
      query = query.or(`first_name.ilike.%${filters.search}%,last_name.ilike.%${filters.search}%`);
    }

    // Sorting
    if (filters.sort_by) {
      const column = filters.sort_by === 'rating' ? 'avg_rating' : 'created_at';
      const order = filters.sort_order === 'desc' ? false : true;
      query = query.order(column, { ascending: order });
    }

    // Pagination
    if (filters.page && filters.limit) {
      const from = (filters.page - 1) * filters.limit;
      const to = from + filters.limit - 1;
      query = query.range(from, to);
    }

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  async getTechnicianByUserId(userId) {
    const { data, error } = await supabase
      .from('technicians')
      .select(`
        *,
        users(id, first_name, last_name, email, avatar_url, phone),
        categories(id, name),
        cities(id, name, regions(id, name))
      `)
      .eq('user_id', userId)
      .single();

    if (error) throw error;
    return data;
  }

  async getTechnicianById(id) {
    const { data, error } = await supabase
      .from('technicians')
      .select(`
        *,
        users(id, first_name, last_name, email, avatar_url, phone),
        categories(id, name),
        cities(id, name, regions(id, name))
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async createTechnician(technicianData) {
    const { data, error } = await supabase
      .from('technicians')
      .insert(technicianData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateTechnician(id, technicianData) {
    const { data, error } = await supabase
      .from('technicians')
      .update({
        ...technicianData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateAvailability(id, isAvailable) {
    const { data, error } = await supabase
      .from('technicians')
      .update({
        is_available: isAvailable,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getTechnicianReviews(technicianId) {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        clients(id),
        users(id, first_name, last_name)
      `)
      .eq('technician_id', technicianId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async getTechnicianStats(technicianId) {
    // Get total reviews
    const { data: reviews, error: reviewsError } = await supabase
      .from('reviews')
      .select('rating')
      .eq('technician_id', technicianId);

    if (reviewsError) throw reviewsError;

    // Get completed requests
    const { data: requests, error: requestsError } = await supabase
      .from('requests')
      .select('id')
      .eq('technician_id', technicianId)
      .eq('status', 'Completed');

    if (requestsError) throw requestsError;

    return {
      totalReviews: reviews?.length || 0,
      completedJobs: requests?.length || 0,
      avgRating: reviews?.length > 0 
        ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
        : 0
    };
  }
}

module.exports = new TechnicianService();
