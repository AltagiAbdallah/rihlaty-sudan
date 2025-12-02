import { Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';

@Injectable()
export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    // Configure email transporter
    // For production, use environment variables
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER || 'your-email@gmail.com',
        pass: process.env.SMTP_PASS || 'your-app-password',
      },
    });
  }

  async sendBookingConfirmation(
    email: string,
    bookingData: {
      bookingId: string;
      passengerName: string;
      from: string;
      to: string;
      date: string;
      time: string;
      seats: number[];
      totalPrice: number;
      operator: string;
    },
  ) {
    const mailOptions = {
      from: `"رحلتي - Rihlaty" <${process.env.SMTP_USER || 'noreply@rihlaty.com'}>`,
      to: email,
      subject: `تأكيد الحجز - رقم ${bookingData.bookingId}`,
      html: `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: 'Arial', sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%); color: white; padding: 30px; text-align: center; }
            .header h1 { margin: 0; font-size: 28px; }
            .content { padding: 30px; }
            .booking-card { background: #f9fafb; border-radius: 8px; padding: 20px; margin: 20px 0; border-right: 4px solid #DC2626; }
            .detail-row { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid #e5e7eb; }
            .detail-label { color: #6b7280; font-size: 14px; }
            .detail-value { color: #111827; font-weight: bold; }
            .route { background: white; padding: 20px; border-radius: 8px; margin: 15px 0; }
            .route-cities { display: flex; justify-content: space-between; align-items: center; }
            .city { text-align: center; }
            .city-name { font-size: 20px; font-weight: bold; color: #DC2626; }
            .arrow { color: #9ca3af; font-size: 24px; }
            .seats-badge { display: inline-block; background: #DC2626; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px; margin: 2px; }
            .total-price { background: #DC2626; color: white; padding: 20px; border-radius: 8px; text-align: center; margin: 20px 0; }
            .total-price .amount { font-size: 32px; font-weight: bold; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 12px; }
            .button { display: inline-block; background: #DC2626; color: white; padding: 12px 30px; text-decoration: none; border-radius: 8px; margin: 10px 0; }
            .success-icon { font-size: 48px; margin-bottom: 10px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="success-icon">✓</div>
              <h1>تم تأكيد حجزك بنجاح!</h1>
              <p style="margin: 10px 0 0 0; opacity: 0.9;">شكراً لاستخدامك منصة رحلتي</p>
            </div>
            
            <div class="content">
              <p style="font-size: 16px; color: #111827;">عزيزي/عزيزتي <strong>${bookingData.passengerName}</strong>،</p>
              <p style="color: #6b7280;">تم تأكيد حجزك بنجاح. إليك تفاصيل رحلتك:</p>
              
              <div class="booking-card">
                <div class="detail-row">
                  <span class="detail-label">رقم الحجز</span>
                  <span class="detail-value">${bookingData.bookingId}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">الشركة</span>
                  <span class="detail-value">${bookingData.operator}</span>
                </div>
                <div class="detail-row">
                  <span class="detail-label">التاريخ</span>
                  <span class="detail-value">${bookingData.date}</span>
                </div>
                <div class="detail-row" style="border: none;">
                  <span class="detail-label">وقت المغادرة</span>
                  <span class="detail-value">${bookingData.time}</span>
                </div>
              </div>
              
              <div class="route">
                <div class="route-cities">
                  <div class="city">
                    <div class="city-name">${bookingData.from}</div>
                    <div style="color: #6b7280; font-size: 14px; margin-top: 5px;">نقطة المغادرة</div>
                  </div>
                  <div class="arrow">←</div>
                  <div class="city">
                    <div class="city-name">${bookingData.to}</div>
                    <div style="color: #6b7280; font-size: 14px; margin-top: 5px;">نقطة الوصول</div>
                  </div>
                </div>
              </div>
              
              <div style="margin: 20px 0;">
                <div style="color: #6b7280; margin-bottom: 8px;">المقاعد المحجوزة:</div>
                <div>
                  ${bookingData.seats.map(seat => `<span class="seats-badge">مقعد ${seat}</span>`).join('')}
                </div>
              </div>
              
              <div class="total-price">
                <div style="font-size: 14px; opacity: 0.9; margin-bottom: 5px;">إجمالي المبلغ</div>
                <div class="amount">${bookingData.totalPrice.toLocaleString('ar-SD')} جنيه</div>
              </div>
              
              <div style="background: #fef3c7; border-right: 4px solid #f59e0b; padding: 15px; border-radius: 8px; margin: 20px 0;">
                <strong style="color: #92400e;">تعليمات هامة:</strong>
                <ul style="margin: 10px 0; color: #78350f; line-height: 1.6;">
                  <li>يرجى الوصول إلى محطة المغادرة قبل 30 دقيقة من موعد الرحلة</li>
                  <li>احتفظ برقم الحجز أو رمز QR لإظهاره عند الصعود</li>
                  <li>يمكنك تحميل تذكرتك الإلكترونية من حسابك في المنصة</li>
                </ul>
              </div>
              
              <div style="text-align: center;">
                <a href="${process.env.FRONTEND_URL || 'http://localhost:5173'}/my-trips" class="button">
                  عرض تفاصيل الحجز
                </a>
              </div>
            </div>
            
            <div class="footer">
              <p style="margin: 5px 0;"><strong>رحلتي - Rihlaty Sudan</strong></p>
              <p style="margin: 5px 0;">منصة حجز تذاكر السفر في السودان</p>
              <p style="margin: 15px 0 5px 0;">هل تحتاج مساعدة؟ تواصل معنا:</p>
              <p style="margin: 5px 0;">البريد الإلكتروني: support@rihlaty.com | الهاتف: +249 123 456 789</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`✓ Booking confirmation email sent to ${email}`);
      return { success: true };
    } catch (error) {
      console.error('✗ Error sending email:', error);
      // Don't throw error - email failure shouldn't block booking
      return { success: false, error };
    }
  }

  async sendBookingCancellation(
    email: string,
    cancellationData: {
      bookingId: string;
      passengerName: string;
      from: string;
      to: string;
      date: string;
      refundAmount: number;
    },
  ) {
    const mailOptions = {
      from: `"رحلتي - Rihlaty" <${process.env.SMTP_USER || 'noreply@rihlaty.com'}>`,
      to: email,
      subject: `إلغاء الحجز - رقم ${cancellationData.bookingId}`,
      html: `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: 'Arial', sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%); color: white; padding: 30px; text-align: center; }
            .content { padding: 30px; }
            .info-box { background: #fef2f2; border-right: 4px solid #DC2626; padding: 20px; border-radius: 8px; margin: 20px 0; }
            .refund-box { background: #d1fae5; border-right: 4px solid #10b981; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>تم إلغاء حجزك</h1>
            </div>
            
            <div class="content">
              <p>عزيزي/عزيزتي <strong>${cancellationData.passengerName}</strong>،</p>
              <p>تم إلغاء حجزك رقم <strong>${cancellationData.bookingId}</strong> بنجاح.</p>
              
              <div class="info-box">
                <strong>تفاصيل الحجز الملغى:</strong>
                <p style="margin: 10px 0;">المسار: ${cancellationData.from} ← ${cancellationData.to}</p>
                <p style="margin: 10px 0;">التاريخ: ${cancellationData.date}</p>
              </div>
              
              <div class="refund-box">
                <p style="margin: 0; color: #065f46;">سيتم استرجاع المبلغ</p>
                <p style="font-size: 32px; font-weight: bold; color: #047857; margin: 10px 0;">${cancellationData.refundAmount.toLocaleString('ar-SD')} جنيه</p>
                <p style="margin: 0; color: #065f46; font-size: 14px;">خلال 3-5 أيام عمل</p>
              </div>
              
              <p style="color: #6b7280;">نأمل أن نخدمك في رحلات قادمة.</p>
            </div>
            
            <div class="footer">
              <p><strong>رحلتي - Rihlaty Sudan</strong></p>
              <p>support@rihlaty.com | +249 123 456 789</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`✓ Cancellation email sent to ${email}`);
      return { success: true };
    } catch (error) {
      console.error('✗ Error sending email:', error);
      return { success: false, error };
    }
  }

  async sendContactConfirmation(
    email: string,
    contactData: {
      name: string;
      subject: string;
      message: string;
    },
  ) {
    const mailOptions = {
      from: `"رحلتي - Rihlaty" <${process.env.SMTP_USER || 'noreply@rihlaty.com'}>`,
      to: email,
      subject: 'تأكيد استلام رسالتك - رحلتي',
      html: `
        <!DOCTYPE html>
        <html dir="rtl" lang="ar">
        <head>
          <meta charset="UTF-8">
          <style>
            body { font-family: 'Arial', sans-serif; background-color: #f5f5f5; margin: 0; padding: 20px; }
            .container { max-width: 600px; margin: 0 auto; background: white; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1); }
            .header { background: linear-gradient(135deg, #DC2626 0%, #7F1D1D 100%); color: white; padding: 30px; text-align: center; }
            .content { padding: 30px; }
            .footer { background: #f9fafb; padding: 20px; text-align: center; color: #6b7280; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>شكراً لتواصلك معنا</h1>
            </div>
            
            <div class="content">
              <p>عزيزي/عزيزتي <strong>${contactData.name}</strong>،</p>
              <p>تلقينا رسالتك بنجاح وسيقوم فريقنا بالرد عليك في أقرب وقت ممكن.</p>
              
              <div style="background: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
                <p style="margin: 5px 0;"><strong>الموضوع:</strong> ${contactData.subject}</p>
                <p style="margin: 5px 0;"><strong>رسالتك:</strong></p>
                <p style="margin: 10px 0; color: #6b7280;">${contactData.message}</p>
              </div>
              
              <p style="color: #6b7280;">نسعد بخدمتك دائماً.</p>
            </div>
            
            <div class="footer">
              <p><strong>رحلتي - Rihlaty Sudan</strong></p>
              <p>support@rihlaty.com | +249 123 456 789</p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    try {
      await this.transporter.sendMail(mailOptions);
      console.log(`✓ Contact confirmation email sent to ${email}`);
      return { success: true };
    } catch (error) {
      console.error('✗ Error sending email:', error);
      return { success: false, error };
    }
  }
}
