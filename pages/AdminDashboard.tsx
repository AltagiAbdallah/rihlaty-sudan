import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, LogOut, ArrowLeft, 
  DollarSign, TrendingUp, CheckCircle, Clock, XCircle,
  Building2, Bus, Plus, Trash2, Calendar, Users, Activity
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { adminAPI } from '../src/services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, Legend
} from 'recharts';

interface DashboardStats {
  totalBookings: number;
  totalRevenue: number;
  pendingBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  totalUsers: number;
  totalTrips: number;
  recentBookings: any[];
}

interface Company {
  id: string;
  name: string;
  contactPhone: string;
  logoUrl?: string;
  buses: any[];
  trips: any[];
  createdAt: string;
}

interface BusData {
  id: string;
  companyId: string;
  plateNumber: string;
  seats: number;
  type: string;
  company: {
    id: string;
    name: string;
  };
  trips: any[];
  createdAt: string;
}

const AdminDashboard: React.FC = () => {
  const { logout, user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [buses, setBuses] = useState<BusData[]>([]);
  const [loading, setLoading] = useState(true);

  // Company Form State
  const [showCompanyForm, setShowCompanyForm] = useState(false);
  const [companyFormData, setCompanyFormData] = useState({
    name: '',
    contactPhone: '',
    logoUrl: ''
  });

  // Bus Form State
  const [showBusForm, setShowBusForm] = useState(false);
  const [busFormData, setBusFormData] = useState({
    companyId: '',
    plateNumber: '',
    seats: 45,
    type: 'STANDARD'
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    fetchData();
  }, [isAdmin]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsData, companiesData, busesData] = await Promise.all([
        adminAPI.getStats(),
        adminAPI.getAllCompanies(),
        adminAPI.getAllBuses(),
      ]);
      setStats(statsData);
      setCompanies(companiesData);
      setBuses(busesData);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleBackToSite = () => {
    navigate('/');
  };

  // ==================== COMPANY HANDLERS ====================
  const handleCreateCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminAPI.createCompany(companyFormData);
      alert('تم إضافة الشركة بنجاح');
      setShowCompanyForm(false);
      setCompanyFormData({ name: '', contactPhone: '', logoUrl: '' });
      await fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء إضافة الشركة');
    }
  };

  const handleDeleteCompany = async (id: string, name: string) => {
    if (!confirm(`هل أنت متأكد من حذف شركة "${name}"؟`)) return;
    
    try {
      await adminAPI.deleteCompany(id);
      alert('تم حذف الشركة بنجاح');
      await fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء حذف الشركة');
    }
  };

  // ==================== BUS HANDLERS ====================
  const handleCreateBus = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await adminAPI.createBus(busFormData);
      alert('تم إضافة الحافلة بنجاح');
      setShowBusForm(false);
      setBusFormData({ companyId: '', plateNumber: '', seats: 45, type: 'STANDARD' });
      await fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء إضافة الحافلة');
    }
  };

  const handleDeleteBus = async (id: string, plateNumber: string) => {
    if (!confirm(`هل أنت متأكد من حذف الحافلة "${plateNumber}"؟`)) return;
    
    try {
      await adminAPI.deleteBus(id);
      alert('تم حذف الحافلة بنجاح');
      await fetchData();
    } catch (error: any) {
      alert(error.response?.data?.message || 'حدث خطأ أثناء حذف الحافلة');
    }
  };

  const StatCard = ({ title, value, subValue, icon: Icon, color }: any) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900">{value}</h3>
          {subValue && <p className="text-xs text-gray-400 mt-1">{subValue}</p>}
        </div>
        <div className={`${color} p-3 rounded-xl`}>
          <Icon size={24} className="text-white" />
        </div>
      </div>
    </div>
  );

  const NavItem = ({ id, icon: Icon, label }: any) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        activeTab === id
          ? 'bg-brand-red text-white shadow-lg'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </button>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-brand-red border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">جاري التحميل...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50" dir="rtl">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow-lg flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-brand-red rounded-full flex items-center justify-center">
              <LayoutDashboard size={20} className="text-white" />
            </div>
            <div>
              <h2 className="font-bold text-lg">لوحة الإدارة</h2>
              <p className="text-xs text-gray-500">مرحباً، {user?.name.split(' ')[0]}</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-2">
          <NavItem id="dashboard" icon={LayoutDashboard} label="نظرة عامة" />
          <NavItem id="companies" icon={Building2} label="الشركات" />
          <NavItem id="buses" icon={Bus} label="الحافلات" />
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          <button
            onClick={handleBackToSite}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-600 hover:bg-gray-100 transition-all"
          >
            <ArrowLeft size={20} />
            <span className="font-medium">العودة للموقع</span>
          </button>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 hover:bg-red-50 transition-all"
          >
            <LogOut size={20} />
            <span className="font-medium">تسجيل الخروج</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {activeTab === 'dashboard' && stats && (
            <div className="space-y-8 animate-fade-in">
              {/* Header */}
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">نظرة عامة</h1>
                  <p className="text-gray-600 text-lg">إحصائيات النظام والأداء الشاملة</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-500">آخر تحديث</p>
                  <p className="text-lg font-bold text-gray-900">{new Date().toLocaleDateString('ar-EG', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                </div>
              </div>

              {/* Main Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="إجمالي الحجوزات"
                  value={stats.totalBookings.toLocaleString()}
                  subValue="من جميع الرحلات"
                  icon={Calendar}
                  color="bg-gradient-to-br from-blue-500 to-blue-600"
                />
                <StatCard
                  title="الإيرادات الكلية"
                  value={`${stats.totalRevenue.toLocaleString()} ج.س`}
                  subValue="إجمالي الدخل"
                  icon={DollarSign}
                  color="bg-gradient-to-br from-emerald-500 to-emerald-600"
                />
                <StatCard
                  title="الشركات النشطة"
                  value={companies.length.toLocaleString()}
                  subValue="شركة نقل"
                  icon={Building2}
                  color="bg-gradient-to-br from-purple-500 to-purple-600"
                />
                <StatCard
                  title="أسطول الحافلات"
                  value={buses.length.toLocaleString()}
                  subValue="حافلة متاحة"
                  icon={Bus}
                  color="bg-gradient-to-br from-orange-500 to-orange-600"
                />
              </div>

              {/* Booking Status Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Booking Status Breakdown */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Activity size={24} className="text-brand-red" />
                    حالة الحجوزات
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-xl hover:bg-yellow-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="bg-yellow-500 p-3 rounded-xl">
                          <Clock size={24} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">قيد الانتظار</p>
                          <h3 className="text-3xl font-bold text-gray-900">{stats.pendingBookings}</h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">نسبة</p>
                        <p className="text-lg font-bold text-yellow-600">
                          {((stats.pendingBookings / stats.totalBookings) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl hover:bg-green-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="bg-green-500 p-3 rounded-xl">
                          <CheckCircle size={24} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">مؤكدة</p>
                          <h3 className="text-3xl font-bold text-gray-900">{stats.confirmedBookings}</h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">نسبة</p>
                        <p className="text-lg font-bold text-green-600">
                          {((stats.confirmedBookings / stats.totalBookings) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl hover:bg-red-100 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="bg-red-500 p-3 rounded-xl">
                          <XCircle size={24} className="text-white" />
                        </div>
                        <div>
                          <p className="text-sm text-gray-600">ملغاة</p>
                          <h3 className="text-3xl font-bold text-gray-900">{stats.cancelledBookings}</h3>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">نسبة</p>
                        <p className="text-lg font-bold text-red-600">
                          {((stats.cancelledBookings / stats.totalBookings) * 100).toFixed(1)}%
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Pie Chart */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <TrendingUp size={24} className="text-brand-red" />
                    توزيع الحجوزات
                  </h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'مؤكدة', value: stats.confirmedBookings, color: '#10b981' },
                          { name: 'قيد الانتظار', value: stats.pendingBookings, color: '#f59e0b' },
                          { name: 'ملغاة', value: stats.cancelledBookings, color: '#ef4444' },
                        ]}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {[
                          { color: '#10b981' },
                          { color: '#f59e0b' },
                          { color: '#ef4444' },
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Companies & Buses Overview */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Top Companies */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Building2 size={24} className="text-brand-red" />
                    الشركات الأكثر نشاطاً
                  </h3>
                  <div className="space-y-3">
                    {companies
                      .sort((a, b) => (b.trips?.length || 0) - (a.trips?.length || 0))
                      .slice(0, 5)
                      .map((company, index) => (
                        <div key={company.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 bg-brand-red text-white rounded-full flex items-center justify-center font-bold">
                              {index + 1}
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{company.name}</p>
                              <p className="text-xs text-gray-500">{company.buses?.length || 0} حافلة</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-gray-900">{company.trips?.length || 0}</p>
                            <p className="text-xs text-gray-500">رحلة</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                {/* Bus Types Distribution */}
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                    <Bus size={24} className="text-brand-red" />
                    توزيع أنواع الحافلات
                  </h3>
                  <ResponsiveContainer width="100%" height={250}>
                    <BarChart data={[
                      { name: 'VIP', count: buses.filter(b => b.type === 'VIP').length, fill: '#8b5cf6' },
                      { name: 'عادي', count: buses.filter(b => b.type === 'STANDARD').length, fill: '#3b82f6' },
                      { name: 'اقتصادي', count: buses.filter(b => b.type === 'ECONOMY').length, fill: '#6b7280' },
                    ]}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#8884d8" radius={[8, 8, 0, 0]}>
                        {buses.map((entry, index) => (
                          <Cell key={`cell-${index}`} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Recent Bookings Table */}
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                    <Calendar size={24} className="text-brand-red" />
                    أحدث الحجوزات
                  </h3>
                  <span className="text-sm text-gray-500">آخر 10 حجوزات</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-200">
                        <th className="text-right py-3 px-4 text-sm font-bold text-gray-700">المستخدم</th>
                        <th className="text-right py-3 px-4 text-sm font-bold text-gray-700">المسار</th>
                        <th className="text-right py-3 px-4 text-sm font-bold text-gray-700">الشركة</th>
                        <th className="text-right py-3 px-4 text-sm font-bold text-gray-700">المقاعد</th>
                        <th className="text-right py-3 px-4 text-sm font-bold text-gray-700">المبلغ</th>
                        <th className="text-right py-3 px-4 text-sm font-bold text-gray-700">الحالة</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.recentBookings.slice(0, 10).map((booking, index) => (
                        <tr key={booking.id} className={`border-b border-gray-100 hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-gray-25' : ''}`}>
                          <td className="py-4 px-4">
                            <div>
                              <p className="font-medium text-gray-900">{booking.user}</p>
                              <p className="text-xs text-gray-500">{booking.email}</p>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-gray-900">{booking.from}</span>
                              <span className="text-gray-400">←</span>
                              <span className="font-medium text-gray-900">{booking.to}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm text-gray-600">{booking.company}</td>
                          <td className="py-4 px-4">
                            <span className="font-mono text-sm font-bold text-gray-700 bg-gray-100 px-3 py-1 rounded-lg">
                              {booking.seats.join(', ')}
                            </span>
                          </td>
                          <td className="py-4 px-4">
                            <span className="font-bold text-gray-900 text-lg">
                              {booking.totalPrice.toLocaleString()}
                            </span>
                            <span className="text-xs text-gray-500 mr-1">ج.س</span>
                          </td>
                          <td className="py-4 px-4">
                            <span className={`px-4 py-2 rounded-full text-xs font-bold ${
                              booking.status === 'CONFIRMED' ? 'bg-green-100 text-green-800 border border-green-200' :
                              booking.status === 'PENDING' ? 'bg-yellow-100 text-yellow-800 border border-yellow-200' :
                              'bg-red-100 text-red-800 border border-red-200'
                            }`}>
                              {booking.status === 'CONFIRMED' ? '✓ مؤكد' :
                               booking.status === 'PENDING' ? '⏳ معلق' : '✗ ملغي'}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Quick Stats Footer */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-4 rounded-xl text-white">
                  <p className="text-sm opacity-90">عدد المستخدمين</p>
                  <p className="text-3xl font-bold mt-1">{stats.totalUsers}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-4 rounded-xl text-white">
                  <p className="text-sm opacity-90">إجمالي الرحلات</p>
                  <p className="text-3xl font-bold mt-1">{stats.totalTrips}</p>
                </div>
                <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 p-4 rounded-xl text-white">
                  <p className="text-sm opacity-90">معدل التأكيد</p>
                  <p className="text-3xl font-bold mt-1">
                    {((stats.confirmedBookings / stats.totalBookings) * 100).toFixed(0)}%
                  </p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 p-4 rounded-xl text-white">
                  <p className="text-sm opacity-90">متوسط الإيراد</p>
                  <p className="text-3xl font-bold mt-1">
                    {Math.round(stats.totalRevenue / stats.totalBookings).toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'companies' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">الشركات</h1>
                  <p className="text-gray-500">إدارة شركات النقل</p>
                </div>
                <button
                  onClick={() => setShowCompanyForm(!showCompanyForm)}
                  className="bg-brand-red hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-lg"
                >
                  <Plus size={20} />
                  إضافة شركة جديدة
                </button>
              </div>

              {/* Company Form */}
              {showCompanyForm && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">إضافة شركة جديدة</h3>
                  <form onSubmit={handleCreateCompany} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">اسم الشركة *</label>
                        <input
                          type="text"
                          required
                          value={companyFormData.name}
                          onChange={(e) => setCompanyFormData({ ...companyFormData, name: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                          placeholder="مثال: شركة النقل السودانية"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف *</label>
                        <input
                          type="tel"
                          required
                          value={companyFormData.contactPhone}
                          onChange={(e) => setCompanyFormData({ ...companyFormData, contactPhone: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                          placeholder="+249123456789"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">رابط الشعار (اختياري)</label>
                      <input
                        type="url"
                        value={companyFormData.logoUrl}
                        onChange={(e) => setCompanyFormData({ ...companyFormData, logoUrl: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                        placeholder="https://example.com/logo.png"
                      />
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2 rounded-lg transition-colors"
                      >
                        حفظ
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowCompanyForm(false)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold px-6 py-2 rounded-lg transition-colors"
                      >
                        إلغاء
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Companies List */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">الشركة</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">رقم الهاتف</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">عدد الحافلات</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">عدد الرحلات</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {companies.map((company) => (
                        <tr key={company.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              {company.logoUrl && (
                                <img src={company.logoUrl} alt={company.name} className="w-10 h-10 rounded-full object-cover" />
                              )}
                              <div>
                                <p className="font-medium text-gray-900">{company.name}</p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{company.contactPhone}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{company.buses?.length || 0}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{company.trips?.length || 0}</td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDeleteCompany(company.id, company.name)}
                              className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-lg transition-colors"
                              title="حذف الشركة"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'buses' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex justify-between items-center">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">الحافلات</h1>
                  <p className="text-gray-500">إدارة أسطول الحافلات</p>
                </div>
                <button
                  onClick={() => setShowBusForm(!showBusForm)}
                  className="bg-brand-red hover:bg-red-700 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-colors shadow-lg"
                >
                  <Plus size={20} />
                  إضافة حافلة جديدة
                </button>
              </div>

              {/* Bus Form */}
              {showBusForm && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">إضافة حافلة جديدة</h3>
                  <form onSubmit={handleCreateBus} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">الشركة *</label>
                        <select
                          required
                          value={busFormData.companyId}
                          onChange={(e) => setBusFormData({ ...busFormData, companyId: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                        >
                          <option value="">اختر الشركة</option>
                          {companies.map((company) => (
                            <option key={company.id} value={company.id}>{company.name}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">رقم اللوحة *</label>
                        <input
                          type="text"
                          required
                          value={busFormData.plateNumber}
                          onChange={(e) => setBusFormData({ ...busFormData, plateNumber: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                          placeholder="ABC-1234"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">عدد المقاعد *</label>
                        <input
                          type="number"
                          required
                          min="10"
                          max="100"
                          value={busFormData.seats}
                          onChange={(e) => setBusFormData({ ...busFormData, seats: parseInt(e.target.value) })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">نوع الحافلة *</label>
                        <select
                          value={busFormData.type}
                          onChange={(e) => setBusFormData({ ...busFormData, type: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-red focus:border-transparent"
                        >
                          <option value="STANDARD">عادي</option>
                          <option value="VIP">VIP</option>
                          <option value="ECONOMY">اقتصادي</option>
                        </select>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <button
                        type="submit"
                        className="bg-green-600 hover:bg-green-700 text-white font-bold px-6 py-2 rounded-lg transition-colors"
                      >
                        حفظ
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowBusForm(false)}
                        className="bg-gray-300 hover:bg-gray-400 text-gray-700 font-bold px-6 py-2 rounded-lg transition-colors"
                      >
                        إلغاء
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {/* Buses List */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-100">
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">رقم اللوحة</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">الشركة</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">النوع</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">المقاعد</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">عدد الرحلات</th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-500">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {buses.map((bus) => (
                        <tr key={bus.id} className="border-b border-gray-50 hover:bg-gray-50">
                          <td className="py-3 px-4 font-mono font-bold text-gray-900">{bus.plateNumber}</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{bus.company.name}</td>
                          <td className="py-3 px-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                              bus.type === 'VIP' ? 'bg-purple-100 text-purple-700' :
                              bus.type === 'STANDARD' ? 'bg-blue-100 text-blue-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {bus.type === 'VIP' ? 'VIP' : bus.type === 'STANDARD' ? 'عادي' : 'اقتصادي'}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600">{bus.seats} مقعد</td>
                          <td className="py-3 px-4 text-sm text-gray-600">{bus.trips?.length || 0}</td>
                          <td className="py-3 px-4">
                            <button
                              onClick={() => handleDeleteBus(bus.id, bus.plateNumber)}
                              className="bg-red-100 hover:bg-red-200 text-red-700 p-2 rounded-lg transition-colors"
                              title="حذف الحافلة"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
