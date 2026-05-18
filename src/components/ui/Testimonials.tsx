import React from 'react';
import { motion } from 'motion/react';
import { Award } from 'lucide-react';

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0c0705]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="flex justify-center gap-1 mb-8">
            {[1, 2, 3, 4, 5].map(i => (
              <Award key={i} className="w-6 h-6 text-[#d4af37] fill-[#d4af37]" />
            ))}
          </div>
          <p className="text-3xl md:text-4xl italic text-white/80 leading-snug mb-10">
            "أفضل تجربة لاتييه مررت بها على الإطلاق. الاهتمام بالتفاصيل في الموقع يعكس جودة القهوة التي يقدمونها."
          </p>
          <div>
            <h5 className="font-bold text-lg text-[#d4af37]">سارة القحطاني</h5>
            <p className="text-white/30 text-sm uppercase tracking-widest mt-1">ناقدة طعام - الرياض</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
