const supabase = require('../config/database');

class UserController {
  async updateProfile(req, res) {
    try {
      const { userId } = req.params;
      const { first_name, last_name, email, phone, address } = req.body;

      const { data, error } = await supabase
        .from('users')
        .update({
          first_name,
          last_name,
          email,
          phone,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select()
        .single();

      if (error) throw error;

      // Update client address if provided
      if (address) {
        const { data: clientData, error: clientError } = await supabase
          .from('clients')
          .update({ address })
          .eq('user_id', userId);

        if (clientError) console.error('Error updating client address:', clientError);
      }

      res.status(200).json({
        success: true,
        data: data,
        error: null
      });
    } catch (error) {
      console.error('Error updating user profile:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }

  async changePassword(req, res) {
    try {
      const { userId } = req.params;
      const { currentPassword, newPassword } = req.body;

      // Get current user
      const { data: user, error: userError } = await supabase
        .from('users')
        .select('password_hash')
        .eq('id', userId)
        .single();

      if (userError || !user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }

      // Verify current password
      const bcrypt = require('bcrypt');
      const isValidPassword = await bcrypt.compare(currentPassword, user.password_hash);
      
      if (!isValidPassword) {
        return res.status(400).json({
          success: false,
          error: 'Current password is incorrect'
        });
      }

      // Hash new password
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(newPassword, saltRounds);

      // Update password
      const { data, error } = await supabase
        .from('users')
        .update({
          password_hash: passwordHash,
          updated_at: new Date().toISOString()
        })
        .eq('id', userId)
        .select()
        .single();

      if (error) throw error;

      res.status(200).json({
        success: true,
        data: { message: 'Password updated successfully' },
        error: null
      });
    } catch (error) {
      console.error('Error changing password:', error);
      res.status(400).json({
        success: false,
        error: error.message
      });
    }
  }
}

module.exports = new UserController();
