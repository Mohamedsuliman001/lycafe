import React from 'react';
import { useTranslation } from 'react-i18next';
import { Coffee, Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { MEDIA_ASSETS } from '../../data/media';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#0c0705] border-t border-white/5 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-8">
            <Coffee className="w-8 h-8 text-[#d4af37]" />
            <span className="text-2xl font-bold tracking-tighter text-white uppercase italic">
              LY CAFE
            </span>
          </div>
          <p className="text-white/40 leading-relaxed text-sm font-medium">
            نحن هنا لنقدم لكم أفضل أنواع القهوة المختصة والحلويات الفاخرة في جو من الفخامة والراحة العصرية.
          </p>
          <div className="flex gap-4 mt-8">
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all group">
              <Instagram className="w-5 h-5 transition-transform group-hover:scale-110" />
            </a>
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all group">
              <Facebook className="w-5 h-5 transition-transform group-hover:scale-110" />
            </a>
            <a href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#d4af37] hover:text-black transition-all group">
              <Twitter className="w-5 h-5 transition-transform group-hover:scale-110" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[#d4af37] font-black mb-8 uppercase tracking-[0.2em] text-[10px]">{t('common.menu')}</h4>
          <ul className="space-y-4 text-white/50 text-sm font-bold">
            <li><a href="/menu" className="hover:text-[#d4af37] transition-all hover:translate-x-1 inline-block">مشروبات ساخنة</a></li>
            <li><a href="/menu" className="hover:text-[#d4af37] transition-all hover:translate-x-1 inline-block">مشروبات باردة</a></li>
            <li><a href="/menu" className="hover:text-[#d4af37] transition-all hover:translate-x-1 inline-block">حلويات فاخرة</a></li>
            <li><a href="/menu" className="hover:text-[#d4af37] transition-all hover:translate-x-1 inline-block">عروض خاصة</a></li>
          </ul>
        </div>

        {/* Info */}
        <div>
          <h4 className="text-[#d4af37] font-black mb-8 uppercase tracking-[0.2em] text-[10px]">معلومات التواصل</h4>
          <ul className="space-y-4 text-white/50 text-sm font-medium">
            <li className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-[#d4af37]" />
              <span>الرياض، حي الملقا، طريق أنس بن مالك</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-[#d4af37]" />
              <span dir="ltr" className="font-mono">+966 500 000 000</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-[#d4af37]" />
              <span className="font-mono">info@lycaffie.com</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h4 className="text-[#d4af37] font-black mb-8 uppercase tracking-[0.2em] text-[10px]">النشرة البريدية</h4>
          <p className="text-white/40 text-sm mb-6 font-medium">اشترك ليصلك جديدنا وعروضنا الحصرية المستوحاة من عالم القهوة.</p>
          <div className="flex bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-3xl">
            <input 
              type="email" 
              placeholder="بريدك الإلكتروني" 
              className="bg-transparent border-none outline-none flex-1 px-4 text-sm text-white"
            />
            <button className="bg-[#d4af37] text-black px-6 py-3 rounded-xl text-[10px] font-black uppercase transition-all hover:bg-[#b8972f] shadow-lg shadow-[#d4af37]/10">
              اشتراك
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-24 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/20 text-[10px] font-bold uppercase tracking-widest">
          © 2026 LY CAFE. كل الحقوق محفوظة. مشروع جامعي - تقنيات الوسائط المتعددة.
        </p>
        <div className="flex gap-8 text-white/20 text-[10px] font-black uppercase tracking-widest">
          <a href="#" className="hover:text-[#d4af37] transition-colors">سياسة الخصوصية</a>
          <a href="#" className="hover:text-[#d4af37] transition-colors">الشروط والأحكام</a>
        </div>
      </div>
    </footer>
  );
}
