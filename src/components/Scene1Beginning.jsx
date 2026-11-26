import React from 'react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/siteConfig';

export default function Scene1Beginning({ onStart }) {
  const { italianQuote, arabicQuote, buttonItalian, buttonArabic } = siteConfig.scene1;

  return (
    <motion.section
      key="scene-1"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.6, ease: [0.22, 1, 0.36, 1] } }}
      transition={{ duration: 1.8 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 bg-midnight text-center overflow-hidden"
    >
      {/* Subtle Breathing Amber Center Light */}
      <div 
        className="absolute w-72 h-72 rounded-full blur-[100px] pointer-events-none opacity-25 animate-breathe"
        style={{
          background: 'radial-gradient(circle, #B69B76 0%, #722F37 50%, transparent 80%)',
        }}
      />

      <div className="relative z-10 max-w-xl mx-auto flex flex-col items-center">
        {/* Soft Blinking Ember / Star */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.9, 0.4] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-2 h-2 rounded-full bg-gold/90 shadow-[0_0_15px_rgba(182,155,118,0.8)] mb-10"
        />

        {/* Italian sentence: “Ti sceglierei ancora.” */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.8, ease: "easeOut" }}
          dir="ltr"
          className="font-cormorant italic text-3xl sm:text-4xl md:text-5xl text-gold-shimmer font-light tracking-wide mb-6"
        >
          “{italianQuote}”
        </motion.h1>

        {/* Arabic sentence: ولو عاد بي العمر، لاخترتكِ من جديد. */}
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.2, delay: 2.2, ease: "easeOut" }}
          dir="rtl"
          className="font-amiri text-2xl sm:text-3xl text-ivory/90 leading-relaxed font-normal mb-16 tracking-wide"
        >
          {arabicQuote}
        </motion.p>

        {/* Minimal Button: “Per te, amore mio.” / من أجلكِ، يا حبيبتي. */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, delay: 3.8, ease: "easeOut" }}
        >
          <button
            onClick={onStart}
            className="group relative px-8 py-4 rounded-full border border-gold/40 hover:border-gold bg-midnight/60 hover:bg-burgundy/30 backdrop-blur-sm transition-all duration-700 ease-out shadow-[0_0_20px_rgba(182,155,118,0.15)] hover:shadow-[0_0_35px_rgba(182,155,118,0.35)] active:scale-95"
          >
            {/* Soft pulsing border halo */}
            <span className="absolute inset-0 rounded-full border border-gold/20 animate-ping opacity-20 pointer-events-none" />

            <div className="flex flex-col items-center gap-1">
              <span dir="ltr" className="font-cormorant italic text-lg sm:text-xl text-gold tracking-wider group-hover:text-gold-light transition-colors">
                {buttonItalian}
              </span>
              <span dir="rtl" className="font-amiri text-sm sm:text-base text-ivory/80 group-hover:text-ivory transition-colors">
                {buttonArabic}
              </span>
            </div>
          </button>
        </motion.div>
      </div>

      {/* Subtle cinematic caption at bottom */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.35 }}
        transition={{ duration: 2, delay: 4.5 }}
        className="absolute bottom-6 font-sans text-[11px] tracking-widest text-ivory/40 uppercase"
      >
        Noi, oggi e domani
      </motion.p>
    </motion.section>
  );
}
