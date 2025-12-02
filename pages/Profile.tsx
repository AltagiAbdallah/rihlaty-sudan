import React from 'react';
import { User, Mail, Phone, MapPin, Edit, Shield, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-2xl mx-auto space-y-6">
        
        {/* Profile Header */}
        <div className="bg-white rounded-3xl shadow-sm overflow-hidden relative">
            <div className="h-32 bg-gradient-to-r from-brand-red to-brand-dark"></div>
            <div className="px-8 pb-8">
                <div className="relative -mt-12 mb-4 flex justify-between items-end">
                    <div className="w-24 h-24 bg-white p-1 rounded-full shadow-lg">
                        {user.avatar ? (
                            <img 
                                src={`http://localhost:3000${user.avatar}`} 
                                alt={user.name} 
                                className="w-full h-full rounded-full object-cover"
                            />
                        ) : (
                            <div className="w-full h-full bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                                <User size={40} />
                            </div>
                        )}
                    </div>
                    <button 
                        onClick={() => navigate('/profile/edit')}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-xl text-sm font-bold transition-colors flex items-center gap-2"
                    >
                        <Edit size={16} />
                        تعديل
                    </button>
                </div>
                
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">{user.name}</h1>
                    <p className="text-gray-500 text-sm">عضو نشط</p>
                </div>
            </div>
        </div>

        {/* Info Cards */}
        <div className="bg-white rounded-3xl shadow-sm p-8 space-y-6">
            <h2 className="text-lg font-bold text-gray-900 mb-4">المعلومات الشخصية</h2>
            
            <div className="space-y-4">
                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-gray-100">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm">
                        <Mail size={18} />
                    </div>
                    <div>
                        <div className="text-xs text-gray-400">البريد الإلكتروني</div>
                        <div className="font-bold text-gray-800">{user.email}</div>
                    </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-gray-100">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm">
                        <Phone size={18} />
                    </div>
                    <div>
                        <div className="text-xs text-gray-400">رقم الهاتف</div>
                        <div className="font-bold text-gray-800" dir="ltr">{user.phone}</div>
                    </div>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-gray-100">
                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-400 shadow-sm">
                        <MapPin size={18} />
                    </div>
                    <div>
                        <div className="text-xs text-gray-400">المدينة</div>
                        <div className="font-bold text-gray-800">{user.city || 'غير محدد'}</div>
                    </div>
                </div>
            </div>
        </div>

        {/* Settings Links */}
        <div className="bg-white rounded-3xl shadow-sm p-6 space-y-2">
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors group">
                <div className="flex items-center gap-3">
                    <Shield size={20} className="text-gray-400 group-hover:text-brand-red" />
                    <span className="font-bold text-gray-700">الأمان وكلمة المرور</span>
                </div>
                <div className="text-gray-300">❮</div>
            </button>
            <button className="w-full flex items-center justify-between p-4 hover:bg-slate-50 rounded-xl transition-colors group">
                <div className="flex items-center gap-3">
                    <Bell size={20} className="text-gray-400 group-hover:text-brand-red" />
                    <span className="font-bold text-gray-700">إعدادات الإشعارات</span>
                </div>
                <div className="text-gray-300">❮</div>
            </button>
        </div>

      </div>
    </div>
  );
};

export default Profile;