import React from 'react';
import { Link } from 'react-router-dom';
import { MEDIA_ASSETS } from '../../data/media';

export default function CTA() {
  return (
    <section className="py-32 relative">
      <div className="absolute inset-0 z-0">
        <img 
          src={MEDIA_ASSETS.ctaBackground} 
          alt="Coffee" 
          className="w-full h-full object-cover opacity-20 grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0705] via-[#0c0705]/60 to-[#0c0705]"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-bold mb-10 tracking-tighter uppercase">جاهز لبدء تجربتك؟</h2>
        <div className="flex flex-col md:flex-row justify-center gap-6">
          <Link to="/order" className="px-12 py-6 bg-white text-black rounded-full font-black uppercase tracking-[0.2em] hover:bg-[#d4af37] transition-all shadow-2xl">
             اطلب الآن
          </Link>
          <a 
            href="#contact" 
            onClick={(e) => {
              e.preventDefault();
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="px-12 py-6 bg-transparent border-2 border-white text-white rounded-full font-black uppercase tracking-[0.2em] hover:bg-white hover:text-black transition-all"
          >
             تواصل معنا
          </a>
        </div>
      </div>
    </section>
  );
}
