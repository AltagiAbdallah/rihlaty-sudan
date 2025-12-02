import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CreateBusDto } from './dto/create-bus.dto';

@Injectable()
export class AdminService {
  constructor(private prisma: PrismaService) {}

  async createTrip(dto: CreateTripDto) {
    const { date, departureTime, ...rest } = dto;

    // Combine date and time into a DateTime
    const dateTime = new Date(`${date}T${departureTime}:00`);

    const trip = await this.prisma.trip.create({
      data: {
        ...rest,
        date: new Date(date),
        departureTime: dateTime,
        features: dto.features || [],
      },
      include: {
        route: true,
        bus: true,
        company: true,
      },
    });

    return trip;
  }

  async getDashboardStats() {
    // Total bookings
    const totalBookings = await this.prisma.booking.count();

    // Total revenue
    const bookings = await this.prisma.booking.findMany({
      where: {
        status: { in: ['CONFIRMED', 'PENDING'] },
      },
      select: {
        totalPrice: true,
      },
    });

    const totalRevenue = bookings.reduce(
      (sum, booking) => sum + booking.totalPrice,
      0,
    );

    // Bookings by status
    const pendingBookings = await this.prisma.booking.count({
      where: { status: 'PENDING' },
    });

    const confirmedBookings = await this.prisma.booking.count({
      where: { status: 'CONFIRMED' },
    });

    const cancelledBookings = await this.prisma.booking.count({
      where: { status: 'CANCELLED' },
    });

    // Total users
    const totalUsers = await this.prisma.user.count();

    // Total trips
    const totalTrips = await this.prisma.trip.count();

    // Recent bookings
    const recentBookings = await this.prisma.booking.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: {
            name: true,
            email: true,
          },
        },
        trip: {
          include: {
            route: true,
            company: true,
          },
        },
      },
    });

    return {
      totalBookings,
      totalRevenue,
      pendingBookings,
      confirmedBookings,
      cancelledBookings,
      totalUsers,
      totalTrips,
      recentBookings: recentBookings.map((b) => ({
        id: b.id,
        user: b.user.name,
        email: b.user.email,
        from: b.trip.route.fromCity,
        to: b.trip.route.toCity,
        company: b.trip.company.name,
        seats: b.seatNumbers,
        totalPrice: b.totalPrice,
        status: b.status,
        date: b.createdAt,
      })),
    };
  }

  async confirmBooking(bookingId: string) {
    return this.prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'CONFIRMED' },
    });
  }

  async getAllBookings() {
    const bookings = await this.prisma.booking.findMany({
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
          },
        },
        trip: {
          include: {
            route: true,
            company: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    return bookings.map((b) => ({
      id: b.id,
      user: {
        name: b.user.name,
        email: b.user.email,
        phone: b.user.phone,
      },
      trip: {
        from: b.trip.route.fromCity,
        to: b.trip.route.toCity,
        date: b.trip.date,
        company: b.trip.company.name,
      },
      seats: b.seatNumbers,
      totalPrice: b.totalPrice,
      status: b.status,
      createdAt: b.createdAt,
    }));
  }

  // ==================== COMPANY MANAGEMENT ====================
  async getAllCompanies() {
    return this.prisma.company.findMany({
      include: {
        buses: true,
        trips: {
          select: {
            id: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createCompany(dto: CreateCompanyDto) {
    // Check if company with same name already exists
    const existing = await this.prisma.company.findFirst({
      where: { name: dto.name },
    });

    if (existing) {
      throw new Error('Company with this name already exists');
    }

    return this.prisma.company.create({
      data: dto,
      include: {
        buses: true,
      },
    });
  }

  async deleteCompany(id: string) {
    // Check if company has active trips
    const company = await this.prisma.company.findUnique({
      where: { id },
      include: {
        trips: {
          where: {
            date: {
              gte: new Date(),
            },
          },
        },
      },
    });

    if (!company) {
      throw new Error('Company not found');
    }

    if (company.trips.length > 0) {
      throw new Error(
        'Cannot delete company with active trips. Please remove or reassign trips first.',
      );
    }

    // Delete associated buses first
    await this.prisma.bus.deleteMany({
      where: { companyId: id },
    });

    // Delete the company
    return this.prisma.company.delete({
      where: { id },
    });
  }

  // ==================== BUS MANAGEMENT ====================
  async getAllBuses() {
    return this.prisma.bus.findMany({
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
        trips: {
          select: {
            id: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async createBus(dto: CreateBusDto) {
    // Verify company exists
    const company = await this.prisma.company.findUnique({
      where: { id: dto.companyId },
    });

    if (!company) {
      throw new Error('Company not found');
    }

    // Check if bus with same plate number already exists
    const existing = await this.prisma.bus.findFirst({
      where: { plateNumber: dto.plateNumber },
    });

    if (existing) {
      throw new Error('Bus with this plate number already exists');
    }

    return this.prisma.bus.create({
      data: dto,
      include: {
        company: true,
      },
    });
  }

  async deleteBus(id: string) {
    // Check if bus has active trips
    const bus = await this.prisma.bus.findUnique({
      where: { id },
      include: {
        trips: {
          where: {
            date: {
              gte: new Date(),
            },
          },
        },
      },
    });

    if (!bus) {
      throw new Error('Bus not found');
    }

    if (bus.trips.length > 0) {
      throw new Error(
        'Cannot delete bus with active trips. Please remove or reassign trips first.',
      );
    }

    return this.prisma.bus.delete({
      where: { id },
    });
  }
}
