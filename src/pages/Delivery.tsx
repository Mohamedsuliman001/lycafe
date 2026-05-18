import React from 'react';
import { Truck, MapPin, Clock, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Delivery() {
  return (
    <div className="py-24 max-w-7xl mx-auto px-6">
      <div className="text-center mb-24 md:text-right">
        <span className="text-[#d4af37] text-xs font-black uppercase tracking-[0.4em] mb-4 block">Fast & Safe</span>
        <h1 className="text-5xl md:text-7xl font-black mb-10 tracking-tighter uppercase">خدمة التوصيل الفاخرة</h1>
        <p className="text-white/40 text-xl max-w-2xl md:ml-0 md:mr-auto leading-relaxed font-medium">
            نضمن لك وصول طلبك في أسرع وقت وبأعلى معايير الجودة والسلامة التي تليق بعلامة لي كافيه الذهبية.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
        <div className="bg-white/5 p-12 rounded-[64px] border border-white/10 relative overflow-hidden group backdrop-blur-3xl">
            <div className="relative z-10">
                <div className="w-16 h-16 bg-[#d4af37] rounded-3xl flex items-center justify-center text-black mb-8 shadow-2xl shadow-[#d4af37]/20">
                    <Truck className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black mb-6 uppercase tracking-tight">تغطية واسعة في الخمس</h3>
                <p className="text-white/40 leading-relaxed mb-8 font-medium">
                    نغطي جميع مناطق مدينة الخمس الساحلية بجودة توصيل فائقة، مع ضمان الحفاظ على درجة حرارة المشروبات وقوام الحلويات الفاخرة.
                </p>
                <ul className="space-y-4">
                    <li className="flex items-center gap-3 text-white/50 font-bold uppercase text-xs tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></div>
                        منطقة لبدة، الساحل، وسط المدينة (توصيل سريع مجاني)
                    </li>
                    <li className="flex items-center gap-3 text-white/50 font-bold uppercase text-xs tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></div>
                        النقازة والمناطق المجاورة (15-20 دقيقة)
                    </li>
                    <li className="flex items-center gap-3 text-white/50 font-bold uppercase text-xs tracking-widest">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37]"></div>
                        ضواحي مدينة الخمس (30-40 دقيقة)
                    </li>
                </ul>
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl group-hover:bg-[#d4af37]/10 transition-colors"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] flex flex-col justify-center items-center text-center backdrop-blur-3xl group hover:border-[#d4af37]/30 transition-colors">
                <Clock className="w-12 h-12 text-[#d4af37] mb-6 transition-transform group-hover:scale-110" />
                <h4 className="font-black text-xl mb-2 uppercase tracking-tight">وقت قياسي</h4>
                <p className="text-xs text-white/30 font-medium leading-relaxed uppercase tracking-widest">متوسط وقت التوصيل لدينا هو 22 دقيقة فقط.</p>
             </div>
             <div className="bg-white/5 border border-white/10 p-10 rounded-[48px] flex flex-col justify-center items-center text-center backdrop-blur-3xl group hover:border-[#d4af37]/30 transition-colors">
                <ShieldCheck className="w-12 h-12 text-[#d4af37] mb-6 transition-transform group-hover:scale-110" />
                <h4 className="font-black text-xl mb-2 uppercase tracking-tight">تغليف آمن</h4>
                <p className="text-xs text-white/30 font-medium leading-relaxed uppercase tracking-widest">نستخدم أكياس حرارية وأقفال لضمان الجودة.</p>
             </div>
             <div className="bg-white/5 border border-white/10 p-12 rounded-[48px] md:col-span-2 flex flex-col md:flex-row items-center justify-between backdrop-blur-3xl gap-8">
                <div className="flex items-center gap-8">
                    <div className="w-14 h-14 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center text-[#d4af37] border border-[#d4af37]/20">
                        <MapPin className="w-6 h-6" />
                    </div>
                    <div className="text-center md:text-right">
                        <h4 className="font-black text-xl uppercase tracking-tight">تتبع مباشر</h4>
                        <p className="text-[10px] text-white/20 font-black uppercase tracking-[0.2em] italic">سوف نرسل لك رابط تتبع فور خروج الطلب.</p>
                    </div>
                </div>
                <Link to="/order" className="px-12 py-5 bg-[#d4af37] text-black rounded-full font-black text-xs uppercase tracking-[0.3em] hover:bg-[#b8972f] transition-all shadow-xl shadow-[#d4af37]/20">
                    ابدأ الطلب الآن
                </Link>
             </div>
        </div>
      </div>
    </div>
  );
}
