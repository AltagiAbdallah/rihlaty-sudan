
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  Users, Bus, DollarSign, LogOut, LayoutDashboard, Ticket, Settings, Map, 
  ChevronRight, Bell, Search, Filter, MoreVertical, Plus, Edit, Trash2, 
  CheckCircle, AlertTriangle, Save, CreditCard, Building2, Phone, X
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { MOCK_COMPANIES } from '../constants';
import { adminAPI, uploadAPI } from '../src/services/api';

// StatCard Component
const StatCard = ({ title, value, subValue, icon: Icon, color }: any) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden group hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start">
      <div>
        <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-2xl font-bold text-gray-900 mb-1">{value}</h3>
        <p className={`text-xs font-medium ${subValue.includes('+') ? 'text-emerald-600' : 'text-slate-400'}`}>
          {subValue}
        </p>
      </div>
      <div className={`p-3 rounded-xl ${color} text-white shadow-lg transform group-hover:scale-110 transition-transform`}>
        <Icon size={22} />
      </div>
    </div>
  </div>
);

const Admin: React.FC = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Filter states
  const [selectedCompany, setSelectedCompany] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Modal states
  const [showAddBusModal, setShowAddBusModal] = useState(false);
  const [showAddCompanyModal, setShowAddCompanyModal] = useState(false);
  const [showAddRouteModal, setShowAddRouteModal] = useState(false);
  
  // Form states for Add Bus
  const [busFormData, setBusFormData] = useState({
    plateNumber: '',
    type: 'VIP',
    seats: 45,
    companyId: '',
    driver: '',
    images: [] as File[]
  });
  
  // Form states for Add Company
  const [companyFormData, setCompanyFormData] = useState({
    name: '',
    contactPhone: '',
    description: '',
    logo: null as File | null
  });
  
  // Loading states
  const [submitting, setSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // --- MOCK DATA ---
  const chartData = [
    { name: 'السبت', bookings: 4000 },
    { name: 'الأحد', bookings: 3000 },
    { name: 'الاثنين', bookings: 2000 },
    { name: 'الثلاثاء', bookings: 2780 },
    { name: 'الأربعاء', bookings: 1890 },
    { name: 'الخميس', bookings: 2390 },
    { name: 'الجمعة', bookings: 3490 },
  ];

  const bookingsData = [
    { id: 'BK-001', user: 'محمد أحمد', route: 'الخرطوم - مدني', company: 'العقيدة', date: '2024-06-20', amount: '15,000', status: 'confirmed' },
    { id: 'BK-002', user: 'سارة علي', route: 'بورتسودان - الخرطوم', company: 'الشهاب', date: '2024-06-21', amount: '32,000', status: 'pending' },
    { id: 'BK-003', user: 'عمر حسن', route: 'الخرطوم - الأبيض', company: 'شريان الشمال', date: '2024-06-22', amount: '20,000', status: 'cancelled' },
    { id: 'BK-004', user: 'خالد عثمان', route: 'مدني - سنار', company: 'أفراس للنقل', date: '2024-06-22', amount: '9,000', status: 'confirmed' },
    { id: 'BK-005', user: 'منى يوسف', route: 'الخرطوم - بورتسودان', company: 'الشهاب', date: '2024-06-23', amount: '15,000', status: 'confirmed' },
  ];

  const fleetData = [
    { id: 'B-101', plate: 'خ 1234', type: 'VIP', company: 'العقيدة', seats: 45, status: 'active', driver: 'حسن محمد', lastMaintenance: '2024-05-01' },
    { id: 'B-102', plate: 'ل 5678', type: 'Standard', company: 'أفراس للنقل', seats: 50, status: 'active', driver: 'علي إبراهيم', lastMaintenance: '2024-05-15' },
    { id: 'B-103', plate: 'م 9012', type: 'VIP', company: 'شريان الشمال', seats: 40, status: 'maintenance', driver: 'عثمان سعيد', lastMaintenance: '2024-06-18' },
    { id: 'B-104', plate: 'س 3456', type: 'Economy', company: 'الشهاب', seats: 60, status: 'active', driver: 'ياسر كمال', lastMaintenance: '2024-04-20' },
  ];

  const routesData = [
    { id: 'R-01', from: 'الخرطوم', to: 'بورتسودان', price: '15,000', duration: '10 ساعات', trips: 12, status: 'active' },
    { id: 'R-02', from: 'الخرطوم', to: 'مدني', price: '7,000', duration: '3 ساعات', trips: 24, status: 'active' },
    { id: 'R-03', from: 'الأبيض', to: 'نيالا', price: '20,000', duration: '12 ساعة', trips: 5, status: 'inactive' },
  ];

  const usersData = [
    { id: 'U-01', name: 'أحمد عبدالله', email: 'ahmed@email.com', role: 'user', joinDate: '2024-01-15' },
    { id: 'U-02', name: 'Admin User', email: 'admin@rihlaty.sd', role: 'admin', joinDate: '2023-11-01' },
    { id: 'U-03', name: 'فاطمة السر', email: 'fatima@email.com', role: 'user', joinDate: '2024-03-10' },
  ];

  const NavItem = ({ id, icon: Icon, label }: any) => (
    <button 
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
        activeTab === id 
        ? 'bg-brand-red text-white shadow-lg shadow-red-900/20' 
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
      {activeTab === id && <ChevronRight size={16} className="mr-auto" />}
    </button>
  );

  // --- RENDER FUNCTIONS ---

  const renderDashboard = () => (
    <div className="animate-fade-in space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="إجمالي الحجوزات" value="1,245" subValue="+12% من الأسبوع الماضي" icon={Ticket} color="bg-blue-600" />
        <StatCard title="الإيرادات اليومية" value="450K ج.س" subValue="+5% زيادة" icon={DollarSign} color="bg-emerald-600" />
        <StatCard title="الشركات المتعاقدة" value="19" subValue="نشطة حالياً" icon={Building2} color="bg-orange-600" />
        <StatCard title="المستخدمين الجدد" value="120" subValue="+18 اليوم" icon={Users} color="bg-purple-600" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">حركة الحجوزات الأسبوعية</h3>
            <select className="bg-slate-50 border border-slate-200 text-xs rounded-lg px-2 py-1 outline-none text-gray-900">
                <option>آخر 7 أيام</option>
                <option>آخر شهر</option>
            </select>
          </div>
          <div className="h-80 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="bookings" fill="#D32F2F" radius={[6, 6, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800 mb-6">مؤشر الإيرادات</h3>
          <div className="h-80 w-full" dir="ltr">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} 
                />
                <Line type="monotone" dataKey="bookings" stroke="#10b981" strokeWidth={3} dot={false} activeDot={{r: 8}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCompanies = () => (
    <div className="animate-fade-in space-y-6">
       <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800">الشركات المشغلة</h3>
          <button onClick={() => setShowAddCompanyModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-red text-white rounded-lg hover:bg-brand-dark font-medium">
             <Plus size={18} />
             إضافة شركة
           </button>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
         {MOCK_COMPANIES.map(company => (
           <div key={company.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col gap-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-400">
                      <Building2 size={24} />
                   </div>
                   <div>
                      <h4 className="font-bold text-gray-900">{company.name}</h4>
                      <p className="text-xs text-gray-500">ID: {company.id}</p>
                   </div>
                </div>
                <button 
                  onClick={() => handleDeleteCompany(company.id)}
                  disabled={deletingId === company.id}
                  className="text-gray-400 hover:text-red-600 disabled:opacity-50"
                  title="حذف الشركة"
                >
                  {deletingId === company.id ? <span className="inline-block animate-spin">⟳</span> : <Trash2 size={18}/>}
                </button>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                 <div className="flex items-center gap-2">
                    <Phone size={14} className="text-gray-400"/>
                    <span dir="ltr">{company.contactPhone}</span>
                 </div>
                 <div className="flex items-center gap-2">
                    <Bus size={14} className="text-gray-400"/>
                    <span>{company.activeBuses} باص نشط</span>
                 </div>
              </div>

              <div className="pt-4 mt-auto border-t border-gray-50 flex gap-2">
                 <button className="flex-1 bg-slate-50 text-slate-700 py-2 rounded-lg text-sm font-bold hover:bg-slate-100">عرض الأسطول</button>
                 <button className="flex-1 bg-slate-50 text-slate-700 py-2 rounded-lg text-sm font-bold hover:bg-slate-100">التقارير</button>
              </div>
           </div>
         ))}
       </div>
    </div>
  );

  const renderBookings = () => {
    // Filter bookings based on selected filters
    const filteredBookings = bookingsData.filter(booking => {
      const matchesCompany = !selectedCompany || booking.company === selectedCompany;
      const matchesStatus = !selectedStatus || booking.status === selectedStatus;
      const matchesSearch = !searchQuery || 
        booking.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        booking.user.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesCompany && matchesStatus && matchesSearch;
    });

    return (
    <div className="animate-fade-in space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative w-full sm:w-96">
          <Search className="absolute right-3 top-3 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="بحث برقم الحجز أو الاسم..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pr-10 pl-4 py-2 bg-slate-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red text-gray-900"
          />
        </div>
        <div className="flex gap-2">
           <select 
             value={selectedCompany}
             onChange={(e) => setSelectedCompany(e.target.value)}
             className="px-4 py-2 bg-slate-50 border border-gray-200 text-gray-700 rounded-lg hover:bg-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-brand-red"
           >
             <option value="">جميع الشركات</option>
             <option value="العقيدة">العقيدة</option>
             <option value="الشريف">الشريف</option>
             <option value="أفراس للنقل">أفراس للنقل</option>
             <option value="شريان الشمال">شريان الشمال</option>
             <option value="الشهاب">الشهاب</option>
           </select>
           <select 
             value={selectedStatus}
             onChange={(e) => setSelectedStatus(e.target.value)}
             className="px-4 py-2 bg-slate-50 border border-gray-200 text-gray-700 rounded-lg hover:bg-slate-100 font-medium focus:outline-none focus:ring-2 focus:ring-brand-red"
           >
             <option value="">جميع الحالات</option>
             <option value="confirmed">مؤكد</option>
             <option value="pending">قيد الانتظار</option>
             <option value="cancelled">ملغي</option>
           </select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right">
            <thead className="bg-slate-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4 font-medium">رقم الحجز</th>
                <th className="p-4 font-medium">المستخدم</th>
                <th className="p-4 font-medium">الرحلة</th>
                <th className="p-4 font-medium">الشركة</th>
                <th className="p-4 font-medium">التاريخ</th>
                <th className="p-4 font-medium">المبلغ</th>
                <th className="p-4 font-medium">الحالة</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredBookings.length > 0 ? (
                filteredBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50/50">
                    <td className="p-4 font-mono text-gray-500">{booking.id}</td>
                    <td className="p-4 font-bold text-gray-800">{booking.user}</td>
                    <td className="p-4 text-gray-600">
                        <div className="text-sm font-bold">{booking.route}</div>
                    </td>
                    <td className="p-4 text-gray-600 text-sm">{booking.company}</td>
                    <td className="p-4 text-gray-500 text-sm">{booking.date}</td>
                    <td className="p-4 font-bold text-gray-800">{booking.amount} ج.س</td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded-md text-xs font-bold ${
                        booking.status === 'confirmed' ? 'bg-emerald-100 text-emerald-700' :
                        booking.status === 'pending' ? 'bg-amber-100 text-amber-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {booking.status === 'confirmed' ? 'مؤكد' : booking.status === 'pending' ? 'قيد الانتظار' : 'ملغي'}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    لا توجد حجوزات تطابق معايير البحث
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t border-gray-100 text-center text-sm text-gray-500">
           عرض {filteredBookings.length} من أصل {bookingsData.length} حجز
        </div>
      </div>
    </div>
    );
  };

  const renderFleet = () => (
    <div className="animate-fade-in space-y-6">
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
           <div className="bg-white px-4 py-2 rounded-lg border border-gray-100 text-sm font-medium shadow-sm">
             <span className="text-gray-500 ml-2">الكل:</span>
             <span className="font-bold">24</span>
           </div>
           <div className="bg-emerald-50 px-4 py-2 rounded-lg border border-emerald-100 text-sm font-medium text-emerald-700 shadow-sm">
             <span className="ml-2">نشط:</span>
             <span className="font-bold">22</span>
           </div>
           <div className="bg-amber-50 px-4 py-2 rounded-lg border border-amber-100 text-sm font-medium text-amber-700 shadow-sm">
             <span className="ml-2">صيانة:</span>
             <span className="font-bold">2</span>
           </div>
        </div>
        <button onClick={() => setShowAddBusModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-red text-white rounded-lg hover:bg-brand-dark font-medium shadow-sm">
           <Plus size={18} />
           إضافة باص
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fleetData.map((bus) => (
          <div key={bus.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 relative overflow-hidden group hover:shadow-md transition-shadow">
             <div className="absolute top-0 left-0 w-2 h-full bg-slate-100 group-hover:bg-brand-red transition-colors"></div>
             
             <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                   <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center text-slate-500">
                      <Bus size={24} />
                   </div>
                   <div>
                      <h3 className="font-bold text-lg text-gray-900">{bus.plate}</h3>
                      <p className="text-xs text-gray-500">ID: {bus.id}</p>
                   </div>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-bold flex items-center gap-1 ${
                  bus.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'
                }`}>
                  {bus.status === 'active' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
                  {bus.status === 'active' ? 'نشط' : 'صيانة'}
                </span>
             </div>

             <div className="space-y-3">
                <div className="flex justify-between text-sm">
                   <span className="text-gray-500">الشركة:</span>
                   <span className="font-medium text-brand-red">{bus.company}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-gray-500">النوع:</span>
                   <span className="font-medium">{bus.type}</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-gray-500">المقاعد:</span>
                   <span className="font-medium">{bus.seats} مقعد</span>
                </div>
                <div className="flex justify-between text-sm">
                   <span className="text-gray-500">السائق:</span>
                   <span className="font-medium flex items-center gap-1"><Users size={14}/> {bus.driver}</span>
                </div>
             </div>

             <div className="mt-6 pt-4 border-t border-gray-50 flex justify-between items-center">
                <span className="text-xs text-gray-400">آخر صيانة: {bus.lastMaintenance}</span>
                <div className="flex gap-2">
                  <button className="text-blue-600 text-sm font-bold hover:underline" title="عرض التفاصيل">التفاصيل</button>
                  <button 
                    onClick={() => handleDeleteBus(bus.id)}
                    disabled={deletingId === bus.id}
                    className="text-red-600 text-sm font-bold hover:underline disabled:opacity-50"
                    title="حذف الباص"
                  >
                    {deletingId === bus.id ? 'جاري الحذف...' : 'حذف'}
                  </button>
                </div>
             </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderRoutes = () => (
    <div className="animate-fade-in space-y-6">
       <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-800">قائمة الرحلات المجدولة</h3>
          <button onClick={() => setShowAddRouteModal(true)} className="flex items-center gap-2 px-4 py-2 bg-brand-red text-white rounded-lg hover:bg-brand-dark font-medium">
             <Plus size={18} />
             رحلة جديدة
           </button>
       </div>

       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-right">
            <thead className="bg-slate-50 text-gray-500 text-sm">
              <tr>
                <th className="p-4 font-medium">المسار</th>
                <th className="p-4 font-medium">متوسط السعر</th>
                <th className="p-4 font-medium">المدة</th>
                <th className="p-4 font-medium">عدد الرحلات</th>
                <th className="p-4 font-medium">الحالة</th>
                <th className="p-4 font-medium text-center">إجراءات</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
               {routesData.map(route => (
                 <tr key={route.id} className="hover:bg-slate-50">
                    <td className="p-4">
                       <div className="flex items-center gap-2">
                          <Map size={16} className="text-gray-400" />
                          <span className="font-bold text-gray-800">{route.from}</span>
                          <span className="text-gray-400">←</span>
                          <span className="font-bold text-gray-800">{route.to}</span>
                       </div>
                    </td>
                    <td className="p-4 font-bold text-brand-red">{route.price} ج.س</td>
                    <td className="p-4 text-gray-600">{route.duration}</td>
                    <td className="p-4 text-gray-600">{route.trips} رحلة/أسبوع</td>
                    <td className="p-4">
                       <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-bold ${route.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                          <div className={`w-2 h-2 rounded-full ${route.status === 'active' ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                          {route.status === 'active' ? 'نشط' : 'متوقف'}
                       </div>
                    </td>
                    <td className="p-4 text-center">
                        <button className="text-slate-400 hover:text-brand-red transition-colors"><MoreVertical size={18}/></button>
                    </td>
                 </tr>
               ))}
            </tbody>
          </table>
       </div>
    </div>
  );

  const renderUsers = () => (
    <div className="animate-fade-in space-y-6">
       <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="relative w-full sm:w-96">
          <Search className="absolute right-3 top-3 text-gray-400" size={20} />
          <input 
            type="text" 
            placeholder="بحث عن مستخدم..." 
            className="w-full pr-10 pl-4 py-2 bg-white border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-red shadow-sm text-gray-900"
          />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-slate-50 text-gray-500 text-sm">
             <tr>
               <th className="p-4 font-medium">الاسم</th>
               <th className="p-4 font-medium">البريد الإلكتروني</th>
               <th className="p-4 font-medium">الدور</th>
               <th className="p-4 font-medium">تاريخ الانضمام</th>
               <th className="p-4 font-medium text-center">إجراءات</th>
             </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
             {usersData.map(user => (
               <tr key={user.id} className="hover:bg-slate-50">
                  <td className="p-4 flex items-center gap-3">
                     <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs">
                        {user.name.charAt(0)}
                     </div>
                     <span className="font-bold text-gray-800">{user.name}</span>
                  </td>
                  <td className="p-4 text-gray-600 text-sm font-mono">{user.email}</td>
                  <td className="p-4">
                     {user.role === 'admin' ? (
                       <span className="bg-purple-100 text-purple-700 px-2 py-1 rounded text-xs font-bold">مسؤول</span>
                     ) : (
                       <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">مستخدم</span>
                     )}
                  </td>
                  <td className="p-4 text-gray-500 text-sm">{user.joinDate}</td>
                  <td className="p-4 text-center">
                     <button className="text-slate-400 hover:text-brand-red"><Edit size={16} /></button>
                  </td>
               </tr>
             ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderSettings = () => (
    <div className="w-full flex justify-center items-center px-8">
       <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden max-w-2xl w-full">
          <div className="p-6 border-b border-gray-100">
             <h3 className="text-lg font-bold text-gray-900">إعدادات النظام</h3>
             <p className="text-gray-500 text-sm">تحكم في خصائص المنصة والتفضيلات</p>
          </div>
          
          <div className="p-6 space-y-8">
             
             {/* General Settings */}
             <div className="space-y-4 flex flex-col items-center">
                <h4 className="font-bold text-gray-700 flex items-center justify-center gap-2">
                   <Settings size={18} className="text-brand-red"/>
                   عام
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                   <div className="flex flex-col items-center">
                      <label className="block text-sm font-medium text-gray-600 mb-1">اسم الموقع</label>
                      <input type="text" defaultValue="رحلتي" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none text-gray-900 text-center" />
                   </div>
                   <div className="flex flex-col items-center">
                      <label className="block text-sm font-medium text-gray-600 mb-1">بريد الدعم</label>
                      <input type="email" defaultValue="support@rihlaty.sd" className="w-full p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none text-gray-900 text-center" />
                   </div>
                </div>
             </div>

             <div className="border-t border-gray-100 pt-6 space-y-4 flex flex-col items-center">
                <h4 className="font-bold text-gray-700 flex items-center justify-center gap-2">
                   <CreditCard size={18} className="text-brand-red"/>
                   المدفوعات
                </h4>
                <div className="flex flex-col items-center justify-center p-3 bg-slate-50 rounded-lg border border-gray-200 gap-3 w-full">
                   <div className="text-center">
                      <span className="font-bold text-gray-800 block">تفعيل الدفع الإلكتروني (بنكك)</span>
                      <span className="text-xs text-gray-500">السماح للمستخدمين برفع إيصالات التحويل</span>
                   </div>
                   <div className="w-12 h-6 bg-brand-red rounded-full relative cursor-pointer">
                      <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 shadow-sm"></div>
                   </div>
                </div>
             </div>

             <div className="border-t border-gray-100 pt-6 space-y-4 flex flex-col items-center">
                <h4 className="font-bold text-gray-700 flex items-center justify-center gap-2">
                   <Bell size={18} className="text-brand-red"/>
                   الإشعارات
                </h4>
                <div className="flex items-center justify-center gap-4 w-full">
                   <span className="text-gray-700">إشعار عند حجز جديد</span>
                   <input type="checkbox" checked className="accent-brand-red w-5 h-5" />
                </div>
                <div className="flex items-center justify-center gap-4 w-full">
                   <span className="text-gray-700">تنبيهات انخفاض المقاعد</span>
                   <input type="checkbox" className="accent-brand-red w-5 h-5" />
                </div>
             </div>

             <div className="pt-6 flex justify-center">
                <button className="bg-brand-red text-white px-6 py-2 rounded-lg font-bold hover:bg-brand-dark flex items-center gap-2 shadow-lg shadow-red-100">
                   <Save size={18} />
                   حفظ التغييرات
                </button>
             </div>
          </div>
       </div>
    </div>
  );

  // ===================== HANDLER FUNCTIONS =====================
  
  const handleAddBus = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      // Upload images first if any
      let imageUrls: string[] = [];
      if (busFormData.images.length > 0) {
        const uploadResult = await uploadAPI.uploadBusImages(busFormData.images);
        imageUrls = uploadResult.urls;
      }
      
      // Create bus with image URLs
      await adminAPI.createBus({
        companyId: busFormData.companyId,
        plateNumber: busFormData.plateNumber,
        seats: busFormData.seats,
        type: busFormData.type,
        images: imageUrls,
      });
      
      alert('تمت إضافة الباص بنجاح!');
      setShowAddBusModal(false);
      // Reset form
      setBusFormData({
        plateNumber: '',
        type: 'VIP',
        seats: 45,
        companyId: '',
        driver: '',
        images: []
      });
      
      // TODO: Refresh buses list
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء إضافة الباص');
    } finally {
      setSubmitting(false);
    }
  };
  
  const handleAddCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      // Upload logo first if provided
      let logoUrl: string | undefined;
      if (companyFormData.logo) {
        const uploadResult = await uploadAPI.uploadCompanyLogo(companyFormData.logo);
        logoUrl = uploadResult.url;
      }
      
      // Create company with logo URL
      await adminAPI.createCompany({
        name: companyFormData.name,
        contactPhone: companyFormData.contactPhone,
        logoUrl,
      });
      
      alert('تمت إضافة الشركة بنجاح!');
      setShowAddCompanyModal(false);
      // Reset form
      setCompanyFormData({
        name: '',
        contactPhone: '',
        description: '',
        logo: null
      });
      
      // TODO: Refresh companies list
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء إضافة الشركة');
    } finally {
      setSubmitting(false);
    }
  };
  
  const handleImageSelect = (files: FileList | null) => {
    if (!files) return;
    const fileArray = Array.from(files);
    setBusFormData(prev => ({ ...prev, images: [...prev.images, ...fileArray] }));
  };
  
  const removeImage = (index: number) => {
    setBusFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };
  
  const handleDeleteBus = async (busId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذا الباص؟ هذا الإجراء لا يمكن التراجع عنه.')) {
      return;
    }
    
    try {
      setDeletingId(busId);
      await adminAPI.deleteBus(busId);
      alert('تم حذف الباص بنجاح!');
      // TODO: Refresh buses list
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء حذف الباص');
    } finally {
      setDeletingId(null);
    }
  };
  
  const handleDeleteCompany = async (companyId: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الشركة؟ سيتم حذف جميع الباصات والرحلات التابعة لها. هذا الإجراء لا يمكن التراجع عنه.')) {
      return;
    }
    
    try {
      setDeletingId(companyId);
      await adminAPI.deleteCompany(companyId);
      alert('تم حذف الشركة بنجاح!');
      // TODO: Refresh companies list
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء حذف الشركة');
    } finally {
      setDeletingId(null);
    }
  };

  // ===================== MODAL COMPONENTS =====================
  
  const AddBusModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={() => setShowAddBusModal(false)}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="sticky top-0 bg-white border-b border-gray-100 p-6 flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-900">إضافة باص جديد</h3>
          <button onClick={() => setShowAddBusModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        
        <form onSubmit={handleAddBus} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">رقم اللوحة *</label>
              <input
                type="text"
                required
                value={busFormData.plateNumber}
                onChange={(e) => setBusFormData(prev => ({ ...prev, plateNumber: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
                placeholder="مثال: خ 1234"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">النوع *</label>
              <select
                required
                value={busFormData.type}
                onChange={(e) => setBusFormData(prev => ({ ...prev, type: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
              >
                <option value="VIP">VIP</option>
                <option value="Standard">Standard</option>
                <option value="Economy">Economy</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">عدد المقاعد *</label>
              <input
                type="number"
                required
                min="20"
                max="60"
                value={busFormData.seats}
                onChange={(e) => setBusFormData(prev => ({ ...prev, seats: parseInt(e.target.value) }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">الشركة *</label>
              <select
                required
                value={busFormData.companyId}
                onChange={(e) => setBusFormData(prev => ({ ...prev, companyId: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
              >
                <option value="">اختر الشركة</option>
                {MOCK_COMPANIES.map(company => (
                  <option key={company.id} value={company.id}>{company.name}</option>
                ))}
              </select>
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">السائق</label>
              <input
                type="text"
                value={busFormData.driver}
                onChange={(e) => setBusFormData(prev => ({ ...prev, driver: e.target.value }))}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
                placeholder="اسم السائق (اختياري)"
              />
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">صور الباص</label>
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={(e) => handleImageSelect(e.target.files)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
              />
              <p className="text-xs text-gray-500 mt-1">يمكنك اختيار عدة صور (خارجي، داخلي، مرافق)</p>
              
              {busFormData.images.length > 0 && (
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {busFormData.images.map((file, idx) => (
                    <div key={idx} className="relative group">
                      <img src={URL.createObjectURL(file)} alt="" className="w-full h-24 object-cover rounded-lg" />
                      <button
                        type="button"
                        onClick={() => removeImage(idx)}
                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => setShowAddBusModal(false)}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 bg-brand-red text-white rounded-lg font-bold hover:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'جاري الحفظ...' : 'إضافة الباص'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
  
  const AddCompanyModal = () => (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in" onClick={() => setShowAddCompanyModal(false)}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={(e) => e.stopPropagation()}>
        <div className="bg-white border-b border-gray-100 p-6 flex justify-between items-center rounded-t-2xl">
          <h3 className="text-xl font-bold text-gray-900">إضافة شركة جديدة</h3>
          <button onClick={() => setShowAddCompanyModal(false)} className="text-gray-400 hover:text-gray-600 text-2xl">&times;</button>
        </div>
        
        <form onSubmit={handleAddCompany} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">اسم الشركة *</label>
            <input
              type="text"
              required
              value={companyFormData.name}
              onChange={(e) => setCompanyFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
              placeholder="مثال: شركة النقل السريع"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">رقم الهاتف *</label>
            <input
              type="tel"
              required
              value={companyFormData.contactPhone}
              onChange={(e) => setCompanyFormData(prev => ({ ...prev, contactPhone: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
              placeholder="09XXXXXXXX"
            />
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">الوصف</label>
            <textarea
              value={companyFormData.description}
              onChange={(e) => setCompanyFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none resize-none"
              rows={3}
              placeholder="وصف مختصر عن الشركة (اختياري)"
            ></textarea>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2">الشعار</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setCompanyFormData(prev => ({ ...prev, logo: e.target.files?.[0] || null }))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red outline-none"
            />
            {companyFormData.logo && (
              <div className="mt-2">
                <img src={URL.createObjectURL(companyFormData.logo)} alt="Logo preview" className="w-24 h-24 object-cover rounded-lg" />
              </div>
            )}
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={() => setShowAddCompanyModal(false)}
              className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 rounded-lg font-bold hover:bg-gray-200"
            >
              إلغاء
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="flex-1 px-6 py-3 bg-brand-red text-white rounded-lg font-bold hover:bg-brand-dark disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {submitting ? 'جاري الحفظ...' : 'إضافة الشركة'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden font-sans">
      
      {/* Sidebar - Dedicated Admin Navigation */}
      <aside className="w-64 bg-slate-900 text-white hidden md:flex flex-col flex-shrink-0 transition-all duration-300">
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="bg-brand-red p-2 rounded-lg">
            <Bus className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-lg tracking-wide">رحلتي</h1>
            <p className="text-xs text-slate-500 uppercase tracking-wider">لوحة الإدارة</p>
          </div>
        </div>

        <div className="p-4 space-y-2 flex-1 overflow-y-auto">
          <p className="text-center text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">القائمة الرئيسية</p>
          <NavItem id="dashboard" icon={LayoutDashboard} label="نظرة عامة" />
          <NavItem id="bookings" icon={Ticket} label="الحجوزات" />
          <NavItem id="companies" icon={Building2} label="الشركات" />
          <NavItem id="fleet" icon={Bus} label="إدارة الأسطول" />
          <NavItem id="users" icon={Users} label="المستخدمين" />
          
          <div className="my-4 border-t border-slate-800"></div>
          
          <p className="text-center text-xs font-bold text-slate-400 uppercase mb-4 tracking-wider">النظام</p>
          <NavItem id="settings" icon={Settings} label="الإعدادات" />
        </div>

        <div className="p-4 border-t border-slate-800">
           <button 
             onClick={handleLogout}
             className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
           >
             <LogOut size={20} className="rtl:rotate-180" />
             <span className="font-medium">تسجيل خروج</span>
           </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Header for Admin */}
        <header className="bg-white shadow-sm border-b border-gray-200 h-16 flex items-center justify-between px-8">
            <h2 className="text-xl font-bold text-gray-800">
              {activeTab === 'dashboard' ? 'نظرة عامة' :
               activeTab === 'bookings' ? 'إدارة الحجوزات' :
               activeTab === 'companies' ? 'الشركات المتعاقدة' :
               activeTab === 'fleet' ? 'إدارة الأسطول' :
               activeTab === 'users' ? 'إدارة المستخدمين' :
               activeTab === 'settings' ? 'الإعدادات' : 'لوحة التحكم'}
            </h2>
            
            <div className="flex items-center gap-6">
               <button title="الإشعارات" className="relative p-2 text-gray-400 hover:text-brand-red transition-colors">
                  <Bell size={20} />
                  <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
               </button>
               <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
                  <div className="text-left hidden sm:block">
                     <div className="text-sm font-bold text-gray-900">Admin User</div>
                     <div className="text-xs text-gray-500">صلاحيات كاملة</div>
                  </div>
                  <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                     <Users size={20} className="text-slate-500" />
                  </div>
               </div>
            </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-8 flex items-center justify-center">
            {activeTab === 'dashboard' && renderDashboard()}
            {activeTab === 'bookings' && renderBookings()}
            {activeTab === 'companies' && renderCompanies()}
            {activeTab === 'fleet' && renderFleet()}
            {activeTab === 'users' && renderUsers()}
            {activeTab === 'settings' && renderSettings()}
        </main>
      </div>
      
      {/* Modals */}
      {showAddBusModal && <AddBusModal />}
      {showAddCompanyModal && <AddCompanyModal />}
    </div>
  );
};

export default Admin;
