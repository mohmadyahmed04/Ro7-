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
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      transition={{ duration: 1.4 }}
      onClick={handleAdvance}
      className="relative min-h-screen w-full flex flex-col justify-between p-6 sm:p-10 md:p-12 overflow-hidden bg-midnight cursor-pointer select-none"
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
            className="w-full h-full object-cover object-center filter brightness-[0.70] contrast-[1.05]"
          />
        </motion.div>

        {/* Cinematic dark gradients to guarantee text legibility while honoring the authentic photograph */}
        <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-midnight/70" />
      </div>

      {/* Top Subtle Italian Tag */}
      <div className="relative z-10 pt-4 flex justify-between items-center text-ivory/80 text-sm">
        <span className="font-cormorant italic tracking-widest text-base text-gold font-bold">
          Il nostro viaggio
        </span>
        <div className="flex gap-2 items-center">
          {arabicPhrases.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all duration-700 ${
                i <= currentStep ? 'w-6 bg-gold shadow-[0_0_8px_#B69B76]' : 'w-2 bg-ivory/30'
              }`}
            />
          ))}
          <span
            className={`h-1.5 rounded-full transition-all duration-700 ${
              isComplete ? 'w-6 bg-gold shadow-[0_0_8px_#B69B76]' : 'w-2 bg-ivory/30'
            }`}
          />
        </div>
      </div>

      {/* Center Cinematic Sequential Text Reveal with Legibility Glass */}
      <div className="relative z-10 max-w-2xl mx-auto my-auto w-full text-center py-6">
        <div className="bg-black/60 backdrop-blur-md p-6 sm:p-10 rounded-2xl border border-gold/40 shadow-[0_20px_60px_rgba(0,0,0,0.8)]">
          <div className="space-y-6 sm:space-y-8" dir="rtl">
            {arabicPhrases.map((phrase, idx) => {
              const isVisible = idx <= currentStep;
              const isCurrent = idx === currentStep;

              return (
                <AnimatePresence key={idx}>
                  {isVisible && (
                    <motion.p
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ 
                        opacity: isCurrent ? 1 : 0.65, 
                        y: 0, 
                        scale: isCurrent ? 1.03 : 1
                      }}
                      transition={{ duration: 1, ease: "easeOut" }}
                      className={`font-amiri transition-all duration-500 leading-relaxed ${
                        isCurrent 
                          ? 'text-2xl sm:text-3xl md:text-4xl text-ivory font-bold drop-shadow-lg' 
                          : 'text-xl sm:text-2xl md:text-3xl text-ivory/60 font-medium'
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
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 1.5, delay: 0.3 }}
                className="mt-10 pt-8 border-t-2 border-gold/40 flex flex-col items-center"
              >
                <h2
                  dir="ltr"
                  className="font-cormorant italic text-3xl sm:text-4xl md:text-5xl text-gold-shimmer mb-2 tracking-wide font-bold drop-shadow-md"
                >
                  “{closingItalian}”
                </h2>
                <p
                  dir="rtl"
                  className="font-amiri text-2xl sm:text-3xl md:text-4xl text-ivory-warm font-bold"
                >
                  {closingArabic}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Bottom Action / Continuation Hint */}
      <div className="relative z-10 pb-4 flex flex-col items-center">
        {isComplete ? (
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="flex items-center gap-3 px-8 py-4 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-xl font-bold border-2 border-gold shadow-2xl transition-all active:scale-95 cursor-pointer"
          >
            <span>{continueLabel}</span>
            <ArrowLeft className="w-5 h-5 text-gold-shimmer" />
          </motion.button>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            className="flex items-center gap-2 text-gold-light text-sm font-amiri font-bold tracking-wide bg-black/60 px-4 py-1.5 rounded-full border border-gold/30 shadow-md"
          >
            <span>المسي الشاشة للمتابعة</span>
            <ChevronDown className="w-4 h-4 animate-bounce text-gold" />
          </motion.div>
        )}
      </div>
    </motion.section>
  );
}
