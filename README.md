# 🚌 Rihlaty Sudan - Bus Booking Platform

A modern, full-stack bus ticket booking system for Sudan with user authentication, real-time seat availability, and admin dashboard.

## 🎯 Features

- 🔐 User Authentication (JWT)
- 🔍 Search trips by route, date, and company
- 💺 Real-time seat selection with live availability
- 📱 Responsive design (Mobile & Desktop)
- 🎫 Digital ticket generation with QR codes
- 👨‍💼 Admin dashboard for managing trips, companies, and bookings
- 📊 Booking status tracking (Pending, Confirmed, Cancelled)
- 🚀 Optimized performance with database indexing

## 🏗️ Tech Stack

**Frontend:** React 19, TypeScript, Vite, Tailwind CSS, React Router  
**Backend:** NestJS, PostgreSQL (Supabase), Prisma ORM  
**Authentication:** JWT, Passport, bcryptjs  
**File Storage:** Supabase Storage

---

## 📋 Prerequisites

Before you begin, ensure you have installed:
- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **pnpm** (comes with Node.js)
- **Git** - [Download](https://git-scm.com/)

---

## 🚀 Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/AltagiAbdallah/sharebit.git
cd rihlaty-sudan
```

### 2️⃣ Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with your Supabase credentials
# Copy .env.example to .env and fill in your values:
DATABASE_URL="your-supabase-connection-string"
DIRECT_URL="your-supabase-direct-url"
JWT_SECRET="your-secret-key"
SUPABASE_URL="your-supabase-project-url"
SUPABASE_KEY="your-supabase-anon-key"

# Generate Prisma Client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed the database with sample data
npm run prisma:seed

# Start the backend server (runs on http://localhost:3000)
npm run dev
```

**Seed Data Credentials:**
- **Admin:** admin@rihlaty.com / admin123
- **User:** user@test.com / user123

### 3️⃣ Frontend Setup

Open a new terminal:

```bash
# Navigate to project root (if in backend folder)
cd ..

# Install dependencies
npm install

# Create .env.local file (optional - default API URL is http://localhost:3000)
# If your backend runs on a different port, create .env.local:
VITE_API_URL=http://localhost:3000

# Start the frontend development server (runs on http://localhost:5173)
npm run dev
```

### 4️⃣ Access the Application

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api
- **Admin Dashboard:** http://localhost:5173/admin (login with admin credentials)

---

## 📁 Project Structure

```
rihlaty-sudan/
├── backend/                    # NestJS Backend
│   ├── src/
│   │   ├── auth/              # Authentication module
│   │   ├── trips/             # Trips management
│   │   ├── bookings/          # Booking system with tickets
│   │   ├── admin/             # Admin operations
│   │   ├── upload/            # File upload service
│   │   └── prisma/            # Database service
│   ├── prisma/
│   │   ├── schema.prisma      # Database schema
│   │   └── seed.ts            # Sample data seeder
│   └── package.json
│
├── components/                 # React Components
│   ├── Navbar.tsx
│   └── Footer.tsx
├── pages/                      # Page Components
│   ├── Home.tsx
│   ├── Login.tsx
│   ├── Trips.tsx
│   ├── Booking.tsx
│   ├── MyTrips.tsx
│   ├── Admin.tsx
│   └── ...
├── context/                    # React Context
│   └── AuthContext.tsx
├── src/
│   └── services/
│       └── api.ts             # API service layer
├── App.tsx                     # Main app component
├── index.tsx                   # React entry point
├── types.ts                    # TypeScript types
└── package.json

```

---

## 🗄️ Database Schema

The application uses PostgreSQL with the following main models:

- **User** - User accounts with roles (USER/ADMIN)
- **Company** - Bus companies
- **Bus** - Fleet management with types (VIP/STANDARD/ECONOMY)
- **Route** - City-to-city routes
- **Trip** - Scheduled trips with pricing
- **Booking** - User reservations with seat selection
- **Contact** - Contact form submissions

---

## 🔧 Available Scripts

### Backend (in `backend/` folder)

```bash
npm run dev              # Start development server with hot reload
npm run build            # Build for production
npm run start:prod       # Start production server
npm run prisma:generate  # Generate Prisma Client
npm run prisma:migrate   # Run database migrations
npm run prisma:seed      # Seed database with sample data
npm run prisma:studio    # Open Prisma Studio (database GUI)
```

### Frontend (in root folder)

```bash
npm run dev              # Start Vite development server
npm run build            # Build for production
npm run preview          # Preview production build locally
npm run lint             # Run ESLint
```

---

## 🌐 Environment Variables

### Backend `.env`

```env
# Database (Supabase PostgreSQL)
DATABASE_URL="postgresql://user:pass@host:5432/db?pgbouncer=true"
DIRECT_URL="postgresql://user:pass@host:5432/db"

# JWT Authentication
JWT_SECRET="your-secret-key-change-this"

# Supabase Storage
SUPABASE_URL="https://your-project.supabase.co"
SUPABASE_KEY="your-anon-key"
```

### Frontend `.env.local` (Optional)

```env
VITE_API_URL=http://localhost:3000
```

---

## 📦 Deployment

### Deploy Backend (NestJS)

**Recommended platforms:** Railway, Render, Heroku, or any Node.js hosting

```bash
cd backend
npm run build
npm run start:prod
```

### Deploy Frontend (React + Vite)

**Recommended platforms:** Vercel, Netlify, or Cloudflare Pages

```bash
npm run build
# Deploy the 'dist' folder
```

**Important:** Update `VITE_API_URL` in frontend `.env.local` to point to your deployed backend URL.

---

## 🧪 Testing the Application

1. **Register a new user** or use test credentials
2. **Search for trips** from the homepage
3. **Book a trip** by selecting seats
4. **View bookings** in "My Trips" section
5. **Login as admin** to access the dashboard
6. **Manage trips, companies, and bookings** from admin panel

---

## 🐛 Troubleshooting

**Backend not starting?**
- Check if `.env` file exists with correct credentials
- Verify Supabase database is accessible
- Run `npm run prisma:generate` to regenerate Prisma Client

**Frontend can't connect to backend?**
- Ensure backend is running on http://localhost:3000
- Check browser console for CORS errors
- Verify `VITE_API_URL` in `.env.local` (if set)

**Database connection issues?**
- Verify Supabase credentials in `.env`
- Check if your IP is allowed in Supabase dashboard
- Use `DIRECT_URL` for migrations, `DATABASE_URL` for pooling

**Trips not showing?**
- Run `npm run prisma:seed` in backend folder
- Check browser network tab for API errors
- Verify backend server is running

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Credits

Developed by **Fatima** - Rihlaty Sudan Bus Booking Platform

---

## 📞 Support

For issues or questions, please open an issue on the [GitHub repository](https://github.com/AltagiAbdallah/sharebit/issues).

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker Desktop
- Git

### Installation

```bash
# 1. Setup Backend
cd backend
npm install
npm run docker:up
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev

# 2. Setup Frontend (new terminal)
cd ..
npm install
npm run dev
```

**Access:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000/api

**Test Accounts:**
- Admin: `admin@rihlaty.com` / `admin123`
- User: `user@test.com` / `user123`

## 📚 Documentation

- [Backend Setup Guide](./backend/README.md)
- [Quick Start Guide](./backend/QUICKSTART.md)
- [Frontend Integration](./FRONTEND_INTEGRATION.md)

## 👨‍💻 Author

**Fatima** - Full Stack Developer

## 📄 License

MIT License
