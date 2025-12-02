import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { TripsModule } from './trips/trips.module';
import { BookingsModule } from './bookings/bookings.module';
import { AdminModule } from './admin/admin.module';
import { UploadModule } from './upload/upload.module';
import { ContactModule } from './contact/contact.module';
import { EmailModule } from './email/email.module';

@Module({
  imports: [
    // Configuration module for environment variables
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    
    // Database module
    PrismaModule,
    
    // Feature modules
    AuthModule,
    TripsModule,
    BookingsModule,
    AdminModule,
    UploadModule,
    ContactModule,
    EmailModule,
  ],
})
export class AppModule {}
