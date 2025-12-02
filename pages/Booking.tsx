
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tripsAPI, bookingsAPI } from '../src/services/api';
import { Trip } from '../types';
import { Check, User, Phone, Upload, CreditCard, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Booking: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated, user } = useAuth();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  const [step, setStep] = useState(1);
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    paymentFile: null as File | null
  });

  // Fetch trip details
  useEffect(() => {
    const fetchTrip = async () => {
      if (!id) return;
      try {
        setLoading(true);
        const data = await tripsAPI.getById(id);
        setTrip(data);
      } catch (error) {
        console.error('Failed to fetch trip:', error);
        setTrip(null);
      } finally {
        setLoading(false);
      }
    };

    fetchTrip();
  }, [id]);

  // Auto-fill user data if logged in
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || '',
        phone: user.phone || '',
        email: user.email || ''
      }));
    }
  }, [user]);

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (loading) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center">
                <div className="w-16 h-16 border-4 border-brand-red border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="mt-4 text-gray-600">جاري التحميل...</p>
            </div>
        </div>
    );
  }

  if (!trip) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50">
            <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
                <AlertCircle size={48} className="mx-auto text-red-500 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">الرحلة غير موجودة</h2>
                <p className="text-gray-600 mb-6">عذراً، لم نتمكن من العثور على تفاصيل هذه الرحلة.</p>
                <button onClick={() => navigate('/')} className="bg-brand-red text-white px-6 py-2 rounded-lg font-bold">
                    العودة للرئيسية
                </button>
            </div>
        </div>
    );
  }

  const toggleSeat = (seatNum: number) => {
    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNum));
    } else {
      if (selectedSeats.length >= 4) {
        alert("لا يمكن حجز أكثر من 4 مقاعد");
        return;
      }
      setSelectedSeats([...selectedSeats, seatNum]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check if user is logged in
    if (!isAuthenticated) {
      if (confirm('يجب تسجيل الدخول أولاً لإتمام الحجز. هل تريد الانتقال إلى صفحة تسجيل الدخول؟')) {
        localStorage.setItem('redirectAfterLogin', `/booking/${id}`);
        navigate('/login');
      }
      return;
    }
    
    if (!trip || !id) return;
    
    try {
      setSubmitting(true);
      
      // Create booking via API
      await bookingsAPI.create(
        id,
        selectedSeats,
        formData.name || user?.name || '',
        formData.phone || user?.phone || ''
      );
      
      alert('تم الحجز بنجاح! ستجد تفاصيل الحجز في صفحة "حجوزاتي".');
      navigate('/my-trips');
      
    } catch (error: any) {
      console.error('Booking error:', error);
      
      if (error.response?.status === 401) {
        alert('انتهت صلاحية الجلسة. يرجى تسجيل الدخول مرة أخرى.');
        navigate('/login');
      } else {
        alert(error.response?.data?.message || 'حدث خطأ أثناء إتمام الحجز. يرجى المحاولة مرة أخرى.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">إكمال الحجز</h1>
        
        {/* Login Warning */}
        {!isAuthenticated && (
          <div className="bg-yellow-50 border-r-4 border-yellow-400 p-4 rounded-lg mb-6 flex items-start gap-3">
            <AlertCircle className="text-yellow-600 mt-0.5" size={20} />
            <div>
              <h3 className="font-bold text-yellow-800 mb-1">تنبيه: يجب تسجيل الدخول</h3>
              <p className="text-sm text-yellow-700">
                لإتمام الحجز، يجب أن تكون مسجل دخول. 
                <button 
                  onClick={() => {
                    localStorage.setItem('redirectAfterLogin', `/booking/${id}`);
                    navigate('/login');
                  }}
                  className="underline font-bold mr-1 hover:text-yellow-900"
                >
                  سجل دخول الآن
                </button>
              </p>
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Trip Summary Card */}
            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-2xl shadow-lg border-t-4 border-brand-red sticky top-24">
                    <h3 className="font-bold text-lg mb-4 text-center">تفاصيل الرحلة</h3>
                    <div className="space-y-4 text-sm text-gray-600">
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>من:</span>
                            <span className="font-bold text-gray-900">{trip.from}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>إلى:</span>
                            <span className="font-bold text-gray-900">{trip.to}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>التاريخ:</span>
                            <span className="font-bold text-gray-900">{trip.date}</span>
                        </div>
                        <div className="flex justify-between border-b border-gray-100 pb-2">
                            <span>السعر للمقعد:</span>
                            <span className="font-bold text-brand-red">{trip.price.toLocaleString()} ج.س</span>
                        </div>
                         <div className="flex justify-between pt-2">
                            <span>الإجمالي:</span>
                            <span className="font-bold text-xl text-brand-red">
                                {(trip.price * (selectedSeats.length || 1)).toLocaleString()} ج.س
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                    
                    {/* Steps Indicator */}
                    <div className="flex items-center justify-between mb-8 relative">
                        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-0"></div>
                        <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= 1 ? 'bg-brand-red text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
                        <div className={`relative z-10 w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors ${step >= 2 ? 'bg-brand-red text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
                    </div>

                    {step === 1 && (
                        <div className="animate-fade-in">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                                <span className="w-1 h-6 bg-brand-red rounded-full block"></span>
                                اختر المقاعد
                            </h2>
                            
                            {/* Legend */}
                            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mb-8 bg-slate-50 p-4 rounded-xl border border-gray-100 shadow-sm">
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-lg border border-gray-300 bg-white"></div>
                                    <span className="text-sm font-medium text-gray-600">متاح</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-lg bg-brand-red text-white flex items-center justify-center shadow-md shadow-red-200">
                                        <Check size={14} />
                                    </div>
                                    <span className="text-sm font-medium text-gray-600">اختيارك</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-lg bg-gray-200 border border-gray-200 text-gray-400 flex items-center justify-center">
                                    </div>
                                    <span className="text-sm font-medium text-gray-600">محجوز</span>
                                </div>
                            </div>
                            
                            {/* Bus Layout */}
                            <div className="flex justify-center mb-8">
                                <div className="bg-white p-6 rounded-[2.5rem] border-[3px] border-slate-200 w-full max-w-[340px] relative shadow-inner">
                                    
                                    {/* Front of Bus */}
                                    <div className="flex justify-between items-end mb-10 border-b-2 border-slate-100 pb-4 relative">
                                        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-slate-200 px-3 py-1 rounded-b-lg text-[10px] text-gray-500 font-bold uppercase tracking-widest shadow-sm">
                                            مقدمة الباص
                                        </div>
                                        <div className="flex flex-col items-center">
                                            <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mb-1 border-4 border-slate-200 shadow-sm">
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400 opacity-60"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><path d="M12 2v20"/></svg>
                                            </div>
                                            <span className="text-[10px] text-gray-400 font-bold">السائق</span>
                                        </div>
                                        <div className="flex flex-col items-center opacity-60">
                                            <div className="w-10 h-10 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center mb-1">
                                                <div className="w-6 h-1 bg-gray-300 rounded-full"></div>
                                            </div>
                                            <span className="text-[10px] text-gray-400 font-bold">باب</span>
                                        </div>
                                    </div>

                                    {/* Seats Grid */}
                                    <div className="space-y-3">
                                        {Array.from({ length: 10 }).map((_, row) => (
                                            <div key={row} className="flex justify-between items-center relative">
                                                {/* Right Side (Seats 1, 2) */}
                                                <div className="flex gap-3">
                                                    <SeatButton num={row * 4 + 1} onClick={toggleSeat} selected={selectedSeats.includes(row * 4 + 1)} occupied={false} />
                                                    <SeatButton num={row * 4 + 2} onClick={toggleSeat} selected={selectedSeats.includes(row * 4 + 2)} occupied={row === 2} />
                                                </div>
                                                
                                                {/* Row Number */}
                                                <span className="text-[10px] font-bold text-gray-300 absolute left-1/2 transform -translate-x-1/2 top-1/2 -translate-y-1/2">
                                                    {row + 1}
                                                </span>

                                                {/* Left Side (Seats 3, 4) */}
                                                <div className="flex gap-3">
                                                    <SeatButton num={row * 4 + 3} onClick={toggleSeat} selected={selectedSeats.includes(row * 4 + 3)} occupied={row === 5} />
                                                    <SeatButton num={row * 4 + 4} onClick={toggleSeat} selected={selectedSeats.includes(row * 4 + 4)} occupied={false} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Back of Bus */}
                                    <div className="mt-8 pt-4 border-t-2 border-slate-100 flex justify-center">
                                        <div className="w-24 h-1.5 bg-slate-200 rounded-full"></div>
                                    </div>
                                </div>
                            </div>

                            <button 
                                disabled={selectedSeats.length === 0}
                                onClick={() => setStep(2)}
                                className="w-full bg-brand-red hover:bg-brand-dark disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold py-3.5 rounded-xl transition-colors shadow-lg shadow-red-100 disabled:shadow-none"
                            >
                                متابعة ({selectedSeats.length} مقاعد)
                            </button>
                        </div>
                    )}

                    {step === 2 && (
                        <form onSubmit={handleSubmit} className="animate-fade-in space-y-6">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <span className="w-1 h-6 bg-brand-red rounded-full block"></span>
                                البيانات والدفع
                            </h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">الاسم الكامل</label>
                                    <div className="relative">
                                        <User className="absolute right-3 top-3 text-gray-400" size={18} />
                                        <input 
                                            required 
                                            type="text" 
                                            className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-red outline-none text-gray-900 font-medium placeholder:text-gray-400"
                                            placeholder="مثلاً: محمد أحمد"
                                            value={formData.name}
                                            onChange={e => setFormData({...formData, name: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">رقم الهاتف</label>
                                    <div className="relative">
                                        <Phone className="absolute right-3 top-3 text-gray-400" size={18} />
                                        <input 
                                            required 
                                            type="tel" 
                                            dir="ltr"
                                            className="w-full pr-10 pl-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-red outline-none text-right text-gray-900 font-medium placeholder:text-gray-400"
                                            placeholder="09XXXXXXXX"
                                            value={formData.phone}
                                            onChange={e => setFormData({...formData, phone: e.target.value})}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                                <h4 className="font-bold text-brand-red mb-2 flex items-center gap-2">
                                    <CreditCard size={18} />
                                    طريقة الدفع (بنكك / فوري)
                                </h4>
                                <p className="text-sm text-gray-600 mb-3">قم بتحويل المبلغ <strong>{(trip.price * selectedSeats.length).toLocaleString()}</strong> إلى الحساب: <span className="font-bold text-gray-900">1234567</span></p>
                                
                                <label className="block w-full border-2 border-dashed border-red-200 rounded-lg p-6 text-center hover:bg-white transition-colors cursor-pointer bg-white">
                                    <input type="file" className="hidden" onChange={(e) => setFormData({...formData, paymentFile: e.target.files?.[0] || null})} />
                                    <Upload className="mx-auto text-brand-red mb-2" />
                                    <span className="text-sm font-medium text-gray-600">
                                        {formData.paymentFile ? formData.paymentFile.name : 'اضغط لرفع صورة إشعار التحويل'}
                                    </span>
                                </label>
                            </div>

                            <div className="flex gap-4">
                                <button 
                                    type="button" 
                                    onClick={() => setStep(1)}
                                    className="w-1/3 bg-gray-100 text-gray-700 font-bold py-3 rounded-xl hover:bg-gray-200"
                                >
                                    رجوع
                                </button>
                                <button 
                                    type="submit"
                                    disabled={submitting}
                                    className="w-2/3 bg-brand-red hover:bg-brand-dark text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {submitting ? 'جاري الحجز...' : 'تأكيد الحجز'}
                                </button>
                            </div>
                        </form>
                    )}

                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

const SeatButton = ({ num, onClick, selected, occupied }: { num: number, onClick: (n: number) => void, selected: boolean, occupied: boolean }) => (
    <button
        type="button"
        disabled={occupied}
        onClick={() => onClick(num)}
        className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold transition-all relative
            ${occupied 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : selected 
                    ? 'bg-brand-red text-white shadow-md shadow-red-200 ring-2 ring-red-100 z-10 transform scale-110' 
                    : 'bg-white text-gray-600 border border-gray-300 hover:border-brand-red hover:text-brand-red hover:shadow-md'
            }
        `}
    >
        {selected ? <Check size={16} strokeWidth={3} /> : num}
    </button>
);

export default Booking;
