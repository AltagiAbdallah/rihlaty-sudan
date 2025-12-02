
import React, { useState } from 'react';
import { Phone, Mail, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';
import { contactAPI } from '../src/services/api';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'استفسار عام',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    if (!formData.name.trim()) {
      setError('الرجاء إدخال الاسم');
      return;
    }
    if (!formData.phone.trim()) {
      setError('الرجاء إدخال رقم الهاتف');
      return;
    }
    if (!formData.message.trim()) {
      setError('الرجاء كتابة رسالتك');
      return;
    }

    try {
      setSubmitting(true);
      await contactAPI.submit(formData);
      setSubmitted(true);
      setFormData({
        name: '',
        phone: '',
        email: '',
        subject: 'استفسار عام',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء إرسال الرسالة. يرجى المحاولة مرة أخرى.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      
      {/* Header */}
      <div className="bg-brand-red text-white py-16 px-4 text-center rounded-b-[3rem] mb-12">
         <h1 className="text-3xl font-bold mb-4">تواصل معنا</h1>
         <p className="text-red-100 max-w-xl mx-auto">نحن هنا لمساعدتك. إذا كان لديك أي استفسار أو واجهت أي مشكلة، لا تتردد في التواصل مع فريق الدعم.</p>
      </div>

      <div className="max-w-6xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            
            {/* Contact Info & FAQ */}
            <div className="space-y-8">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center">
                            <Phone size={24} />
                        </div>
                        <h3 className="font-bold text-gray-900">اتصل بنا</h3>
                        <p className="text-gray-500 text-sm dir-ltr">+249 912345678</p>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center text-center gap-3">
                        <div className="w-12 h-12 bg-orange-50 text-orange-600 rounded-full flex items-center justify-center">
                            <Mail size={24} />
                        </div>
                        <h3 className="font-bold text-gray-900">البريد الإلكتروني</h3>
                        <p className="text-gray-500 text-sm">help@rihlaty.sd</p>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm p-8">
                    <h3 className="font-bold text-xl mb-6 flex items-center gap-2">
                        <MessageSquare className="text-brand-red" />
                        الأسئلة الشائعة
                    </h3>
                    <div className="space-y-4">
                        <details className="group bg-slate-50 p-4 rounded-xl cursor-pointer">
                            <summary className="font-bold text-gray-800 flex justify-between items-center list-none">
                                كيف يمكنني إلغاء الحجز؟
                                <span className="transition group-open:rotate-180">▼</span>
                            </summary>
                            <p className="text-gray-600 text-sm mt-3 leading-relaxed">يمكنك إلغاء الحجز من خلال صفحة "حسابي" قبل 24 ساعة من موعد الرحلة لاسترداد المبلغ كاملاً.</p>
                        </details>
                        <details className="group bg-slate-50 p-4 rounded-xl cursor-pointer">
                            <summary className="font-bold text-gray-800 flex justify-between items-center list-none">
                                هل التذاكر قابلة للاسترداد؟
                                <span className="transition group-open:rotate-180">▼</span>
                            </summary>
                            <p className="text-gray-600 text-sm mt-3 leading-relaxed">نعم، ولكن يتم خصم نسبة إدارية بسيطة إذا تم الإلغاء قبل أقل من 24 ساعة.</p>
                        </details>
                        <details className="group bg-slate-50 p-4 rounded-xl cursor-pointer">
                            <summary className="font-bold text-gray-800 flex justify-between items-center list-none">
                                ماذا أفعل إذا تأخر الباص؟
                                <span className="transition group-open:rotate-180">▼</span>
                            </summary>
                            <p className="text-gray-600 text-sm mt-3 leading-relaxed">نحن نتابع الرحلات بدقة. سيصلك إشعار فوري في حال وجود أي تأخير، ويمكنك تتبع الباص عبر التطبيق.</p>
                        </details>
                    </div>
                </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl shadow-lg p-8">
                <h3 className="font-bold text-xl mb-6 text-gray-900">أرسل لنا رسالة</h3>
                
                {submitted && (
                    <div className="mb-6 bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3 text-green-700">
                        <CheckCircle size={24} />
                        <span className="font-medium">تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.</span>
                    </div>
                )}
                
                {error && (
                    <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 font-medium">
                        {error}
                    </div>
                )}
                
                <form className="space-y-5" onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">الاسم *</label>
                            <input 
                                type="text" 
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-red outline-none text-gray-900 font-medium placeholder:text-gray-400" 
                                placeholder="الاسم الكامل"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">رقم الهاتف *</label>
                            <input 
                                type="text" 
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-red outline-none text-gray-900 font-medium placeholder:text-gray-400" 
                                placeholder="09XXXXXXXX"
                                required
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">البريد الإلكتروني (اختياري)</label>
                        <input 
                            type="email" 
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-red outline-none text-gray-900 font-medium placeholder:text-gray-400" 
                            placeholder="example@email.com"
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">الموضوع *</label>
                        <select 
                            name="subject"
                            value={formData.subject}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-red outline-none text-gray-900 font-medium"
                            required
                        >
                            <option>استفسار عام</option>
                            <option>مشكلة في الحجز</option>
                            <option>شكوى</option>
                            <option>اقتراح</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-700">الرسالة *</label>
                        <textarea 
                            rows={5} 
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            className="w-full bg-slate-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-brand-red outline-none resize-none text-gray-900 font-medium placeholder:text-gray-400" 
                            placeholder="اكتب رسالتك هنا..."
                            required
                        ></textarea>
                    </div>

                    <button 
                        type="submit" 
                        disabled={submitting}
                        className="w-full bg-brand-red hover:bg-brand-dark disabled:bg-gray-400 text-white font-bold py-4 rounded-xl shadow-lg transition-all flex justify-center items-center gap-2 disabled:cursor-not-allowed"
                    >
                        {submitting ? (
                            <span>جاري الإرسال...</span>
                        ) : (
                            <>
                                <Send size={18} className="rtl:rotate-180" />
                                إرسال الرسالة
                            </>
                        )}
                    </button>
                </form>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
