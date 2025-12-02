# Rihlaty Sudan - Backend API

Backend service for Rihlaty Sudan bus booking platform built with **NestJS**, **PostgreSQL**, and **Prisma ORM**.

## 🚀 Tech Stack

- **Runtime:** Node.js
- **Framework:** NestJS (Enterprise-grade Node.js framework)
- **Database:** PostgreSQL
- **ORM:** Prisma (Type-safe database client)
- **Authentication:** JWT (JSON Web Tokens) + Passport
- **Validation:** class-validator
- **Containerization:** Docker & Docker Compose

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)
- [Git](https://git-scm.com/)

## 🛠️ Installation & Setup

### Step 1: Install Dependencies

```bash
cd backend
npm install
```

### Step 2: Start PostgreSQL Database

Using Docker Compose (Recommended):

```bash
npm run docker:up
```

This will start:
- PostgreSQL on `localhost:5432`
- pgAdmin (Database UI) on `http://localhost:5050`

**pgAdmin Credentials:**
- Email: `admin@rihlaty.com`
- Password: `admin`

### Step 3: Configure Environment Variables

Copy the `.env.example` file:

```bash
cp .env.example .env
```

The `.env` file is already configured for local development. **Important:** Change `JWT_SECRET` in production!

### Step 4: Run Database Migrations

Generate Prisma Client and create database tables:

```bash
npm run prisma:generate
npm run prisma:migrate
```

When prompted for migration name, enter: `init`

### Step 5: Seed Database with Sample Data

```bash
npm run prisma:seed
```

This will create:
- Admin user: `admin@rihlaty.com` / `admin123`
- Test user: `user@test.com` / `user123`
- 5 bus companies
- 15 buses
- 7 routes
- 100+ trips for the next 7 days

### Step 6: Start the Development Server

```bash
npm run dev
```

The API will be available at: **http://localhost:3000/api**

## 📡 API Endpoints

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | No |
| POST | `/auth/login` | Login user | No |
| GET | `/auth/me` | Get current user | Yes |

**Register Example:**
```json
POST /api/auth/register
{
  "email": "test@example.com",
  "password": "password123",
  "name": "أحمد محمد",
  "phone": "0912345678",
  "city": "الخرطوم"
}
```

**Login Example:**
```json
POST /api/auth/login
{
  "email": "user@test.com",
  "password": "user123"
}

Response:
{
  "user": {
    "id": "uuid",
    "email": "user@test.com",
    "name": "أحمد عبدالله",
    "role": "USER"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Trips (`/api/trips`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/trips` | Search trips (with filters) | No |
| GET | `/trips/:id` | Get trip details with seats | No |

**Search Trips Example:**
```
GET /api/trips?from=الخرطوم&to=بورتسودان&date=2024-06-20&company=العقيدة
```

### Bookings (`/api/bookings`)

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/bookings` | Create new booking | Yes |
| GET | `/bookings/my-trips` | Get user's bookings | Yes |
| PATCH | `/bookings/:id/cancel` | Cancel booking | Yes |

**Create Booking Example:**
```json
POST /api/bookings
Authorization: Bearer YOUR_JWT_TOKEN

{
  "tripId": "trip-uuid",
  "seatNumbers": [1, 2, 15]
}
```

### Admin (`/api/admin`) - Protected Routes

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/admin/trips` | Create new trip | Admin |
| GET | `/admin/dashboard/stats` | Get dashboard statistics | Admin |
| GET | `/admin/bookings` | Get all bookings | Admin |
| PATCH | `/admin/bookings/:id/confirm` | Confirm booking | Admin |

**Admin Login:**
```json
POST /api/auth/login
{
  "email": "admin@rihlaty.com",
  "password": "admin123"
}
```

## 🗄️ Database Schema

### Main Tables

- **users** - User accounts (customers & admins)
- **companies** - Bus operating companies
- **buses** - Individual buses with type (VIP/Standard/Economy)
- **routes** - Fixed routes between cities
- **trips** - Scheduled trips (route + bus + date/time)
- **bookings** - User reservations

### Relationships

```
Company (1) → (N) Bus
Company (1) → (N) Trip
Route (1) → (N) Trip
Bus (1) → (N) Trip
User (1) → (N) Booking
Trip (1) → (N) Booking
```

## 🔧 Useful Commands

```bash
# Development
npm run dev              # Start development server with hot reload

# Database
npm run prisma:studio    # Open Prisma Studio (Database GUI)
npm run prisma:migrate   # Create new migration
npm run prisma:seed      # Seed database
npm run prisma:reset     # Reset database (WARNING: Deletes all data)

# Docker
npm run docker:up        # Start PostgreSQL
npm run docker:down      # Stop PostgreSQL

# Production
npm run build            # Build for production
npm run start            # Start production server

# Testing
npm run test             # Run tests
```

## 🔐 Authentication Flow

1. User registers or logs in → Receives JWT token
2. Frontend stores token in localStorage/context
3. Include token in requests: `Authorization: Bearer TOKEN`
4. Backend validates token using Passport JWT strategy
5. Protected routes check `@UseGuards(JwtAuthGuard)`
6. Admin routes additionally check `@UseGuards(AdminGuard)`

## 🎯 Key Features Implemented

✅ **User Authentication** - JWT-based auth with password hashing  
✅ **Role-Based Access** - User and Admin roles  
✅ **Trip Search** - Dynamic filtering by city, date, company  
✅ **Seat Management** - Real-time seat availability  
✅ **Booking System** - Seat validation & conflict prevention  
✅ **Admin Dashboard** - Statistics, trip management, booking confirmation  
✅ **Type Safety** - Full TypeScript with Prisma-generated types  
✅ **Validation** - DTOs with class-validator  
✅ **Error Handling** - Proper HTTP exceptions  

## 🌐 Connecting Frontend

Update your React app to use the backend:

```typescript
// Example: Login
const response = await fetch('http://localhost:3000/api/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password }),
});
const { user, token } = await response.json();

// Save token
localStorage.setItem('token', token);

// Use token in requests
const trips = await fetch('http://localhost:3000/api/trips?from=الخرطوم', {
  headers: {
    'Authorization': `Bearer ${token}`,
  },
});
```

## 📦 Deployment

### Option 1: Railway (Recommended)

1. Create account on [Railway.app](https://railway.app/)
2. Install Railway CLI: `npm i -g @railway/cli`
3. Login: `railway login`
4. Deploy: `railway up`
5. Add PostgreSQL: `railway add postgresql`
6. Set environment variables in Railway dashboard

### Option 2: DigitalOcean App Platform

1. Connect GitHub repository
2. Select backend folder
3. Add PostgreSQL database
4. Deploy

### Option 3: AWS EC2

1. Launch Ubuntu EC2 instance
2. Install Node.js and PostgreSQL
3. Clone repository
4. Run with PM2: `pm2 start dist/main.js`

## 🐛 Troubleshooting

**Database connection error:**
```bash
# Make sure Docker is running
docker ps

# Restart containers
npm run docker:down
npm run docker:up
```

**Prisma Client error:**
```bash
# Regenerate Prisma Client
npm run prisma:generate
```

**Port already in use:**
```bash
# Change PORT in .env file
PORT=3001
```

## 📚 Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)

## 👨‍💻 Author

**Fatima** - Full Stack Developer

## 📄 License

MIT License
