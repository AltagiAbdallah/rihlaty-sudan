
import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { tripsAPI } from '../src/services/api';
import { Trip } from '../types';
import { Wifi, Utensils, Star, Zap, Building2, Search, CheckCircle, Filter, Sun, Moon, Sunset, Sunrise, ArrowRight, ArrowDownUp, SlidersHorizontal, DollarSign } from 'lucide-react';
import ImageCarousel from '../components/ImageCarousel';
import { TripCardSkeleton } from '../components/Skeletons';

// Helper to parse Arabic time string to minutes for sorting
// Example: "06:30 ص" -> 390
const parseTime = (timeStr: string): number => {
  const [time, modifier] = timeStr.split(' ');
  let [hours, minutes] = time.split(':').map(Number);
  
  if (modifier === 'م' && hours !== 12) hours += 12;
  if (modifier === 'ص' && hours === 12) hours = 0;
  
  return hours * 60 + minutes;
};

// Helper to categorize time
const getTimeCategory = (timeStr: string): string => {
  const minutes = parseTime(timeStr);
  const hour = Math.floor(minutes / 60);

  if (hour >= 5 && hour < 12) return 'morning';   // 5 AM - 11:59 AM
  if (hour >= 12 && hour < 17) return 'afternoon'; // 12 PM - 4:59 PM
  if (hour >= 17 && hour < 21) return 'evening';   // 5 PM - 8:59 PM
  return 'night';                                  // 9 PM - 4:59 AM
};

