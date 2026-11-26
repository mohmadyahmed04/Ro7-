import React, { useState } from 'react';
import { motion } from 'framer-motion';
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
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      transition={{ duration: 1.4 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 sm:px-6 md:px-8 py-10 bg-[#F4EDE0] text-[#171510] overflow-x-hidden selection:bg-burgundy selection:text-ivory"
    >
      {/* Warm textured background lighting */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background: 'radial-gradient(circle at 50% 20%, #FAF6EE 0%, #E8DCB8 60%, #D8C49E 100%)',
        }}
      />

      {/* Top Header */}
      <div className="relative z-10 text-center pt-2 max-w-lg mx-auto">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          dir="ltr"
          className="font-cormorant italic text-3xl sm:text-4xl text-burgundy font-bold tracking-wide drop-shadow-sm"
        >
          “{italianHeader}”
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          dir="rtl"
          className="font-amiri text-2xl sm:text-3xl text-[#3A1E24] font-bold mt-1"
        >
          {arabicHeader}
        </motion.h2>
      </div>

      {/* Centerpiece: Vintage Polaroid Frame with 3D Flip */}
      <div className="relative z-10 my-6 flex flex-col items-center">
        <motion.div
          initial={{ scale: 0.92, opacity: 0, rotate: -2 }}
          animate={{ scale: 1, opacity: 1, rotate: -1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02, rotate: 0 }}
          onClick={() => setIsFlipped(!isFlipped)}
          className="relative cursor-pointer select-none group perspective-1000"
        >
          {/* Subtle tape effect at top */}
          <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#E8DCB8]/90 border border-[#C5B388] shadow-sm rotate-1 z-20 backdrop-blur-xs opacity-90" />

          {/* Flip Container */}
          <motion.div
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            style={{ transformStyle: 'preserve-3d' }}
            className="w-[310px] sm:w-[350px] md:w-[380px] bg-[#FFFFFF] p-4 pb-8 rounded-sm shadow-[0_20px_50px_rgba(45,15,20,0.25)] border-2 border-[#D8C49E] transition-shadow duration-500 group-hover:shadow-[0_25px_60px_rgba(45,15,20,0.35)]"
          >
            {/* FRONT OF POLAROID */}
            <div style={{ backfaceVisibility: 'hidden' }} className={isFlipped ? 'hidden' : 'block'}>
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-midnight/10 border border-neutral-300 shadow-inner">
                <img
                  src={siteConfig.images.memory}
                  alt="Our Memory"
                  className="w-full h-full object-cover object-center filter contrast-[1.04] brightness-[1.02]"
                />
              </div>

              {/* Handwritten Note at the bottom of the polaroid */}
              <div className="mt-4 text-center">
                <span dir="ltr" className="font-handwritten text-2xl sm:text-3xl text-burgundy font-bold tracking-wide block">
                  La mia persona preferita ♡
                </span>
                <span className="text-xs text-[#5A382C] font-semibold tracking-wider uppercase font-sans mt-0.5 block">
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
              className={`aspect-[3/4] w-full flex flex-col justify-between p-6 sm:p-8 bg-[#FFFDF9] border border-[#D8C49E] ${
                isFlipped ? 'block' : 'hidden'
              }`}
            >
              <div className="flex justify-between items-center border-b border-[#D8C49E]/70 pb-3">
                <span className="font-cormorant italic text-base text-burgundy font-bold">Nota segreta</span>
                <RotateCw className="w-4 h-4 text-burgundy" />
              </div>

              <div className="my-auto text-center" dir="rtl">
                <p className="font-amiri text-2xl sm:text-3xl text-burgundy font-bold leading-relaxed">
                  “{polaroidHiddenNote}”
                </p>
              </div>

              <div className="text-center pt-3 border-t border-[#D8C49E]/70">
                <span className="font-cormorant italic text-sm text-[#4D382C] font-semibold tracking-widest uppercase">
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
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-4 flex items-center gap-2 text-base font-amiri font-bold text-burgundy hover:text-burgundy-light transition-colors bg-white/70 px-4 py-1.5 rounded-full border border-burgundy/30 shadow-sm"
        >
          <Sparkles className="w-4 h-4 text-gold-dark" />
          <span>{polaroidHint}</span>
        </motion.button>
      </div>

      {/* Poetic Reflections below photograph */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.6 }}
        dir="rtl"
        className="relative z-10 max-w-xl mx-auto text-center space-y-4 px-3"
      >
        <p className="font-amiri text-xl sm:text-2xl text-[#2A1810] leading-relaxed font-semibold">
          {arabicLines[0]}
        </p>
        <p className="font-amiri text-2xl sm:text-3xl text-burgundy leading-relaxed font-bold">
          {arabicLines[1]}
        </p>
      </motion.div>

      {/* Bottom Continue Button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative z-10 pt-6 pb-2"
      >
        <button
          onClick={onNext}
          className="flex items-center gap-3 px-8 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-xl font-bold shadow-lg hover:shadow-xl transition-all duration-300 active:scale-95 cursor-pointer border border-gold"
        >
          <span>{continueLabel}</span>
          <ArrowLeft className="w-5 h-5 text-gold-light" />
        </button>
      </motion.div>
    </motion.section>
  );
}
