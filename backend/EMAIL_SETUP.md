# Email Notifications Setup Guide

This guide explains how to configure email notifications for the Rihlaty platform.

## Overview

The platform sends automated emails for:
- ✅ **Booking Confirmations** - When payment is submitted and confirmed
- ❌ **Booking Cancellations** - When a booking is cancelled with refund details
- 📧 **Contact Form Submissions** - Confirmation to users who submit contact forms

## Configuration

### 1. Environment Variables

Copy the example environment file and update with your SMTP credentials:

```bash
cd backend
cp .env.example .env
```

### 2. SMTP Settings

Update these variables in your `.env` file:

```env
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
FRONTEND_URL=http://localhost:5173
```

### 3. Gmail Setup (Recommended)

If using Gmail:

1. **Enable 2-Factor Authentication**
   - Go to Google Account Settings
   - Security → 2-Step Verification → Turn On

2. **Generate App Password**
   - Go to https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Rihlaty Platform"
   - Copy the generated 16-character password
   - Use this as `SMTP_PASS` in your `.env` file

3. **Update .env**
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=yourname@gmail.com
   SMTP_PASS=xxxx xxxx xxxx xxxx  # Your app password
   ```

### 4. Other Email Providers

#### **Outlook/Hotmail**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

#### **Yahoo**
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-app-password  # Generate from Yahoo Account Security
```

#### **Custom SMTP Server**
```env
SMTP_HOST=mail.yourdomain.com
SMTP_PORT=587  # or 465 for SSL
SMTP_USER=noreply@yourdomain.com
SMTP_PASS=your-smtp-password
```

## Email Templates

### Booking Confirmation Email

Sent when a user uploads payment proof and booking is confirmed.

**Includes:**
- ✅ Success confirmation
- 🎫 Booking reference number
- 🚌 Trip details (from, to, date, time)
- 💺 Seat numbers
- 💰 Total price
- 📋 Important instructions
- 🔗 Link to view booking

### Cancellation Email

Sent when a user cancels a booking.

**Includes:**
- ℹ️ Cancellation confirmation
- 📄 Cancelled booking details
- 💵 Refund amount and timeline
- 📞 Support contact information

### Contact Form Confirmation

Sent when a user submits the contact form.

**Includes:**
- 🙏 Thank you message
- 📝 Copy of their message
- ⏱️ Expected response time
- 📧 Support email and phone

## Testing

### Test Email Sending

1. **Restart the backend** to load new environment variables:
   ```bash
   docker compose restart backend
   ```

2. **Submit a booking** with payment proof
   - The system will send a confirmation email automatically

3. **Check logs** for email status:
   ```bash
   docker compose logs backend | grep "email"
   ```

   You should see:
   ```
   ✓ Booking confirmation email sent to user@example.com
   ```

### Test Contact Form

1. Go to `/contact` page
2. Fill in the form with a valid email
3. Submit
4. Check the email inbox for confirmation

## Troubleshooting

### Emails Not Sending

**Check 1: Environment Variables**
```bash
docker compose exec backend env | grep SMTP
```

**Check 2: Container Logs**
```bash
docker compose logs backend --tail=50
```

**Check 3: Test SMTP Connection**
Create a test file in backend:
```typescript
// backend/test-email.ts
import * as nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  host: 'smtp.gmail.com',
  port: 587,
  secure: false,
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password',
  },
});

transporter.sendMail({
  from: 'your-email@gmail.com',
  to: 'test@example.com',
  subject: 'Test Email',
  text: 'This is a test email',
}).then(() => {
  console.log('✓ Email sent successfully');
}).catch(err => {
  console.error('✗ Error:', err);
});
```

### Common Issues

**Issue: "Invalid login" error**
- Solution: Use App Password, not regular Gmail password
- Enable 2FA first, then generate App Password

**Issue: "Connection timeout"**
- Solution: Check firewall/network settings
- Try port 465 with `secure: true`

**Issue: Emails in spam folder**
- Solution: Add SPF/DKIM records to your domain
- Use a verified sending domain
- Send from a professional email address

**Issue: Rate limiting**
- Gmail: ~500 emails/day for free accounts
- Solution: Use a dedicated email service (SendGrid, Mailgun)

## Production Recommendations

### For Production Deployment:

1. **Use Dedicated Email Service**
   - [SendGrid](https://sendgrid.com) - 100 emails/day free
   - [Mailgun](https://mailgun.com) - 5,000 emails/month free
   - [Amazon SES](https://aws.amazon.com/ses/) - Very cheap, pay-as-you-go

2. **Add Email Queue**
   - Use Bull/BullMQ for background email processing
   - Prevents blocking API requests
   - Enables retry logic

3. **Monitor Delivery**
   - Track bounce rates
   - Monitor spam complaints
   - Log all email attempts

4. **Security Best Practices**
   - Never commit `.env` file
   - Use environment variables in deployment
   - Rotate SMTP credentials regularly

## Email Service Integration

### SendGrid Example

```bash
npm install @sendgrid/mail
```

```typescript
// email.service.ts
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY);

const msg = {
  to: email,
  from: 'noreply@rihlaty.com',
  subject: 'Booking Confirmation',
  html: htmlTemplate,
};

await sgMail.send(msg);
```

## Support

For issues or questions:
- 📧 Email: support@rihlaty.com
- 📱 Phone: +249 123 456 789
- 💬 GitHub Issues: [Create Issue](https://github.com/yourrepo/rihlaty/issues)

---

**Last Updated:** December 2025
