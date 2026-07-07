# TechConnect Cameroon - Project Structure Guide

This document explains the project structure, the purpose of each folder and file, and the technologies used.

## Overview

TechConnect Cameroon is a full-stack web application with a clear separation between frontend, backend, and database.

```
techconnect-cameroon/
├── frontend/          # React + Vite frontend application
├── backend/           # Node.js + Express.js REST API
├── database/          # Supabase PostgreSQL database schema
├── docs/              # Project documentation
├── .md                # Master development plan
├── package.json       # Root package.json (monorepo scripts)
├── README.md          # Project overview
├── .env.example       # Environment variables template
└── .gitignore         # Git ignore rules
```

---

## Frontend Structure (`frontend/`)

**Technology Stack:**
- **React 18** - UI library for building user interfaces
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client for API calls
- **Lucide React** - Icon library

```
frontend/
├── public/                    # Static assets (images, favicon)
├── src/
│   ├── assets/               # Images, fonts, and other static resources
│   ├── components/           # React components
│   │   ├── common/          # Reusable components (Header, Footer, Buttons)
│   │   └── specific/        # Feature-specific components (Hero, Cards)
│   ├── contexts/            # React Context for global state
│   ├── hooks/               # Custom React hooks
│   ├── layouts/             # Page layout components
│   ├── pages/               # Page components
│   │   ├── Auth/           # Authentication pages (Login, Register)
│   │   ├── Client/         # Client dashboard and pages
│   │   ├── Technician/     # Technician dashboard and pages
│   │   ├── Admin/          # Admin dashboard and pages
│   │   └── Public/         # Public pages (Homepage, About)
│   ├── services/            # API service functions
│   ├── utils/               # Utility functions and helpers
│   ├── App.jsx              # Main App component with routing
│   ├── routes.jsx           # Route definitions
│   ├── main.jsx             # Application entry point
│   └── index.css            # Global styles and Tailwind imports
├── index.html                # HTML template
├── package.json             # Frontend dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.js         # PostCSS configuration
└── .env.example              # Environment variables template
```

### Key Frontend Files Explained

- **`App.jsx`** - Main application component that sets up React Router
- **`routes.jsx`** - Defines all application routes and their corresponding components
- **`main.jsx`** - Entry point that renders the React app to the DOM
- **`index.css`** - Global styles including Tailwind CSS imports and custom utility classes
- **`vite.config.js`** - Vite configuration including dev server settings and proxy to backend

---

## Backend Structure (`backend/`)

**Technology Stack:**
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework for building REST APIs
- **JWT** - JSON Web Tokens for authentication
- **Bcrypt** - Password hashing
- **Multer** - File upload handling
- **PostgreSQL (via pg)** - Database client
- **Supabase** - Database hosting and authentication

```
backend/
├── src/
│   ├── config/              # Configuration files
│   │   ├── database.js     # Supabase client initialization
│   │   └── index.js        # Centralized configuration
│   ├── controllers/         # Request handlers (business logic)
│   ├── middlewares/         # Express middleware functions
│   │   ├── authMiddleware.js    # JWT authentication
│   │   ├── roleMiddleware.js    # Role-based access control
│   │   └── errorHandler.js      # Centralized error handling
│   ├── models/              # Database models (if using ORM)
│   ├── routes/              # API route definitions
│   │   ├── authRoutes.js       # Authentication endpoints
│   │   ├── userRoutes.js       # User management endpoints
│   │   ├── technicianRoutes.js # Technician endpoints
│   │   ├── requestRoutes.js    # Service request endpoints
│   │   ├── reviewRoutes.js     # Review endpoints
│   │   ├── favoriteRoutes.js   # Favorite endpoints
│   │   ├── categoryRoutes.js   # Category endpoints
│   │   ├── locationRoutes.js   # Region/City endpoints
│   │   └── adminRoutes.js      # Admin endpoints
│   ├── services/            # Business logic services
│   ├── utils/               # Utility functions
│   ├── validators/          # Input validation schemas
│   ├── app.js               # Express app configuration
│   └── server.js            # Server entry point
├── package.json             # Backend dependencies
├── .env.example              # Environment variables template
└── .gitignore                # Git ignore rules
```

