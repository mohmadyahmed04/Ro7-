import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Scene2Journey({ onNext }) {
  const { arabicPhrases, closingItalian, closingArabic, continueLabel } = siteConfig.scene2;
  const [currentStep, setCurrentStep] = useState(0);

  // Automatically advance sentences with a gentle cinematic pace,
  // while also allowing her to tap anywhere to advance immediately.
  useEffect(() => {
    if (currentStep < arabicPhrases.length) {
      const timer = setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
      }, 4200);
      return () => clearTimeout(timer);
    }
  }, [currentStep, arabicPhrases.length]);

  const handleAdvance = () => {
    if (currentStep < arabicPhrases.length) {
      setCurrentStep((prev) => prev + 1);
    } else {
      onNext();
    }
  };

  const isComplete = currentStep >= arabicPhrases.length;

  return (
    <motion.section
      key="scene-2"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      transition={{ duration: 1.6 }}
      onClick={handleAdvance}
      className="relative min-h-screen w-full flex flex-col justify-between p-6 sm:p-12 overflow-hidden bg-midnight cursor-pointer select-none"
    >
      {/* Immersive Fullscreen Background with Ken Burns camera effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          initial={{ scale: 1, x: 0, y: 0 }}
          animate={{ scale: 1.12, x: '-2%', y: '-1%' }}
          transition={{ duration: 32, ease: "linear", repeat: Infinity, repeatType: "reverse" }}
          className="w-full h-full"
        >
          <img
            src={siteConfig.images.journey}
            alt="Our Journey"
            className="w-full h-full object-cover object-center filter brightness-[0.72] contrast-[1.04]"
          />
        </motion.div>

        {/* Cinematic atmospheric overlays to maintain readability while keeping original photo authentic */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/40 to-midnight/60" />
        <div className="absolute inset-0 bg-radial-vignette opacity-70" />
      </div>

      {/* Top Subtle Italian Tag */}
      <div className="relative z-10 pt-4 flex justify-between items-center text-ivory/60 text-xs">
        <span className="font-cormorant italic tracking-widest text-sm text-gold/80">
          Il nostro viaggio
        </span>
        <div className="flex gap-1.5 items-center">
          {arabicPhrases.map((_, i) => (
            <span
              key={i}
              className={`h-1 rounded-full transition-all duration-700 ${
                i <= currentStep ? 'w-5 bg-gold' : 'w-1.5 bg-ivory/20'
              }`}
            />
          ))}
          <span
            className={`h-1 rounded-full transition-all duration-700 ${
              isComplete ? 'w-5 bg-gold' : 'w-1.5 bg-ivory/20'
            }`}
          />
        </div>
      </div>

      {/* Center Cinematic Sequential Text Reveal */}
      <div className="relative z-10 max-w-xl mx-auto my-auto w-full text-center py-10">
        <div className="space-y-6 sm:space-y-8" dir="rtl">
          {arabicPhrases.map((phrase, idx) => {
            const isVisible = idx <= currentStep;
            const isCurrent = idx === currentStep;

            return (
              <AnimatePresence key={idx}>
                {isVisible && (
                  <motion.p
                    initial={{ opacity: 0, y: 18, filter: 'blur(4px)' }}
                    animate={{ 
                      opacity: isCurrent ? 1 : 0.65, 
                      y: 0, 
                      filter: 'blur(0px)',
                      scale: isCurrent ? 1.02 : 1
                    }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className={`font-amiri text-xl sm:text-2xl md:text-3xl leading-relaxed transition-all duration-500 ${
                      isCurrent ? 'text-ivory font-bold drop-shadow-md' : 'text-ivory/70 font-normal'
                    }`}
                  >
                    {phrase}
                  </motion.p>
                )}
              </AnimatePresence>
            );
          })}
        </div>

        {/* Final Scene Climax Reveal */}
        <AnimatePresence>
          {isComplete && (
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1.8, delay: 0.4 }}
              className="mt-12 pt-8 border-t border-gold/20 flex flex-col items-center"
            >
              <h2
                dir="ltr"
                className="font-cormorant italic text-2xl sm:text-3xl text-gold-shimmer mb-2 tracking-wide drop-shadow"
              >
                “{closingItalian}”
              </h2>
              <p
                dir="rtl"
                className="font-amiri text-xl sm:text-2xl text-ivory/95 font-medium"
              >
                {closingArabic}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Action / Continuation Hint */}
      <div className="relative z-10 pb-4 flex flex-col items-center">
        {isComplete ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="flex items-center gap-2 px-6 py-3 rounded-full bg-burgundy/80 hover:bg-burgundy text-ivory border border-gold/40 shadow-lg shadow-black/50 transition-all active:scale-95"
          >
            <span className="font-amiri text-base">{continueLabel}</span>
            <ArrowLeft className="w-4 h-4 text-gold" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            className="flex items-center gap-2 text-ivory/50 text-xs font-sans tracking-wide"
          >
            <span>المسي الشاشة للمتابعة</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce" />
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
