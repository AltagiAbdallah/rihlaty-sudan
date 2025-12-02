import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Create Admin User
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@rihlaty.com' },
    update: {},
    create: {
      email: 'admin@rihlaty.com',
      password: adminPassword,
      name: 'مدير النظام',
      phone: '0912000000',
      city: 'الخرطوم',
      role: 'ADMIN',
    },
  });
  console.log('✅ Admin user created:', admin.email);

  // Create Test User
  const userPassword = await bcrypt.hash('user123', 10);
  const user = await prisma.user.upsert({
    where: { email: 'user@test.com' },
    update: {},
    create: {
      email: 'user@test.com',
      password: userPassword,
      name: 'أحمد عبدالله',
      phone: '0912345678',
      city: 'الخرطوم',
      role: 'USER',
    },
  });
  console.log('✅ Test user created:', user.email);

  // Create Companies
  const companies = [
    { name: 'العقيدة', phone: '0912300001' },
    { name: 'الشريف', phone: '0912300002' },
    { name: 'أفراس للنقل', phone: '0912300003' },
    { name: 'شريان الشمال', phone: '0912300004' },
    { name: 'قندلة', phone: '0912300005' },
  ];

  const createdCompanies = [];
  for (const company of companies) {
    const c = await prisma.company.upsert({
      where: { name: company.name },
      update: {},
      create: {
        name: company.name,
        contactPhone: company.phone,
      },
    });
    createdCompanies.push(c);
  }
  console.log(`✅ ${createdCompanies.length} companies created`);

  // Create Buses for each company
  const busTypes = ['VIP', 'STANDARD', 'ECONOMY'];
  const createdBuses = [];
  
  for (const company of createdCompanies) {
    for (let i = 0; i < 3; i++) {
      const bus = await prisma.bus.create({
        data: {
          plateNumber: `${company.name.substring(0, 3)}-${Math.floor(Math.random() * 9000) + 1000}`,
          type: busTypes[i % busTypes.length] as any,
          seats: busTypes[i % busTypes.length] === 'VIP' ? 30 : 45,
          companyId: company.id,
        },
      });
      createdBuses.push(bus);
    }
  }
  console.log(`✅ ${createdBuses.length} buses created`);

  // Create Routes
  const routes = [
    { from: 'الخرطوم', to: 'بورتسودان', distance: 680, duration: '10 ساعات' },
    { from: 'الخرطوم', to: 'مدني', distance: 180, duration: '3 ساعات' },
    { from: 'الخرطوم', to: 'نيالا', distance: 1400, duration: '18 ساعات' },
    { from: 'الخرطوم', to: 'الأبيض', distance: 560, duration: '8 ساعات' },
    { from: 'الخرطوم', to: 'كسلا', distance: 480, duration: '7 ساعات' },
    { from: 'مدني', to: 'سنار', distance: 120, duration: '2 ساعات' },
    { from: 'الخرطوم', to: 'عطبرة', distance: 350, duration: '5 ساعات' },
  ];

  const createdRoutes = [];
  for (const route of routes) {
    const r = await prisma.route.upsert({
      where: {
        fromCity_toCity: {
          fromCity: route.from,
          toCity: route.to,
        },
      },
      update: {},
      create: {
        fromCity: route.from,
        toCity: route.to,
        distance: route.distance,
        duration: route.duration,
      },
    });
    createdRoutes.push(r);
  }
  console.log(`✅ ${createdRoutes.length} routes created`);

  // Create Trips (multiple trips for the next 7 days)
  const features = [
    ['WiFi', 'مكيف', 'شحن USB'],
    ['مكيف', 'مقاعد مريحة'],
    ['WiFi', 'مكيف', 'شحن USB', 'وجبات خفيفة'],
  ];

  const createdTrips = [];
  const today = new Date();
  
  for (let day = 0; day < 7; day++) {
    const tripDate = new Date(today);
    tripDate.setDate(today.getDate() + day);

    for (const route of createdRoutes) {
      // Create 2-3 trips per route per day
      const tripsPerDay = Math.floor(Math.random() * 2) + 2;
      
      for (let i = 0; i < tripsPerDay; i++) {
        const randomBus = createdBuses[Math.floor(Math.random() * createdBuses.length)];
        const hour = 6 + (i * 4); // 6 AM, 10 AM, 2 PM
        const departureTime = new Date(tripDate);
        departureTime.setHours(hour, 30, 0, 0);

        const price = randomBus.type === 'VIP' ? 20000 : randomBus.type === 'STANDARD' ? 15000 : 12000;

        const trip = await prisma.trip.create({
          data: {
            date: tripDate,
            departureTime: departureTime,
            price: price,
            routeId: route.id,
            busId: randomBus.id,
            companyId: randomBus.companyId,
            features: features[Math.floor(Math.random() * features.length)],
          },
        });
        createdTrips.push(trip);
      }
    }
  }
  console.log(`✅ ${createdTrips.length} trips created`);

  console.log('🎉 Database seeding completed successfully!');
  console.log('\n📝 Test credentials:');
  console.log('   Admin: admin@rihlaty.com / admin123');
  console.log('   User:  user@test.com / user123');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
