import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { bookingsAPI } from '../src/services/api';
import QRCodeLib from 'qrcode';
import { Loader2 } from 'lucide-react';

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

const TicketView: React.FC = () => {
  const { bookingId } = useParams<{ bookingId: string }>();
  const [booking, setBooking] = useState<Booking | null>(null);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true);
        // Fetch booking details from API
        const response = await bookingsAPI.getMyTrips();
        const foundBooking = response.find((b: Booking) => b.id === bookingId);
        
        if (foundBooking) {
          setBooking(foundBooking);
          
          // Generate QR code
          const ticketUrl = `${window.location.origin}/#/ticket/${bookingId}`;
          const url = await QRCodeLib.toDataURL(ticketUrl, { width: 150 });
          setQrDataUrl(url);
        } else {
          setError('التذكرة غير موجودة');
        }
      } catch (err) {
        setError('حدث خطأ في تحميل التذكرة');
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) {
      fetchBooking();
    }
  }, [bookingId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <Loader2 size={48} className="animate-spin text-brand-red mx-auto mb-4" />
          <p className="text-gray-600">جاري تحميل التذكرة...</p>
        </div>
      </div>
    );
  }

  if (error || !booking) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 max-w-md w-full text-center">
          <div className="text-6xl mb-4">❌</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">خطأ</h2>
          <p className="text-gray-600">{error || 'التذكرة غير موجودة'}</p>
        </div>
      </div>
    );
  }

  const tripDate = new Date(booking.trip.date).toLocaleDateString('ar-EG', { 
    weekday: 'long',
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden border-t-[5px] border-brand-red">
          {/* Header */}
          <div className="p-6 flex justify-between items-center border-b border-dashed border-gray-300">
            <div>
              <h1 className="text-3xl font-bold text-brand-red mb-1">رحلتي <span className="text-lg">Rihlaty</span></h1>
              <p className="text-sm text-gray-600">سافر بسهولة وأمان</p>
            </div>
            <div className="text-right">
              <div className={`inline-block px-4 py-1 rounded-lg text-sm font-bold mb-2 ${
                booking.status === 'CONFIRMED' ? 'bg-green-500 text-white' : 
                booking.status === 'PENDING' ? 'bg-yellow-500 text-white' : 
                'bg-red-500 text-white'
              }`}>
                {booking.status === 'CONFIRMED' ? 'مؤكد / CONFIRMED' : 
                 booking.status === 'PENDING' ? 'بانتظار الدفع / PENDING' : 
                 'ملغية / CANCELLED'}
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

export default TicketView;
