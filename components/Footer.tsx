import React from 'react';
import { Facebook, Twitter, Instagram, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-10 pb-6 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
                <div className="bg-brand-red p-1.5 rounded-lg">
                    {/* Simplified Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white"><path d="M8 6v6"/><path d="M15 6v6"/><path d="M2 12h19.6"/><path d="M18 18h3s.5-1.7.8-2.8c.1-.4.2-.8.2-1.2 0-.4-.1-.8-.2-1.2l-1.4-5C20.1 6.8 19.1 6 18 6H4a2 2 0 0 0-2 2v10h3"/><circle cx="7" cy="18" r="2"/><path d="M9 18h5"/><circle cx="17" cy="18" r="2"/></svg>
                </div>
                <h3 className="text-xl font-bold">رحلتي</h3>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">
              منصة سودانية رائدة لحجز تذاكر الباصات السفرية بسهولة وأمان. نربط ولايات السودان ببعضها البعض.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-red">صفحات</h4>
            <ul className="space-y-2 text-slate-300">
              <li><a href="#" className="hover:text-white transition">الرئيسية</a></li>
              <li><a href="#" className="hover:text-white transition">عن الموقع</a></li>
              <li><a href="#" className="hover:text-white transition">تواصل معنا</a></li>
              <li><a href="#" className="hover:text-white transition">سياسة الخصوصية</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-red">تواصل معنا</h4>
            <ul className="space-y-2 text-slate-300">
              <li className="flex items-center gap-2"><Phone size={16} /> 249-912345678+</li>
              <li className="flex items-center gap-2"><Mail size={16} /> support@rihlaty.sd</li>
              <li className="flex items-center gap-2">الخرطوم، السودان</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-4 text-brand-red">تابعنا</h4>
            <div className="flex gap-4">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-brand-red transition"><Facebook size={20} /></a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-brand-red transition"><Twitter size={20} /></a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-brand-red transition"><Instagram size={20} /></a>
            </div>
          </div>

        </div>
        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-slate-500 text-sm">
          <p>جميع الحقوق محفوظة &copy; 2024 Rihlaty</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;