import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowLeft, RotateCw } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Scene3FavoritePerson({ onNext }) {
  const { italianHeader, arabicHeader, arabicLines, polaroidHint, polaroidHiddenNote, continueLabel } = siteConfig.scene3;
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.section
      key="scene-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.4 } }}
      transition={{ duration: 1.5 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-6 py-10 bg-ivory text-midnight overflow-x-hidden selection:bg-gold selection:text-midnight"
    >
      {/* Warm textured background lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 20%, #FAF6EE 0%, #E2D6C3 60%, #C9BCAB 100%)',
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 text-center pt-2 max-w-md mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          dir="ltr"
          className="font-cormorant italic text-2xl sm:text-3xl text-burgundy font-medium tracking-wide"
        >
          “{italianHeader}”
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          dir="rtl"
          className="font-amiri text-lg sm:text-xl text-brown font-semibold mt-1"
        >
          {arabicHeader}
        </motion.h2>
      </div>

      {/* Centerpiece: Vintage Polaroid Frame with 3D Flip */}
      <div className="relative z-10 my-6 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.9, opacity: 0, rotate: -2 }}
          animate={{ scale: 1, opacity: 1, rotate: -1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02, rotate: 0 }}
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative cursor-pointer select-none group perspective-1000"
        >
          {/* Subtle tape effect at top */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-ivory-warm/80 border border-ivory-dark/40 shadow-sm rotate-1 z-20 backdrop-blur-xs opacity-80" />

          {/* Flip Container */}
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-[280px] sm:w-[320px] bg-ivory-warm p-3.5 pb-7 rounded-sm shadow-[0_15px_35px_rgba(77,56,44,0.18)] border border-ivory-dark/60 transition-shadow duration-500 group-hover:shadow-[0_20px_45px_rgba(77,56,44,0.28)]"
          >
            {/* FRONT OF POLAROID */}
            <div style={{ backfaceVisibility: 'hidden' }} className={isFlipped ? 'hidden' : 'block'}>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-midnight/5 border border-ivory-muted/40 shadow-inner">
                <img
                  src={siteConfig.images.memory}
                  alt="Our Memory"
                  className="w-full h-full object-cover object-center filter contrast-[1.03]"
                />
                <div className="absolute inset-0 bg-radial-vignette opacity-20 pointer-events-none" />
              </div>

              {/* Handwritten Note at the bottom of the polaroid */}
              <div className="mt-3 text-center">
                <span dir="ltr" className="font-handwritten text-xl text-burgundy tracking-wide block">
                  La mia persona preferita ♡
                </span>
                <span className="text-[10px] text-brown/60 tracking-wider uppercase font-sans">
                  2026 • Sempre Insieme
                </span>
              </div>
            </div>

            {/* BACK OF POLAROID (Secret Handwritten Note) */}
            <div
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateY(180deg)',
              }}
              className={`aspect-[3/4] w-full flex flex-col justify-between p-6 bg-[#FDFBF7] border border-ivory-dark/50 ${
                isFlipped ? 'block' : 'hidden'
              }`}
            >
              <div className="flex justify-between items-center border-b border-ivory-dark/40 pb-2">
                <span className="font-handwritten text-sm text-burgundy">Nota segreta</span>
                <RotateCw className="w-3.5 h-3.5 text-brown/40" />
              </div>

              <div className="my-auto text-center" dir="rtl">
                <p className="font-amiri text-lg sm:text-xl text-burgundy leading-relaxed font-semibold">
                  “{polaroidHiddenNote}”
                </p>
              </div>

              <div className="text-center pt-2 border-t border-ivory-dark/40">
                <span className="font-cormorant italic text-xs text-brown/70 tracking-widest">
                  Per sempre tuo
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Tap Hint */}
        <motion.button
          onClick={() => setIsFlipped(!isFlipped)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ delay: 1.5 }}
          className="mt-3 flex items-center gap-1.5 text-xs font-amiri text-brown/80 hover:text-burgundy transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span>{polaroidHint}</span>
        </motion.button>
      </div>

      {/* Poetic Reflections below photograph */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.8 }}
        dir="rtl"
        className="relative z-10 max-w-lg mx-auto text-center space-y-4 px-2"
      >
        <p className="font-amiri text-lg sm:text-xl text-brown-dark leading-relaxed font-normal">
          {arabicLines[0]}
        </p>
        <p className="font-amiri text-xl sm:text-2xl text-burgundy leading-relaxed font-semibold">
          {arabicLines[1]}
        </p>
      </motion.div>

      {/* Bottom Continue Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="relative z-10 pt-6 pb-2"
      >
        <button
          onClick={onNext}
          className="flex items-center gap-2 px-7 py-3 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-base shadow-md hover:shadow-lg transition-all duration-300 active:scale-95"
        >
          <span>{continueLabel}</span>
          <ArrowLeft className="w-4 h-4 text-gold-light" />
        </button>
      </motion.div>
    </motion.section>
  );
}
