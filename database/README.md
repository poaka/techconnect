# Database Setup for TechConnect Cameroon

This directory contains the database schema and seed data for the TechConnect Cameroon platform.

## Structure

- `migrations/` - SQL migration files for database schema
- `seed/` - SQL files to populate initial data
- `rls_policies/` - Row Level Security policies for Supabase

## Setup Instructions

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project URL and anon/service role keys

### 2. Run Migrations

Option A: Using Supabase Dashboard
1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and run the contents of `migrations/001_initial_schema.sql`

Option B: Using Supabase CLI
```bash
supabase db push
```

### 3. Seed the Database

Run the seed data file in the SQL Editor:
```bash
# Copy contents of seed/seed_data.sql and run in SQL Editor
```

### 4. Configure Row Level Security (RLS)

RLS policies will be added in the `rls_policies/` directory to ensure data security based on user roles.

## Tables Overview

### Core Tables
- `roles` - User roles (client, technician, admin)
- `users` - User authentication and basic profile
- `clients` - Client-specific information
- `technicians` - Technician professional information

### Reference Data
- `categories` - Service categories (plumbing, electrical, etc.)
- `regions` - Cameroon's administrative regions
- `cities` - Cities within regions

### Business Logic
- `requests` - Service requests between clients and technicians
- `reviews` - Client ratings and reviews
- `favorites` - Client favorite technicians
- `notifications` - In-app notifications
- `documents` - Technician verification documents
- `audit_logs` - Security audit trail

## Environment Variables

Add these to your `.env` file:

```
SUPABASE_URL=your_supabase_project_url
SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## Backup and Restore

### Backup
```bash
supabase db dump -f backup.sql
```

### Restore
```bash
supabase db reset
```
