
import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowLeft, Phone } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authAPI } from '../src/services/api';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  
  // Test credentials shown in UI
  // User: user@test.com / user123
  // Admin: admin@rihlaty.com / admin123

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (isLogin) {
        // Login
        console.log('Attempting login with:', { email });
        const userData = await login(email, password);
        console.log('Login successful:', userData);
        
        // Redirect based on user role
        if (userData?.role === 'ADMIN') {
          // Admins go directly to admin dashboard
          navigate('/admin', { replace: true });
        } else {
          // Regular users check for redirect URL or go to homepage
          const redirectUrl = localStorage.getItem('redirectAfterLogin');
          if (redirectUrl) {
            localStorage.removeItem('redirectAfterLogin');
            navigate(redirectUrl, { replace: true });
          } else {
            const from = (location.state as any)?.from?.pathname;
            // Don't redirect to admin pages for regular users
            if (from && !from.startsWith('/admin')) {
              navigate(from, { replace: true });
            } else {
              navigate('/', { replace: true });
            }
          }
        }
      } else {
        // Register
        console.log('Attempting registration with:', { email, name, phone });
        await authAPI.register(email, password, name, phone);
        console.log('Registration successful, auto-logging in...');
        // After registration, auto-login (new users are always regular users)
        await login(email, password);
        
        // Check for redirect
        const redirectUrl = localStorage.getItem('redirectAfterLogin');
        if (redirectUrl) {
          localStorage.removeItem('redirectAfterLogin');
          navigate(redirectUrl, { replace: true });
        } else {
          navigate('/', { replace: true });
        }
      }
    } catch (err: any) {
      console.error('Authentication error:', err);
      console.error('Error response:', err.response);
      const errorMessage = err.response?.data?.message || err.message || 'حدث خطأ في الاتصال بالخادم';
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-brand-red p-8 text-center text-white relative">
            <button onClick={() => navigate('/')} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full hover:bg-white/20">
                <ArrowLeft className="rtl:rotate-180" size={20} />
            </button>
            <h2 className="text-3xl font-bold mb-2">{isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'}</h2>
            <p className="text-red-100 text-sm">مرحباً بك مجدداً في رحلتي</p>
        </div>

        <div className="p-8">
            {error && (
                <div className="bg-red-50 text-red-800 text-sm p-3 rounded-lg mb-6 border border-red-200">
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
                
                {!isLogin && (
                    <>
                        <div className="relative">
                            <UserIcon className="absolute right-4 top-3.5 text-gray-400" size={20} />
                            <input 
                                type="text"
                                required
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="الاسم الكامل"
                                className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium placeholder:text-gray-400"
                            />
                        </div>
                        <div className="relative">
                            <Phone className="absolute right-4 top-3.5 text-gray-400" size={20} />
                            <input 
                                type="tel"
                                required
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="رقم الهاتف"
                                className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium placeholder:text-gray-400"
                            />
                        </div>
                    </>
                )}

                <div className="relative">
                    <Mail className="absolute right-4 top-3.5 text-gray-400" size={20} />
                    <input 
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="البريد الإلكتروني"
                        className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium placeholder:text-gray-400"
                    />
                </div>

                <div className="relative">
                    <Lock className="absolute right-4 top-3.5 text-gray-400" size={20} />
                    <input 
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="كلمة المرور"
                        className="w-full pr-12 pl-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-brand-red outline-none transition-all text-gray-900 font-medium placeholder:text-gray-400"
                    />
                </div>

                <button 
                    type="submit" 
                    disabled={loading}
                    className="w-full bg-brand-red hover:bg-brand-dark text-white font-bold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-70 flex justify-center"
                >
                    {loading ? (
                        <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                        isLogin ? 'تسجيل الدخول' : 'إنشاء حساب'
                    )}
                </button>
            </form>

            <div className="mt-8 text-center">
                <p className="text-gray-600 text-sm">
                    {isLogin ? 'ما عندك حساب؟ ' : 'عندك حساب بالفعل؟ '}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-brand-red font-bold hover:underline"
                    >
                        {isLogin ? 'أنشئ حساب الآن' : 'سجل دخول'}
                    </button>
                </p>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
