import React, { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { synthPlayer } from '../utils/audioSynth';

export default function AudioController({ isAudioAllowed, onToggleMute, isMuted }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [usingSynth, setUsingSynth] = useState(false);

  useEffect(() => {
    if (!isAudioAllowed) return;

    const audio = audioRef.current;
    if (!audio) return;

    if (isMuted) {
      audio.pause();
      synthPlayer.stop();
      setIsPlaying(false);
      return;
    }

    // Try playing MP3 / OGG
    audio.volume = siteConfig.audio.initialVolume || 0.75;
    const playPromise = audio.play();

    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          setIsPlaying(true);
          setUsingSynth(false);
        })
        .catch((err) => {
          console.warn('HTML Audio playback error or autoplay blocked, switching to synth:', err);
          if (siteConfig.audio.useSynthFallbackIfAudioFails) {
            synthPlayer.start();
            setIsPlaying(true);
            setUsingSynth(true);
          }
        });
    }
  }, [isAudioAllowed, isMuted]);

  // Handle loop manually or fallback
  const handleAudioEnded = () => {
    if (audioRef.current && !isMuted) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(() => {});
    }
  };

  const handleAudioError = () => {
    console.warn('Audio tag failed to load source, activating synth fallback.');
    if (isAudioAllowed && !isMuted && siteConfig.audio.useSynthFallbackIfAudioFails) {
      synthPlayer.start();
      setIsPlaying(true);
      setUsingSynth(true);
    }
  };

  // If user hasn't clicked "Per te" yet, don't show or keep inactive
  if (!isAudioAllowed) {
    return (
      <audio
        ref={audioRef}
        preload="auto"
        onEnded={handleAudioEnded}
        onError={handleAudioError}
      >
        <source src={siteConfig.audio.mp3Src} type="audio/mpeg" />
        <source src={siteConfig.audio.oggSrc} type="audio/ogg" />
      </audio>
    );
  }

  return (
    <>
      <audio
        ref={audioRef}
        preload="auto"
        onEnded={handleAudioEnded}
        onError={handleAudioError}
      >
        <source src={siteConfig.audio.mp3Src} type="audio/mpeg" />
        <source src={siteConfig.audio.oggSrc} type="audio/ogg" />
      </audio>

      {/* Elegant Floating Music Pill */}
      <div className="fixed top-5 left-5 z-40 flex items-center gap-2">
        <button
          onClick={onToggleMute}
          aria-label={isMuted ? 'تشغيل الموسيقى' : 'كتم الموسيقى'}
          className="group relative flex items-center gap-2 px-3 py-1.5 rounded-full bg-midnight/70 backdrop-blur-md border border-gold/30 hover:border-gold/70 text-ivory/80 hover:text-gold transition-all duration-300 shadow-lg shadow-black/40"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5 text-ivory/50 transition-colors" />
          ) : (
            <div className="flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-gold animate-pulse" />
              {/* Subtle animated sound bars */}
              <div className="flex items-end gap-[2px] h-3">
                <span className="w-[2px] h-2 bg-gold/80 rounded-full animate-[breathe_1.2s_ease-in-out_infinite]" />
                <span className="w-[2px] h-3 bg-gold rounded-full animate-[breathe_0.9s_ease-in-out_infinite_0.2s]" />
                <span className="w-[2px] h-1.5 bg-gold/70 rounded-full animate-[breathe_1.4s_ease-in-out_infinite_0.4s]" />
              </div>
            </div>
          )}

          <span className="text-[11px] font-sans tracking-wide text-ivory/70 group-hover:text-gold transition-colors">
            {isMuted ? 'الصوت مغلق' : 'Chopin Op. 9 No. 2'}
          </span>
        </button>
      </div>
    </>
  );
}
