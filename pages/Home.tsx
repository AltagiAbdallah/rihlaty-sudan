
import React, { useState } from 'react';
import { Search, MapPin, Calendar, ArrowRight, Star, ChevronDown, Bus, Moon, Sparkles, Gift, ShieldCheck, Smartphone, User, Ticket, Menu, Home as HomeIcon, Shield, Clock, DollarSign, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { CITIES, MOCK_COMPANIES } from '../constants';
import ImageCarousel from '../components/ImageCarousel';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [fromCity, setFromCity] = useState('');
  const [toCity, setToCity] = useState('');
  const [date, setDate] = useState('');
  const [selectedCompany, setSelectedCompany] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearching(true);
    
    // Simulate slight delay for effect
    setTimeout(() => {
        setIsSearching(false);
        const params = new URLSearchParams();
        if (fromCity) params.append('from', fromCity);
        if (toCity) params.append('to', toCity);
        if (date) params.append('date', date);
        if (selectedCompany) params.append('company', selectedCompany);
        
        navigate(`/trips?${params.toString()}`);
    }, 400);
  };

  const showAllTrips = () => {
    setIsSearching(true);
    setTimeout(() => {
        setIsSearching(false);
        navigate('/trips');
    }, 400);
  };

  // Helper for input styles
  const getInputContainerClass = (value: string) => `
    relative rounded-xl border transition-all duration-300 ease-in-out
    ${value 
        ? 'bg-red-50/40 border-red-200 shadow-sm' 
        : 'bg-white border-gray-200 group-focus-within:border-brand-red group-focus-within:ring-4 group-focus-within:ring-red-50'
    }
  `;

  const getIconClass = (value: string) => `
    absolute right-4 top-3.5 transition-colors duration-300
    ${value ? 'text-brand-red' : 'text-gray-400 group-focus-within:text-brand-red'}
  `;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* --- HERO SECTION --- */}
      <div className="relative bg-[#0F172A] text-white overflow-hidden pb-48 pt-32">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#111827] via-[#1e293b] to-[#0f172a]"></div>
        
        {/* Subtle Ambient Glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-500/5 rounded-full blur-[100px]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           
            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-black mb-8 leading-tight tracking-tight">
               احجز تذاكر الباصات السفرية <br />
               <span className="text-brand-red block mt-2">بكل سهولة وأمان</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
               صممنا رحلتي.. عشان راحتك. ما تتعب نفسك في الحجز. وفرنا ليك تجربة سلسة وسريعة توصلك لوجهتك بأقل مجهود.
            </p>
        </div>
      </div>

      {/* --- FLOATING SEARCH WIDGET --- */}
      <div className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-32">
         <div className="bg-white rounded-3xl shadow-2xl shadow-black/10 p-6 lg:p-10 border border-gray-100">
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-10">
                
                {/* FROM CITY */}
                <div className="space-y-2 group">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide group-focus-within:text-brand-red transition-colors mr-1">
                    محطة المغادرة
                  </label>
                  <div className={getInputContainerClass(fromCity)}>
                      <MapPin size={20} className={getIconClass(fromCity)} />
                      <select 
                        className="w-full bg-transparent p-3 pr-12 outline-none text-gray-900 font-bold appearance-none cursor-pointer h-[50px]"
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                      >
                        <option value="">من أين ستسافر؟</option>
                        {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                      </select>
                      <ChevronDown size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* TO CITY */}
                <div className="space-y-2 group">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide group-focus-within:text-brand-red transition-colors mr-1">
                    الوجهة
                  </label>
                  <div className={getInputContainerClass(toCity)}>
                      <MapPin size={20} className={getIconClass(toCity)} />
                      <select 
                        className="w-full bg-transparent p-3 pr-12 outline-none text-gray-900 font-bold appearance-none cursor-pointer h-[50px]"
                        value={toCity}
                        onChange={(e) => setToCity(e.target.value)}
                      >
                        <option value="">إلى أين؟</option>
                        {CITIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                      </select>
                      <ChevronDown size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                  </div>
                </div>

                {/* DATE */}
                <div className="space-y-2 group">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wide group-focus-within:text-brand-red transition-colors mr-1">
                    تاريخ الرحلة
                  </label>
                  <div className={getInputContainerClass(date)}>
                      <Calendar size={20} className={getIconClass(date)} />
                      <input 
                        type="date" 
                        className="w-full bg-transparent p-3 pr-12 outline-none text-gray-900 font-bold h-[50px] placeholder-gray-400"
                        value={date}
                        onChange={(e) => setDate(e.target.value)}
                      />
                  </div>
                </div>

                {/* COMPANY */}
                <div className="space-y-2 group">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wide group-focus-within:text-brand-red transition-colors mr-1">
                      شركة النقل (اختياري)
                    </label>
                    <div className={getInputContainerClass(selectedCompany)}>
                        <Bus size={20} className={getIconClass(selectedCompany)} />
                        <select 
                            className="w-full bg-transparent p-3 pr-12 outline-none text-gray-900 font-bold appearance-none cursor-pointer h-[50px]"
                            value={selectedCompany}
                            onChange={(e) => setSelectedCompany(e.target.value)}
                        >
                            <option value="">كل الشركات</option>
                            {MOCK_COMPANIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                        </select>
                        <ChevronDown size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                    </div>
                </div>

              </div>
              
              <div className="flex justify-center pt-2">
                  <button 
                    type="submit" 
                    disabled={isSearching}
                    className="w-full md:w-2/3 lg:w-1/2 bg-brand-red hover:bg-brand-dark text-white text-lg font-bold py-4 rounded-xl shadow-lg shadow-red-200 transition-all transform hover:-translate-y-1 active:translate-y-0 disabled:opacity-70 disabled:transform-none flex items-center justify-center gap-3"
                  >
                    {isSearching ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        <>
                            <Search size={24} />
                            ابحث عن رحلات
                        </>
                    )}
                  </button>
              </div>
            </form>
         </div>
      </div>

      {/* --- STATS STRIP --- */}
      <div className="py-16 border-b border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-x-reverse divide-gray-100">
                  <div>
                      <div className="text-3xl font-extrabold text-brand-red mb-1">50+</div>
                      <div className="text-sm text-gray-500 font-medium">وجهة سفر</div>
                  </div>
                  <div>
                      <div className="text-3xl font-extrabold text-brand-red mb-1">20+</div>
                      <div className="text-sm text-gray-500 font-medium">شركة نقل</div>
                  </div>
                  <div>
                      <div className="text-3xl font-extrabold text-brand-red mb-1">10K+</div>
                      <div className="text-sm text-gray-500 font-medium">مستخدم نشط</div>
                  </div>
                  <div>
                      <div className="text-3xl font-extrabold text-brand-red mb-1">24/7</div>
                      <div className="text-sm text-gray-500 font-medium">دعم فني</div>
                  </div>
              </div>
          </div>
      </div>

      {/* --- VALUE PROPOSITION (Why Us) --- */}
      <div className="py-24 bg-gray-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
               <h2 className="text-3xl font-bold text-gray-900 mb-4">لماذا يفضل المسافرون رحلتي؟</h2>
               <p className="text-gray-500 leading-relaxed">نحن نقدم لك تجربة سفر متكاملة تبدأ من لحظة الحجز وتستمر حتى وصولك لوجهتك.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {/* Feature 1 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                     <ShieldCheck size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">أمان وموثوقية</h3>
                  <p className="text-gray-500 leading-relaxed">تعامل مع شركات نقل مرخصة وموثوقة. جميع عمليات الدفع مؤمنة ومشفرة بالكامل لضمان راحة بالك.</p>
               </div>

               {/* Feature 2 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-brand-light rounded-xl flex items-center justify-center text-brand-red mb-6">
                     <Smartphone size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">حجز فوري وسهل</h3>
                  <p className="text-gray-500 leading-relaxed">وداعاً لطوابير الانتظار. اختر مقعدك، ادفع عبر بنكك، واحصل على تذكرتك الإلكترونية في ثوانٍ.</p>
               </div>

               {/* Feature 3 */}
               <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-green-600 mb-6">
                     <NavigationIcon size={28} />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">تتبع مباشر للرحلة</h3>
                  <p className="text-gray-500 leading-relaxed">اعرف مكان الباص لحظة بلحظة وشارك مسار رحلتك مع عائلتك ليطمئنوا على وصولك.</p>
               </div>
            </div>
         </div>
      </div>

      {/* --- TOP DESTINATIONS --- */}
      <div className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-end mb-12">
                  <div>
                      <h2 className="text-3xl font-bold text-gray-900 mb-2">وجهاتنا الأكثر طلباً</h2>
                      <p className="text-gray-500">استكشف جمال السودان مع أفضل العروض</p>
                  </div>
                  <button onClick={showAllTrips} className="text-brand-red font-bold hover:text-brand-dark flex items-center gap-2 group transition-colors">
                      عرض جميع الرحلات 
                      <ArrowRight size={20} className="rtl:rotate-180 group-hover:-translate-x-1 transition-transform" />
                  </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                 {[
                    { 
                      name: 'الخرطوم', 
                      trips: 120, 
                      image: '/assets/destinations/Khartoum.jpg'
                    },
                    { 
                      name: 'بورتسودان', 
                      trips: 85, 
                      image: '/assets/destinations/Port Sudan.jpg'
                    },
                    { 
                      name: 'ود مدني', 
                      trips: 64, 
                      image: '/assets/destinations/Wad Madani.jpg'
                    },
                    { 
                      name: 'كسلا', 
                      trips: 42, 
                      image: '/assets/destinations/Kassal.jpg'
                    },
                 ].map((city, idx) => (
                    <div 
                      key={idx} 
                      className="relative h-80 rounded-2xl overflow-hidden cursor-pointer group shadow-lg hover:shadow-2xl transition-all duration-300"
                      onClick={() => {
                        navigate(`/trips?to=${city.name}`);
                      }}
                    >
                        {/* Single Image */}
                        <img 
                          src={city.image} 
                          alt={`وجهة ${city.name}`}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/500x600?text=No+Image';
                          }}
                        />
                        
                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent group-hover:from-black/70 transition-all"></div>
                        
                        {/* Content */}
                        <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                           <h3 className="text-3xl font-bold mb-2 group-hover:text-brand-red transition-colors">{city.name}</h3>
                           <p className="text-white/90 text-sm font-medium">{city.trips} رحلة متاحة</p>
                        </div>
                    </div>
                 ))}
              </div>
          </div>
      </div>

      {/* --- OFFERS SECTION --- */}
      <div className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">عروض وهدايا لك</h2>
                  <p className="text-gray-500 text-lg">لا تفوت فرصة السفر بأقل الأسعار في الأعياد والمناسبات</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Offer 1: Eid Al-Fitr */}
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow group">
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-teal-800"></div>
                      <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                      
                      <div className="relative p-8 h-full flex flex-col items-start text-white">
                          <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/20">
                              عيد الفطر المبارك
                          </span>
                          <h3 className="text-2xl font-bold mb-2">خصم 25%</h3>
                          <p className="text-emerald-100 mb-8 leading-relaxed">
                              عيدكم مبارك! استمتع بخصم خاص على جميع الرحلات للولايات خلال أيام العيد.
                          </p>
                          <button className="mt-auto bg-white text-emerald-800 px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-50 transition-colors w-full sm:w-auto">
                              احجز الآن
                          </button>
                      </div>
                      <Moon className="absolute -bottom-6 -left-6 text-white/10 w-32 h-32 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                  </div>

                  {/* Offer 2: New Year */}
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow group">
                      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-800"></div>
                      <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                      
                      <div className="relative p-8 h-full flex flex-col items-start text-white">
                           <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/20">
                              رأس السنة 2025
                          </span>
                          <h3 className="text-2xl font-bold mb-2">تذكرة عليك وتذكرة علينا</h3>
                          <p className="text-indigo-100 mb-8 leading-relaxed">
                              بداية جديدة تستاهل رحلة! احجز تذكرتين واحصل على الثانية مجاناً لرحلات بورتسودان.
                          </p>
                          <button className="mt-auto bg-white text-indigo-800 px-6 py-2.5 rounded-xl font-bold hover:bg-indigo-50 transition-colors w-full sm:w-auto">
                              استفد من العرض
                          </button>
                      </div>
                      <Sparkles className="absolute -bottom-6 -left-6 text-white/10 w-32 h-32 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                  </div>

                  {/* Offer 3: Eid Al-Adha */}
                  <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-xl transition-shadow group">
                      <div className="absolute inset-0 bg-gradient-to-br from-orange-500 to-red-700"></div>
                      <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 transition-transform group-hover:scale-110"></div>
                      
                      <div className="relative p-8 h-full flex flex-col items-start text-white">
                           <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/20">
                              عيد الأضحى
                          </span>
                          <h3 className="text-2xl font-bold mb-2">رحلتك شاملة الوجبات</h3>
                          <p className="text-orange-100 mb-8 leading-relaxed">
                              سافر في العيد الكبير وخلي ضيافتك علينا. وجبات مجانية ومشروبات طوال الرحلة.
                          </p>
                          <button className="mt-auto bg-white text-orange-800 px-6 py-2.5 rounded-xl font-bold hover:bg-orange-50 transition-colors w-full sm:w-auto">
                              احجز مقعدك
                          </button>
                      </div>
                      <Gift className="absolute -bottom-6 -left-6 text-white/10 w-32 h-32 rotate-12 group-hover:rotate-0 transition-transform duration-500" />
                  </div>
              </div>
          </div>
      </div>

      {/* --- WHY CHOOSE US SECTION --- */}
      <div className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">لماذا رحلتي؟</h2>
                  <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                      منصة السفر الأولى في السودان التي توفر لك تجربة حجز سهلة وآمنة مع أفضل شركات النقل
                  </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="text-center group">
                      <div className="w-20 h-20 bg-blue-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-100 transition-colors">
                          <Shield size={40} className="text-blue-600" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">حجز آمن ومضمون</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                          نظام دفع موثوق وحماية كاملة لبياناتك الشخصية
                      </p>
                  </div>

                  <div className="text-center group">
                      <div className="w-20 h-20 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-100 transition-colors">
                          <Clock size={40} className="text-green-600" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">مواعيد دقيقة</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                          تتبع مباشر للحافلات وإشعارات فورية بأي تغيير
                      </p>
                  </div>

                  <div className="text-center group">
                      <div className="w-20 h-20 bg-purple-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-purple-100 transition-colors">
                          <DollarSign size={40} className="text-purple-600" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">أسعار منافسة</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                          قارن الأسعار واختر الأنسب لك مع عروض مستمرة
                      </p>
                  </div>

                  <div className="text-center group">
                      <div className="w-20 h-20 bg-orange-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-orange-100 transition-colors">
                          <Phone size={40} className="text-orange-600" />
                      </div>
                      <h3 className="font-bold text-lg text-gray-900 mb-2">دعم 24/7</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">
                          فريق خدمة العملاء جاهز لمساعدتك في أي وقت
                      </p>
                  </div>
              </div>
          </div>
      </div>

      {/* --- TESTIMONIALS SECTION --- */}
      <div className="py-20 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                  <h2 className="text-3xl font-bold text-gray-900 mb-3">ماذا يقول عملاؤنا</h2>
                  <p className="text-gray-500 text-lg">تجارب حقيقية من مستخدمي رحلتي</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-4">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} fill="#FCD34D" stroke="#FCD34D" />
                          ))}
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                          "تطبيق ممتاز وسهل الاستخدام! حجزت رحلتي من الخرطوم لبورتسودان في دقائق. الباص وصل في الموعد بالضبط والخدمة كانت رائعة."
                      </p>
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center text-white font-bold">
                              أح
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">أحمد محمد</p>
                              <p className="text-sm text-gray-500">الخرطوم</p>
                          </div>
                      </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-4">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} fill="#FCD34D" stroke="#FCD34D" />
                          ))}
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                          "أفضل منصة لحجز تذاكر السفر في السودان! الأسعار واضحة والدفع آمن. كمان عندهم خدمة عملاء ممتازة ساعدوني لما كان عندي استفسار."
                      </p>
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                              فط
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">فاطمة علي</p>
                              <p className="text-sm text-gray-500">مدني</p>
                          </div>
                      </div>
                  </div>

                  <div className="bg-white rounded-2xl shadow-sm p-8 hover:shadow-md transition-shadow">
                      <div className="flex items-center gap-2 mb-4">
                          {[...Array(5)].map((_, i) => (
                              <Star key={i} size={16} fill={i < 4 ? "#FCD34D" : "#E5E7EB"} stroke={i < 4 ? "#FCD34D" : "#E5E7EB"} />
                          ))}
                      </div>
                      <p className="text-gray-700 mb-6 leading-relaxed">
                          "التطبيق جميل والفكرة حلوة. بس كنت أتمنى يكون في خيارات دفع أكثر. غير كدا التجربة كانت كويسة والحجز سريع."
                      </p>
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                              عم
                          </div>
                          <div>
                              <p className="font-bold text-gray-900">عمر حسن</p>
                              <p className="text-sm text-gray-500">كسلا</p>
                          </div>
                      </div>
                  </div>
              </div>
          </div>
      </div>

      {/* --- APP DOWNLOAD SECTION (Simplified) --- */}
      <div className="bg-gray-50 py-16">
         <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl overflow-hidden shadow-2xl">
                <div className="flex flex-col md:flex-row items-center">
                
                {/* Left Side: Text Content */}
                <div className="flex-1 p-8 md:p-12 text-center md:text-right">
                    <div className="inline-flex items-center gap-2 bg-red-500/10 text-red-500 px-3 py-1 rounded-full text-sm mb-4">
                        <Smartphone size={16} />
                        <span>تطبيق الجوال</span>
                    </div>
                    
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">
                        فقط عبر تطبيق رحلتي
                    </h2>
                    
                    <p className="text-xl md:text-2xl font-bold text-white mb-2">
                        احصل على خصم 15% + استرداد 25%
                    </p>
                    
                    <p className="text-gray-400 mb-8">
                        استخدم الكود: <span className="text-white font-bold">MYAPP</span>
                    </p>
                </div>

                {/* Right Side: Download Buttons & QR */}
                <div className="flex-1 p-8 md:p-12 flex flex-col md:flex-row items-center justify-center gap-8">
                    
                    {/* Download Buttons */}
                    <div className="flex flex-col gap-4">
                        <div className="text-white text-center md:text-right mb-2 text-lg font-semibold">
                            حمل تطبيق رحلتي على
                        </div>
                        
                        {/* Google Play Button */}
                        <button className="bg-black hover:bg-gray-900 transition-colors text-white px-6 py-3 rounded-xl flex items-center gap-3 min-w-[200px]">
                            <svg className="w-8 h-8" viewBox="0 0 48 48" fill="none">
                                <path d="M7 40V8l29 16L7 40z" fill="url(#a)"/>
                                <path d="M7 40l22-22-7.5-4L7 8v32z" fill="url(#b)"/>
                                <path d="M36 24l-7 4-7.5-4L29 20l7 4z" fill="url(#c)"/>
                                <path d="M7 40l14-14 7.5 4L7 40z" fill="url(#d)"/>
                                <defs>
                                    <linearGradient id="a"><stop stop-color="#00D7FF"/><stop offset="1" stop-color="#00A3FF"/></linearGradient>
                                    <linearGradient id="b"><stop stop-color="#FFE737"/><stop offset="1" stop-color="#FFD500"/></linearGradient>
                                    <linearGradient id="c"><stop stop-color="#FF5353"/><stop offset="1" stop-color="#FF0000"/></linearGradient>
                                    <linearGradient id="d"><stop stop-color="#00E76A"/><stop offset="1" stop-color="#00C853"/></linearGradient>
                                </defs>
                            </svg>
                            <div className="text-right">
                                <div className="text-xs text-gray-300">GET IT ON</div>
                                <div className="text-lg font-bold">Google Play</div>
                            </div>
                            <div className="mr-auto flex items-center gap-1">
                                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                <span className="font-bold">4.8</span>
                            </div>
                        </button>
                        
                        {/* App Store Button */}
                        <button className="bg-black hover:bg-gray-900 transition-colors text-white px-6 py-3 rounded-xl flex items-center gap-3 min-w-[200px]">
                            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                            </svg>
                            <div className="text-right">
                                <div className="text-xs text-gray-300">Download on the</div>
                                <div className="text-lg font-bold">App Store</div>
                            </div>
                            <div className="mr-auto flex items-center gap-1">
                                <Star size={16} className="text-yellow-400 fill-yellow-400" />
                                <span className="font-bold">4.8</span>
                            </div>
                        </button>
                        
                        <div className="text-gray-400 text-sm text-center md:text-right mt-2">
                            20M+ تحميل • 15M+ تحميل
                        </div>
                    </div>
                    
                    {/* QR Code */}
                    <div className="flex flex-col items-center gap-3">
                        <div className="text-white text-sm font-medium">
                            امسح للتحميل
                        </div>
                        <div className="bg-white p-4 rounded-2xl shadow-lg">
                            <svg className="w-32 h-32" viewBox="0 0 29 29" fill="none">
                                {/* QR Code Pattern - Example */}
                                {/* Finder Pattern - Top Left */}
                                <rect x="0" y="0" width="7" height="7" fill="black"/>
                                <rect x="1" y="1" width="5" height="5" fill="white"/>
                                <rect x="2" y="2" width="3" height="3" fill="black"/>
                                
                                {/* Finder Pattern - Top Right */}
                                <rect x="22" y="0" width="7" height="7" fill="black"/>
                                <rect x="23" y="1" width="5" height="5" fill="white"/>
                                <rect x="24" y="2" width="3" height="3" fill="black"/>
                                
                                {/* Finder Pattern - Bottom Left */}
                                <rect x="0" y="22" width="7" height="7" fill="black"/>
                                <rect x="1" y="23" width="5" height="5" fill="white"/>
                                <rect x="2" y="24" width="3" height="3" fill="black"/>
                                
                                {/* Timing Pattern Horizontal */}
                                <rect x="8" y="6" width="1" height="1" fill="black"/>
                                <rect x="10" y="6" width="1" height="1" fill="black"/>
                                <rect x="12" y="6" width="1" height="1" fill="black"/>
                                <rect x="14" y="6" width="1" height="1" fill="black"/>
                                <rect x="16" y="6" width="1" height="1" fill="black"/>
                                <rect x="18" y="6" width="1" height="1" fill="black"/>
                                <rect x="20" y="6" width="1" height="1" fill="black"/>
                                
                                {/* Timing Pattern Vertical */}
                                <rect x="6" y="8" width="1" height="1" fill="black"/>
                                <rect x="6" y="10" width="1" height="1" fill="black"/>
                                <rect x="6" y="12" width="1" height="1" fill="black"/>
                                <rect x="6" y="14" width="1" height="1" fill="black"/>
                                <rect x="6" y="16" width="1" height="1" fill="black"/>
                                <rect x="6" y="18" width="1" height="1" fill="black"/>
                                <rect x="6" y="20" width="1" height="1" fill="black"/>
                                
                                {/* Data Pattern - Random example pattern */}
                                <rect x="8" y="8" width="1" height="1" fill="black"/>
                                <rect x="9" y="8" width="1" height="1" fill="black"/>
                                <rect x="11" y="8" width="1" height="1" fill="black"/>
                                <rect x="13" y="8" width="1" height="1" fill="black"/>
                                <rect x="15" y="8" width="1" height="1" fill="black"/>
                                <rect x="17" y="8" width="1" height="1" fill="black"/>
                                <rect x="19" y="8" width="1" height="1" fill="black"/>
                                <rect x="20" y="8" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="9" width="1" height="1" fill="black"/>
                                <rect x="10" y="9" width="1" height="1" fill="black"/>
                                <rect x="12" y="9" width="1" height="1" fill="black"/>
                                <rect x="14" y="9" width="1" height="1" fill="black"/>
                                <rect x="16" y="9" width="1" height="1" fill="black"/>
                                <rect x="18" y="9" width="1" height="1" fill="black"/>
                                <rect x="20" y="9" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="10" width="1" height="1" fill="black"/>
                                <rect x="9" y="10" width="1" height="1" fill="black"/>
                                <rect x="10" y="10" width="1" height="1" fill="black"/>
                                <rect x="11" y="10" width="1" height="1" fill="black"/>
                                <rect x="13" y="10" width="1" height="1" fill="black"/>
                                <rect x="15" y="10" width="1" height="1" fill="black"/>
                                <rect x="17" y="10" width="1" height="1" fill="black"/>
                                <rect x="19" y="10" width="1" height="1" fill="black"/>
                                <rect x="20" y="10" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="11" width="1" height="1" fill="black"/>
                                <rect x="10" y="11" width="1" height="1" fill="black"/>
                                <rect x="12" y="11" width="1" height="1" fill="black"/>
                                <rect x="13" y="11" width="1" height="1" fill="black"/>
                                <rect x="14" y="11" width="1" height="1" fill="black"/>
                                <rect x="16" y="11" width="1" height="1" fill="black"/>
                                <rect x="18" y="11" width="1" height="1" fill="black"/>
                                <rect x="20" y="11" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="12" width="1" height="1" fill="black"/>
                                <rect x="9" y="12" width="1" height="1" fill="black"/>
                                <rect x="11" y="12" width="1" height="1" fill="black"/>
                                <rect x="13" y="12" width="1" height="1" fill="black"/>
                                <rect x="15" y="12" width="1" height="1" fill="black"/>
                                <rect x="16" y="12" width="1" height="1" fill="black"/>
                                <rect x="17" y="12" width="1" height="1" fill="black"/>
                                <rect x="19" y="12" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="13" width="1" height="1" fill="black"/>
                                <rect x="10" y="13" width="1" height="1" fill="black"/>
                                <rect x="11" y="13" width="1" height="1" fill="black"/>
                                <rect x="12" y="13" width="1" height="1" fill="black"/>
                                <rect x="14" y="13" width="1" height="1" fill="black"/>
                                <rect x="16" y="13" width="1" height="1" fill="black"/>
                                <rect x="18" y="13" width="1" height="1" fill="black"/>
                                <rect x="19" y="13" width="1" height="1" fill="black"/>
                                <rect x="20" y="13" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="14" width="1" height="1" fill="black"/>
                                <rect x="9" y="14" width="1" height="1" fill="black"/>
                                <rect x="11" y="14" width="1" height="1" fill="black"/>
                                <rect x="13" y="14" width="1" height="1" fill="black"/>
                                <rect x="14" y="14" width="1" height="1" fill="black"/>
                                <rect x="15" y="14" width="1" height="1" fill="black"/>
                                <rect x="17" y="14" width="1" height="1" fill="black"/>
                                <rect x="19" y="14" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="15" width="1" height="1" fill="black"/>
                                <rect x="10" y="15" width="1" height="1" fill="black"/>
                                <rect x="12" y="15" width="1" height="1" fill="black"/>
                                <rect x="13" y="15" width="1" height="1" fill="black"/>
                                <rect x="15" y="15" width="1" height="1" fill="black"/>
                                <rect x="17" y="15" width="1" height="1" fill="black"/>
                                <rect x="18" y="15" width="1" height="1" fill="black"/>
                                <rect x="20" y="15" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="16" width="1" height="1" fill="black"/>
                                <rect x="9" y="16" width="1" height="1" fill="black"/>
                                <rect x="10" y="16" width="1" height="1" fill="black"/>
                                <rect x="12" y="16" width="1" height="1" fill="black"/>
                                <rect x="14" y="16" width="1" height="1" fill="black"/>
                                <rect x="16" y="16" width="1" height="1" fill="black"/>
                                <rect x="18" y="16" width="1" height="1" fill="black"/>
                                <rect x="20" y="16" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="17" width="1" height="1" fill="black"/>
                                <rect x="10" y="17" width="1" height="1" fill="black"/>
                                <rect x="11" y="17" width="1" height="1" fill="black"/>
                                <rect x="13" y="17" width="1" height="1" fill="black"/>
                                <rect x="15" y="17" width="1" height="1" fill="black"/>
                                <rect x="16" y="17" width="1" height="1" fill="black"/>
                                <rect x="17" y="17" width="1" height="1" fill="black"/>
                                <rect x="19" y="17" width="1" height="1" fill="black"/>
                                <rect x="20" y="17" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="18" width="1" height="1" fill="black"/>
                                <rect x="9" y="18" width="1" height="1" fill="black"/>
                                <rect x="11" y="18" width="1" height="1" fill="black"/>
                                <rect x="12" y="18" width="1" height="1" fill="black"/>
                                <rect x="14" y="18" width="1" height="1" fill="black"/>
                                <rect x="16" y="18" width="1" height="1" fill="black"/>
                                <rect x="18" y="18" width="1" height="1" fill="black"/>
                                <rect x="20" y="18" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="19" width="1" height="1" fill="black"/>
                                <rect x="10" y="19" width="1" height="1" fill="black"/>
                                <rect x="12" y="19" width="1" height="1" fill="black"/>
                                <rect x="13" y="19" width="1" height="1" fill="black"/>
                                <rect x="14" y="19" width="1" height="1" fill="black"/>
                                <rect x="15" y="19" width="1" height="1" fill="black"/>
                                <rect x="17" y="19" width="1" height="1" fill="black"/>
                                <rect x="19" y="19" width="1" height="1" fill="black"/>
                                <rect x="20" y="19" width="1" height="1" fill="black"/>
                                
                                <rect x="8" y="20" width="1" height="1" fill="black"/>
                                <rect x="9" y="20" width="1" height="1" fill="black"/>
                                <rect x="10" y="20" width="1" height="1" fill="black"/>
                                <rect x="11" y="20" width="1" height="1" fill="black"/>
                                <rect x="13" y="20" width="1" height="1" fill="black"/>
                                <rect x="15" y="20" width="1" height="1" fill="black"/>
                                <rect x="17" y="20" width="1" height="1" fill="black"/>
                                <rect x="19" y="20" width="1" height="1" fill="black"/>
                            </svg>
                        </div>
                    </div>
                    
                </div>
                
                </div>
            </div>
         </div>
      </div>

      {/* --- PARTNERS STRIP --- */}
      <div className="py-16 bg-white border-t border-gray-100">
          <div className="text-center mb-10">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">شركاء النجاح</p>
          </div>
          <div className="max-w-7xl mx-auto px-4 overflow-hidden">
             <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                 {/* Placeholder Logos */}
                 {['شريان الشمال', 'العقيدة', 'أفراس', 'الشهاب', 'النيل'].map((name, i) => (
                     <div key={i} className="text-xl font-black text-gray-300 hover:text-brand-red cursor-default select-none transition-colors">
                         {name}
                     </div>
                 ))}
             </div>
          </div>
      </div>

    </div>
  );
};

const NavigationIcon = ({ size, className }: { size?: number, className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
        <polygon points="3 11 22 2 13 21 11 13 3 11"></polygon>
    </svg>
);

const BusIcon = ({ size, className }: { size?: number, className?: string }) => (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size || 24} 
      height={size || 24} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <path d="M8 15h.01" />
        <path d="M16 15h.01" />
        <path d="M6 19v2" />
        <path d="M18 19v2" />
    </svg>
);

export default Home;
