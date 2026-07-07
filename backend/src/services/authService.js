const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const config = require('../config');
const supabase = require('../config/database');

class AuthService {
  async register(userData) {
    const { email, password, firstName, lastName, phone, role } = userData;

    // Check if user already exists
    const { data: existingUser } = await supabase
      .from('users')
      .select('id')
      .eq('email', email)
      .single();

    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash(password, saltRounds);

    // Get role ID
    const { data: roleData } = await supabase
      .from('roles')
      .select('id')
      .eq('name', role || 'client')
      .single();

    if (!roleData) {
      throw new Error('Invalid role specified');
    }

    // Create user
    const { data: newUser, error } = await supabase
      .from('users')
      .insert({
        email,
        password_hash: passwordHash,
        first_name: firstName,
        last_name: lastName,
        phone,
        role_id: roleData.id
      })
      .select('id, email, first_name, last_name, role_id')
      .single();

    if (error) throw error;

    // Create role-specific profile
    if (roleData.name === 'client') {
      await supabase.from('clients').insert({
        user_id: newUser.id
      });
    } else if (roleData.name === 'technician') {
      await supabase.from('technicians').insert({
        user_id: newUser.id
      });
    }

    // Generate JWT token
    const token = this.generateToken(newUser.id, roleData.name);

    return {
      user: {
        id: newUser.id,
        email: newUser.email,
        firstName: newUser.first_name,
        lastName: newUser.last_name,
        role: roleData.name
      },
      token
    };
  }

  async login(email, password) {
    // Find user by email
    const { data: user, error } = await supabase
      .from('users')
      .select(`
        id,
        email,
        password_hash,
        first_name,
        last_name,
        is_active,
        roles(name)
      `)
      .eq('email', email)
      .single();

    if (error || !user) {
      throw new Error('Invalid email or password');
    }

    // Check if user is active
    if (!user.is_active) {
      throw new Error('Account has been deactivated');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }

    // Generate JWT token
    const token = this.generateToken(user.id, user.roles.name);

    return {
      user: {
        id: user.id,
        email: user.email,
        firstName: user.first_name,
        lastName: user.last_name,
        role: user.roles.name
      },
      token
    };
  }

  generateToken(userId, role) {
    return jwt.sign(
      { userId, role },
      config.jwt.secret,
      { expiresIn: config.jwt.expiresIn }
    );
  }

  verifyToken(token) {
    try {
      return jwt.verify(token, config.jwt.secret);
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }
}

module.exports = new AuthService();
