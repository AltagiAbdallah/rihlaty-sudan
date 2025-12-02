import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, Navigation, Bus, AlertCircle, CheckCircle, Upload, QrCode, Download, X } from 'lucide-react';
import { bookingsAPI, uploadAPI, API_BASE_URL } from '../src/services/api';
import QRCodeLib from 'qrcode';
import jsPDF from 'jspdf';
import { BookingCardSkeleton } from '../components/Skeletons';

interface Booking {
  id: string;
  tripId: string;
  trip: {
    id: string;
    from: string;
    to: string;
    date: string;
    time: string;
    operator: string;
    type: string;
  };
  seats: number[];
  totalPrice: number;
  status: 'PENDING' | 'CONFIRMED' | 'CANCELLED';
  paymentUrl?: string;
  date: string;
}

// Ticket Modal Component
const TicketModal: React.FC<{ booking: Booking; onClose: () => void }> = ({ booking, onClose }) => {
  const [qrDataUrl, setQrDataUrl] = useState('');

  useEffect(() => {
    const generateQR = async () => {
      // Generate URL for ticket view
      const ticketUrl = `${window.location.origin}/#/ticket/${booking.id}`;
      const url = await QRCodeLib.toDataURL(ticketUrl, { width: 150 });
      setQrDataUrl(url);
    };
    generateQR();
  }, [booking]);

  const tripDate = new Date(booking.trip.date).toLocaleDateString('ar-EG', { 
    weekday: 'long',
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto" onClick={onClose}>
      <div className="bg-white max-w-3xl w-full my-8 rounded-2xl shadow-2xl" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100 transition-colors z-10"
        >
          <X size={24} className="text-gray-600" />
        </button>

        {/* Ticket Container */}
        <div className="border-t-[5px] border-brand-red">
          {/* Header */}
          <div className="p-6 flex justify-between items-center border-b border-dashed border-gray-300">
            <div>
              <h1 className="text-3xl font-bold text-brand-red mb-1">رحلتي <span className="text-lg">Rihlaty</span></h1>
              <p className="text-sm text-gray-600">سافر بسهولة وأمان</p>
            </div>
            <div className="text-right">
              <div className={`inline-block px-4 py-1 rounded-lg text-sm font-bold mb-2 ${
                booking.status === 'CONFIRMED' ? 'bg-green-500 text-white' : 'bg-yellow-500 text-white'
              }`}>
                {booking.status === 'CONFIRMED' ? 'مؤكد / CONFIRMED' : 'بانتظار الدفع / PENDING'}
              </div>
              <div className="text-base font-bold">رقم الحجز: #{booking.id.slice(0, 8).toUpperCase()}</div>
            </div>
          </div>

          {/* QR Section */}
          <div className="bg-[#0F172A] text-white p-6 flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold mb-2">{booking.trip.from} ← {booking.trip.to}</h2>
              <div className="text-base opacity-90">{tripDate} | {booking.trip.time}</div>
            </div>
            {qrDataUrl && (
              <div className="bg-white p-3 rounded-lg text-center">
                <img src={qrDataUrl} alt="QR Code" className="w-24 h-24" />
                <div className="text-xs text-black mt-1">امسح للصعود</div>
              </div>
            )}
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-white">
            <div>
              <div className="text-xs text-gray-500 mb-1">شركة النقل (Operator)</div>
              <div className="font-bold text-[#0F172A]">{booking.trip.operator}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">نوع الباص (Bus Type)</div>
              <div className="font-bold text-[#0F172A]">{booking.trip.type}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">وقت المغادرة (Departure)</div>
              <div className="font-bold text-[#0F172A]">{booking.trip.time}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">عدد المقاعد (Seats)</div>
              <div className="font-bold text-[#0F172A]">{booking.seats.length}</div>
            </div>
          </div>

          {/* Seats Table */}
          <div className="px-6 pb-6">
            <h3 className="font-bold text-lg mb-3">تفاصيل المقاعد (Seat Details)</h3>
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-right p-3 text-brand-red border-b-2 border-brand-red">رقم المقعد</th>
                  <th className="text-right p-3 text-brand-red border-b-2 border-brand-red">الحالة</th>
                </tr>
              </thead>
              <tbody>
                {booking.seats.map(seat => (
                  <tr key={seat} className="border-b border-gray-200">
                    <td className="p-3"><strong>{seat}</strong></td>
                    <td className="p-3">محجوز</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Price */}
          <div className="px-6 py-4 bg-gray-50 text-right">
            <div className="text-xl font-bold text-brand-red">
              إجمالي المبلغ: {booking.totalPrice.toLocaleString()} ج.س
            </div>
          </div>

          {/* Footer Info */}
          <div className="grid md:grid-cols-2 gap-6 p-6 border-t border-gray-200 text-sm text-gray-600">
            <div>
              <h4 className="font-bold text-[#0F172A] mb-2">⚠️ سياسة الإلغاء (Cancellation)</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>يجب إلغاء التذكرة قبل 24 ساعة من موعد الرحلة لاسترداد المبلغ.</li>
                <li>لا يوجد استرداد في حال عدم الحضور.</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-[#0F172A] mb-2">ℹ️ تعليمات هامة (Instructions)</h4>
              <ul className="space-y-1 list-disc list-inside">
                <li>يرجى الحضور قبل 30 دقيقة من موعد المغادرة.</li>
                <li>يجب إبراز بطاقة الهوية ورقم الحجز عند الصعود.</li>
              </ul>
            </div>
          </div>

          {/* Contact Bar */}
          <div className="bg-brand-red text-white text-center py-3 text-sm">
            هل تحتاج مساعدة؟ تواصل معنا: <a href="mailto:support@rihlaty.sd" className="font-bold underline">support@rihlaty.sd</a>
          </div>
        </div>
      </div>
    </div>
  );
};

const MyTrips: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [uploadingPayment, setUploadingPayment] = useState<string | null>(null);
  const [qrCodeModal, setQrCodeModal] = useState<{ show: boolean; booking: Booking | null }>({ show: false, booking: null });

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const data = await bookingsAPI.getMyTrips();
      setBookings(data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    } finally {
      setLoading(false);
    }
  };

  const canCancelBooking = (booking: Booking): { canCancel: boolean; reason?: string } => {
    // Check if booking is already cancelled or completed
    if (booking.status === 'CANCELLED') {
      return { canCancel: false, reason: 'الحجز ملغى بالفعل' };
    }
    
    // Combine date and time for accurate comparison
    const tripDate = new Date(booking.trip.date);
    const [hours, minutes] = booking.trip.time.split(':');
    tripDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const now = new Date();
    const hoursUntilTrip = (tripDate.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    // Check if trip has already passed
    if (tripDate < now) {
      return { canCancel: false, reason: 'لا يمكن إلغاء رحلة منتهية' };
    }
    
    // Check if more than 24 hours before departure
    if (hoursUntilTrip < 24) {
      return { canCancel: false, reason: 'يجب الإلغاء قبل 24 ساعة من الموعد' };
    }
    
    return { canCancel: true };
  };

  const handleCancelBooking = async (bookingId: string, booking: Booking) => {
    const { canCancel, reason } = canCancelBooking(booking);
    
    if (!canCancel) {
      alert(reason);
      return;
    }
    
    if (!confirm('هل أنت متأكد من إلغاء هذا الحجز؟\n\nملاحظة: سيتم استرداد المبلغ كاملاً لأن الإلغاء قبل 24 ساعة من موعد الرحلة.')) {
      return;
    }

    try {
      setCancellingId(bookingId);
      const result = await bookingsAPI.cancel(bookingId);
      alert(result.message || 'تم إلغاء الحجز بنجاح');
      // Refresh bookings list
      await fetchBookings();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء إلغاء الحجز');
    } finally {
      setCancellingId(null);
    }
  };

  const handlePaymentProofUpload = async (bookingId: string, file: File) => {
    if (file.size > 3 * 1024 * 1024) {
      alert('حجم الملف كبير جداً. الحد الأقصى 3 ميجابايت');
      return;
    }

    try {
      setUploadingPayment(bookingId);
      // Upload the file first
      const uploadResult = await uploadAPI.uploadPaymentProof(file);
      // Submit payment proof to booking
      await bookingsAPI.submitPaymentProof(bookingId, uploadResult.url);
      alert('✓ تم تأكيد حجزك بنجاح!\n\nيمكنك الآن تتبع رحلتك والحصول على تذكرتك الإلكترونية.');
      // Refresh bookings
      await fetchBookings();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء رفع إثبات الدفع');
    } finally {
      setUploadingPayment(null);
    }
  };

  const handleShowQRCode = async (booking: Booking) => {
    setQrCodeModal({ show: true, booking });
  };

  const downloadTicket = async (booking: Booking) => {
    try {
      // Generate QR code with URL
      const ticketUrl = `${window.location.origin}/#/ticket/${booking.id}`;
      const qrDataUrl = await QRCodeLib.toDataURL(ticketUrl, { width: 150 });
      
      const tripDate = new Date(booking.trip.date).toLocaleDateString('ar-EG', { 
        weekday: 'long',
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });

      const ticketHTML = `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <title>Rihlaty Ticket - ${booking.id.slice(0, 8).toUpperCase()}</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f0f2f5;
            margin: 0;
            padding: 20px;
            color: #0F172A;
        }
        .ticket-container {
            max-width: 800px;
            margin: 0 auto;
            background-color: #fff;
            border-top: 5px solid #D32F2F;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
        }
        
        .header {
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px dashed #ccc;
        }
        .brand-logo h1 {
            color: #D32F2F;
            margin: 0;
            font-size: 32px;
        }
        .brand-logo p {
            margin: 0;
            font-size: 14px;
            color: #666;
        }
        .booking-status {
            text-align: left;
        }
        .status-badge {
            background-color: ${booking.status === 'CONFIRMED' ? '#2ecc71' : '#f39c12'};
            color: white;
            padding: 5px 15px;
            border-radius: 4px;
            font-weight: bold;
            font-size: 14px;
            display: inline-block;
            margin-bottom: 5px;
        }
        .booking-id {
            font-size: 16px;
            font-weight: bold;
        }

        .qr-section {
            background-color: #0F172A;
            color: white;
            padding: 20px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .route-info h2 {
            margin: 0;
            font-size: 24px;
        }
        .route-date {
            font-size: 16px;
            opacity: 0.9;
            margin-top: 5px;
        }
        .qr-code-box {
            background: white;
            padding: 10px;
            border-radius: 4px;
            text-align: center;
        }
        .qr-code-box img {
            width: 100px;
            height: 100px;
        }

        .details-grid {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr 1fr;
            gap: 15px;
            padding: 20px;
            background-color: #fff;
        }
        .detail-item strong {
            display: block;
            color: #666;
            font-size: 12px;
            margin-bottom: 4px;
        }
        .detail-item span {
            font-weight: bold;
            font-size: 16px;
            color: #0F172A;
        }

        .passenger-section {
            padding: 0 20px 20px 20px;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 10px;
        }
        th {
            background-color: #f3f4f6;
            text-align: right;
            padding: 10px;
            color: #D32F2F;
            border-bottom: 2px solid #D32F2F;
        }
        td {
            padding: 10px;
            border-bottom: 1px solid #eee;
        }
        .price-total {
            text-align: left;
            padding: 20px;
            background-color: #f9f9f9;
            font-size: 20px;
            font-weight: bold;
            color: #D32F2F;
        }

        .footer-info {
            padding: 20px;
            font-size: 13px;
            color: #555;
            border-top: 1px solid #eee;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }
        .footer-info h4 {
            color: #0F172A;
            margin-top: 0;
        }
        .contact-bar {
            background-color: #D32F2F;
            color: white;
            text-align: center;
            padding: 10px;
            font-size: 14px;
        }
        .contact-bar a {
            color: white;
            text-decoration: none;
            font-weight: bold;
        }
        .arrow { font-family: monospace; }
        
        @media print {
            body { padding: 0; background: white; }
            .ticket-container { box-shadow: none; }
            .print-button { display: none; }
        }
        
        .print-button {
            position: fixed;
            top: 20px;
            left: 20px;
            background-color: #D32F2F;
            color: white;
            border: none;
            padding: 12px 24px;
            font-size: 16px;
            font-weight: bold;
            border-radius: 8px;
            cursor: pointer;
            box-shadow: 0 4px 6px rgba(0,0,0,0.2);
            z-index: 1000;
        }
        .print-button:hover {
            background-color: #b71c1c;
        }
    </style>
</head>
<body>

<button class="print-button" onclick="window.print()">🖨️ طباعة التذكرة</button>

<div class="ticket-container">
    
    <div class="header">
        <div class="brand-logo">
            <h1>رحلتي <span style="font-size:20px;">Rihlaty</span></h1>
            <p>سافر بسهولة وأمان</p>
        </div>
        <div class="booking-status">
            <div class="status-badge">${booking.status === 'CONFIRMED' ? 'مؤكد / CONFIRMED' : 'بانتظار الدفع / PENDING'}</div>
            <div class="booking-id">رقم الحجز: #${booking.id.slice(0, 8).toUpperCase()}</div>
        </div>
    </div>

    <div class="qr-section">
        <div class="route-info">
            <h2>${booking.trip.from} <span class="arrow">←</span> ${booking.trip.to}</h2>
            <div class="route-date">${tripDate} | ${booking.trip.time}</div>
        </div>
        <div class="qr-code-box">
            <img src="${qrDataUrl}" alt="QR Code" />
            <div style="font-size:10px; color:#000; margin-top:5px;">امسح للصعود</div>
        </div>
    </div>

    <div class="details-grid">
        <div class="detail-item">
            <strong>شركة النقل (Operator)</strong>
            <span>${booking.trip.operator}</span>
        </div>
        <div class="detail-item">
            <strong>نوع الباص (Bus Type)</strong>
            <span>${booking.trip.type}</span>
        </div>
        <div class="detail-item">
            <strong>وقت المغادرة (Departure)</strong>
            <span>${booking.trip.time}</span>
        </div>
        <div class="detail-item">
            <strong>عدد المقاعد (Seats)</strong>
            <span>${booking.seats.length}</span>
        </div>
    </div>

    <div class="passenger-section">
        <h3>تفاصيل المقاعد (Seat Details)</h3>
        <table>
            <thead>
                <tr>
                    <th>رقم المقعد</th>
                    <th>الحالة</th>
                </tr>
            </thead>
            <tbody>
                ${booking.seats.map(seat => `
                <tr>
                    <td><strong>${seat}</strong></td>
                    <td>محجوز</td>
                </tr>
                `).join('')}
            </tbody>
        </table>
    </div>

    <div class="price-total">
        إجمالي المبلغ: ${booking.totalPrice.toLocaleString()} ج.س
    </div>

    <div class="footer-info">
        <div class="policy">
            <h4>⚠️ سياسة الإلغاء (Cancellation)</h4>
            <ul>
                <li>يجب إلغاء التذكرة قبل 24 ساعة من موعد الرحلة لاسترداد المبلغ.</li>
                <li>لا يوجد استرداد في حال عدم الحضور.</li>
            </ul>
        </div>
        <div class="instructions">
            <h4>ℹ️ تعليمات هامة (Instructions)</h4>
            <ul>
                <li>يرجى الحضور قبل 30 دقيقة من موعد المغادرة.</li>
                <li>يجب إبراز بطاقة الهوية ورقم الحجز عند الصعود.</li>
            </ul>
        </div>
    </div>

    <div class="contact-bar">
        هل تحتاج مساعدة؟ تواصل معنا: <a href="mailto:support@rihlaty.sd">support@rihlaty.sd</a>
    </div>

</div>

</body>
</html>`;

      // Create blob and download
      const blob = new Blob([ticketHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Rihlaty-Ticket-${booking.id.slice(0, 8)}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      // Also open in new tab for immediate viewing/printing
      const newWindow = window.open();
      if (newWindow) {
        newWindow.document.write(ticketHTML);
        newWindow.document.close();
      }
    } catch (error) {
      console.error('Error generating ticket:', error);
      alert('حدث خطأ في إنشاء التذكرة');
    }
  };

  const getBookingStatus = (booking: Booking) => {
    if (booking.status === 'CANCELLED') return 'cancelled';
    
    // Combine date and time for accurate comparison
    const tripDate = new Date(booking.trip.date);
    const [hours, minutes] = booking.trip.time.split(':');
    tripDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    
    const now = new Date();
    
    if (tripDate < now) return 'completed';
    return 'upcoming';
  };

  const filteredBookings = bookings.filter(b => {
    const status = getBookingStatus(b);
    return filter === 'all' || status === filter;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 py-10 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="mb-6">
            <div className="h-8 w-48 bg-gray-200 rounded animate-pulse mb-2"></div>
            <div className="h-4 w-64 bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div className="grid gap-6">
            {[1, 2, 3].map(i => (
              <BookingCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  const getStatusColor = (status: string) => {
      switch(status) {
          case 'upcoming': return 'bg-blue-100 text-blue-700 border-blue-200';
          case 'completed': return 'bg-green-100 text-green-700 border-green-200';
          case 'cancelled': return 'bg-red-100 text-red-700 border-red-200';
          default: return 'bg-gray-100 text-gray-700';
      }
  };

  const getStatusLabel = (status: string) => {
      switch(status) {
          case 'upcoming': return 'رحلة قادمة';
          case 'completed': return 'مكتملة';
          case 'cancelled': return 'ملغية';
          default: return status;
      }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-3xl mx-auto space-y-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-8">
            <h1 className="text-2xl font-bold text-gray-900">حجوزاتي</h1>
            
            {/* Filters */}
            <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-100">
                <button 
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${filter === 'all' ? 'bg-slate-900 text-white' : 'text-gray-500 hover:bg-slate-50'}`}
                >
                    الكل
                </button>
                <button 
                    onClick={() => setFilter('upcoming')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${filter === 'upcoming' ? 'bg-blue-600 text-white' : 'text-gray-500 hover:bg-slate-50'}`}
                >
                    قادمة
                </button>
                <button 
                    onClick={() => setFilter('completed')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${filter === 'completed' ? 'bg-green-600 text-white' : 'text-gray-500 hover:bg-slate-50'}`}
                >
                    سابقة
                </button>
                <button 
                    onClick={() => setFilter('cancelled')}
                    className={`px-4 py-2 rounded-lg text-sm font-bold transition-colors ${filter === 'cancelled' ? 'bg-red-600 text-white' : 'text-gray-500 hover:bg-slate-50'}`}
                >
                    ملغية
                </button>
            </div>
        </div>

        {/* Trips List */}
        <div className="space-y-4">
            {filteredBookings.length > 0 ? (
                filteredBookings.map(booking => {
                    const status = getBookingStatus(booking);
                    const tripDate = new Date(booking.trip.date).toLocaleDateString('ar-EG');
                    
                    return (
                    <div key={booking.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                        <div className="flex flex-col md:flex-row justify-between gap-6">
                            
                            {/* Trip Info */}
                            <div className="flex-1 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center gap-2">
                                        <div className={`px-3 py-1 rounded-full text-xs font-bold border ${
                                          booking.status === 'PENDING' 
                                            ? 'bg-yellow-100 text-yellow-700 border-yellow-200' 
                                            : getStatusColor(status)
                                        } flex items-center gap-1`}>
                                            {booking.status === 'PENDING' && <AlertCircle size={12} />}
                                            {status === 'upcoming' && booking.status !== 'PENDING' && <Clock size={12} />}
                                            {status === 'completed' && <CheckCircle size={12} />}
                                            {status === 'cancelled' && <AlertCircle size={12} />}
                                            {booking.status === 'PENDING' ? 'بانتظار الدفع' : getStatusLabel(status)}
                                        </div>
                                        <span className="text-xs text-gray-400 font-mono">#{booking.id.slice(0, 8).toUpperCase()}</span>
                                    </div>
                                    <div className="text-right md:hidden">
                                         <div className="font-bold text-brand-red">{booking.totalPrice.toLocaleString()} ج.س</div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex flex-col items-center gap-1">
                                        <div className="font-bold text-lg text-gray-900">{booking.trip.time}</div>
                                        <div className="text-xs text-gray-500">{tripDate}</div>
                                    </div>
                                    
                                    <div className="flex-1 flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-brand-red"></div>
                                        <div className="h-[2px] flex-1 bg-gray-200 relative">
                                            <Bus size={14} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-gray-400 bg-white px-1" />
                                        </div>
                                        <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                                    </div>

                                    <div className="flex flex-col items-center gap-1">
                                        <div className="font-bold text-lg text-gray-900">--:--</div>
                                        <div className="text-xs text-gray-500">الوصول</div>
                                    </div>
                                </div>

                                <div className="flex justify-between items-center text-sm">
                                    <div className="font-bold text-gray-800">{booking.trip.from}</div>
                                    <div className="font-bold text-gray-800">{booking.trip.to}</div>
                                </div>

                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 p-2 rounded-lg">
                                        <Bus size={14} />
                                        <span>شركة {booking.trip.operator}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-xs text-gray-700 bg-blue-50 p-2 rounded-lg">
                                        <span className="font-bold">المقاعد:</span>
                                        <span className="font-mono">{booking.seats.join(', ')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="border-t md:border-t-0 md:border-r border-gray-100 pt-4 md:pt-0 md:pr-6 flex flex-row md:flex-col justify-between items-end md:items-center md:justify-center gap-3 min-w-[140px]">
                                <div className="hidden md:block text-center mb-2">
                                    <div className="font-bold text-xl text-brand-red">{booking.totalPrice.toLocaleString()}</div>
                                    <div className="text-xs text-gray-500">ج.س</div>
                                </div>

                                {status === 'upcoming' && (
                                    <>
                                        {booking.status === 'PENDING' && !booking.paymentUrl && (
                                            <div className="w-full mb-2">
                                                <label 
                                                    htmlFor={`payment-${booking.id}`}
                                                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-white text-sm font-bold py-2 px-4 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                                                >
                                                    {uploadingPayment === booking.id ? (
                                                        <span>جاري الرفع...</span>
                                                    ) : (
                                                        <>
                                                            <Upload size={16} />
                                                            رفع إثبات الدفع
                                                        </>
                                                    )}
                                                </label>
                                                <input 
                                                    id={`payment-${booking.id}`}
                                                    type="file" 
                                                    accept="image/*"
                                                    onChange={(e) => {
                                                        const file = e.target.files?.[0];
                                                        if (file) handlePaymentProofUpload(booking.id, file);
                                                    }}
                                                    className="hidden"
                                                    disabled={uploadingPayment === booking.id}
                                                />
                                            </div>
                                        )}
                                        {booking.paymentUrl && (
                                            <div className="w-full mb-2 text-xs text-green-600 bg-green-50 p-2 rounded-lg text-center font-bold">
                                                ✓ تم رفع إثبات الدفع
                                            </div>
                                        )}
                                        {booking.status === 'CONFIRMED' && (
                                            <>
                                                <button 
                                                    onClick={() => handleShowQRCode(booking)}
                                                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white text-sm font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all mb-2 shadow-md"
                                                >
                                                    <QrCode size={18} />
                                                    عرض رمز QR
                                                </button>
                                                <button 
                                                    onClick={() => downloadTicket(booking)}
                                                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white text-sm font-bold py-2.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all mb-2 shadow-md"
                                                >
                                                    <Download size={18} />
                                                    طباعة التذكرة
                                                </button>
                                            </>
                                        )}
                                        {(() => {
                                            const { canCancel, reason } = canCancelBooking(booking);
                                            return (
                                                <button 
                                                    onClick={() => handleCancelBooking(booking.id, booking)}
                                                    disabled={!canCancel || cancellingId === booking.id}
                                                    className="w-full bg-white border border-gray-200 text-gray-600 hover:bg-gray-50 text-sm font-bold py-2 px-4 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                                    title={!canCancel ? reason : ''}
                                                >
                                                    {cancellingId === booking.id ? 'جاري الإلغاء...' : 
                                                     !canCancel ? reason : 'إلغاء الحجز'}
                                                </button>
                                            );
                                        })()}
                                    </>
                                )}
                                {status === 'completed' && (
                                     <button className="w-full bg-gray-100 text-gray-600 text-sm font-bold py-2 px-4 rounded-xl cursor-not-allowed">
                                        تمت الرحلة
                                    </button>
                                )}
                                 {status === 'cancelled' && (
                                     <button className="w-full bg-red-50 text-red-400 text-sm font-bold py-2 px-4 rounded-xl cursor-not-allowed">
                                        ملغية
                                    </button>
                                )}
                            </div>

                        </div>
                    </div>
                    );
                })
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-200 border-dashed">
                    <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <Bus size={32} />
                    </div>
                    <h3 className="font-bold text-gray-900 mb-1">لا توجد رحلات</h3>
                    <p className="text-gray-500 text-sm mb-6">لم تقم بحجز أي رحلات في هذه القائمة بعد</p>
                    <button onClick={() => navigate('/')} className="text-brand-red font-bold hover:underline">
                        احجز رحلة الآن
                    </button>
                </div>
            )}
        </div>

      </div>

      {/* QR Code Modal - Full Ticket Display */}
      {qrCodeModal.show && qrCodeModal.booking && (
        <TicketModal 
          booking={qrCodeModal.booking} 
          onClose={() => setQrCodeModal({ show: false, booking: null })} 
        />
      )}
    </div>
  );
};

export default MyTrips;