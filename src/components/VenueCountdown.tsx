import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { MapPin } from 'lucide-react';

// Replace "#" with the Google Maps link for صالة الأفراح بشير حمايدية when available
const VENUE_MAPS_URL = '#';

// Thursday, December 24, 2026 at 14:00 (UTC+1 — equals 25 days and 38 minutes from Nov 29, 2026 13:22)
const EVENT_TARGET_TIMESTAMP = new Date('2026-12-24T14:00:00+01:00').getTime();

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function getTimeRemaining(): TimeRemaining {
  const now = Date.now();
  const diff = EVENT_TARGET_TIMESTAMP - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPast: false };
}

function padTwo(val: number): string {
  return String(val).padStart(2, '0');
}

export const VenueCountdown: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState<TimeRemaining>(() => getTimeRemaining());
  const [mapNoticeVisible, setMapNoticeVisible] = useState(false);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setTimeLeft(getTimeRemaining());
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const handleVenueLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (VENUE_MAPS_URL === '#') {
      e.preventDefault();
      setMapNoticeVisible(true);
      window.setTimeout(() => setMapNoticeVisible(false), 4000);
    }
  };

  const countdownUnits = [
    { label: 'يوم', value: padTwo(timeLeft.days) },
    { label: 'ساعة', value: padTwo(timeLeft.hours) },
    { label: 'دقيقة', value: padTwo(timeLeft.minutes) },
    { label: 'ثانية', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section
      id="venue-countdown"
      className="relative py-12 sm:py-16 px-4 sm:px-6 max-w-3xl mx-auto text-center"
      aria-label="مكان الحفل والعد التنازلي"
    >
      <motion.div
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        {/* Clean Architectural Line-Art Illustration of Classic Venue Building */}
        <div className="w-full max-w-[300px] sm:max-w-[340px] mb-5 text-[#5C1A28]" aria-hidden="true">
          <svg
            viewBox="0 0 360 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-auto"
          >
            {/* Ground & Steps */}
            <line x1="20" y1="184" x2="340" y2="184" stroke="#C5A46D" strokeWidth="1.4" />
            <rect x="65" y="176" width="230" height="8" stroke="currentColor" strokeWidth="1.2" />
            <rect x="85" y="168" width="190" height="8" stroke="currentColor" strokeWidth="1.2" />

            {/* Main Building Wings */}
            <rect x="45" y="96" width="60" height="80" stroke="currentColor" strokeWidth="1.2" />
            <rect x="255" y="96" width="60" height="80" stroke="currentColor" strokeWidth="1.2" />

            {/* Side Wing Arched Windows */}
            <path d="M63 148V124C63 117.4 68.4 112 75 112C81.6 112 87 117.4 87 124V148H63Z" stroke="#C5A46D" strokeWidth="1.2" />
            <path d="M273 148V124C273 117.4 278.4 112 285 112C291.6 112 297 117.4 297 124V148H273Z" stroke="#C5A46D" strokeWidth="1.2" />

            {/* Side Roof Cornices */}
            <line x1="40" y1="96" x2="105" y2="96" stroke="currentColor" strokeWidth="1.4" />
            <line x1="255" y1="96" x2="320" y2="96" stroke="currentColor" strokeWidth="1.4" />

            {/* Central Grand Facade */}
            <rect x="105" y="72" width="150" height="96" fill="#FBF7F1" stroke="currentColor" strokeWidth="1.4" />

            {/* Classical Pediment & Roofline */}
            <path d="M96 72L180 34L264 72H96Z" fill="#FBF7F1" stroke="currentColor" strokeWidth="1.4" />
            <path d="M118 67L180 41L242 67H118Z" stroke="#C5A46D" strokeWidth="1" />

            {/* Ornamental Finial Crest */}
            <circle cx="180" cy="24" r="5" stroke="#C5A46D" strokeWidth="1.3" />
            <line x1="180" y1="29" x2="180" y2="34" stroke="#C5A46D" strokeWidth="1.3" />

            {/* Four Classical Columns */}
            <rect x="115" y="78" width="9" height="90" stroke="currentColor" strokeWidth="1.1" />
            <rect x="142" y="78" width="9" height="90" stroke="currentColor" strokeWidth="1.1" />
            <rect x="209" y="78" width="9" height="90" stroke="currentColor" strokeWidth="1.1" />
            <rect x="236" y="78" width="9" height="90" stroke="currentColor" strokeWidth="1.1" />

            {/* Central Grand Arched Entrance */}
            <path
              d="M159 168V116C159 104.4 168.4 95 180 95C191.6 95 201 104.4 201 116V168"
              stroke="#C5A46D"
              strokeWidth="1.5"
            />
            <path
              d="M165 168V118C165 109.7 171.7 103 180 103C188.3 103 195 109.7 195 118V168"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <line x1="180" y1="103" x2="180" y2="168" stroke="currentColor" strokeWidth="1" />

            {/* Subtle Botanical Side Shrubs */}
            <path d="M26 184C26 172 36 164 45 168C51 171 53 178 51 184" stroke="#C5A46D" strokeWidth="1.1" />
            <path d="M334 184C334 172 324 164 315 168C309 171 307 178 309 184" stroke="#C5A46D" strokeWidth="1.1" />
          </svg>
        </div>

        {/* Venue Name & Maps CTA */}
        <h3 className="font-arabic-calligraphy text-2xl sm:text-3xl text-[#5C1A28] font-bold mb-4">
          صالة الأفراح بشير حمايدية
        </h3>

        <a
          href={VENUE_MAPS_URL}
          target={VENUE_MAPS_URL === '#' ? undefined : '_blank'}
          rel={VENUE_MAPS_URL === '#' ? undefined : 'noopener noreferrer'}
          onClick={handleVenueLinkClick}
          className="min-h-[48px] px-7 py-2.5 rounded-full bg-[#FBF7F1] hover:bg-[#6E1E2F] text-[#5C1A28] hover:text-[#FBF7F1] border border-[#C5A46D] shadow-sm transition-colors duration-200 inline-flex items-center justify-center gap-2 font-arabic-serif text-base sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6]"
        >
          <MapPin className="w-4 h-4 shrink-0 text-[#C5A46D]" aria-hidden="true" />
          <span>اضغط للتوجه إلى موقع القاعة</span>
        </a>

        {mapNoticeVisible && (
          <p
            role="status"
            className="mt-3 text-sm font-arabic-serif text-[#6E1E2F] bg-[#FBF7F1] border border-[#C5A46D]/50 px-4 py-1.5 rounded-lg"
          >
            سيتم إضافة رابط الموقع على الخرائط قريباً
          </p>
        )}

        {/* Live Countdown Timer */}
        <div className="w-full max-w-xl mt-14 pt-10 border-t border-[#C5A46D]/35">
          <h3 className="font-arabic-calligraphy text-2xl sm:text-3xl text-[#5C1A28] mb-6">
            الوقت المتبقي على الخطوبة
          </h3>

          {timeLeft.isPast ? (
            <p className="font-arabic-serif text-xl text-[#6E1E2F] font-bold">
              بدأت ليلة الفرح — أهلاً بكم في حفل خطوبة غفران ووليد
            </p>
          ) : (
            <div
              dir="rtl"
              className="grid grid-cols-4 gap-2.5 sm:gap-5 max-w-lg mx-auto"
            >
              {countdownUnits.map((unit) => (
                <div
                  key={unit.label}
                  className="bg-[#FBF7F1] border border-[#C5A46D]/60 rounded-xl py-4 px-2 sm:py-5 sm:px-3 shadow-[0_8px_20px_-14px_rgba(92,26,40,0.3)] flex flex-col items-center justify-center"
                >
                  <span
                    dir="ltr"
                    className="font-arabic-serif text-2xl sm:text-4xl font-bold text-[#5C1A28] tabular-nums leading-none mb-1.5"
                  >
                    {unit.value}
                  </span>
                  <span className="font-arabic-serif text-xs sm:text-sm text-[#6D4B52]">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </section>
  );
};
