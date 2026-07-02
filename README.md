# TechConnect Cameroon

A professional full-stack web platform connecting clients with qualified technicians in Cameroon.

## Project Structure

```
techconnect-cameroon/
├── frontend/          # React + Vite + Tailwind CSS
├── backend/           # Node.js + Express.js
├── database/          # Supabase migrations and seeds
├── docs/              # Project documentation
└── package.json       # Root package.json for monorepo scripts
```

## Technology Stack

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads

### Database
- **Supabase** - PostgreSQL hosting
- **PostgreSQL** - Relational database

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### Installation

1. Clone the repository
2. Install all dependencies:
```bash
npm run install:all
```

3. Set up environment variables (see `.env.example` files in frontend and backend)

4. Start development servers:
```bash
npm run dev
```

## Features

- 🔐 User authentication (Clients, Technicians, Administrators)
- 🔍 Technician directory with advanced search and filters
- 📋 Service request management with status tracking
- ⭐ Rating and review system
- ❤️ Favorites management
- 📊 Role-specific dashboards
- 🔔 In-app notifications
- 📁 Document upload for technician verification

## User Roles

- **Visitors** - Can search for technicians
- **Clients** - Can create requests, rate technicians, manage favorites
- **Technicians** - Can accept/reject requests, manage profile and availability
- **Administrators** - Can manage users, validate technicians, moderate content

## License

MIT
# techconnect
