/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { EnvelopeHero } from './components/EnvelopeHero';
import { VinylMusicPlayer } from './components/VinylMusicPlayer';
import { InvitationDetails } from './components/InvitationDetails';
import { VenueCountdown } from './components/VenueCountdown';
import { EtiquetteAndClosing } from './components/EtiquetteAndClosing';
import { OrnamentalDivider } from './components/OrnamentalDivider';
import {
  AGMAL_FARHA_VIDEO_ID,
  loadYouTubeIframeAPI,
  sendIframeCommand,
  type YTPlayerInstance,
} from './utils/youtubeAudio';

const YOUTUBE_IFRAME_ID = 'yt-agmal-farha';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const isReadyRef = useRef(false);
  const pendingPlayRef = useRef(false);

  useEffect(() => {
    let mounted = true;

    void loadYouTubeIframeAPI().then(() => {
      if (!mounted || !window.YT?.Player || playerRef.current) return;

      playerRef.current = new window.YT.Player(YOUTUBE_IFRAME_ID, {
        events: {
          onReady: (event) => {
            if (!mounted) return;
            isReadyRef.current = true;
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (!mounted || !window.YT?.PlayerState) return;
            if (event.data === window.YT.PlayerState.PLAYING) {
              setIsPlaying(true);
              setAudioError(false);
            } else if (
              event.data === window.YT.PlayerState.PAUSED ||
              event.data === window.YT.PlayerState.ENDED
            ) {
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (!mounted) return;
            setIsPlaying(false);
            setAudioError(true);
          },
        },
      });
    });

    return () => {
      mounted = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore teardown errors
        }
        playerRef.current = null;
      }
    };
  }, []);

  const handleToggleMusic = () => {
    const nextState = !isPlaying;
    setIsPlaying(nextState);

    if (nextState) {
      if (isReadyRef.current && playerRef.current) {
        playerRef.current.playVideo();
      } else {
        pendingPlayRef.current = true;
        sendIframeCommand(iframeRef.current, 'playVideo');
      }
    } else {
      pendingPlayRef.current = false;
      if (isReadyRef.current && playerRef.current) {
        playerRef.current.pauseVideo();
      } else {
        sendIframeCommand(iframeRef.current, 'pauseVideo');
      }
    }
  };

  const handleScrollToDetails = () => {
    const el = document.getElementById('invitation-details');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const embedOrigin =
    typeof window !== 'undefined' ? encodeURIComponent(window.location.origin) : '';

  return (
    <main
      dir="rtl"
      className="min-h-screen w-full bg-[#F5EFE6] paper-grain text-[#3B151D] relative overflow-x-hidden"
    >
      {/* Hidden YouTube Player for Original Song: "أجمل فرحة — مهى فتوني" */}
      <iframe
        ref={iframeRef}
        id={YOUTUBE_IFRAME_ID}
        title="أجمل فرحة — مهى فتوني"
        src={`https://www.youtube.com/embed/${AGMAL_FARHA_VIDEO_ID}?enablejsapi=1&playsinline=1&rel=0&loop=1&playlist=${AGMAL_FARHA_VIDEO_ID}&origin=${embedOrigin}`}
        allow="autoplay; encrypted-media; picture-in-picture"
        className="fixed -top-[400px] -left-[400px] w-[200px] h-[200px] opacity-0 pointer-events-none"
        tabIndex={-1}
        aria-hidden="true"
      />

      {/* Subtle Decorative Framing Lines on Desktop Viewports */}
      <div
        className="pointer-events-none fixed inset-y-0 left-4 right-4 max-w-4xl mx-auto border-x border-[#C5A46D]/15 hidden md:block"
        aria-hidden="true"
      />

      <div className="relative z-10 w-full">
        {/* 1. Interactive Envelope Hero */}
        <EnvelopeHero onScrollToDetails={handleScrollToDetails} />

        <OrnamentalDivider />

        {/* 2. Music Vinyl Player */}
        <VinylMusicPlayer
          isPlaying={isPlaying}
          hasError={audioError}
          onTogglePlay={handleToggleMusic}
        />

        <OrnamentalDivider />

        {/* 3. Formal Invitation & Event Details */}
        <InvitationDetails />

        <OrnamentalDivider />

        {/* 4. Venue Section & Live Countdown */}
        <VenueCountdown />

        <OrnamentalDivider />

        {/* 5. Engagement Etiquette / Rule & Closing Note */}
        <EtiquetteAndClosing />
      </div>

      {/* Unobtrusive Floating Music Control when playing */}
      {isPlaying && (
        <button
          type="button"
          onClick={handleToggleMusic}
          aria-label="إيقاف الموسيقى"
          title="إيقاف أغنية أجمل فرحة"
          className="fixed bottom-5 left-5 z-50 w-11 h-11 rounded-full bg-[#6E1E2F] text-[#FBF7F1] border border-[#C5A46D] shadow-lg flex items-center justify-center hover:bg-[#5C1A28] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
        >
          <Volume2 className="w-5 h-5" aria-hidden="true" />
        </button>
      )}
    </main>
  );
}
