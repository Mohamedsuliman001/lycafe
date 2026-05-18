import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Coffee, Users, History, Award } from 'lucide-react';
import { MEDIA_ASSETS } from '../data/media';

export default function About() {
  const { t } = useTranslation();

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <div className="order-2 lg:order-1">
             <div className="relative aspect-square">
               <img 
                 src={MEDIA_ASSETS.aboutImage} 
                 alt="Our Story" 
                 className="w-full h-full object-cover rounded-[72px] shadow-2xl relative z-10 border border-white/10"
               />
               <div className="absolute -top-10 -right-10 w-full h-full border border-[#d4af37]/20 rounded-[72px] z-0"></div>
             </div>
          </div>
          <div className="order-1 lg:order-2">
            <span className="text-[#d4af37] text-xs font-black uppercase tracking-[0.4em] mb-4 block">Our Story</span>
            <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter">نشأنا من شغف.. واستمررنا بحب</h1>
            <p className="text-white/40 text-lg mb-8 leading-relaxed font-medium">
              بدأت رحلة "لي كافيه" من فكرة بسيطة: تحويل كوب القهوة الصباحي إلى تجربة سينمائية غامرة وفريدة. نحن لا نبيع القهوة فحسب، بل نقدم لحظات من الصفاء والرقي الذهبي.
            </p>
            <p className="text-white/40 text-lg leading-relaxed font-medium">
              منذ عام 2018، ونحن نسافر حول العالم لجلب أجود أنواع المحاصيل المختصة، ونطور تقنيات التحضير لنصل إلى الكوب المثالي الذي يليق بذائقتكم الرفيعة.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center p-10 bg-white/5 rounded-[48px] border border-white/10 backdrop-blur-3xl">
                <div className="w-20 h-20 bg-[#d4af37]/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-[#d4af37]/20">
                    <History className="w-10 h-10 text-[#d4af37]" />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">مسيرتنا</h3>
                <p className="text-white/40 font-medium">بنينا سمعتنا على مر السنين بتقديم جودة ثابتة لا تتغير، مع كل كوب نختبره قبل أن نصل إليكم.</p>
            </div>
            <div className="text-center p-10 bg-white/5 rounded-[48px] border border-white/10 backdrop-blur-3xl">
                <div className="w-20 h-20 bg-[#d4af37]/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-[#d4af37]/20">
                    <Users className="w-10 h-10 text-[#d4af37]" />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">مجتمعنا</h3>
                <p className="text-white/40 font-medium font-medium">لي كافيه هو ملتقى للمبدعين، المفكرين، وعشاق الحياة. فخورون بكوننا جزءًا من حياتكم اليومية.</p>
            </div>
            <div className="text-center p-10 bg-white/5 rounded-[48px] border border-white/10 backdrop-blur-3xl">
                <div className="w-20 h-20 bg-[#d4af37]/10 rounded-3xl flex items-center justify-center mx-auto mb-8 border border-[#d4af37]/20">
                    <Award className="w-10 h-10 text-[#d4af37]" />
                </div>
                <h3 className="text-2xl font-black mb-4 uppercase tracking-tight">جوائزنا</h3>
                <p className="text-white/40 font-medium font-medium">حصدنا العديد من الجوائز المحلية كأفضل بقعة لمحبين القهوة المختصة في الرياض.</p>
            </div>
        </div>
      </div>
    </div>
  );
}
