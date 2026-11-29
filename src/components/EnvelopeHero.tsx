import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MailOpen } from 'lucide-react';

const CURTAIN_CHANDELIER_IMG = '/src/assets/images/burgundy_curtain_chandelier_1795955677876.jpg';
const FLORAL_CORNER_IMG = '/src/assets/images/watercolor_floral_corner_1795955676516.jpg';

interface EnvelopeHeroProps {
  onScrollToDetails: () => void;
}

export const EnvelopeHero: React.FC<EnvelopeHeroProps> = ({ onScrollToDetails }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleToggleEnvelope = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <section
      id="hero-envelope"
      className="relative w-full overflow-hidden pt-0 pb-14 sm:pb-20"
      aria-label="البطاقة الترحيبية"
    >
      {/* Top Burgundy Draped Curtains & Chandelier Backdrop */}
      <div className="relative w-full max-w-4xl mx-auto pointer-events-none select-none">
        <div className="relative w-full aspect-[16/9] max-h-[340px] sm:max-h-[420px] overflow-hidden">
          <img
            src={CURTAIN_CHANDELIER_IMG}
            alt="ستائر مخملية عنابية وثريا ذهبية"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top mix-blend-multiply brightness-[1.04] contrast-[1.06]"
          />
          {/* Soft cream edge feathering so watercolor paper melts into #F5EFE6 */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to bottom, transparent 58%, #F5EFE6 100%), linear-gradient(to right, #F5EFE6 0%, transparent 10%, transparent 90%, #F5EFE6 100%)',
            }}
          />
        </div>

        {/* Watercolor Floral Corners tucked along the curtain drapes */}
        <img
          src={FLORAL_CORNER_IMG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute top-6 -right-8 sm:-right-4 w-36 sm:w-52 md:w-60 mix-blend-multiply opacity-90 -scale-x-100 -rotate-90 pointer-events-none"
        />
        <img
          src={FLORAL_CORNER_IMG}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute top-6 -left-8 sm:-left-4 w-36 sm:w-52 md:w-60 mix-blend-multiply opacity-90 rotate-90 pointer-events-none"
        />
      </div>

      {/* Main Centered Monogram, Script Title & Interactive Envelope */}
      <div className="relative z-10 max-w-xl mx-auto px-5 -mt-12 sm:-mt-20 flex flex-col items-center text-center">
        {/* Minimalist Monogram Logo ("G & W") */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <div
            dir="ltr"
            className="relative inline-flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-[#C5A46D]/80 bg-[#FBF7F1]/90 shadow-sm"
          >
            <div className="absolute inset-1.5 rounded-full border border-dashed border-[#C5A46D]/50" />
            <span className="font-arabic-serif text-xl sm:text-2xl tracking-[0.14em] text-[#5C1A28] font-bold">
              G &amp; W
            </span>
          </div>
        </motion.div>

        {/* Script Title "Ghofrane & Walid" */}
        <motion.h1
          dir="ltr"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-script text-[2.75rem] sm:text-6xl text-[#5C1A28] leading-tight tracking-normal mb-2 select-none"
        >
          Ghofrane &amp; Walid
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-arabic-serif text-base sm:text-lg text-[#6D4B52] mb-8"
        >
          دعوة حفل خطوبة
        </motion.p>

        {/* Interactive Burgundy Envelope with Lace Trim & Gold Wax Seal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[340px] sm:max-w-[390px] pt-24 sm:pt-28 pb-4"
        >
          <div
            onClick={handleToggleEnvelope}
            role="button"
            tabIndex={0}
            aria-expanded={isOpen}
            aria-label={isOpen ? 'إغلاق المغلف' : 'افتح دعوتك'}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleToggleEnvelope();
              }
            }}
            className="relative mx-auto w-full aspect-[1.45/1] cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5EFE6] rounded-xl perspective-1000"
          >
            {/* Envelope Back Inner Shadow */}
            <div className="absolute inset-0 rounded-xl bg-[#47111D] shadow-[0_22px_45px_-14px_rgba(92,26,40,0.45)] border border-[#C5A46D]/35" />

            {/* Inner Cream Lining visible when open */}
            <div
              className="absolute inset-x-2 top-2 bottom-2 rounded-lg bg-[#FBF7F1] border border-[#C5A46D]/30"
              aria-hidden="true"
            />

            {/* Revealed Save The Date Card */}
            <motion.div
              initial={false}
              animate={{
                y: isOpen ? -112 : 6,
                scale: isOpen ? 1 : 0.94,
                opacity: isOpen ? 1 : 0,
              }}
              transition={{
                duration: 0.65,
                delay: isOpen ? 0.18 : 0,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="absolute inset-x-3 sm:inset-x-4 top-2 z-20 rounded-xl bg-[#FBF7F1] border border-[#C5A46D]/80 shadow-[0_18px_38px_-10px_rgba(59,21,29,0.28)] p-5 sm:p-6 text-center pointer-events-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Inner hairline border */}
              <div className="border border-[#C5A46D]/40 rounded-lg py-4 px-3 bg-gradient-to-b from-[#FBF7F1] to-[#F5EFE6]/70">
                <p
                  dir="ltr"
                  className="text-xs sm:text-sm tracking-[0.22em] uppercase text-[#C5A46D] font-semibold mb-1.5"
                >
                  Save The Date
                </p>
                <p
                  dir="ltr"
                  className="font-script text-3xl sm:text-4xl text-[#5C1A28] leading-snug mb-1.5"
                >
                  Ghofrane &amp; Walid
                </p>
                <div className="flex items-center justify-center gap-2 text-[#6E1E2F] my-1.5">
                  <span className="h-[1px] w-7 bg-[#C5A46D]/60" />
                  <span
                    dir="ltr"
                    className="font-arabic-serif text-base sm:text-lg font-bold tracking-[0.18em] tabular-nums text-[#5C1A28]"
                  >
                    24.12.2026
                  </span>
                  <span className="h-[1px] w-7 bg-[#C5A46D]/60" />
                </div>
                <p className="font-arabic-serif text-xs sm:text-sm text-[#6D4B52] mt-1">
                  صالة الأفراح بشير حمايدية
                </p>
              </div>
            </motion.div>

            {/* Front Envelope Pocket Left & Right Folds + Lace Trim */}
            <div className="absolute inset-0 z-30 overflow-hidden rounded-xl pointer-events-none">
              {/* Envelope Body Gradient */}
              <svg
                viewBox="0 0 380 262"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full"
                preserveAspectRatio="none"
              >
                <defs>
                  <linearGradient id="pocketGrad" x1="0" y1="0" x2="380" y2="262" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#6E1E2F" />
                    <stop offset="50%" stopColor="#5C1A28" />
                    <stop offset="100%" stopColor="#4A121F" />
                  </linearGradient>
                  <linearGradient id="pocketLight" x1="190" y1="90" x2="190" y2="262" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#772335" />
                    <stop offset="100%" stopColor="#561725" />
                  </linearGradient>
                </defs>
                {/* Left triangle */}
                <path d="M0 0L190 142L0 262V0Z" fill="url(#pocketGrad)" />
                {/* Right triangle */}
                <path d="M380 0L190 142L380 262V0Z" fill="url(#pocketGrad)" />
                {/* Bottom pocket triangle */}
                <path d="M0 262L190 124L380 262H0Z" fill="url(#pocketLight)" />
                {/* Gold piping on pocket edge */}
                <path
                  d="M0 262L190 124L380 262"
                  stroke="#C5A46D"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                />
              </svg>

              {/* Delicate Cream Lace Trim along the bottom border of the envelope */}
              <div
                className="absolute bottom-0 inset-x-0 h-3 opacity-85"
                style={{
                  backgroundImage:
                    'radial-gradient(circle at 8px 12px, #FBF7F1 5px, transparent 5.5px)',
                  backgroundSize: '16px 12px',
                  backgroundRepeat: 'repeat-x',
                }}
              />
            </div>

            {/* Top Envelope Flap (3D Animated) */}
            <motion.div
              initial={false}
              animate={{
                rotateX: isOpen ? 180 : 0,
              }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformOrigin: 'top center' }}
              className={`absolute inset-x-0 top-0 h-[58%] preserve-3d pointer-events-none ${
                isOpen ? 'z-10' : 'z-40'
              }`}
            >
              {/* Front of Flap */}
              <div className="absolute inset-0 backface-hidden">
                <svg
                  viewBox="0 0 380 152"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full drop-shadow-[0_6px_12px_rgba(35,8,14,0.35)]"
                  preserveAspectRatio="none"
                >
                  <defs>
                    <linearGradient id="flapGrad" x1="190" y1="0" x2="190" y2="152" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6E1E2F" />
                      <stop offset="100%" stopColor="#541623" />
                    </linearGradient>
                  </defs>
                  {/* Flap shape */}
                  <path
                    d="M0 8C0 3.58172 3.58172 0 8 0H372C376.418 0 380 3.58172 380 8V14L198.5 144C193.3 147.7 186.7 147.7 181.5 144L0 14V8Z"
                    fill="url(#flapGrad)"
                  />
                  {/* Scalloped lace trim along the V-flap edges */}
                  <path
                    d="M4 14L183 142C187.2 145 192.8 145 197 142L376 14"
                    stroke="#FBF7F1"
                    strokeOpacity="0.5"
                    strokeWidth="4"
                    strokeDasharray="2 6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M2 12L182 140C186.8 143.4 193.2 143.4 198 140L378 12"
                    stroke="#C5A46D"
                    strokeOpacity="0.7"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>

              {/* Inside of Flap when opened */}
              <div
                className="absolute inset-0 backface-hidden"
                style={{ transform: 'rotateX(180deg)' }}
              >
                <svg
                  viewBox="0 0 380 152"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M0 8C0 3.58172 3.58172 0 8 0H372C376.418 0 380 3.58172 380 8V14L198.5 144C193.3 147.7 186.7 147.7 181.5 144L0 14V8Z"
                    fill="#4A121F"
                  />
                  <path
                    d="M12 10L190 135L368 10H12Z"
                    fill="#FBF7F1"
                    fillOpacity="0.92"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Embossed Gold Wax Seal ("G & W") */}
            <AnimatePresence>
              {!isOpen && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.75, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none"
                >
                  <div className="relative w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-gradient-to-br from-[#DFC79A] via-[#C5A46D] to-[#9A7942] shadow-[0_8px_18px_rgba(32,9,14,0.5)] flex items-center justify-center border border-[#F5EFE6]/50">
                    {/* Wax seal organic inner ring */}
                    <div className="w-12 h-12 sm:w-13 sm:h-13 rounded-full border border-[#5C1A28]/35 bg-gradient-to-tl from-[#D9BE8E] to-[#B69054] flex items-center justify-center shadow-inner">
                      <span
                        dir="ltr"
                        className="font-arabic-serif text-xs sm:text-sm font-bold tracking-wider text-[#4A121F]"
                      >
                        G&amp;W
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Action Trigger Button: "افتح دعوتك" */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-6 flex flex-col items-center gap-3"
        >
          <button
            type="button"
            onClick={isOpen ? onScrollToDetails : handleToggleEnvelope}
            className="min-h-[48px] px-8 py-3 rounded-full bg-[#6E1E2F] hover:bg-[#5C1A28] active:scale-[0.98] text-[#FBF7F1] font-arabic-serif text-lg sm:text-xl shadow-[0_10px_24px_-6px_rgba(92,26,40,0.45)] border border-[#C5A46D]/60 transition-all duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6]"
          >
            {isOpen ? (
              <>
                <span>تصفح تفاصيل الدعوة</span>
                <ChevronDown className="w-5 h-5 text-[#DFC79A]" aria-hidden="true" />
              </>
            ) : (
              <>
                <MailOpen className="w-5 h-5 text-[#DFC79A]" aria-hidden="true" />
                <span>افتح دعوتك</span>
              </>
            )}
          </button>

          {isOpen && (
            <button
              type="button"
              onClick={handleToggleEnvelope}
              className="min-h-[40px] px-4 py-1 text-sm font-arabic-serif text-[#6D4B52] hover:text-[#5C1A28] underline underline-offset-4 decoration-[#C5A46D]/60 transition-colors cursor-pointer"
            >
              إغلاق المغلف
            </button>
          )}
        </motion.div>
      </div>
    </section>
  );
};
