const supabase = require('../config/database');

class RequestService {
  async getAllRequests(filters = {}) {
    let query = supabase
      .from('requests')
      .select(`
        *,
        clients (
          id,
          user_id,
          users (
            id,
            first_name,
            last_name,
            email,
            phone,
            avatar_url
          )
        ),
        technicians (
          id,
          user_id,
          users (
            id,
            first_name,
            last_name,
            email,
            phone,
            avatar_url
          )
        )
      `);

    // Apply filters
    if (filters.client_id) {
      query = query.eq('client_id', filters.client_id);
    }
    if (filters.technician_id) {
      query = query.eq('technician_id', filters.technician_id);
    }
    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    // Sorting
    query = query.order('created_at', { ascending: false });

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

  async getRequestById(id) {
    const { data, error } = await supabase
      .from('requests')
      .select(`
        *,
        clients (
          id,
          user_id,
          users (
            id,
            first_name,
            last_name,
            email,
            phone,
            avatar_url
          )
        ),
        technicians (
          id,
          user_id,
          users (
            id,
            first_name,
            last_name,
            email,
            phone,
            avatar_url
          )
        )
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }

  async createRequest(requestData) {
    const { data, error } = await supabase
      .from('requests')
      .insert(requestData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateRequestStatus(id, status) {
    const { data, error } = await supabase
      .from('requests')
      .update({
        status,
        updated_at: new Date().toISOString(),
        ...(status === 'Completed' ? { completed_at: new Date().toISOString() } : {})
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async updateRequest(id, requestData) {
    const { data, error } = await supabase
      .from('requests')
      .update({
        ...requestData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteRequest(id) {
    const { data, error } = await supabase
      .from('requests')
      .delete()
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getRequestsByTechnician(technicianId, filters = {}) {
    let query = supabase
      .from('requests')
      .select(`
        *,
        clients (
          id,
          user_id,
          users (
            id,
            first_name,
            last_name,
            email,
            phone,
            avatar_url
          )
        )
      `)
      .eq('technician_id', technicianId);

    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  async getRequestsByClient(clientId, filters = {}) {
    let query = supabase
      .from('requests')
      .select(`
        *,
        technicians (
          id,
          user_id,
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
          )
        )
      `)
      .eq('client_id', clientId);

    if (filters.status) {
      query = query.eq('status', filters.status);
    }

    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }
}

module.exports = new RequestService();
