# 🚀 Quick Start Guide - Rihlaty Backend

Follow these steps to get your backend running in **5 minutes**!

## Step-by-Step Setup

### 1️⃣ Install Dependencies
```powershell
cd backend
npm install
```
⏱️ This will take 2-3 minutes.

### 2️⃣ Start PostgreSQL Database
```powershell
npm run docker:up
```
✅ This starts PostgreSQL in Docker. Make sure Docker Desktop is running!

### 3️⃣ Setup Database
```powershell
npm run prisma:generate
npm run prisma:migrate
```
When asked for migration name, type: `init` and press Enter.

### 4️⃣ Seed Database with Sample Data
```powershell
npm run prisma:seed
```
✅ This creates companies, routes, trips, and test users.

### 5️⃣ Start Backend Server
```powershell
npm run dev
```
🎉 Backend is now running at: **http://localhost:3000/api**

---

## 🧪 Test the API

### Test Login (using PowerShell):
```powershell
$body = @{
    email = "user@test.com"
    password = "user123"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://localhost:3000/api/auth/login" -Method POST -Body $body -ContentType "application/json"
```

### Test Search Trips:
```powershell
Invoke-RestMethod -Uri "http://localhost:3000/api/trips?from=الخرطوم&to=بورتسودان"
```

---

## 📊 View Database (Optional)

**Option 1: Prisma Studio** (Recommended)
```powershell
npm run prisma:studio
```
Opens at: http://localhost:5555

**Option 2: pgAdmin**
- Open: http://localhost:5050
- Login: `admin@rihlaty.com` / `admin`
- Add Server:
  - Host: `postgres`
  - Port: `5432`
  - Username: `postgres`
  - Password: `postgres`
  - Database: `rihlaty_sudan`

---

## 🔐 Test Accounts

**Admin Account:**
- Email: `admin@rihlaty.com`
- Password: `admin123`

**User Account:**
- Email: `user@test.com`
- Password: `user123`

---

## ❌ Troubleshooting

**Problem: Docker not running**
```
Solution: Start Docker Desktop, then run: npm run docker:up
```

**Problem: Port 3000 already in use**
```
Solution: Edit .env file and change PORT=3000 to PORT=3001
```

**Problem: Prisma Client errors**
```powershell
npm run prisma:generate
```

---

## 🎯 Next Steps

1. ✅ Backend is running
2. 🔄 Connect your React frontend to the API
3. 📝 Replace mock data with API calls
4. 🚀 Deploy to production (Railway, Vercel, AWS)

---

## 📞 Need Help?

Check the full README.md for detailed documentation!