const Trips: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [trips, setTrips] = useState<Trip[]>([]);
  
  // Filter States
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'priceAsc' | 'priceDesc' | 'timeAsc' | 'rating'>('timeAsc');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [minRating, setMinRating] = useState<number>(0);

  // Search Params
  const fromCity = searchParams.get('from') || '';
  const toCity = searchParams.get('to') || '';
  const date = searchParams.get('date') || '';
  const company = searchParams.get('company') || '';

  // Fetch trips from API
  useEffect(() => {
    const fetchTrips = async () => {
      try {
        setLoading(true);
        console.log('Fetching trips with params:', { fromCity, toCity, date });
        const data = await tripsAPI.search(fromCity, toCity, date);
        console.log('Received data:', data);
        console.log('Is array?', Array.isArray(data));
        // Backend returns array directly, not { trips: [] }
        setTrips(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Failed to fetch trips:', error);
        setTrips([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, [fromCity, toCity, date]);

  // Base Data Filtering by company
  const baseTrips = useMemo(() => {
    return trips.filter(trip => {
        const matchCompany = company ? trip.operator === company : true;
        return matchCompany;
    });
  }, [trips, company]);

  // Calculate max price for slider
  const maxPrice = useMemo(() => {
    if (baseTrips.length === 0) return 1000;
    return Math.ceil(Math.max(...baseTrips.map(t => t.price)) / 100) * 100;
  }, [baseTrips]);

  // Update price range when trips change
  useEffect(() => {
    if (baseTrips.length > 0) {
      setPriceRange([0, maxPrice]);
    }
  }, [maxPrice, baseTrips.length]);

  // Advanced Filtering & Sorting
  const displayedTrips = useMemo(() => {
    let result = [...baseTrips];

    // Filter by Time of Day
    if (selectedTimes.length > 0) {
      result = result.filter(trip => selectedTimes.includes(getTimeCategory(trip.time)));
    }

    // Filter by Price Range
    result = result.filter(trip => trip.price >= priceRange[0] && trip.price <= priceRange[1]);

    // Filter by Amenities
    if (selectedAmenities.length > 0) {
      result = result.filter(trip => {
        const tripAmenities = trip.amenities || [];
        return selectedAmenities.every(amenity => tripAmenities.includes(amenity));
      });
    }

    // Filter by Minimum Rating
    if (minRating > 0) {
      result = result.filter(trip => (trip.rating || 0) >= minRating);
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'priceAsc': return a.price - b.price;
        case 'priceDesc': return b.price - a.price;
        case 'timeAsc': return parseTime(a.time) - parseTime(b.time);
        case 'rating': return (b.rating || 0) - (a.rating || 0);
        default: return 0;
      }
    });

    return result;
  }, [baseTrips, selectedTimes, sortBy, priceRange, selectedAmenities, minRating]);

  useEffect(() => {
    setLoading(true);
    // Simulate slight network delay when filters change
    const timer = setTimeout(() => setLoading(false), 400);
    return () => clearTimeout(timer);
  }, [fromCity, toCity, date, company]);

  const toggleTimeFilter = (time: string) => {
    setSelectedTimes(prev => 
      prev.includes(time) ? prev.filter(t => t !== time) : [...prev, time]
    );
  };

  const featuresMap: Record<string, React.ReactNode> = {
    'واي فاي': <Wifi size={14} />,
    'وجبة خفيفة': <Utensils size={14} />,
    'تكييف': <Star size={14} />,
    'شاحن USB': <Zap size={14} />
  };

  const BusIcon = ({ size, className }: { size?: number, className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size || 24} height={size || 24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect width="16" height="16" x="4" y="3" rx="2" />
        <path d="M4 11h16" />
        <path d="M8 15h.01" />
        <path d="M16 15h.01" />
        <path d="M6 19v2" />
        <path d="M18 19v2" />
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-50 font-sans pb-12">
      
      {/* Search Summary Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 sticky top-16 z-30">
        <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center gap-4">
             <button onClick={() => navigate('/')} className="p-2 hover:bg-gray-100 rounded-full text-gray-500 transition-colors">
                <ArrowRight className="rtl:rotate-180" size={20} />
            </button>
            <div>
                <h1 className="text-lg font-bold text-gray-900">
                    {fromCity && toCity ? `${fromCity} إلى ${toCity}` : 'جميع الرحلات المتاحة'}
                </h1>
                <p className="text-xs text-gray-500">
                   {date || 'أي وقت'} • {baseTrips.length} رحلة متوفرة
                </p>
            </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
            
            {/* --- SIDEBAR FILTERS --- */}
            <div className="w-full lg:w-64 flex-shrink-0 space-y-6">
                
                {/* Time Filter */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                        <Filter size={16} />
                        وقت المغادرة
                    </h3>
                    <div className="space-y-3">
                        {[
                            { id: 'morning', label: 'صباحاً', sub: '05:00 - 11:59', icon: Sunrise },
                            { id: 'afternoon', label: 'ظهراً', sub: '12:00 - 16:59', icon: Sun },
                            { id: 'evening', label: 'مساءً', sub: '17:00 - 20:59', icon: Sunset },
                            { id: 'night', label: 'ليلاً', sub: '21:00 - 04:59', icon: Moon },
                        ].map((time) => (
                            <label key={time.id} className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative flex items-center">
                                    <input 
                                        type="checkbox" 
                                        className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-brand-red checked:border-brand-red transition-colors"
                                        checked={selectedTimes.includes(time.id)}
                                        onChange={() => toggleTimeFilter(time.id)}
                                    />
                                    <CheckCircle size={12} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <time.icon size={14} className="text-gray-400 group-hover:text-brand-red transition-colors" />
                                        <span className="text-sm font-medium text-gray-700">{time.label}</span>
                                    </div>
                                    <span className="text-[10px] text-gray-400 mr-6 block">{time.sub}</span>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Price Range Filter */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                        <DollarSign size={16} />
                        نطاق السعر
                    </h3>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600">{priceRange[0]} جنيه</span>
                            <span className="text-gray-600">{priceRange[1]} جنيه</span>
                        </div>
                        <input
                            type="range"
                            min="0"
                            max={maxPrice}
                            step="50"
                            value={priceRange[1]}
                            onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider-thumb"
                        />
                        <div className="text-center text-xs text-gray-500">
                            حتى {priceRange[1]} جنيه
                        </div>
                    </div>
                </div>

                {/* Amenities Filter */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                        <CheckCircle size={16} />
                        المميزات
                    </h3>
                    <div className="space-y-3">
                        {[
                            { id: 'wifi', label: 'واي فاي', icon: Wifi },
                            { id: 'ac', label: 'تكييف', icon: Zap },
                            { id: 'meals', label: 'وجبات', icon: Utensils },
                            { id: 'usb', label: 'شحن USB', icon: Zap },
                        ].map((amenity) => (
                            <label key={amenity.id} className="flex items-center gap-3 cursor-pointer group">
                                <div className="relative flex items-center">
                                    <input 
                                        type="checkbox" 
                                        className="peer appearance-none w-5 h-5 border-2 border-gray-300 rounded checked:bg-brand-red checked:border-brand-red transition-colors"
                                        checked={selectedAmenities.includes(amenity.id)}
                                        onChange={() => {
                                            setSelectedAmenities(prev => 
                                                prev.includes(amenity.id) 
                                                    ? prev.filter(a => a !== amenity.id)
                                                    : [...prev, amenity.id]
                                            );
                                        }}
                                    />
                                    <CheckCircle size={12} className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                                </div>
                                <div className="flex items-center gap-2">
                                    <amenity.icon size={14} className="text-gray-400 group-hover:text-brand-red transition-colors" />
                                    <span className="text-sm font-medium text-gray-700">{amenity.label}</span>
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Rating Filter */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2 text-sm">
                        <Star size={16} />
                        التقييم الأدنى
                    </h3>
                    <div className="space-y-2">
                        {[0, 3, 4, 5].map((rating) => (
                            <label key={rating} className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="radio"
                                    name="rating"
                                    className="w-4 h-4 text-brand-red focus:ring-brand-red"
                                    checked={minRating === rating}
                                    onChange={() => setMinRating(rating)}
                                />
                                <div className="flex items-center gap-1">
                                    {rating === 0 ? (
                                        <span className="text-sm text-gray-600">الكل</span>
                                    ) : (
                                        <>
                                            {Array.from({ length: rating }).map((_, i) => (
                                                <Star key={i} size={14} className="fill-yellow-400 text-yellow-400" />
                                            ))}
                                            <span className="text-sm text-gray-600 mr-1">فأكثر</span>
                                        </>
                                    )}
                                </div>
                            </label>
                        ))}
                    </div>
                </div>

                {/* Company Filter (Placeholder) */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 hidden lg:block">
                    <h3 className="font-bold text-gray-900 mb-4 text-sm">شركات النقل</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
                        {['العقيدة', 'الشهاب', 'أفراس', 'شريان الشمال'].map((c, i) => (
                             <label key={i} className="flex items-center gap-3 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-brand-red focus:ring-brand-red" />
                                <span className="text-sm text-gray-600">{c}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            {/* --- MAIN CONTENT --- */}
            <div className="flex-1">
                
                {/* Sorting Bar */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 mb-6 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-gray-700 px-2">
                        <span className="text-brand-red">{displayedTrips.length}</span> رحلات متاحة
                    </div>
                    
                    <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar w-full sm:w-auto">
                        <span className="text-xs text-gray-400 font-bold ml-2 whitespace-nowrap">ترتيب حسب:</span>
                        
                        <button 
                            onClick={() => setSortBy('timeAsc')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
                                sortBy === 'timeAsc' ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            وقت المغادرة
                        </button>
                        
                        <button 
                            onClick={() => setSortBy(sortBy === 'priceAsc' ? 'priceDesc' : 'priceAsc')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
                                sortBy.includes('price') ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            السعر
                            {sortBy === 'priceAsc' && <ArrowDownUp size={12} />}
                        </button>

                        <button 
                            onClick={() => setSortBy('rating')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-colors flex items-center gap-2 ${
                                sortBy === 'rating' ? 'bg-brand-red text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                            }`}
                        >
                            التقييم
                            <Star size={12} className={sortBy === 'rating' ? 'fill-white' : ''} />
                        </button>
                    </div>
                </div>

                {/* Trip Cards */}
                {loading ? (
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => (
                            <TripCardSkeleton key={i} />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-4">
                    {displayedTrips.length > 0 ? (
                        displayedTrips.map(trip => (
                            <div key={trip.id} className="bg-white rounded-xl shadow-sm hover:shadow-lg hover:border-brand-red/30 transition-all border border-gray-200 overflow-hidden flex flex-col md:flex-row group">
                                {/* Left: Bus Images Carousel */}
                                <div className="md:w-1/4 relative border-b md:border-b-0 md:border-l border-gray-100">
                                    <ImageCarousel
                                      images={trip.busImages && trip.busImages.length > 0 
                                        ? trip.busImages.map(img => `http://localhost:3000${img}`)
                                        : [
                                          `https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=400&h=300&fit=crop`,
                                          `https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=400&h=300&fit=crop`,
                                          `https://images.unsplash.com/photo-1591768793355-74d04bb6608f?w=400&h=300&fit=crop`
                                        ]
                                      }
                                      alt={`حافلة ${trip.operator}`}
                                      className="w-full h-full min-h-[200px] md:min-h-[250px]"
                                    />
                                    {/* Company Badge Overlay */}
                                    <div className="absolute top-3 right-3 bg-white/95 backdrop-blur-sm px-3 py-2 rounded-lg shadow-lg">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 bg-brand-red/10 rounded-full flex items-center justify-center">
                                                <Building2 size={16} className="text-brand-red" />
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-gray-900 text-xs">{trip.operator}</h3>
                                                <div className="flex items-center gap-1">
                                                    <Star size={10} className="text-yellow-400 fill-current" />
                                                    <span className="text-[10px] font-bold text-gray-600">4.5</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Middle: Route & Times */}
                                <div className="p-5 md:w-2/4 flex flex-col justify-center relative">
                                    <span className="absolute top-4 left-4 bg-red-50 text-brand-red text-[10px] font-bold px-2 py-1 rounded border border-red-100">
                                        {trip.type}
                                    </span>

                                    <div className="flex items-center justify-between mb-6 mt-2">
                                        <div className="text-center min-w-[60px]">
                                            <div className="text-xl font-black text-gray-800">{trip.time}</div>
                                            <div className="text-xs text-gray-500 font-medium">{trip.from}</div>
                                        </div>
                                        
                                        <div className="flex-1 px-4 flex flex-col items-center">
                                            <div className="text-[10px] text-gray-400 mb-1">{trip.duration}</div>
                                            <div className="w-full h-px bg-gray-200 relative">
                                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                                                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gray-50 px-2 text-gray-400">
                                                    <BusIcon size={14} />
                                                </div>
                                            </div>
                                        </div>
                                        
                                        <div className="text-center min-w-[60px]">
                                            <div className="text-xl font-black text-gray-800">--:--</div>
                                            <div className="text-xs text-gray-500 font-medium">{trip.to}</div>
                                        </div>
                                    </div>
                                    
                                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                                        {trip.features.map((f, i) => (
                                            <span key={i} className="text-[10px] text-gray-500 bg-gray-50 px-2 py-1 rounded border border-gray-100 flex items-center gap-1">
                                                {featuresMap[f] || <CheckCircle size={10} />} {f}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                {/* Right: Price & CTA */}
                                <div className="p-5 md:w-1/4 flex flex-col justify-between items-center gap-3 bg-gray-50/30 border-t md:border-t-0 md:border-r border-gray-100">
                                    <div className="text-center mt-2">
                                        <div className="text-lg font-black text-brand-red">{trip.price.toLocaleString()} <span className="text-xs font-normal text-gray-500">ج.س</span></div>
                                        <div className={`text-[10px] font-bold ${trip.availableSeats > 5 ? 'text-green-600' : 'text-orange-600'} mt-1`}>
                                            {trip.availableSeats} مقاعد متبقية
                                        </div>
                                    </div>
                                    <button 
                                        onClick={() => navigate(`/booking/${trip.id}`)}
                                        className="w-full bg-brand-red hover:bg-brand-dark text-white font-bold py-2.5 rounded-lg shadow-md shadow-red-100 transition-all text-sm"
                                    >
                                        احجز المقعد
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-20 bg-white rounded-xl border border-gray-200 border-dashed">
                            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                                <Search size={28} />
                            </div>
                            <h3 className="font-bold text-gray-900 mb-1">لا توجد رحلات مطابقة</h3>
                            <p className="text-gray-500 text-sm mb-4">جرب تغيير التوقيت أو إزالة الفلاتر</p>
                            <button 
                                onClick={() => { setSelectedTimes([]); setSortBy('timeAsc'); }}
                                className="text-brand-red font-bold text-sm hover:underline"
                            >
                                إعادة تعيين الفلاتر
                            </button>
                        </div>
                    )}
                    </div>
                )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default Trips;
