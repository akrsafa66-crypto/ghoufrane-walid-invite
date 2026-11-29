import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, MapPin } from 'lucide-react';

const FLORAL_CORNER_IMG = '/src/assets/images/watercolor_floral_corner_1795955676516.jpg';

export const InvitationDetails: React.FC = () => {
  return (
    <section
      id="invitation-details"
      className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto"
      aria-label="تفاصيل الدعوة الرسمية"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-[#FBF7F1] border border-[#C5A46D]/55 rounded-2xl shadow-[0_14px_36px_-18px_rgba(92,26,40,0.22)] px-6 py-12 sm:px-12 sm:py-16 overflow-hidden text-center"
      >
        {/* Inner Stationery Double-Line Frame */}
        <div
          className="pointer-events-none absolute inset-3 sm:inset-4 rounded-xl border border-[#C5A46D]/30"
          aria-hidden="true"
        />

        {/* Delicate Watercolor Floral Corners */}
        <img
          src={FLORAL_CORNER_IMG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute -top-4 -right-4 w-32 sm:w-44 mix-blend-multiply opacity-85 -scale-x-100 -rotate-90"
        />
        <img
          src={FLORAL_CORNER_IMG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="pointer-events-none absolute -bottom-4 -left-4 w-32 sm:w-44 mix-blend-multiply opacity-85 rotate-90"
        />

        <div className="relative z-10 max-w-xl mx-auto">
          {/* Basmala */}
          <p className="font-arabic-calligraphy text-xl sm:text-2xl text-[#C5A46D] mb-4">
            بسم الله الرحمن الرحيم
          </p>

          {/* Quranic Verse */}
          <blockquote className="font-arabic-serif text-lg sm:text-xl leading-relaxed text-[#5C1A28] mb-8 px-2">
            ﴿ وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ﴾
          </blockquote>

          {/* Fine Gold Separator */}
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#C5A46D] to-transparent mx-auto mb-8" />

          {/* Warm Arabic Invitation Message */}
          <p className="font-arabic-serif text-base sm:text-lg text-[#6D4B52] leading-relaxed mb-3">
            بكل مشاعر الفرح والمودة، وبقلوب تفيض بالسرور ندعوكم لمشاركتنا فرحتنا
          </p>

          <h2 className="font-arabic-calligraphy text-2xl sm:text-3xl text-[#5C1A28] font-bold mb-6">
            نتشرف لحضور حفل خطوبة
          </h2>

          {/* Couple Names ("ابنتهم غفران" و "وليد") */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-5 mb-10 py-2">
            <span className="font-arabic-calligraphy text-3xl sm:text-4xl text-[#6E1E2F] font-bold leading-snug">
              ابنتهم غفران
            </span>
            <span className="font-arabic-calligraphy text-2xl text-[#C5A46D] select-none">
              و
            </span>
            <span className="font-arabic-calligraphy text-3xl sm:text-4xl text-[#6E1E2F] font-bold leading-snug">
              وليد
            </span>
          </div>

          {/* 3-Column Event Info Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-4 pt-8 border-t border-[#C5A46D]/35">
            {/* Date */}
            <div className="flex flex-col items-center gap-2 px-2">
              <div className="w-11 h-11 rounded-full bg-[#F5EFE6] border border-[#C5A46D]/60 flex items-center justify-center text-[#6E1E2F]">
                <Calendar className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-arabic-serif text-[#6D4B52]">التاريخ</span>
              <span className="font-arabic-serif text-base sm:text-lg font-bold text-[#5C1A28] tabular-nums">
                الخميس 24.12.2026
              </span>
            </div>

            {/* Venue */}
            <div className="flex flex-col items-center gap-2 px-2 sm:border-x sm:border-[#C5A46D]/25">
              <div className="w-11 h-11 rounded-full bg-[#F5EFE6] border border-[#C5A46D]/60 flex items-center justify-center text-[#6E1E2F]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-arabic-serif text-[#6D4B52]">المكان</span>
              <span className="font-arabic-serif text-base sm:text-lg font-bold text-[#5C1A28]">
                صالة الأفراح بشير حمايدية
              </span>
            </div>

            {/* Time */}
            <div className="flex flex-col items-center gap-2 px-2">
              <div className="w-11 h-11 rounded-full bg-[#F5EFE6] border border-[#C5A46D]/60 flex items-center justify-center text-[#6E1E2F]">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <span className="text-xs font-arabic-serif text-[#6D4B52]">الوقت</span>
              <span
                dir="ltr"
                className="font-arabic-serif text-base sm:text-lg font-bold text-[#5C1A28] tabular-nums"
              >
                14:00 / 2 مساءً
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};
