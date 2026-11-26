import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ArrowLeft, MailOpen, Sparkles } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Scene4Letter({ onNext }) {
  const {
    italianHeader,
    arabicHeader,
    sealInstruction,
    paragraphs,
    signatureItalian,
    signatureArabic,
    continueLabel,
  } = siteConfig.scene4;

  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
    }
  };

  return (
    <motion.section
      key="scene-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      transition={{ duration: 1.4 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-start px-4 sm:px-6 md:px-8 py-10 bg-midnight overflow-x-hidden text-ivory"
    >
      {/* Ambient background glow */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #722F37 0%, #171510 75%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 text-center max-w-xl mx-auto pt-2 mb-8">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          dir="ltr"
          className="font-cormorant italic text-3xl sm:text-4xl text-gold-shimmer font-bold tracking-wide drop-shadow-md"
        >
          “{italianHeader}”
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          dir="rtl"
          className="font-amiri text-2xl sm:text-3xl text-ivory-warm font-bold mt-1"
        >
          {arabicHeader}
        </motion.h2>
      </div>

      {/* Main Interactive Container */}
      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">
        {!isOpen ? (
          /* Sealed Vintage Envelope */
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="flex flex-col items-center my-10"
          >
            {/* Vintage Envelope Card */}
            <div
              onClick={handleOpenEnvelope}
              className="relative w-[320px] sm:w-[420px] h-[230px] sm:h-[280px] rounded-xl shadow-[0_30px_80px_rgba(0,0,0,0.85)] border-2 border-gold/60 cursor-pointer overflow-hidden transition-transform duration-500 hover:scale-[1.03] active:scale-[0.98] group"
              style={{
                backgroundImage: 'linear-gradient(135deg, #F0DFCA 0%, #D8C29D 100%)',
              }}
            >
              {/* Envelope Flap Creases (SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                <path d="M0,100 L50,55 L100,100 Z" fill="#D4C0A1" opacity="0.6" stroke="#B69B76" strokeWidth="0.8" />
                <path d="M0,0 L50,55 L0,100 Z" fill="#DFCDB1" opacity="0.4" stroke="#B69B76" strokeWidth="0.8" />
                <path d="M100,0 L50,55 L100,100 Z" fill="#DFCDB1" opacity="0.4" stroke="#B69B76" strokeWidth="0.8" />
                <path d="M0,0 L50,55 L100,0 Z" fill="#FFFDF9" opacity="0.95" stroke="#B69B76" strokeWidth="1" />
              </svg>

              {/* Burgundy Wax Seal in Center */}
              <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-burgundy shadow-[0_10px_25px_rgba(114,47,55,0.7)] border-4 border-burgundy-light flex items-center justify-center cursor-pointer group"
                >
                  <div className="absolute inset-[-5px] rounded-full border border-burgundy/50 opacity-80 pointer-events-none animate-pulse" />
                  
                  {/* Seal Stamp Insignia */}
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-gold/60 flex flex-col items-center justify-center text-center bg-burgundy-deep/60 shadow-inner">
                    <span className="font-cormorant italic text-gold-shimmer text-2xl sm:text-3xl font-bold">
                      R
                    </span>
                    <Heart className="w-3 h-3 text-gold -mt-1 fill-gold" />
                  </div>
                </motion.div>
              </div>

              {/* Envelope Texture Lines */}
              <div className="absolute bottom-4 right-5 pointer-events-none">
                <span className="font-cormorant italic text-sm text-[#4A3224] font-bold tracking-wider">
                  Noi, oggi e domani
                </span>
              </div>
            </div>

            {/* Tap instruction */}
            <motion.button
              onClick={handleOpenEnvelope}
              animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="mt-8 flex items-center gap-3 px-6 py-2.5 rounded-full bg-burgundy/70 border border-gold/60 text-gold-shimmer font-amiri text-lg sm:text-xl font-bold shadow-lg hover:bg-burgundy transition-all cursor-pointer"
            >
              <Sparkles className="w-5 h-5 text-gold-light" />
              <span>{sealInstruction}</span>
            </motion.button>
          </motion.div>
        ) : (
          /* Unfolded High-Contrast Parchment Letter */
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-[#FFFDF9] text-[#1E110A] rounded-xl shadow-[0_30px_100px_rgba(0,0,0,0.9)] border-2 border-gold/70 p-6 sm:p-12 my-4 relative"
          >
            {/* Vintage Paper Corner Decors */}
            <div className="absolute top-4 left-4 w-9 h-9 border-t-2 border-l-2 border-gold/60 pointer-events-none" />
            <div className="absolute top-4 right-4 w-9 h-9 border-t-2 border-r-2 border-gold/60 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-9 h-9 border-b-2 border-l-2 border-gold/60 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-9 h-9 border-b-2 border-r-2 border-gold/60 pointer-events-none" />

            {/* Letter Header */}
            <div className="text-center mb-10 pb-5 border-b-2 border-gold/40">
              <span className="font-cormorant italic text-base sm:text-lg text-burgundy font-bold tracking-widest block uppercase">
                Per il tuo compleanno
              </span>
              <div className="flex items-center justify-center gap-3 mt-2">
                <span className="h-[1.5px] w-16 bg-gold/70" />
                <Heart className="w-4 h-4 text-burgundy fill-burgundy" />
                <span className="h-[1.5px] w-16 bg-gold/70" />
              </div>
            </div>

            {/* Letter Content: Large High-Contrast Arabic Typography */}
            <div className="space-y-8 text-right font-amiri leading-[2.4] text-xl sm:text-2xl md:text-[1.45rem] text-[#1F120A]" dir="rtl">
              {paragraphs.map((p, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 + idx * 0.2 }}
                  className={`font-semibold ${
                    idx === paragraphs.length - 1 ? 'font-bold text-burgundy text-2xl sm:text-3xl pt-2' : ''
                  }`}
                >
                  {p}
                </motion.p>
              ))}
            </div>

            {/* Signature Block */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6 }}
              className="mt-12 pt-8 border-t-2 border-gold/40 flex flex-col items-end"
              dir="rtl"
            >
              <span className="font-amiri text-2xl text-burgundy font-bold">
                {signatureArabic}
              </span>
              <span dir="ltr" className="font-cormorant italic text-2xl sm:text-3xl text-burgundy font-bold mt-1 tracking-wider">
                “{signatureItalian}”
              </span>
            </motion.div>
          </motion.div>
        )}

        {/* Continuation Button */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2 }}
            className="mt-10 mb-6 text-center"
          >
            <button
              onClick={onNext}
              className="flex items-center gap-3 px-10 py-4 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-2xl font-bold shadow-2xl border-2 border-gold transition-all active:scale-95 cursor-pointer"
            >
              <span>{continueLabel}</span>
              <ArrowLeft className="w-5 h-5 text-gold-shimmer" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
