import React from 'react';
import { motion } from 'motion/react';
import { CameraOff } from 'lucide-react';

const FLORAL_WREATH_IMG = '/src/assets/images/watercolor_floral_wreath_1795955678103.jpg';

export const EtiquetteAndClosing: React.FC = () => {
  return (
    <section
      id="etiquette-closing"
      className="relative pt-10 pb-14 sm:pt-14 sm:pb-20 px-5 max-w-2xl mx-auto text-center"
      aria-label="تنويه وختام الدعوة"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        {/* Single Circular Floral-Framed Badge: "ممنوع التصوير" */}
        <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center mb-10 select-none">
          <img
            src={FLORAL_WREATH_IMG}
            alt="إطار زهور"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-contain mix-blend-multiply pointer-events-none"
          />

          <div className="relative z-10 w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#FBF7F1]/95 border border-[#C5A46D]/60 shadow-sm flex flex-col items-center justify-center px-3">
            <div className="w-11 h-11 rounded-full bg-[#F5EFE6] border border-[#C5A46D]/50 flex items-center justify-center text-[#6E1E2F] mb-2">
              <CameraOff className="w-5 h-5" aria-hidden="true" />
            </div>
            <span className="font-arabic-calligraphy text-lg sm:text-xl font-bold text-[#5C1A28]">
              ممنوع التصوير
            </span>
          </div>
        </div>

        {/* Closing Warm Message */}
        <p className="font-arabic-calligraphy text-2xl sm:text-3xl leading-relaxed text-[#5C1A28] max-w-lg mx-auto mb-12 text-balance">
          حضوركم ينور ليلتنا و مدللة البيت غفران في انتظااركم
        </p>

        {/* Subtle Footer Label */}
        <footer className="pt-6 border-t border-[#C5A46D]/30 w-full max-w-xs mx-auto">
          <p
            dir="ltr"
            className="font-arabic-serif text-xs tracking-[0.22em] text-[#6D4B52]/80"
          >
            Linvites
          </p>
        </footer>
      </motion.div>
    </section>
  );
};
