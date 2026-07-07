const bcrypt = require('bcrypt');
const { createClient } = require('@supabase/supabase-js');

require('dotenv').config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env file');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function seedAdmin() {
  try {
    console.log('Seeding admin account...');

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash('adminpass', saltRounds);

    // Get admin role ID
    const { data: roleData, error: roleError } = await supabase
      .from('roles')
      .select('id')
      .eq('name', 'admin')
      .single();

    if (roleError || !roleData) {
      throw new Error('Admin role not found');
    }

    // Check if admin already exists
    const { data: existingAdmin } = await supabase
      .from('users')
      .select('id')
      .eq('email', 'admin@gmail.com')
      .single();

    if (existingAdmin) {
      console.log('Admin account already exists. Updating password...');
      
      // Update password
      const { error: updateError } = await supabase
        .from('users')
        .update({ password_hash: passwordHash })
        .eq('email', 'admin@gmail.com');

      if (updateError) throw updateError;
      console.log('Admin password updated successfully!');
    } else {
      // Create admin user
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert({
          email: 'admin@gmail.com',
          password_hash: passwordHash,
          first_name: 'Admin',
          last_name: 'User',
          phone: '+237 123 456 789',
          role_id: roleData.id,
          is_active: true,
          is_verified: true
        })
        .select('id, email, first_name, last_name')
        .single();

      if (insertError) throw insertError;
      console.log('Admin account created successfully!');
      console.log('Email: admin@gmail.com');
      console.log('Password: adminpass');
    }

    console.log('Admin seeding completed!');
  } catch (error) {
    console.error('Error seeding admin:', error.message);
    process.exit(1);
  }
}

seedAdmin();
