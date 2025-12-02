import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SearchTripsDto } from './dto/search-trips.dto';

@Injectable()
export class TripsService {
  constructor(private prisma: PrismaService) {}

  async searchTrips(query: SearchTripsDto) {
    const { from, to, date, company } = query;

    // Build dynamic where clause
    const where: any = {};

    // Only show future trips by default
    if (!date) {
      where.date = {
        gte: new Date(),
      };
    }

    if (from || to) {
      where.route = {};
      if (from) where.route.fromCity = from;
      if (to) where.route.toCity = to;
    }

    if (date) {
      // Parse the date string (format: YYYY-MM-DD)
      const searchDate = new Date(date + 'T00:00:00.000Z');
      const nextDay = new Date(searchDate);
      nextDay.setDate(nextDay.getDate() + 1);

      where.date = {
        gte: searchDate,
        lt: nextDay,
      };
    }

    if (company) {
      where.company = {
        name: company,
      };
    }

    // Fetch trips with related data - optimized query
    const trips = await this.prisma.trip.findMany({
      where,
      include: {
        route: {
          select: {
            fromCity: true,
            toCity: true,
            duration: true,
          },
        },
        bus: {
          select: {
            type: true,
            seats: true,
            images: true,
          },
        },
        company: {
          select: {
            id: true,
            name: true,
          },
        },
        bookings: {
          select: {
            seatNumbers: true,
          },
          where: {
            status: {
              in: ['CONFIRMED', 'PENDING'],
            },
          },
        },
      },
      orderBy: {
        departureTime: 'asc',
      },
      take: 100, // Limit to 100 trips for performance
    });

    // Calculate available seats for each trip
    return trips.map((trip) => {
      const bookedSeats = trip.bookings.reduce(
        (acc, booking) => acc + booking.seatNumbers.length,
        0,
      );

      return {
        id: trip.id,
        from: trip.route.fromCity,
        to: trip.route.toCity,
        date: trip.date,
        time: trip.departureTime.toISOString().split('T')[1].slice(0, 5), // Extract time
        price: trip.price,
        operator: trip.company.name,
        companyId: trip.company.id,
        type: trip.bus.type,
        availableSeats: trip.bus.seats - bookedSeats,
        totalSeats: trip.bus.seats,
        duration: trip.route.duration,
        features: trip.features,
        busImages: trip.bus.images || [], // Include bus images
      };
    });
  }

  async getTripById(id: string) {
    const trip = await this.prisma.trip.findUnique({
      where: { id },
      include: {
        route: true,
        bus: true,
        company: true,
        bookings: {
          select: {
            seatNumbers: true,
          },
        },
      },
    });

    if (!trip) {
      return null;
    }

    // Get all booked seat numbers
    const bookedSeats = trip.bookings.flatMap((booking) => booking.seatNumbers);

    // Generate seat map
    const seats = Array.from({ length: trip.bus.seats }, (_, i) => ({
      id: `${trip.id}-${i + 1}`,
      number: i + 1,
      isOccupied: bookedSeats.includes(i + 1),
      isSelected: false,
    }));

    return {
      id: trip.id,
      from: trip.route.fromCity,
      to: trip.route.toCity,
      date: trip.date,
      time: trip.departureTime.toISOString().split('T')[1].slice(0, 5),
      price: trip.price,
      operator: trip.company.name,
      companyId: trip.company.id,
      type: trip.bus.type,
      availableSeats: trip.bus.seats - bookedSeats.length,
      totalSeats: trip.bus.seats,
      duration: trip.route.duration,
      features: trip.features,
      seats,
      busImages: trip.bus.images || [], // Include bus images
    };
  }

  async getAllTrips() {
    return this.searchTrips({});
  }
}
