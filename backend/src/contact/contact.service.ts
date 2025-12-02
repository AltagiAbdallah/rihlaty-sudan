import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateContactDto } from './dto/create-contact.dto';
import { EmailService } from '../email/email.service';

@Injectable()
export class ContactService {
  constructor(
    private prisma: PrismaService,
    private emailService: EmailService,
  ) {}

  async createContact(dto: CreateContactDto) {
    const { name, phone, email, subject, message } = dto;

    // Save to database
    const contact = await this.prisma.contact.create({
      data: {
        name,
        phone,
        email: email || null,
        subject,
        message,
        status: 'NEW',
      },
    });

    // Send confirmation email if email provided
    if (email) {
      await this.emailService.sendContactConfirmation(email, {
        name,
        subject,
        message,
      });
    }

    return {
      success: true,
      message: 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.',
      contactId: contact.id,
    };
  }

  async getAllContacts() {
    return this.prisma.contact.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async updateContactStatus(id: string, status: string) {
    return this.prisma.contact.update({
      where: { id },
      data: { status: status as any },
    });
  }
}
