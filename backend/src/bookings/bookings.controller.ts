import { Controller, Post, Get, Patch, Body, Param, UseGuards, Request, Res } from '@nestjs/common';
import { Response } from 'express';
import { BookingsService } from './bookings.service';
import { TicketService } from './ticket.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('bookings')
@UseGuards(JwtAuthGuard)
export class BookingsController {
  constructor(
    private bookingsService: BookingsService,
    private ticketService: TicketService,
  ) {}

  @Post()
  async createBooking(@Request() req, @Body() dto: CreateBookingDto) {
    return this.bookingsService.createBooking(req.user.id, dto);
  }

  @Get('my-trips')
  async getMyTrips(@Request() req) {
    return this.bookingsService.getUserBookings(req.user.id);
  }

  @Get(':id/ticket')
  async getTicket(@Request() req, @Param('id') id: string, @Res() res: Response) {
    const ticket = await this.bookingsService.getBookingTicket(req.user.id, id);
    const ticketHTML = await this.ticketService.generateTicketHTML(ticket);
    
    res.setHeader('Content-Type', 'text/html');
    res.send(ticketHTML);
  }

  @Patch(':id/payment')
  async submitPayment(@Request() req, @Param('id') id: string, @Body('paymentUrl') paymentUrl: string) {
    return this.bookingsService.submitPaymentProof(req.user.id, id, paymentUrl);
  }

  @Patch(':id/cancel')
  async cancelBooking(@Request() req, @Param('id') id: string) {
    return this.bookingsService.cancelBooking(req.user.id, id);
  }
}
