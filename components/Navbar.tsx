import React, { useState } from 'react';
import { Menu, X, Bus, User, LogIn, Home, Phone, LogOut, Ticket, Shield } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, user, logout, isAdmin } = useAuth();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/login');
  };

  const NavItem = ({ to, icon: Icon, label }: { to: string; icon: any; label: string }) => (
    <Link
      to={to}
      onClick={() => setIsOpen(false)}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
        isActive(to)
          ? 'bg-brand-red text-white font-bold'
          : 'text-gray-700 hover:bg-gray-100 hover:text-brand-red'
      }`}
    >
      <Icon size={20} />
      <span>{label}</span>
    </Link>
  );

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-brand-red p-2 rounded-full">
                <Bus className="h-6 w-6 text-white" />
              </div>
              <span className="font-extrabold text-2xl text-gray-900">رحلتي</span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-reverse space-x-4">
            <NavItem to="/" icon={Home} label="الرئيسية" />
            
            {/* Authenticated Links */}
            {isAuthenticated && (
              <>
                <NavItem to="/my-trips" icon={Ticket} label="حجوزاتي" />
                {isAdmin && <NavItem to="/admin" icon={Shield} label="لوحة الإدارة" />}
              </>
            )}
            
            <NavItem to="/contact" icon={Phone} label="تواصل معنا" />

            {isAuthenticated ? (
               <div className="flex items-center gap-3 mr-4 border-r border-gray-200 pr-4">
                  <NavItem to="/profile" icon={User} label="حسابي" />
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600">مرحباً، {user?.name.split(' ')[0]}</span>
                    {user?.avatar ? (
                       <img 
                          src={`http://localhost:3000${user.avatar}`} 
                          alt={user.name} 
                          className="w-10 h-10 rounded-full object-cover border-2 border-white shadow-sm"
                       />
                    ) : (
                       <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                          <User size={20} className="text-slate-500" />
                       </div>
                    )}
                    <button 
                      onClick={handleLogout}
                      className="bg-gray-100 hover:bg-red-50 text-gray-700 hover:text-red-600 px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2 text-sm"
                    >
                      <LogOut size={16} />
                      خروج
                    </button>
                  </div>
               </div>
            ) : (
              <Link to="/login" state={{ from: null }} className="mr-4 bg-brand-red hover:bg-brand-dark text-white px-6 py-2 rounded-full font-bold transition-colors shadow-sm flex items-center gap-2">
                <LogIn size={18} />
                تسجيل الدخول
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-brand-red focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div 
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40 transition-opacity duration-300"
            onClick={() => setIsOpen(false)}
          />
          <div className="fixed top-16 right-0 bottom-0 w-64 bg-white shadow-2xl z-50 transition-transform duration-300 ease-out translate-x-0">
            <div className="px-4 pt-6 pb-4 space-y-2 h-full overflow-y-auto">
              {isAuthenticated && user && (
                <div className="mb-6 pb-4 border-b border-gray-200">
                  <div className="flex items-center gap-3">
                    {user.avatar ? (
                      <img 
                        src={`http://localhost:3000${user.avatar}`} 
                        alt={user.name} 
                        className="w-12 h-12 rounded-full object-cover border-2 border-brand-red"
                      />
                    ) : (
                      <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center">
                        <User size={24} className="text-slate-500" />
                      </div>
                    )}
                    <div>
                      <p className="font-bold text-gray-900">{user.name}</p>
                      <p className="text-xs text-gray-500">{user.email}</p>
                    </div>
                  </div>
                </div>
              )}
              
              <NavItem to="/" icon={Home} label="الرئيسية" />
              <NavItem to="/contact" icon={Phone} label="تواصل معنا" />
              
              {isAuthenticated ? (
                <>
                  <NavItem to="/my-trips" icon={Ticket} label="حجوزاتي" />
                  <NavItem to="/profile" icon={User} label="حسابي" />
                  {isAdmin && <NavItem to="/admin" icon={Shield} label="لوحة الإدارة" />}
                  <div className="pt-4 mt-4 border-t border-gray-200">
                    <button 
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-2 rounded-lg text-red-600 hover:bg-red-50 font-bold transition-colors"
                    >
                      <LogOut size={20} />
                      <span>تسجيل خروج</span>
                    </button>
                  </div>
                </>
              ) : (
                <NavItem to="/login" icon={LogIn} label="تسجيل الدخول" />
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;