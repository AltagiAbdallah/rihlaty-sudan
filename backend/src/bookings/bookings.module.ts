import { Module } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { BookingsController } from './bookings.controller';
import { TicketService } from './ticket.service';
import { EmailModule } from '../email/email.module';

@Module({
  imports: [EmailModule],
  controllers: [BookingsController],
  providers: [BookingsService, TicketService],
  exports: [TicketService],
})
export class BookingsModule {}
