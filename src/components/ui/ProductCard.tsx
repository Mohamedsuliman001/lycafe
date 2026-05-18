import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ShoppingCart, Headphones, Info, Image as ImageIcon, FileImage, FileAudio } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../../data/products';
import { useCart } from '../../context/CartContext';
import AudioPlayer from './AudioPlayer';
import { cn } from '../../lib/utils';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { t, i18n } = useTranslation();
  const { addToCart } = useCart();
  const [showAudio, setShowAudio] = useState(false);
  const [imageType, setImageType] = useState<'jpg' | 'png' | 'gif' | 'webp'>(() => {
    if (product.id === '1') return 'jpg';
    if (product.id === '2') return 'png';
    if (product.id === '3') return 'gif';
    return 'webp';
  });
  const [audioType, setAudioType] = useState<'mp3' | 'wav' | 'ogg' | 'mp3_2'>(() => {
    if (product.id === '1') return 'mp3';
    if (product.id === '2') return 'wav';
    if (product.id === '3') return 'ogg';
    return 'mp3_2';
  });

  const name = i18n.language === 'ar' ? product.name_ar : product.name_en;
  const description = i18n.language === 'ar' ? product.description_ar : product.description_en;

  const currentImage = 
    imageType === 'jpg' ? product.image_jpg : 
    imageType === 'png' ? product.image_png : 
    imageType === 'gif' ? product.image_gif :
    product.image_webp;

  const currentAudio = 
    audioType === 'mp3' ? product.audio_mp3 :
    audioType === 'wav' ? product.audio_wav :
    audioType === 'ogg' ? product.audio_ogg :
    product.audio_mp3_2 || product.audio_mp3;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group bg-white/5 backdrop-blur-2xl rounded-[32px] border border-white/10 overflow-hidden hover:border-[#d4af37]/30 transition-all duration-500"
    >
      {/* Image Section */}
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={currentImage} 
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Image Type Selector (Multimedia Demo) */}
        <div className="absolute top-4 left-4 grid grid-cols-2 gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          {(['jpg', 'png', 'gif', 'webp'] as const).map((type) => (
            <button
              key={type}
              onClick={() => setImageType(type)}
              className={cn(
                "px-2 py-1.5 text-[8px] font-black rounded-xl uppercase tracking-tighter border transition-all flex items-center gap-1.5 backdrop-blur-md",
                imageType === type 
                  ? "bg-[#d4af37] border-[#d4af37] text-black" 
                  : "bg-black/60 border-white/20 text-white/60 hover:bg-black/80"
              )}
            >
              <FileImage className="w-2.5 h-2.5" />
              {type}
            </button>
          ))}
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6">
          <button 
            onClick={() => setShowAudio(!showAudio)}
            className="w-12 h-12 rounded-full bg-[#d4af37]/20 backdrop-blur-md flex items-center justify-center hover:bg-[#d4af37] text-[#d4af37] hover:text-black transition-colors border border-[#d4af37]/20"
          >
            <Headphones className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-white tracking-tight">{name}</h3>
          <span className="text-[#d4af37] font-mono font-bold">{product.price} {i18n.language === 'ar' ? 'د.ل' : 'LYD'}</span>
        </div>
        <p className="text-white/40 text-sm line-clamp-2 mb-6 h-10">{description}</p>

        <AnimatePresence mode="wait">
          {showAudio && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6 overflow-hidden"
            >
              <div className="flex flex-wrap gap-2 mb-4">
                {(['mp3', 'wav', 'ogg', 'mp3_2'] as const).map((type) => {
                  const exists = 
                    type === 'mp3' ? !!product.audio_mp3 :
                    type === 'wav' ? !!product.audio_wav :
                    type === 'ogg' ? !!product.audio_ogg :
                    !!product.audio_mp3_2;
                  
                  if (!exists) return null;

                  return (
                    <button
                      key={type}
                      onClick={() => setAudioType(type)}
                      className={cn(
                        "px-3 py-1.5 text-[9px] font-black rounded-xl uppercase tracking-widest border transition-all flex items-center gap-2",
                        audioType === type 
                          ? "bg-[#d4af37] border-[#d4af37] text-black" 
                          : "bg-white/5 border-white/10 text-white/40 hover:bg-white/10"
                      )}
                    >
                      <FileAudio className="w-3 h-3" />
                      {type === 'mp3_2' ? 'MP3 #2' : type}
                    </button>
                  );
                })}
              </div>
              
              <div key={audioType}>
                <AudioPlayer 
                  src={currentAudio || ''} 
                  format={audioType === 'mp3_2' ? 'mp3' : audioType} 
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => addToCart({
            id: product.id,
            name: name,
            price: product.price,
            quantity: 1,
            image: product.image_webp,
            category: product.category
          })}
          className="w-full py-4 bg-[#d4af37] text-black rounded-2xl flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs hover:bg-[#b8972f] active:scale-95 transition-all shadow-lg shadow-[#d4af37]/10"
        >
          <ShoppingCart className="w-4 h-4" />
          {t('common.add_to_cart')}
        </button>
      </div>
    </motion.div>
  );
}
