import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { ChevronRight, Play, ShoppingCart, Info, Award, Leaf, Zap } from 'lucide-react';
import { products } from '../data/products';
import { MEDIA_ASSETS } from '../data/media';
import ProductCard from '../components/ui/ProductCard';
import VideoPlayer from '../components/ui/VideoPlayer';
import { Link } from 'react-router-dom';

export default function Home() {
  const { t, i18n } = useTranslation();

  return (
    <div className="overflow-hidden">
      {/* Cinematic Hero Section */}
      <section className="relative h-screen flex items-center justify-center">
        {/* Background Video */}
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-60"
          >
            <source src={MEDIA_ASSETS.heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0705]/80 via-transparent to-[#0c0705]"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white mb-6 uppercase">
              <span className="block italic text-[#d4af37]">LY CAFE</span>
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: 'auto' }}
                className="overflow-hidden inline-block"
              >
                {t('hero.title')}
              </motion.span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {t('hero.subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col md:flex-row items-center justify-center gap-4"
          >
            <a 
              href="#menu" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-5 bg-[#d4af37] text-black rounded-full font-black uppercase tracking-widest hover:bg-[#b8972f] transition-all flex items-center gap-2 group"
            >
              {t('hero.cta_primary')}
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#gallery" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-10 py-5 bg-white/5 backdrop-blur-2xl border border-white/10 text-white rounded-full font-bold uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Play className="w-5 h-5 fill-white" />
              {t('hero.cta_secondary')}
            </a>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
        >
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <div className="w-[1px] h-12 bg-[#d4af37]"></div>
        </motion.div>
      </section>

      {/* Stats / Features (Glassmorphism Bento Grid) */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <motion.div
            whileHover={{ y: -5 }}
            className="bg-white/5 p-10 rounded-[40px] border border-white/10 backdrop-blur-2xl"
          >
            <Award className="w-12 h-12 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-bold mb-4">أعلى معايير الجودة</h3>
            <p className="text-white/40 leading-relaxed">نختار حبوب القهوة بعناية من أفضل مزارع العالم لنضمن لك تجربة لا تُنسى.</p>
          </motion.div>
          <motion.div
             whileHover={{ y: -5 }}
            className="bg-[#d4af37] p-10 rounded-[40px] text-black relative overflow-hidden"
          >
            <div className="relative z-10">
              <Zap className="w-12 h-12 text-black/80 mb-6" />
              <h3 className="text-2xl font-bold mb-4">توصيل سريع وذكي</h3>
              <p className="text-black/80 leading-relaxed font-medium">طلبك يصلك ساخنًا كما لو كنت في الكافيه بفضل تقنيات التغليف المبتكرة لدينا.</p>
            </div>
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          </motion.div>
          <motion.div
             whileHover={{ y: -5 }}
            className="bg-white/5 p-10 rounded-[40px] border border-white/10 backdrop-blur-2xl"
          >
            <Leaf className="w-12 h-12 text-[#d4af37] mb-6" />
            <h3 className="text-2xl font-bold mb-4">استدامة وحب للأرض</h3>
            <p className="text-white/40 leading-relaxed">نلتزم بممارسات صديقة للبيئة في جميع مراحل التحضير والتقديم.</p>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section id="menu" className="py-24 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-center items-center mb-16 gap-8 text-center">
            <div>
              <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Selected Items</span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight">منتجاتنا الأكثر طلبًا</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(product => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Multimedia Interactive Section */}
      <section className="py-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Experience LY</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">انغمس في تجربة <br /> وسائط متعددة فريدة</h2>
              <p className="text-white/50 text-lg mb-10 leading-relaxed">
                في لي كافيه، نؤمن أن التجربة تبدأ قبل تذوق القهوة. استمع إلى أصوات قهوتنا، وشاهد رحلة تحضيرها، واستمتع بصورنا المختارة بعناية.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-2xl">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 flex items-center justify-center text-[#d4af37]">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">أصوات الكافيه (WAV)</h4>
                    <p className="text-xs text-white/30">سجلنا لك صوت تحميص البن لإحساس القرب.</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/10 backdrop-blur-2xl">
                  <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 flex items-center justify-center text-[#d4af37]">
                    <Play className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">شرح المنتجات (MP3)</h4>
                    <p className="text-xs text-white/30">استمع إلى باريستا يشرح لك سر النكهة.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-[#d4af37]/20 rounded-full blur-3xl"></div>
              <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-[#d4af37]/10 rounded-full blur-3xl"></div>
              <VideoPlayer 
                src={MEDIA_ASSETS.pourVideo}
                poster={MEDIA_ASSETS.heroPoster}
                className="shadow-[0_40px_80px_rgba(0,0,0,0.5)] relative z-10 border-white/20"
              />
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
