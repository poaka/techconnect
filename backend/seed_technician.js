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

async function seedTechnician() {
  try {
    console.log('Seeding technician account...');

    // Hash password
    const saltRounds = 10;
    const passwordHash = await bcrypt.hash('techpass', saltRounds);

    // Get technician role ID
    const { data: roleData, error: roleError } = await supabase
      .from('roles')
      .select('id')
      .eq('name', 'technician')
      .single();

    if (roleError || !roleData) {
      throw new Error('Technician role not found');
    }

    // Check if technician already exists
    const { data: existingTech } = await supabase
      .from('users')
      .select('id')
      .eq('email', 'tech@gmail.com')
      .single();

    if (existingTech) {
      console.log('Technician account already exists. Updating password...');
      
      // Update password
      const { error: updateError } = await supabase
        .from('users')
        .update({ password_hash: passwordHash })
        .eq('email', 'tech@gmail.com');

      if (updateError) throw updateError;
      console.log('Technician password updated successfully!');
      
      // Check if technician profile exists
      const { data: techProfile } = await supabase
        .from('technicians')
        .select('id')
        .eq('user_id', existingTech.id)
        .single();
      
      if (!techProfile) {
        console.log('Creating technician profile...');
        const { error: profileError } = await supabase
          .from('technicians')
          .insert({
            user_id: existingTech.id,
            description: 'Experienced technician specializing in plumbing and electrical work.',
            price_min: 3000,
            price_max: 10000,
            years_experience: 5
          });
        if (profileError) throw profileError;
        console.log('Technician profile created successfully!');
      }
      
      return;
    } else {
      // Create technician user
      const { data: newUser, error: insertError } = await supabase
        .from('users')
        .insert({
          email: 'tech@gmail.com',
          password_hash: passwordHash,
          first_name: 'John',
          last_name: 'Doe',
          phone: '+237 987 654 321',
          role_id: roleData.id,
          is_active: true,
          is_verified: true
        })
        .select('id, email, first_name, last_name')
        .single();

      if (insertError) throw insertError;

      // Create technician profile
      const { error: profileError } = await supabase
        .from('technicians')
        .insert({
          user_id: newUser.id,
          description: 'Experienced technician specializing in plumbing and electrical work.',
          price_min: 3000,
          price_max: 10000,
          years_experience: 5
        });

      if (profileError) throw profileError;

      console.log('Technician account created successfully!');
      console.log('Email: tech@gmail.com');
      console.log('Password: techpass');
    }

    console.log('Technician seeding completed!');
  } catch (error) {
    console.error('Error seeding technician:', error.message);
    process.exit(1);
  }
}

seedTechnician();
