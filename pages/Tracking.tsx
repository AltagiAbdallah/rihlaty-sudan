import React from 'react';
import { useParams } from 'react-router-dom';
import { MapPin, Navigation, Clock, Phone, Bus } from 'lucide-react';

const Tracking: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="min-h-screen bg-slate-50 relative">
      
      {/* Mock Map Background */}
      <div className="absolute inset-0 bg-gray-200 z-0 overflow-hidden flex items-center justify-center">
         {/* Simple CSS pattern to look like a map */}
         <div className="w-full h-full opacity-30 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px]"></div>
         <svg className="absolute w-full h-full text-gray-300" strokeWidth="2">
            <path d="M100 200 Q 400 100 800 500 T 1200 600" fill="none" stroke="currentColor" strokeDasharray="10 5" />
         </svg>
         
         {/* Bus Marker */}
         <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse">
            <div className="relative">
                <div className="w-12 h-12 bg-brand-red/30 rounded-full flex items-center justify-center animate-ping absolute"></div>
                <div className="w-12 h-12 bg-brand-red rounded-full flex items-center justify-center text-white shadow-xl relative z-10 border-4 border-white">
                    <Bus size={20} />
                </div>
                <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs font-bold whitespace-nowrap">
                   أنت هنا
                </div>
            </div>
         </div>
      </div>

      {/* Floating Info Card */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        <div className="max-w-xl mx-auto bg-white rounded-3xl shadow-2xl p-6 border border-gray-100">
            
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h2 className="text-lg font-bold text-gray-900 mb-1">الرحلة إلى مدني</h2>
                    <p className="text-gray-500 text-sm">العقيدة - VIP</p>
                </div>
                <div className="text-left">
                    <span className="block text-xs text-gray-400">وقت الوصول المتوقع</span>
                    <span className="block text-xl font-bold text-brand-red">03:45 م</span>
                </div>
            </div>

            {/* Timeline */}
            <div className="relative flex justify-between items-center mb-8 px-2">
                <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-0"></div>
                <div className="absolute top-1/2 left-0 w-2/3 h-1 bg-brand-red -z-0"></div>
                
                <div className="relative z-10 flex flex-col items-center gap-1">
                    <div className="w-4 h-4 rounded-full bg-brand-red border-2 border-white shadow"></div>
                    <span className="text-xs font-bold text-gray-600">الخرطوم</span>
                </div>
                
                 <div className="relative z-10 flex flex-col items-center gap-1">
                    <div className="w-8 h-8 rounded-full bg-brand-red text-white flex items-center justify-center shadow-lg ring-4 ring-white">
                        <Navigation size={14} />
                    </div>
                </div>

                <div className="relative z-10 flex flex-col items-center gap-1">
                    <div className="w-4 h-4 rounded-full bg-gray-300 border-2 border-white shadow"></div>
                    <span className="text-xs font-bold text-gray-400">مدني</span>
                </div>
            </div>

            {/* Driver & Action */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                        <UserIcon className="text-slate-500" size={20}/>
                    </div>
                    <div>
                        <div className="font-bold text-sm">عمر حسن</div>
                        <div className="text-xs text-gray-500">سائق الباص</div>
                    </div>
                </div>
                
                <button className="bg-green-50 text-green-600 hover:bg-green-100 p-3 rounded-full transition-colors">
                    <Phone size={20} />
                </button>
            </div>

        </div>
      </div>

    </div>
  );
};

const UserIcon = (props: any) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
);

export default Tracking;