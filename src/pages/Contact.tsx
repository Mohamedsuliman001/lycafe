import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-20 text-center md:text-right">
        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tighter uppercase">اتصل بنا</h1>
        <p className="text-white/40 text-lg font-medium">نحن هنا للإجابة على استفساراتكم.. وسماع اقتراحاتكم الملهمة</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div className="space-y-12">
            <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] flex items-center gap-8 backdrop-blur-3xl group">
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center text-[#d4af37] border border-[#d4af37]/20 transition-transform group-hover:scale-110">
                    <Phone className="w-8 h-8" />
                </div>
                <div>
                    <h4 className="font-bold text-xl mb-1">اتصل بنا مباشرة</h4>
                    <p className="text-white/40 font-mono" dir="ltr">+218 91 000 0000</p>
                </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] flex items-center gap-8 backdrop-blur-3xl group">
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center text-[#d4af37] border border-[#d4af37]/20 transition-transform group-hover:scale-110">
                    <Mail className="w-8 h-8" />
                </div>
                <div>
                    <h4 className="font-bold text-xl mb-1">راسلنا بريديًا</h4>
                    <p className="text-white/40 font-mono">khoms@lycafe.com</p>
                </div>
            </div>
            <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] flex items-center gap-8 backdrop-blur-3xl group">
                <div className="w-16 h-16 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center text-[#d4af37] border border-[#d4af37]/20 transition-transform group-hover:scale-110">
                    <MapPin className="w-8 h-8" />
                </div>
                <div>
                    <h4 className="font-bold text-xl mb-1">تفضل بزيارتنا</h4>
                    <p className="text-white/40">شارع لبدة الأثري، منطقة لبدة، الخمس، ليبيا</p>
                </div>
            </div>
        </div>

        <div className="bg-white/5 p-12 rounded-[48px] border border-white/10 backdrop-blur-3xl">
            <h3 className="text-[10px] font-black mb-10 text-[#d4af37] uppercase tracking-[0.4em]">أرسل لنا رسالة</h3>
            <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" placeholder="الاسم" className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] w-full text-white placeholder:text-white/10 transition-colors" />
                    <input type="email" placeholder="البريد الإلكتروني" className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] w-full text-white placeholder:text-white/10 transition-colors" />
                </div>
                <input type="text" placeholder="الموضوع" className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] w-full text-white placeholder:text-white/10 transition-colors" />
                <textarea placeholder="رسالتك هنا.." className="bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] w-full h-44 text-white placeholder:text-white/10 transition-colors" />
                <button className="w-full py-6 bg-[#d4af37] text-black rounded-full font-black uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-[#b8972f] transition-all shadow-xl shadow-[#d4af37]/20">
                    إرسال الرسالة
                    <Send className="w-5 h-5" />
                </button>
            </form>
        </div>
      </div>
    </div>
  );
}
