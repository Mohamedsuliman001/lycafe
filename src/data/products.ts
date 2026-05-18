import { MEDIA_ASSETS } from './media';

export interface Product {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  price: number;
  category: 'coffee' | 'dessert' | 'cold';
  image_jpg: string; // JPG
  image_png: string; // PNG transparent
  image_gif: string; // GIF animated
  image_webp: string; // WebP optimized
  audio_mp3: string; // MP3 1
  audio_wav?: string; // WAV
  audio_ogg?: string; // OGG
  audio_mp3_2?: string; // MP3 2
}

export const products: Product[] = [
  {
    id: '1',
    name_ar: 'سبانيش لاتييه فاخر',
    name_en: 'Premium Spanish Latte',
    description_ar: 'مزيج رائع من القهوة المختصة مع الحليب المكثف المحلى بنكهة فريدة.',
    description_en: 'A perfect blend of specialty coffee with sweetened condensed milk in a unique flavor.',
    price: 28,
    category: 'coffee',
    image_jpg: MEDIA_ASSETS.products.spanishLatte.jpg,
    image_png: MEDIA_ASSETS.products.spanishLatte.png,
    image_gif: MEDIA_ASSETS.products.spanishLatte.gif,
    image_webp: MEDIA_ASSETS.products.spanishLatte.webp,
    audio_mp3: MEDIA_ASSETS.products.spanishLatte.audio,
    audio_wav: MEDIA_ASSETS.audioAmbiance,
    audio_ogg: MEDIA_ASSETS.audioPromo,
    audio_mp3_2: MEDIA_ASSETS.products.spanishLatte.audio2,
  },
  {
    id: '2',
    name_ar: 'كيكة العسل الملكية',
    name_en: 'Royal Honey Cake',
    description_ar: 'طبقات رقيقة من الكيك المشبع بالعسل الصافي والقشطة الطازجة.',
    description_en: 'Thin layers of cake soaked in pure honey and fresh cream.',
    price: 35,
    category: 'dessert',
    image_jpg: MEDIA_ASSETS.products.honeyCake.jpg,
    image_png: MEDIA_ASSETS.products.honeyCake.png,
    image_gif: MEDIA_ASSETS.products.honeyCake.gif,
    image_webp: MEDIA_ASSETS.products.honeyCake.webp,
    audio_mp3: MEDIA_ASSETS.products.honeyCake.audio,
    audio_wav: MEDIA_ASSETS.products.honeyCake.wav,
    audio_ogg: MEDIA_ASSETS.products.honeyCake.ogg,
    audio_mp3_2: MEDIA_ASSETS.products.honeyCake.audio2,
  },
  {
    id: '3',
    name_ar: 'كورتادو كلاسيك',
    name_en: 'Classic Cortado',
    description_ar: 'توازن مثالي بين الإسبريسو القوي وكمية متساوية من الحليب المبخر.',
    description_en: 'A perfect balance between strong espresso and an equal amount of steamed milk.',
    price: 18,
    category: 'coffee',
    image_jpg: MEDIA_ASSETS.products.cortado.jpg,
    image_png: MEDIA_ASSETS.products.cortado.png,
    image_gif: MEDIA_ASSETS.products.cortado.gif,
    image_webp: MEDIA_ASSETS.products.cortado.webp,
    audio_mp3: MEDIA_ASSETS.products.cortado.audio,
    audio_wav: MEDIA_ASSETS.products.cortado.wav,
    audio_ogg: MEDIA_ASSETS.products.cortado.ogg,
    audio_mp3_2: MEDIA_ASSETS.products.cortado.audio2,
  },
  {
    id: '4',
    name_ar: 'تشيز كيك بالفستق',
    name_en: 'Pistachio Cheesecake',
    description_ar: 'تشيز كيك غني بنكهة الفستق الحلبي الأصلي مع طبقة مقرمشة.',
    description_en: 'Rich cheesecake flavored with original Aleppo pistachios with a crunchy layer.',
    price: 42,
    category: 'dessert',
    image_jpg: MEDIA_ASSETS.products.pistachioCheesecake.jpg,
    image_png: MEDIA_ASSETS.products.pistachioCheesecake.png,
    image_gif: MEDIA_ASSETS.products.pistachioCheesecake.gif,
    image_webp: MEDIA_ASSETS.products.pistachioCheesecake.webp,
    audio_mp3: MEDIA_ASSETS.products.pistachioCheesecake.audio,
    audio_wav: MEDIA_ASSETS.products.pistachioCheesecake.wav,
    audio_ogg: MEDIA_ASSETS.products.pistachioCheesecake.ogg,
    audio_mp3_2: MEDIA_ASSETS.products.pistachioCheesecake.audio2,
  }
];