### Key Backend Files Explained

- **`server.js`** - Main server file that starts the Express server and configures middleware
- **`config/database.js`** - Initializes Supabase client for database operations
- **`config/index.js`** - Centralizes all configuration (JWT, CORS, upload settings)
- **`middlewares/authMiddleware.js`** - Verifies JWT tokens in request headers
- **`middlewares/roleMiddleware.js`** - Checks if user has required role
- **`middlewares/errorHandler.js`** - Centralized error handling for consistent error responses

---

## Database Structure (`database/`)

**Technology:**
- **PostgreSQL** - Relational database
- **Supabase** - Database hosting with built-in authentication and storage

```
database/
├── migrations/              # Database schema migration files
│   └── 001_initial_schema.sql  # Initial table creation
├── seed/                    # Seed data for initial population
│   └── seed_data.sql           # Initial categories, regions, cities
├── rls_policies/            # Row Level Security policies
└── README.md                # Database setup instructions
```

### Database Tables

1. **`roles`** - User roles (client, technician, admin)
2. **`users`** - User authentication and basic profile
3. **`clients`** - Client-specific information
4. **`categories`** - Service categories (plumbing, electrical, etc.)
5. **`regions`** - Cameroon's administrative regions
6. **`cities`** - Cities within regions
7. **`technicians`** - Technician professional information
8. **`requests`** - Service requests between clients and technicians
9. **`reviews`** - Client ratings and reviews
10. **`favorites`** - Client favorite technicians
11. **`notifications`** - In-app notifications
12. **`documents`** - Technician verification documents
13. **`audit_logs`** - Security audit trail

---

## Root Files

- **`package.json`** - Root package.json with scripts to run both frontend and backend
- **`README.md`** - Project overview and getting started guide
- **`.env.example`** - Template for environment variables
- **`.gitignore`** - Files and directories to exclude from Git
- **`.md`** - Comprehensive master development plan

---

## Development Workflow

### Starting the Application

1. **Install all dependencies:**
   ```bash
   npm run install:all
   ```

2. **Set up environment variables:**
   - Copy `.env.example` to `.env` in root, backend, and frontend
   - Fill in your Supabase credentials

3. **Start development servers:**
   ```bash
   npm run dev
   ```
   This starts both frontend (port 5173) and backend (port 5000)

### Individual Commands

- **Frontend only:**
  ```bash
  cd frontend
  npm run dev
  ```

- **Backend only:**
  ```bash
  cd backend
  npm run dev
  ```

---

## API Structure

The backend API follows RESTful conventions:

```
/api/v1/
├── auth/          # Authentication (register, login, logout)
├── users/         # User management
├── technicians/   # Technician directory and profiles
├── requests/      # Service request management
├── reviews/       # Rating and review system
├── favorites/     # Favorite technicians
├── categories/    # Service categories
├── locations/     # Regions and cities
└── admin/         # Admin management
```

---

## Key Concepts for Beginners

### MVC Pattern (Backend)
- **Model** - Data structure (database tables)
- **View** - Not used in REST API (frontend handles views)
- **Controller** - Handles HTTP requests and responses

### Component-Based Architecture (Frontend)
- **Components** - Reusable UI building blocks
- **Props** - Data passed to components
- **State** - Component's internal data
- **Hooks** - Functions to add features to components (useState, useEffect)

### REST API
- **GET** - Retrieve data
- **POST** - Create new data
- **PUT/PATCH** - Update data
- **DELETE** - Remove data

### Authentication Flow
1. User registers → Password hashed with Bcrypt
2. User logs in → JWT token generated
3. Token stored in frontend (localStorage/cookie)
4. Token sent in Authorization header for protected routes
5. Backend verifies token with middleware

---

## Next Steps

1. Set up Supabase project and run database migrations
2. Implement backend authentication
3. Build frontend authentication pages
4. Implement technician directory with filters
5. Build dashboards for each user role
6. Add service request management
7. Implement notifications
8. Add responsive design and polish
