import React from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Image as ImageIcon, Video, Music, Play, Layers, FileImage, FileVideo, FileAudio } from 'lucide-react';
import VideoPlayer from '../components/ui/VideoPlayer';
import AudioPlayer from '../components/ui/AudioPlayer';
import { MEDIA_ASSETS } from '../data/media';

export default function Gallery() {
  const { t } = useTranslation();

  const galleryImages = MEDIA_ASSETS.gallery;

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-24 text-center md:text-right">
          <span className="text-[#d4af37] text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Multimedia Exhibition</span>
          <h1 className="text-6xl md:text-8xl font-black mb-10 tracking-tighter">معرض الوسائط المتعددة</h1>
          <p className="text-white/40 text-xl max-w-2xl md:ml-0 md:mr-auto leading-relaxed">
            استكشف تقنياتنا المتعددة في عرض عالم لي كافيه.. من الصورة إلى الصوت والفيلم بتجربة بصرية غنية.
          </p>
        </div>

        {/* Video Section */}
        <div className="mb-32">
          <div className="flex items-center gap-4 mb-10">
            <Video className="w-8 h-8 text-[#d4af37]" />
            <h2 className="text-3xl font-black uppercase tracking-tight">عروض الفيديو الاحترافية</h2>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              <VideoPlayer 
                src={MEDIA_ASSETS.pourVideo} 
                format="mp4"
                poster={MEDIA_ASSETS.heroPoster}
                className="border-white/10"
              />
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-2xl">
                <h4 className="font-bold text-white mb-2">فيلم قصير: سحر التحضير (MP4)</h4>
                <p className="text-xs text-white/40 leading-relaxed">استخدمنا تقنية MP4 لضمان جودة عالية في التفاصيل الدقيقة لتدفق القهوة الذهبية عبر العدسة.</p>
              </div>
            </div>

            <div className="space-y-4">
              <VideoPlayer 
                src={MEDIA_ASSETS.heroVideo} 
                format="webm"
                poster={MEDIA_ASSETS.ctaBackground}
                className="border-white/10"
              />
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-2xl">
                <h4 className="font-bold text-white mb-2">أجواء الكافيه (WebM)</h4>
                <p className="text-xs text-white/40 leading-relaxed">تعتمد هذه المقاطع على ترميز WebM لتقديم أداء تصفح فائق السرعة وبث سلس عبر المتصفحات الحديثة.</p>
              </div>
            </div>
            
            <div className="lg:col-span-2 space-y-4">
               <VideoPlayer 
                src={MEDIA_ASSETS.youtubeAd} 
                type="youtube"
                className="aspect-video border-white/10"
              />
              <div className="p-6 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-2xl">
                <h4 className="font-bold text-white mb-2">إعلاننا الرسمي على يوتيوب (Embedded)</h4>
                <p className="text-xs text-white/40 leading-relaxed">نصل إلى جمهورنا العالمي من خلال منصات الفيديو السحابية لضمان وصول القصة لكل محبي القهوة.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Image Grid */}
        <div className="mb-24">
          <div className="flex items-center gap-4 mb-10">
            <Layers className="w-8 h-8 text-[#d4af37]" />
            <h2 className="text-3xl font-black uppercase tracking-tight">معرض الصور الفني</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {galleryImages.map((img, i) => (
              <motion.div
                key={i}
                whileHover={{ scale: 1.02 }}
                className="relative group aspect-square rounded-[40px] overflow-hidden bg-neutral-900 border border-white/10 shadow-2xl"
              >
                <img 
                  src={img.url} 
                  alt={img.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-100" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-10 backdrop-blur-[2px]">
                  <div className="flex items-center gap-2 text-[#d4af37] text-[10px] font-black uppercase tracking-[0.3em] mb-3">
                    <FileImage className="w-3 h-3" />
                    <span>{img.type} FORMAT</span>
                  </div>
                  <h4 className="text-2xl font-black text-white tracking-tighter">{img.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
