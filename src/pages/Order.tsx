import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Trash2, Plus, Minus, CreditCard, Truck, Store, CheckCircle2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Order() {
  const { t, i18n } = useTranslation();
  const { cart, removeFromCart, updateQuantity, totalPrice, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('delivery');
  const [isOrdered, setIsOrdered] = useState(false);

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOrdered(true);
    setTimeout(() => {
        clearCart();
    }, 2000);
  };

  if (isOrdered) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center p-6">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white/5 border border-white/10 p-12 rounded-[48px] text-center max-w-lg w-full backdrop-blur-3xl"
        >
          <div className="w-24 h-24 bg-[#d4af37] rounded-full flex items-center justify-center mx-auto mb-8 shadow-[0_0_60px_rgba(212,175,55,0.4)]">
            <CheckCircle2 className="w-12 h-12 text-black" />
          </div>
          <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter">{t('order.success')}</h2>
          <p className="text-white/40 mb-10 text-lg font-medium">طلبك رقم #8942 قيد التحضير الآن وسوف نخطرك عند جاهزيته.</p>
          <Link to="/" className="inline-block px-12 py-6 bg-white text-black rounded-full font-black uppercase tracking-widest hover:bg-[#d4af37] transition-all">
            العودة للرئيسية
          </Link>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-40 h-40 bg-white/5 rounded-full flex items-center justify-center mb-10 border border-white/10 backdrop-blur-3xl">
          <ShoppingBag className="w-16 h-16 text-white/10" />
        </div>
        <h2 className="text-4xl font-black mb-6 uppercase tracking-tighter">حقيبة التسوق فارغة</h2>
        <p className="text-white/40 mb-10 max-w-sm font-medium">يبدو أنك لم تختر أي مشروب بعد.. القائمة الذهبية بانتظارك!</p>
        <Link to="/menu" className="px-12 py-6 bg-[#d4af37] text-black rounded-full font-black uppercase tracking-widest hover:bg-[#b8972f] transition-all shadow-xl shadow-[#d4af37]/20">
          تصفح القائمة
        </Link>
      </div>
    );
  }

  return (
    <div className="py-24 animate-in fade-in duration-1000">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-black mb-16 uppercase tracking-tighter">{t('common.checkout')}</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            {/* Cart Items */}
            <div className="space-y-6">
              <h3 className="text-sm font-black border-b border-white/10 pb-6 uppercase tracking-[0.3em] text-[#d4af37]">محتويات السلة</h3>
              {cart.map((item) => (
                <div key={item.id} className="flex flex-col md:flex-row gap-6 p-8 bg-white/5 rounded-[40px] border border-white/10 items-center backdrop-blur-3xl group">
                  <img src={item.image} alt={item.name} className="w-32 h-32 rounded-3xl object-cover shadow-2xl group-hover:scale-105 transition-transform duration-500" />
                  <div className="flex-1 text-center md:text-right">
                    <h4 className="font-black text-2xl mb-1">{item.name}</h4>
                    <p className="text-[#d4af37] text-[10px] font-black uppercase tracking-widest opacity-60 mb-4">{item.category}</p>
                    <div className="flex items-center justify-center md:justify-start gap-6">
                      <div className="flex items-center bg-white/5 rounded-2xl border border-white/10 p-1.5 backdrop-blur-md">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-10 h-10 flex items-center justify-center hover:text-[#d4af37] transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-mono font-black text-lg">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-10 h-10 flex items-center justify-center hover:text-[#d4af37] transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20 hover:text-red-500 hover:bg-red-500/10 transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-black text-2xl text-[#d4af37]">{item.price * item.quantity} د.ل</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Delivery Method */}
            <div className="space-y-8 p-10 bg-white/5 rounded-[48px] border border-white/10 backdrop-blur-3xl">
              <h3 className="text-sm font-black uppercase tracking-[0.3em] text-[#d4af37]">{t('order.form_title')}</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  onClick={() => setDeliveryMethod('delivery')}
                  className={`p-8 rounded-[32px] border transition-all duration-500 flex flex-col items-center gap-4 group ${
                    deliveryMethod === 'delivery' ? 'bg-[#d4af37] border-[#d4af37] text-black shadow-2xl shadow-[#d4af37]/20' : 'bg-white/5 border-white/10 text-white/20 hover:border-white/30'
                  }`}
                >
                  <Truck className="w-10 h-10" />
                  <span className="font-black uppercase tracking-widest text-xs">{t('common.home_delivery')}</span>
                </button>
                <button
                  onClick={() => setDeliveryMethod('pickup')}
                  className={`p-8 rounded-[32px] border transition-all duration-500 flex flex-col items-center gap-4 group ${
                    deliveryMethod === 'pickup' ? 'bg-[#d4af37] border-[#d4af37] text-black shadow-2xl shadow-[#d4af37]/20' : 'bg-white/5 border-white/10 text-white/20 hover:border-white/30'
                  }`}
                >
                  <Store className="w-10 h-10" />
                  <span className="font-black uppercase tracking-widest text-xs">{t('common.pickup')}</span>
                </button>
              </div>

              <form onSubmit={handleOrder} className="space-y-8 pt-8 border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 px-2">{t('order.name')}</label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]/20 transition-all text-white placeholder:text-white/10" placeholder="أدخل اسمك الكامل" />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 px-2">{t('order.phone')}</label>
                    <input type="tel" required dir="ltr" className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]/20 transition-all text-white placeholder:text-white/10" placeholder="09XXXXXXXX" />
                  </div>
                </div>
                {deliveryMethod === 'delivery' && (
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 px-2">{t('order.address')}</label>
                    <input type="text" required className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]/20 transition-all text-white placeholder:text-white/10" placeholder="الحي، الشارع، رقم المنزل" />
                  </div>
                )}
                <div className="space-y-3">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 px-2">{t('order.notes')}</label>
                   <textarea className="w-full bg-white/5 border border-white/10 rounded-2xl p-5 outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37]/20 transition-all h-32 text-white placeholder:text-white/10" placeholder="أي إضافات أو تعليمات خاصة؟" />
                </div>
                
                <button 
                  type="submit"
                  className="w-full py-7 bg-[#d4af37] text-black rounded-[24px] font-black uppercase tracking-[0.4em] text-lg overflow-hidden relative group shadow-2xl shadow-[#d4af37]/20 active:scale-[0.98] transition-all"
                >
                  <span className="relative z-10">{t('common.checkout')}</span>
                  <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
                </button>
              </form>
            </div>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit">
            <div className="bg-white/5 border border-white/10 p-12 rounded-[48px] space-y-10 backdrop-blur-3xl">
              <h3 className="text-xl font-black text-center uppercase tracking-widest text-[#d4af37]">ملخص الحساب</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center text-white/40 font-bold uppercase text-xs tracking-widest">
                  <span>المجموع الفرعي</span>
                  <span className="font-mono text-lg">{totalPrice} د.ل</span>
                </div>
                <div className="flex justify-between items-center text-white/40 font-bold uppercase text-xs tracking-widest">
                  <span>رسوم التوصيل</span>
                  <span className="font-mono text-lg">{deliveryMethod === 'delivery' ? '7 د.ل' : '0 د.ل'}</span>
                </div>
                <div className="pt-8 border-t border-white/10 flex justify-between items-center">
                  <span className="text-xs font-black uppercase tracking-[0.3em]">{t('common.total')}</span>
                  <span className="text-4xl font-black text-[#d4af37] font-mono tracking-tighter">{totalPrice + (deliveryMethod === 'delivery' ? 7 : 0)} د.ل</span>
                </div>
              </div>

              <div className="bg-white/5 p-6 rounded-3xl flex items-start gap-4 text-[10px] text-white/30 italic font-medium leading-relaxed border border-white/5">
                <CreditCard className="w-5 h-5 flex-shrink-0" />
                الدفع متاح حاليًا نقدًا أو بالبطاقة عند الاستلام لضمان راحتكم وثقتكم.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
