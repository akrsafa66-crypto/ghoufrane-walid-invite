import React from 'react';
import { motion } from 'motion/react';
import { Pause, Play, Music, ExternalLink } from 'lucide-react';
import { AGMAL_FARHA_YOUTUBE_URL } from '../utils/youtubeAudio';

const FLORAL_WREATH_IMG = '/src/assets/images/watercolor_floral_wreath_1795955678103.jpg';

interface VinylMusicPlayerProps {
  isPlaying: boolean;
  hasError: boolean;
  onTogglePlay: () => void;
}

export const VinylMusicPlayer: React.FC<VinylMusicPlayerProps> = ({
  isPlaying,
  hasError,
  onTogglePlay,
}) => {
  return (
    <section
      id="music-player"
      className="relative py-12 sm:py-16 px-5 max-w-2xl mx-auto text-center"
      aria-label="مشغل موسيقى الخطوبة"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center"
      >
        {/* Floral Wreath + Burgundy Ribbon + Vinyl Disc Composition */}
        <div className="relative w-72 h-72 sm:w-88 sm:h-88 flex items-center justify-center select-none">
          {/* Watercolor Floral Wreath Frame */}
          <img
            src={FLORAL_WREATH_IMG}
            alt="إطار زهور مائية"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-contain mix-blend-multiply pointer-events-none scale-[1.06]"
          />

          {/* Burgundy Satin Ribbon Bow at Top of Wreath */}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 z-30 pointer-events-none"
            aria-hidden="true"
          >
            <svg
              width="116"
              height="52"
              viewBox="0 0 116 52"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="drop-shadow-[0_4px_8px_rgba(92,26,40,0.28)]"
            >
              {/* Left & right ribbon tails */}
              <path
                d="M52 22L28 48L38 44L44 50L55 24Z"
                fill="#5C1A28"
                stroke="#C5A46D"
                strokeWidth="0.9"
              />
              <path
                d="M64 22L88 48L78 44L72 50L61 24Z"
                fill="#5C1A28"
                stroke="#C5A46D"
                strokeWidth="0.9"
              />
              {/* Left bow loop */}
              <path
                d="M55 18C42 4 14 4 14 18C14 31 40 27 55 20Z"
                fill="#6E1E2F"
                stroke="#C5A46D"
                strokeWidth="1.1"
              />
              {/* Right bow loop */}
              <path
                d="M61 18C74 4 102 4 102 18C102 31 76 27 61 20Z"
                fill="#6E1E2F"
                stroke="#C5A46D"
                strokeWidth="1.1"
              />
              {/* Center knot */}
              <rect
                x="51"
                y="13"
                width="14"
                height="13"
                rx="4"
                fill="#5C1A28"
                stroke="#C5A46D"
                strokeWidth="1.1"
              />
            </svg>
          </div>

          {/* Interactive Vinyl Disc */}
          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'إيقاف أغنية أجمل فرحة' : 'اضغط لتشغيل الموسيقى — أجمل فرحة'}
            className="relative z-10 w-44 h-44 sm:w-52 sm:h-52 rounded-full cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F5EFE6]"
          >
            {/* Spinning Vinyl Record Body */}
            <div
              className="w-full h-full rounded-full shadow-[0_14px_30px_rgba(32,12,16,0.38)] border-2 border-[#C5A46D]/60 relative flex items-center justify-center animate-vinyl"
              style={{
                animationPlayState: isPlaying ? 'running' : 'paused',
                background:
                  'repeating-radial-gradient(circle at center, #1b1618 0px, #1b1618 2px, #292023 3px, #191315 5px)',
              }}
            >
              {/* Subtle metallic sheen wedge */}
              <div
                className="absolute inset-0 rounded-full opacity-30 pointer-events-none"
                style={{
                  background:
                    'conic-gradient(from 40deg, transparent 0deg, rgba(255,255,255,0.28) 28deg, transparent 60deg, transparent 180deg, rgba(255,255,255,0.22) 208deg, transparent 240deg)',
                }}
              />

              {/* Burgundy & Gold Inner Label ("G & W") */}
              <div className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#6E1E2F] to-[#4F1521] border-2 border-[#C5A46D] flex flex-col items-center justify-center shadow-inner">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#DFC79A]/40 flex flex-col items-center justify-center">
                  <span
                    dir="ltr"
                    className="font-arabic-serif text-sm sm:text-base font-bold tracking-[0.12em] text-[#FBF7F1]"
                  >
                    G &amp; W
                  </span>
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F5EFE6] border border-[#C5A46D] mt-1" />
                </div>
              </div>
            </div>

            {/* Center Play/Pause Overlay Indicator */}
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 z-20 w-11 h-11 rounded-full bg-[#FBF7F1] border border-[#C5A46D] shadow-md flex items-center justify-center text-[#5C1A28] group-hover:bg-[#6E1E2F] group-hover:text-[#FBF7F1] transition-colors duration-200">
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" aria-hidden="true" />
              ) : (
                <Play className="w-4 h-4 fill-current translate-x-[1px]" aria-hidden="true" />
              )}
            </span>
          </button>

          {/* Gold Tonearm Pivoting onto Record */}
          <motion.div
            initial={false}
            animate={{ rotate: isPlaying ? 26 : 4 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: '24px 16px' }}
            className="absolute top-12 right-8 sm:top-14 sm:right-10 z-20 pointer-events-none"
            aria-hidden="true"
          >
            <svg width="46" height="96" viewBox="0 0 46 96" fill="none">
              {/* Pivot base */}
              <circle cx="24" cy="16" r="10" fill="#C5A46D" stroke="#5C1A28" strokeWidth="1.5" />
              <circle cx="24" cy="16" r="4" fill="#5C1A28" />
              {/* Arm */}
              <path
                d="M24 22L21 68L13 84"
                stroke="#C5A46D"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Cartridge */}
              <rect
                x="8"
                y="80"
                width="9"
                height="12"
                rx="2"
                transform="rotate(20 8 80)"
                fill="#5C1A28"
                stroke="#DFC79A"
                strokeWidth="1"
              />
            </svg>
          </motion.div>
        </div>

        {/* Song Title & Explicit Trigger Button */}
        <div className="mt-5 flex flex-col items-center gap-2.5">
          <div className="flex items-center gap-2 text-[#5C1A28]">
            <Music className="w-4 h-4 text-[#C5A46D]" aria-hidden="true" />
            <span className="font-arabic-calligraphy text-2xl sm:text-3xl font-bold">
              أجمل فرحة
            </span>
          </div>
          <p className="font-arabic-serif text-sm text-[#6D4B52]">
            مهى فتوني — الأغنية الأصلية
          </p>

          <button
            type="button"
            onClick={onTogglePlay}
            className={`mt-1 min-h-[48px] px-7 py-2.5 rounded-full border transition-all duration-200 inline-flex items-center justify-center gap-2.5 cursor-pointer font-arabic-serif text-base sm:text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EFE6] ${
              isPlaying
                ? 'bg-[#6E1E2F] text-[#FBF7F1] border-[#C5A46D] shadow-md'
                : 'bg-[#FBF7F1] text-[#5C1A28] border-[#C5A46D]/80 hover:bg-[#6E1E2F] hover:text-[#FBF7F1] shadow-sm'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>إيقاف الموسيقى مؤقتاً</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>اضغط لتشغيل الموسيقى</span>
              </>
            )}
          </button>

          {hasError && (
            <a
              href={AGMAL_FARHA_YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-sm font-arabic-serif text-[#6E1E2F] underline underline-offset-4"
            >
              <span>استمع للأغنية مباشرة عبر يوتيوب</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
};
