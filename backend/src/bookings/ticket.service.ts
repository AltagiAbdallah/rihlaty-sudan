import { Injectable } from '@nestjs/common';
import * as QRCode from 'qrcode';

@Injectable()
export class TicketService {
  /**
   * Generate a clean, professional HTML ticket for booking confirmation
   */
  async generateTicketHTML(bookingData: {
    bookingId: string;
    status: string;
    passengerName: string;
    from: string;
    to: string;
    date: string;
    time: string;
    seats: number[];
    totalPrice: number;
    operator: string;
    busType: string;
  }): Promise<string> {
    // Generate QR code with booking information
    const qrCodeData = JSON.stringify({
      bookingId: bookingData.bookingId,
      passenger: bookingData.passengerName,
      from: bookingData.from,
      to: bookingData.to,
      date: bookingData.date,
      seats: bookingData.seats,
    });

    const qrCodeImage = await QRCode.toDataURL(qrCodeData, {
      errorCorrectionLevel: 'H',
      type: 'image/png',
      width: 300,
      margin: 1,
    });

    return `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Rihlaty Sudan - Bus Ticket</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
      padding: 40px 20px;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .ticket-container {
      background: white;
      max-width: 520px;
      width: 100%;
      border-radius: 16px;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
      overflow: hidden;
    }
    
    .ticket-header {
      background: linear-gradient(135deg, #DC2626 0%, #991B1B 100%);
      color: white;
      padding: 30px;
      text-align: center;
    }
    
    .ticket-header h1 {
      font-size: 28px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    
    .ticket-header p {
      font-size: 14px;
      opacity: 0.95;
      font-weight: 400;
    }
    
    .ticket-status {
      background: ${bookingData.status === 'CONFIRMED' ? '#10b981' : '#f59e0b'};
      color: white;
      padding: 12px 24px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 14px;
      font-weight: 600;
    }
    
    .booking-id {
      font-size: 13px;
      opacity: 0.95;
    }
    
    .status-label {
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .trip-info {
      padding: 30px;
      border-bottom: 2px dashed #e5e7eb;
    }
    
    .route {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 30px;
    }
    
    .city {
      flex: 1;
      text-align: center;
    }
    
    .city-name {
      font-size: 24px;
      font-weight: 700;
      color: #1f2937;
      margin-bottom: 8px;
    }
    
    .city-label {
      font-size: 12px;
      color: #6b7280;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .arrow-icon {
      font-size: 32px;
      color: #DC2626;
      margin: 0 20px;
    }
    
    .details-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 20px;
      margin-bottom: 20px;
    }
    
    .detail-item {
      background: #f9fafb;
      padding: 16px;
      border-radius: 8px;
    }
    
    .detail-label {
      font-size: 12px;
      color: #6b7280;
      margin-bottom: 6px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    
    .detail-value {
      font-size: 16px;
      font-weight: 700;
      color: #1f2937;
    }
    
    .seats-section {
      background: #fef2f2;
      border: 2px solid #fecaca;
      border-radius: 8px;
      padding: 16px;
      margin-top: 20px;
    }
    
    .seats-label {
      font-size: 12px;
      color: #991b1b;
      margin-bottom: 10px;
      font-weight: 600;
      text-transform: uppercase;
    }
    
    .seats-list {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }
    
    .seat-badge {
      background: #DC2626;
      color: white;
      padding: 8px 16px;
      border-radius: 6px;
      font-size: 14px;
      font-weight: 600;
    }
    
    .price-section {
      background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
      color: white;
      padding: 20px 30px;
      text-align: center;
      border-bottom: 2px dashed #e5e7eb;
    }
    
    .price-label {
      font-size: 12px;
      opacity: 0.8;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .price-amount {
      font-size: 36px;
      font-weight: 700;
      direction: ltr;
    }
    
    .qr-section {
      padding: 30px;
      text-align: center;
      background: #fafafa;
    }
    
    .qr-code {
      background: white;
      padding: 20px;
      border-radius: 12px;
      display: inline-block;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
      margin-bottom: 16px;
    }
    
    .qr-code img {
      display: block;
      width: 200px;
      height: 200px;
    }
    
    .qr-instruction {
      font-size: 13px;
      color: #6b7280;
      margin-bottom: 8px;
    }
    
    .instructions {
      background: #fffbeb;
      border-right: 4px solid #f59e0b;
      padding: 20px;
      margin: 20px 30px;
      border-radius: 8px;
    }
    
    .instructions-title {
      font-size: 14px;
      font-weight: 700;
      color: #92400e;
      margin-bottom: 12px;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .instructions ul {
      list-style: none;
      padding: 0;
    }
    
    .instructions li {
      font-size: 13px;
      color: #78350f;
      margin-bottom: 8px;
      padding-right: 20px;
      position: relative;
      line-height: 1.6;
    }
    
    .instructions li:before {
      content: "•";
      position: absolute;
      right: 0;
      font-weight: bold;
      color: #f59e0b;
    }
    
    .footer {
      background: #1f2937;
      color: white;
      padding: 24px;
      text-align: center;
    }
    
    .footer-title {
      font-size: 16px;
      font-weight: 700;
      margin-bottom: 8px;
    }
    
    .footer-subtitle {
      font-size: 13px;
      opacity: 0.8;
      margin-bottom: 16px;
    }
    
    .footer-contact {
      font-size: 12px;
      opacity: 0.7;
      line-height: 1.6;
    }
    
    @media print {
      body {
        background: white;
        padding: 0;
      }
      
      .ticket-container {
        box-shadow: none;
        max-width: 100%;
      }
    }
  </style>
</head>
<body>
  <div class="ticket-container">
    <!-- Header -->
    <div class="ticket-header">
      <h1>Rihlaty Sudan</h1>
      <p>Bus Ticket Confirmation</p>
    </div>
    
    <!-- Status Bar -->
    <div class="ticket-status">
      <div class="booking-id">Booking ID: ${bookingData.bookingId}</div>
      <div class="status-label">
        <span>Status: ${bookingData.status === 'CONFIRMED' ? 'CONFIRMED' : 'PENDING'}</span>
        <span>${bookingData.status === 'CONFIRMED' ? '✓' : '⏱'}</span>
      </div>
    </div>
    
    <!-- Trip Information -->
    <div class="trip-info">
      <!-- Route -->
      <div class="route">
        <div class="city">
          <div class="city-name">${bookingData.from}</div>
          <div class="city-label">From</div>
        </div>
        <div class="arrow-icon">→</div>
        <div class="city">
          <div class="city-name">${bookingData.to}</div>
          <div class="city-label">To</div>
        </div>
      </div>
      
      <!-- Details Grid -->
      <div class="details-grid">
        <div class="detail-item">
          <div class="detail-label">Date</div>
          <div class="detail-value">${bookingData.date}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Time</div>
          <div class="detail-value">${bookingData.time}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Operator</div>
          <div class="detail-value">${bookingData.operator}</div>
        </div>
        <div class="detail-item">
          <div class="detail-label">Bus Type</div>
          <div class="detail-value">${bookingData.busType}</div>
        </div>
      </div>
      
      <!-- Seats -->
      <div class="seats-section">
        <div class="seats-label">Seats: ${bookingData.seats.join(', ')}</div>
        <div class="seats-list">
          ${bookingData.seats.map(seat => `<div class="seat-badge">${seat}</div>`).join('')}
        </div>
      </div>
    </div>
    
    <!-- Price Section -->
    <div class="price-section">
      <div class="price-label">Total Price</div>
      <div class="price-amount">${bookingData.totalPrice.toLocaleString('en-US')} SDG</div>
    </div>
    
    <!-- QR Code -->
    <div class="qr-section">
      <div class="qr-code">
        <img src="${qrCodeImage}" alt="Booking QR Code">
      </div>
      <div class="qr-instruction">Scan this QR code when boarding</div>
    </div>
    
    <!-- Important Instructions -->
    <div class="instructions">
      <div class="instructions-title">
        <span>⚠️</span>
        <span>Important Instructions:</span>
      </div>
      <ul>
        <li>Please arrive 30 minutes before departure</li>
        <li>Present this ticket to the driver when boarding</li>
        <li>Keep your luggage below 20kg per person</li>
        <li>Cancellations allowed 24h before departure</li>
      </ul>
    </div>
    
    <!-- Footer -->
    <div class="footer">
      <div class="footer-title">Thank you for choosing Rihlaty Sudan</div>
      <div class="footer-subtitle">For support: support@rihlaty.sd | +249 123 456 789</div>
      <div class="footer-contact">Passenger: ${bookingData.passengerName}</div>
    </div>
  </div>
</body>
</html>
    `.trim();
  }
}
