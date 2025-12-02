<div align="center">

# 🚌 Rihlaty Sudan

**Modern Bus Booking Platform for Sudan**

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=flat&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-20232A?style=flat&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=flat&logo=nestjs&logoColor=white)](https://nestjs.com/)
[![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=flat&logo=supabase&logoColor=white)](https://supabase.com/)

A full-stack bus ticket booking system with user authentication, real-time seat selection, QR code tickets, and comprehensive admin dashboard.

[Features](#-features) • [Tech Stack](#-tech-stack) • [Quick Start](#-quick-start) • [Deployment](#-deployment)

</div>

---

## ✨ Features

- 🔐 **JWT Authentication** - Secure user registration and login
- 🔍 **Smart Search** - Filter trips by route, date, and bus company
- 💺 **Live Seat Selection** - Real-time seat availability with visual picker
- 🎫 **Digital Tickets** - QR code generation for mobile tickets
- 👨‍💼 **Admin Dashboard** - Manage trips, companies, bookings, and routes
- 📱 **Responsive Design** - Optimized for mobile and desktop
- 🚫 **24-Hour Cancellation** - Policy enforcement before trip departure

## 🛠️ Tech Stack

**Frontend**  
React 19 • TypeScript • Vite • Tailwind CSS • React Router

**Backend**  
NestJS • Supabase (PostgreSQL) • Prisma ORM • Passport JWT

**Storage**  
Supabase Storage

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **npm** or **pnpm**
- **Git**

### Installation

```bash
# 1. Clone repository
git clone https://github.com/AltagiAbdallah/rihlaty-sudan.git
cd rihlaty-sudan

# 2. Setup Backend
cd backend
npm install

# Create .env file with your credentials:
# DATABASE_URL="postgresql://..."
# DIRECT_URL="postgresql://..."
# JWT_SECRET="your-secret-key"
# SUPABASE_URL="https://your-project.supabase.co"
# SUPABASE_KEY="your-anon-key"

npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev  # Runs on http://localhost:3000

# 3. Setup Frontend (new terminal)
cd ..
npm install
npm run dev  # Runs on http://localhost:5173
```

### Access the App

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api
- **Admin Panel:** http://localhost:5173/admin

### Test Credentials

```
Admin: admin@rihlaty.com / admin123
User:  user@test.com / user123
```

---

## 📁 Project Structure

```
rihlaty-sudan/
├── backend/                # NestJS API
│   ├── src/
│   │   ├── auth/          # Authentication & JWT
│   │   ├── trips/         # Trip management
│   │   ├── bookings/      # Booking & tickets
│   │   ├── admin/         # Admin operations
│   │   └── prisma/        # Database service
│   └── prisma/
│       ├── schema.prisma  # Database schema
│       └── seed.ts        # Sample data
│
├── pages/                  # React pages
│   ├── Home.tsx
│   ├── Trips.tsx
│   ├── Booking.tsx
│   ├── MyTrips.tsx
│   └── Admin.tsx
├── components/             # Reusable components
├── context/                # React Context (Auth)
└── App.tsx
```

---

## 🌐 Environment Variables

### Backend `.env`

```env
DATABASE_URL="postgresql://user:pass@host:5432/db?pgbouncer=true"
DIRECT_URL="postgresql://user:pass@host:5432/db"
JWT_SECRET="change-this-secret-key"
SUPABASE_URL="https://xxxxx.supabase.co"
SUPABASE_KEY="your-anon-key"
```

### Frontend `.env.local` (Optional)

```env
VITE_API_URL=http://localhost:3000
```

---

## 📜 License

MIT License - See [LICENSE](LICENSE) for details

---

<div align="center">

**Developed with ❤️ by Altagi**

[Report Bug](https://github.com/AltagiAbdallah/rihlaty-sudan/issues) • [Request Feature](https://github.com/AltagiAbdallah/rihlaty-sudan/issues)

</div>
