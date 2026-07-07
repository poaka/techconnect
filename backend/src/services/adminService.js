const supabase = require('../config/database');

class AdminService {
  async getAllUsers(filters = {}) {
    let query = supabase
      .from('users')
      .select(`
        *,
        roles (name)
      `);

    if (filters.role) {
      query = query.eq('role_id', filters.role);
    }

    if (filters.is_active !== undefined) {
      query = query.eq('is_active', filters.is_active);
    }

    query = query.order('created_at', { ascending: false });

    const { data, error } = await query;

    if (error) throw error;
    return data;
  }

  async suspendUser(userId) {
    const { data, error } = await supabase
      .from('users')
      .update({ is_active: false })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async activateUser(userId) {
    const { data, error } = await supabase
      .from('users')
      .update({ is_active: true })
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async deleteUser(userId) {
    const { data, error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getPendingTechnicians() {
    const { data, error } = await supabase
      .from('technicians')
      .select(`
        *,
        users (
          id,
          first_name,
          last_name,
          email,
          phone,
          avatar_url,
          created_at
        ),
        categories (
          id,
          name
        ),
        cities (
          id,
          name,
          regions (name)
        ),
        documents (
          id,
          type,
          file_url,
          status
        )
      `)
      .eq('is_validated', false)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  }

  async validateTechnician(technicianId, isValidated) {
    const { data, error } = await supabase
      .from('technicians')
      .update({ is_validated: isValidated })
      .eq('id', technicianId)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getPlatformStats() {
    const [usersCount, techniciansCount, requestsCount, pendingValidations] = await Promise.all([
      supabase.from('users').select('id', { count: 'exact', head: true }),
      supabase.from('technicians').select('id', { count: 'exact', head: true }),
      supabase.from('requests').select('id', { count: 'exact', head: true }),
      supabase.from('technicians').select('id', { count: 'exact', head: true }).eq('is_validated', false)
    ]);

    return {
      totalUsers: usersCount.count || 0,
      totalTechnicians: techniciansCount.count || 0,
      totalRequests: requestsCount.count || 0,
      pendingValidations: pendingValidations.count || 0
    };
  }
}

module.exports = new AdminService();
