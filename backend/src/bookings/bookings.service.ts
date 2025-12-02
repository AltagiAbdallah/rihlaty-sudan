import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class BookingsService {
  constructor(
    private prisma: PrismaService,
    private emailService: EmailService,
  ) {}

  /**
   * Auto-confirm pending bookings after 1 hour if no issues
   * This would typically run as a scheduled job (cron)
   */
  async autoConfirmPendingBookings() {
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    
    const pendingBookings = await this.prisma.booking.findMany({
      where: {
        status: 'PENDING',
        createdAt: {
          lte: oneHourAgo,
        },
      },
    });

    const confirmedIds: string[] = [];
    
    for (const booking of pendingBookings) {
      await this.prisma.booking.update({
        where: { id: booking.id },
        data: { status: 'CONFIRMED' },
      });
      confirmedIds.push(booking.id);
    }

    return {
      message: `Auto-confirmed ${confirmedIds.length} bookings`,
      confirmedBookings: confirmedIds,
    };
  }

  async createBooking(userId: string, dto: CreateBookingDto) {
    const { tripId, seatNumbers } = dto;

    // Validate trip exists
    const trip = await this.prisma.trip.findUnique({
      where: { id: tripId },
      include: {
        bus: true,
        bookings: {
          select: {
            seatNumbers: true,
          },
        },
      },
    });

    if (!trip) {
      throw new NotFoundException('Trip not found');
    }

    // Get all currently booked seats for this trip
    const bookedSeats = trip.bookings.flatMap((b) => b.seatNumbers);

    // Check if any requested seats are already booked
    const conflictingSeats = seatNumbers.filter((seat) =>
      bookedSeats.includes(seat),
    );

    if (conflictingSeats.length > 0) {
      throw new BadRequestException(
        `Seats ${conflictingSeats.join(', ')} are already booked`,
      );
    }

    // Validate seat numbers are within bus capacity
    const invalidSeats = seatNumbers.filter(
      (seat) => seat < 1 || seat > trip.bus.seats,
    );

    if (invalidSeats.length > 0) {
      throw new BadRequestException(
        `Invalid seat numbers: ${invalidSeats.join(', ')}`,
      );
    }

    // Calculate total price
    const totalPrice = trip.price * seatNumbers.length;

    // Auto-confirm booking based on business logic
    // Rules:
    // 1. If booking is less than 4 seats → Auto-confirm
    // 2. If user has previous confirmed bookings → Auto-confirm (trusted customer)
    // 3. Otherwise → Pending (needs manual review)
    
    const previousConfirmedBookings = await this.prisma.booking.count({
      where: {
        userId,
        status: 'CONFIRMED',
      },
    });

    const isTrustedCustomer = previousConfirmedBookings > 0;
    const isSmallBooking = seatNumbers.length <= 3;
    
    // Auto-confirm if trusted customer OR small booking
    const autoConfirm = isTrustedCustomer || isSmallBooking;
    const bookingStatus = autoConfirm ? 'CONFIRMED' : 'PENDING';

    // Create booking
    const booking = await this.prisma.booking.create({
      data: {
        userId,
        tripId,
        seatNumbers,
        totalPrice,
        status: bookingStatus,
      },
      include: {
        trip: {
          include: {
            route: true,
            company: true,
            bus: true,
          },
        },
      },
    });

    return {
      id: booking.id,
      tripId: booking.tripId,
      trip: {
        id: booking.trip.id,
        from: booking.trip.route.fromCity,
        to: booking.trip.route.toCity,
        date: booking.trip.date,
        time: booking.trip.departureTime.toISOString().split('T')[1].slice(0, 5),
        operator: booking.trip.company.name,
        type: booking.trip.bus.type,
      },
      seats: booking.seatNumbers,
      totalPrice: booking.totalPrice,
      status: booking.status,
      date: booking.createdAt,
    };
  }

  async getUserBookings(userId: string) {
    const bookings = await this.prisma.booking.findMany({
      where: { userId },
      include: {
        trip: {
          include: {
            route: true,
            company: true,
            bus: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return bookings.map((booking) => ({
      id: booking.id,
      tripId: booking.tripId,
      trip: {
        id: booking.trip.id,
        from: booking.trip.route.fromCity,
        to: booking.trip.route.toCity,
        date: booking.trip.date,
        time: booking.trip.departureTime.toISOString().split('T')[1].slice(0, 5),
        operator: booking.trip.company.name,
        type: booking.trip.bus.type,
      },
      seats: booking.seatNumbers,
      totalPrice: booking.totalPrice,
      status: booking.status,
      paymentUrl: booking.paymentUrl,
      date: booking.createdAt,
    }));
  }

  async submitPaymentProof(userId: string, bookingId: string, paymentUrl: string) {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id: bookingId,
        userId,
      },
      include: {
        trip: {
          include: {
            route: true,
            company: true,
            bus: true,
          },
        },
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.status === 'CANCELLED') {
      throw new BadRequestException('Cannot submit payment for cancelled booking');
    }

    if (booking.status === 'CONFIRMED' && booking.paymentUrl) {
      throw new BadRequestException('Payment proof already submitted and confirmed');
    }

    // Update booking with payment proof and auto-confirm (modern UX)
    // Admin can review and reject/refund later if payment is invalid
    const updatedBooking = await this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        paymentUrl,
        status: 'CONFIRMED', // Auto-confirm for better user experience
      },
      include: {
        trip: {
          include: {
            route: true,
            company: true,
            bus: true,
          },
        },
        user: true, // Include user for email
      },
    });

    // Send confirmation email
    if (updatedBooking.user.email) {
      await this.emailService.sendBookingConfirmation(
        updatedBooking.user.email,
        {
          bookingId: updatedBooking.id,
          passengerName: updatedBooking.user.name,
          from: updatedBooking.trip.route.fromCity,
          to: updatedBooking.trip.route.toCity,
          date: new Date(updatedBooking.trip.date).toLocaleDateString('ar-SD'),
          time: updatedBooking.trip.departureTime.toISOString().split('T')[1].slice(0, 5),
          seats: updatedBooking.seatNumbers,
          totalPrice: updatedBooking.totalPrice,
          operator: updatedBooking.trip.company.name,
        },
      );
    }

    return {
      id: updatedBooking.id,
      tripId: updatedBooking.tripId,
      trip: {
        id: updatedBooking.trip.id,
        from: updatedBooking.trip.route.fromCity,
        to: updatedBooking.trip.route.toCity,
        date: updatedBooking.trip.date,
        time: updatedBooking.trip.departureTime.toISOString().split('T')[1].slice(0, 5),
        operator: updatedBooking.trip.company.name,
        type: updatedBooking.trip.bus.type,
      },
      seats: updatedBooking.seatNumbers,
      totalPrice: updatedBooking.totalPrice,
      status: updatedBooking.status,
      paymentUrl: updatedBooking.paymentUrl,
      date: updatedBooking.createdAt,
      message: '✓ تم تأكيد حجزك بنجاح! يمكنك الآن تتبع رحلتك من صفحة "حجوزاتي"',
    };
  }

  async cancelBooking(userId: string, bookingId: string) {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id: bookingId,
        userId,
      },
      include: {
        trip: true,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (booking.status === 'CANCELLED') {
      throw new BadRequestException('Booking already cancelled');
    }

    if (booking.status === 'CONFIRMED') {
      throw new BadRequestException('Cannot cancel confirmed booking');
    }

    // Check if cancellation is at least 24 hours before trip departure
    const now = new Date();
    const tripDateTime = new Date(booking.trip.date);
    const [hours, minutes] = booking.trip.departureTime.toISOString().split('T')[1].split(':');
    tripDateTime.setHours(parseInt(hours), parseInt(minutes));

    const hoursDifference = (tripDateTime.getTime() - now.getTime()) / (1000 * 60 * 60);

    let refundAmount = 0;
    let refundPercentage = 0;

    if (hoursDifference >= 24) {
      // Full refund if cancelled 24+ hours before departure
      refundAmount = booking.totalPrice;
      refundPercentage = 100;
    } else if (hoursDifference > 0) {
      // No refund if cancelled less than 24 hours but before departure
      refundAmount = 0;
      refundPercentage = 0;
    } else {
      // Cannot cancel after departure
      throw new BadRequestException('Cannot cancel booking after trip departure');
    }

    const updatedBooking = await this.prisma.booking.update({
      where: { id: bookingId },
      data: { status: 'CANCELLED' },
      include: {
        trip: {
          include: {
            route: true,
            company: true,
          },
        },
        user: true, // Include user for email
      },
    });

    // Send cancellation email
    if (updatedBooking.user.email && refundAmount > 0) {
      await this.emailService.sendBookingCancellation(
        updatedBooking.user.email,
        {
          bookingId: updatedBooking.id,
          passengerName: updatedBooking.user.name,
          from: updatedBooking.trip.route.fromCity,
          to: updatedBooking.trip.route.toCity,
          date: new Date(updatedBooking.trip.date).toLocaleDateString('ar-SD'),
          refundAmount,
        },
      );
    }

    return {
      id: updatedBooking.id,
      status: updatedBooking.status,
      refundAmount,
      refundPercentage,
      message:
        refundPercentage === 100
          ? 'تم إلغاء الحجز بنجاح. سيتم استرداد المبلغ كاملاً.'
          : 'تم إلغاء الحجز. لا يمكن استرداد المبلغ لأن الإلغاء تم قبل أقل من 24 ساعة من موعد الرحلة.',
    };
  }

  async rejectBookingPayment(bookingId: string, reason: string) {
    const booking = await this.prisma.booking.findUnique({
      where: { id: bookingId },
      include: {
        user: true,
        trip: {
          include: {
            route: true,
            company: true,
          },
        },
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    if (!booking.paymentUrl) {
      throw new BadRequestException('No payment proof to reject');
    }

    // Cancel booking and mark for refund
    const updatedBooking = await this.prisma.booking.update({
      where: { id: bookingId },
      data: {
        status: 'CANCELLED',
      },
    });

    return {
      id: updatedBooking.id,
      status: updatedBooking.status,
      refundAmount: booking.totalPrice,
      reason,
      message: `تم رفض إثبات الدفع وإلغاء الحجز. السبب: ${reason}`,
      userNotification: `عذراً، تم رفض حجزك بسبب: ${reason}. سيتم استرداد ${booking.totalPrice} ج.س`,
    };
  }

  async getBookingTicket(userId: string, bookingId: string) {
    const booking = await this.prisma.booking.findFirst({
      where: {
        id: bookingId,
        userId: userId,
      },
      include: {
        trip: {
          include: {
            route: true,
            company: true,
            bus: true,
          },
        },
        user: true,
      },
    });

    if (!booking) {
      throw new NotFoundException('Booking not found');
    }

    return {
      bookingId: booking.id,
      status: booking.status,
      passengerName: booking.user.name,
      from: booking.trip.route.fromCity,
      to: booking.trip.route.toCity,
      date: new Date(booking.trip.date).toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      time: booking.trip.departureTime.toISOString().split('T')[1].slice(0, 5),
      seats: booking.seatNumbers,
      totalPrice: booking.totalPrice,
      operator: booking.trip.company.name,
      busType: booking.trip.bus.type,
    };
  }
}
