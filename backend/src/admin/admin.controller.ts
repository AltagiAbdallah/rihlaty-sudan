import { Controller, Post, Get, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateTripDto } from './dto/create-trip.dto';
import { CreateCompanyDto } from './dto/create-company.dto';
import { CreateBusDto } from './dto/create-bus.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { AdminGuard } from '../auth/guards/admin.guard';
import { BookingsService } from '../bookings/bookings.service';

@Controller('admin')
@UseGuards(JwtAuthGuard, AdminGuard)
export class AdminController {
  constructor(
    private adminService: AdminService,
    private bookingsService: BookingsService,
  ) {}

  @Post('trips')
  async createTrip(@Body() dto: CreateTripDto) {
    return this.adminService.createTrip(dto);
  }

  @Get('dashboard/stats')
  async getDashboardStats() {
    return this.adminService.getDashboardStats();
  }

  @Get('bookings')
  async getAllBookings() {
    return this.adminService.getAllBookings();
  }

  @Patch('bookings/:id/confirm')
  async confirmBooking(@Param('id') id: string) {
    return this.adminService.confirmBooking(id);
  }

  @Patch('bookings/:id/reject-payment')
  async rejectBookingPayment(@Param('id') id: string, @Body('reason') reason: string) {
    return this.bookingsService.rejectBookingPayment(id, reason || 'إثبات دفع غير صحيح');
  }

  @Post('bookings/auto-confirm')
  async autoConfirmPendingBookings() {
    return this.bookingsService.autoConfirmPendingBookings();
  }

  // ==================== COMPANY ENDPOINTS ====================
  @Get('companies')
  async getAllCompanies() {
    return this.adminService.getAllCompanies();
  }

  @Post('companies')
  async createCompany(@Body() dto: CreateCompanyDto) {
    return this.adminService.createCompany(dto);
  }

  @Delete('companies/:id')
  async deleteCompany(@Param('id') id: string) {
    return this.adminService.deleteCompany(id);
  }

  // ==================== BUS ENDPOINTS ====================
  @Get('buses')
  async getAllBuses() {
    return this.adminService.getAllBuses();
  }

  @Post('buses')
  async createBus(@Body() dto: CreateBusDto) {
    return this.adminService.createBus(dto);
  }

  @Delete('buses/:id')
  async deleteBus(@Param('id') id: string) {
    return this.adminService.deleteBus(id);
  }
}
