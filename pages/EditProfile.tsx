import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Phone, MapPin, Save, ArrowRight, Mail, Camera, Upload } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { CITIES } from '../constants';
import { uploadAPI, authAPI } from '../src/services/api';

const EditProfile: React.FC = () => {
  const navigate = useNavigate();
  const { user, updateProfile } = useAuth();
  const [loading, setLoading] = useState(false);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string>('');
  const [uploading, setUploading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    email: ''
  });

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name,
        phone: user.phone,
        city: user.city,
        email: user.email
      });
      if (user.avatar) {
        setAvatarPreview(`http://localhost:3000${user.avatar}`);
      }
    }
  }, [user]);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('حجم الصورة كبير جداً. الحد الأقصى 2 ميجابايت');
        return;
      }
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Upload avatar if changed
      let avatarUrl = user?.avatar;
      if (avatarFile) {
        setUploading(true);
        const uploadResult = await uploadAPI.uploadUserAvatar(avatarFile);
        avatarUrl = uploadResult.url;
      }

      // Update profile in backend
      const updatedUser = await authAPI.updateProfile({
        name: formData.name,
        phone: formData.phone,
        city: formData.city,
        avatar: avatarUrl
      });

      // Update local context
      updateProfile(updatedUser);
      
      alert('تم تحديث الملف الشخصي بنجاح!');
      navigate('/profile');
    } catch (error) {
      alert('حدث خطأ أثناء تحديث الملف الشخصي');
    } finally {
      setLoading(false);
      setUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
            <button 
                onClick={() => navigate('/profile')} 
                className="bg-white p-2 rounded-full shadow-sm hover:bg-gray-100 transition-colors text-gray-600"
            >
                <ArrowRight size={20} className="rtl:rotate-180" />
            </button>
            <h1 className="text-2xl font-bold text-gray-900">تعديل الملف الشخصي</h1>
        </div>

        <div className="bg-white rounded-3xl shadow-sm p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Avatar Upload */}
                <div className="flex flex-col items-center pb-6 border-b border-gray-100">
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-full overflow-hidden bg-slate-100 border-4 border-white shadow-lg">
                            {avatarPreview ? (
                                <img src={avatarPreview} alt="Avatar" className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400">
                                    <User size={48} />
                                </div>
                            )}
                        </div>
                        <label 
                            htmlFor="avatar-upload" 
                            className="absolute bottom-0 right-0 bg-brand-red text-white p-3 rounded-full shadow-lg cursor-pointer hover:bg-brand-dark transition-colors group-hover:scale-110"
                        >
                            <Camera size={18} />
                            <input 
                                id="avatar-upload"
                                type="file" 
                                accept="image/*"
                                onChange={handleAvatarChange}
                                className="hidden" 
                            />
                        </label>
                    </div>
                    <p className="mt-3 text-sm text-gray-500">انقر على الكاميرا لتغيير الصورة الشخصية</p>
                    {uploading && <p className="text-xs text-brand-red mt-1">جاري رفع الصورة...</p>}
                </div>
                
                {/* Name */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">الاسم الكامل</label>
                    <div className="relative group">
                        <User className="absolute right-4 top-3.5 text-gray-400 group-focus-within:text-brand-red transition-colors" size={20} />
                        <input 
                            type="text" 
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                            className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium"
                        />
                    </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">رقم الهاتف</label>
                    <div className="relative group">
                        <Phone className="absolute right-4 top-3.5 text-gray-400 group-focus-within:text-brand-red transition-colors" size={20} />
                        <input 
                            type="text" 
                            required
                            dir="ltr"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                            className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium text-right"
                        />
                    </div>
                </div>

                {/* City */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-gray-700">المدينة</label>
                    <div className="relative group">
                        <MapPin className="absolute right-4 top-3.5 text-gray-400 group-focus-within:text-brand-red transition-colors" size={20} />
                        <select
                            value={formData.city}
                            onChange={(e) => setFormData({...formData, city: e.target.value})}
                            className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium appearance-none"
                        >
                            <option value="">اختر مدينتك</option>
                            {CITIES.map(city => (
                                <option key={city.id} value={city.name}>{city.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {/* Email (Read Only) */}
                <div className="space-y-2 opacity-60">
                    <label className="text-sm font-bold text-gray-700">البريد الإلكتروني <span className="text-xs font-normal">(لا يمكن تغييره)</span></label>
                    <div className="relative">
                        <Mail className="absolute right-4 top-3.5 text-gray-400" size={20} />
                        <input 
                            type="email" 
                            readOnly
                            value={formData.email}
                            className="w-full pr-12 pl-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-gray-500 font-medium cursor-not-allowed"
                        />
                    </div>
                </div>

                <div className="pt-4">
                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-brand-red hover:bg-brand-dark text-white font-bold py-3.5 rounded-xl shadow-lg shadow-red-100 transition-all flex items-center justify-center gap-2"
                    >
                        {loading ? (
                             <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                            <>
                                <Save size={20} />
                                حفظ التغييرات
                            </>
                        )}
                    </button>
                </div>

            </form>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;