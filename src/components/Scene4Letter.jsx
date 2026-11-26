import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ArrowLeft, MailOpen } from 'lucide-react';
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
      exit={{ opacity: 0, transition: { duration: 1.4 } }}
      transition={{ duration: 1.5 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-start px-4 sm:px-8 py-10 bg-midnight overflow-x-hidden text-ivory"
    >
      {/* Ambient background glow */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 30%, #722F37 0%, #171510 70%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 text-center max-w-lg mx-auto pt-2 mb-8">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          dir="ltr"
          className="font-cormorant italic text-2xl sm:text-3xl text-gold-shimmer tracking-wide"
        >
          “{italianHeader}”
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          dir="rtl"
          className="font-amiri text-lg sm:text-xl text-ivory/80 font-normal mt-1"
        >
          {arabicHeader}
        </motion.h2>
      </div>

      {/* Main Interactive Container */}
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        {!isOpen ? (
          /* Sealed Vintage Envelope */
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="flex flex-col items-center my-12"
          >
            {/* Vintage Envelope Card */}
            <div
              onClick={handleOpenEnvelope}
              className="relative w-[310px] sm:w-[380px] h-[220px] sm:h-[260px] bg-ivory-dark rounded-md shadow-[0_25px_60px_rgba(0,0,0,0.7)] border border-ivory-muted/40 cursor-pointer overflow-hidden transition-transform duration-500 hover:scale-[1.02] active:scale-[0.99] group"
              style={{
                backgroundImage: 'linear-gradient(135deg, #EAD7BD 0%, #D8C29D 100%)',
              }}
            >
              {/* Envelope Flap Creases (SVG) */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none" viewBox="0 0 100 100">
                {/* Bottom Fold Lines */}
                <path d="M0,100 L50,55 L100,100 Z" fill="#D4C0A1" opacity="0.6" stroke="#B69B76" strokeWidth="0.5" />
                {/* Side Fold Lines */}
                <path d="M0,0 L50,55 L0,100 Z" fill="#DFCDB1" opacity="0.4" stroke="#B69B76" strokeWidth="0.5" />
                <path d="M100,0 L50,55 L100,100 Z" fill="#DFCDB1" opacity="0.4" stroke="#B69B76" strokeWidth="0.5" />
                {/* Top Flap */}
                <path d="M0,0 L50,55 L100,0 Z" fill="#FAF6EE" opacity="0.9" stroke="#B69B76" strokeWidth="0.6" />
              </svg>

              {/* Burgundy Wax Seal in Center */}
              <div className="absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-burgundy shadow-[0_8px_20px_rgba(114,47,55,0.6)] border-2 border-burgundy-light flex items-center justify-center cursor-pointer group"
                >
                  {/* Wax Imperfect Edge Halo */}
                  <div className="absolute inset-[-4px] rounded-full border border-burgundy/40 opacity-70 pointer-events-none" />
                  
                  {/* Seal Stamp Insignia */}
                  <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-gold/40 flex flex-col items-center justify-center text-center">
                    <span className="font-cormorant italic text-gold text-lg sm:text-xl font-bold">
                      R
                    </span>
                    <Heart className="w-2.5 h-2.5 text-gold/80 -mt-1 fill-gold/40" />
                  </div>
                </motion.div>
              </div>

              {/* Envelope Texture Lines */}
              <div className="absolute bottom-4 right-4 pointer-events-none opacity-40">
                <span className="font-cormorant italic text-[11px] text-brown-dark">
                  Noi, oggi e domani
                </span>
              </div>
            </div>

            {/* Tap instruction */}
            <motion.button
              onClick={handleOpenEnvelope}
              animate={{ opacity: [0.6, 1, 0.6] }}
              transition={{ duration: 2.4, repeat: Infinity }}
              className="mt-6 flex items-center gap-2 text-gold font-amiri text-base sm:text-lg hover:text-gold-light transition-colors"
            >
              <MailOpen className="w-4 h-4" />
              <span>{sealInstruction}</span>
            </motion.button>
          </motion.div>
        ) : (
          /* Unfolded Parchment Letter */
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full bg-[#FAF6EE] text-midnight rounded-md shadow-[0_30px_90px_rgba(0,0,0,0.85)] border border-gold/40 p-6 sm:p-10 my-4 relative"
            style={{
              backgroundImage: 'radial-gradient(#F4EDE0 0%, #FAF6EE 70%, #EAD7BD 100%)',
            }}
          >
            {/* Vintage Paper Corner Decors */}
            <div className="absolute top-3 left-3 w-8 h-8 border-t-2 border-l-2 border-gold/40 pointer-events-none" />
            <div className="absolute top-3 right-3 w-8 h-8 border-t-2 border-r-2 border-gold/40 pointer-events-none" />
            <div className="absolute bottom-3 left-3 w-8 h-8 border-b-2 border-l-2 border-gold/40 pointer-events-none" />
            <div className="absolute bottom-3 right-3 w-8 h-8 border-b-2 border-r-2 border-gold/40 pointer-events-none" />

            {/* Letter Header */}
            <div className="text-center mb-8 pb-4 border-b border-gold/30">
              <span className="font-cormorant italic text-sm text-burgundy tracking-widest block uppercase">
                Per il tuo compleanno
              </span>
              <div className="flex items-center justify-center gap-3 mt-1">
                <span className="h-[1px] w-12 bg-gold/50" />
                <Heart className="w-3.5 h-3.5 text-burgundy fill-burgundy" />
                <span className="h-[1px] w-12 bg-gold/50" />
              </div>
            </div>

            {/* Letter Content: Exact 5 Paragraphs in Arabic */}
            <div className="space-y-6 text-right font-amiri leading-[2.1] text-base sm:text-lg md:text-xl text-[#34251D]" dir="rtl">
              {paragraphs.map((p, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, delay: 0.3 + idx * 0.25 }}
                  className={`${idx === 0 ? 'first-letter:text-2xl font-normal' : ''} ${
                    idx === paragraphs.length - 1 ? 'font-bold text-burgundy' : ''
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
              transition={{ duration: 1, delay: 1.8 }}
              className="mt-10 pt-6 border-t border-gold/30 flex flex-col items-end"
              dir="rtl"
            >
              <span className="font-amiri text-lg text-brown font-semibold">
                {signatureArabic}
              </span>
              <span dir="ltr" className="font-cormorant italic text-xl text-burgundy mt-1 tracking-wider">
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
            transition={{ duration: 1, delay: 2.2 }}
            className="mt-8 mb-6 text-center"
          >
            <button
              onClick={onNext}
              className="flex items-center gap-2 px-8 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-lg shadow-xl shadow-black/40 border border-gold/40 transition-all active:scale-95"
            >
              <span>{continueLabel}</span>
              <ArrowLeft className="w-4 h-4 text-gold-light" />
            </button>
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
