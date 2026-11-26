import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Clock, MapPin, Shirt, Gift, Check, Info, X, Heart } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Scene6SecondBirthday({ onAccept }) {
  const { buildupLines, invitation } = siteConfig.scene6;
  const [lineIndex, setLineIndex] = useState(0);
  const [showTicket, setShowTicket] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Auto-advance buildup lines with smooth conversational pacing
  useEffect(() => {
    if (lineIndex < buildupLines.length - 1) {
      const timer = setTimeout(() => {
        setLineIndex((prev) => prev + 1);
      }, 2600);
      return () => clearTimeout(timer);
    } else if (lineIndex === buildupLines.length - 1 && !showTicket) {
      const timer = setTimeout(() => {
        setShowTicket(true);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [lineIndex, buildupLines.length, showTicket]);

  const handleSkipBuildup = () => {
    if (lineIndex < buildupLines.length - 1) {
      setLineIndex((prev) => prev + 1);
    } else {
      setShowTicket(true);
    }
  };

  return (
    <motion.section
      key="scene-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.2 } }}
      transition={{ duration: 1.4 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-6 md:px-8 py-10 bg-midnight text-ivory overflow-x-hidden selection:bg-gold selection:text-midnight"
    >
      {/* Cinematic Deep Ambience with Warm Burgundy Halo */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-40"
        style={{
          background: 'radial-gradient(circle at 50% 45%, #722F37 0%, #200B0F 55%, #171510 90%)',
        }}
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center">
        {!showTicket ? (
          /* Playful Romantic Buildup */
          <div
            onClick={handleSkipBuildup}
            className="cursor-pointer min-h-[340px] flex flex-col items-center justify-center text-center p-6 sm:p-10 select-none w-full"
          >
            <span className="font-cormorant italic text-base sm:text-lg text-gold font-semibold tracking-widest uppercase mb-8 block drop-shadow">
              Un momento speciale
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={lineIndex}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 1.02 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                dir="rtl"
                className="max-w-lg mx-auto"
              >
                <p className="font-amiri text-3xl sm:text-4xl md:text-5xl text-ivory-warm font-bold leading-relaxed drop-shadow-lg">
                  {buildupLines[lineIndex]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Pacing indicator pills */}
            <div className="flex items-center gap-2.5 mt-12">
              {buildupLines.map((_, i) => (
                <span
                  key={i}
                  className={`h-2 rounded-full transition-all duration-500 ${
                    i === lineIndex ? 'w-8 bg-gold shadow-[0_0_12px_#B69B76]' : i < lineIndex ? 'w-2.5 bg-gold/60' : 'w-2 bg-ivory/25'
                  }`}
                />
              ))}
            </div>

            <p className="font-amiri text-sm text-gold-light/80 tracking-wide mt-8">
              المسي الشاشة للمتابعة سريعاً ✨
            </p>
          </div>
        ) : (
          /* Luxury High-Contrast Royal Invitation Pass */
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {/* The Ticket Container */}
            <div className="relative bg-gradient-to-b from-[#2A0E13] via-[#1D090D] to-[#140609] text-ivory rounded-2xl shadow-[0_30px_90px_rgba(0,0,0,0.9)] border-2 border-gold/60 overflow-hidden">
              {/* Outer Golden Glow Border */}
              <div className="absolute inset-0 border border-gold/30 rounded-2xl pointer-events-none" />

              {/* Top Luxury Banner */}
              <div className="bg-gradient-to-r from-burgundy-deep via-burgundy to-burgundy-deep px-6 py-4 flex items-center justify-between border-b border-gold/50 shadow-md">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-gold-shimmer animate-pulse" />
                  <span className="font-cormorant italic tracking-widest text-base sm:text-lg text-gold-shimmer font-bold uppercase drop-shadow">
                    {invitation.italianBadge}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-sans text-xs sm:text-sm font-semibold tracking-wider text-gold-light bg-black/40 px-3 py-1 rounded-full border border-gold/40">
                    № 02.12.2026
                  </span>
                </div>
              </div>

              {/* Ticket Main Content */}
              <div className="p-6 sm:p-10" dir="rtl">
                {/* Large Distinct Title */}
                <div className="text-center pb-6 sm:pb-8 border-b border-gold/30">
                  <h3 className="font-amiri text-2xl sm:text-3xl md:text-4xl text-ivory-warm font-bold leading-snug drop-shadow-md">
                    {invitation.arabicTitle}
                  </h3>
                  <p dir="ltr" className="font-cormorant italic text-base sm:text-lg text-gold-light font-medium mt-2 tracking-wide">
                    Mercoledì, 02 Dicembre 2026 • Il nostro appuntamento
                  </p>
                </div>

                {/* Grid of Details with Bold, Large Typography & High Contrast */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 sm:py-8 border-b border-gold/30">
                  {/* Date */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-black/50 border border-gold/40 shadow-inner">
                    <div className="w-11 h-11 rounded-lg bg-burgundy/80 border border-gold/50 flex items-center justify-center shrink-0 shadow-md">
                      <Calendar className="w-6 h-6 text-gold-shimmer" />
                    </div>
                    <div>
                      <span className="text-sm font-amiri text-gold-light font-bold block mb-0.5">
                        {invitation.dateLabel}
                      </span>
                      <strong className="text-lg sm:text-xl text-ivory font-bold block leading-tight">
                        {invitation.dateValueFormatted}
                      </strong>
                      <span dir="ltr" className="inline-block text-xs font-sans text-gold mt-1 font-semibold">
                        02.12.2026 (Wednesday)
                      </span>
                    </div>
                  </div>

                  {/* Occasion */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-black/50 border border-gold/40 shadow-inner">
                    <div className="w-11 h-11 rounded-lg bg-burgundy/80 border border-gold/50 flex items-center justify-center shrink-0 shadow-md">
                      <Gift className="w-6 h-6 text-gold-shimmer" />
                    </div>
                    <div>
                      <span className="text-sm font-amiri text-gold-light font-bold block mb-0.5">
                        {invitation.occasionLabel}
                      </span>
                      <strong className="text-base sm:text-lg text-ivory font-bold block leading-snug">
                        {invitation.occasionValue}
                      </strong>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-black/50 border border-gold/40 shadow-inner">
                    <div className="w-11 h-11 rounded-lg bg-burgundy/80 border border-gold/50 flex items-center justify-center shrink-0 shadow-md">
                      <MapPin className="w-6 h-6 text-gold-shimmer" />
                    </div>
                    <div>
                      <span className="text-sm font-amiri text-gold-light font-bold block mb-0.5">
                        {invitation.locationLabel}
                      </span>
                      <strong className="text-lg sm:text-xl text-gold-shimmer font-bold block leading-tight">
                        {invitation.locationValue} ✨
                      </strong>
                    </div>
                  </div>

                  {/* Time */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-black/50 border border-gold/40 shadow-inner">
                    <div className="w-11 h-11 rounded-lg bg-burgundy/80 border border-gold/50 flex items-center justify-center shrink-0 shadow-md">
                      <Clock className="w-6 h-6 text-gold-shimmer" />
                    </div>
                    <div>
                      <span className="text-sm font-amiri text-gold-light font-bold block mb-0.5">
                        {invitation.timeLabel}
                      </span>
                      <strong className="text-lg sm:text-xl text-ivory font-bold block leading-tight">
                        {invitation.timeValue}
                      </strong>
                    </div>
                  </div>

                  {/* Dress code (Span 2 columns) */}
                  <div className="flex items-start gap-4 p-4 rounded-xl bg-black/50 border border-gold/40 shadow-inner sm:col-span-2">
                    <div className="w-11 h-11 rounded-lg bg-burgundy/80 border border-gold/50 flex items-center justify-center shrink-0 shadow-md">
                      <Shirt className="w-6 h-6 text-gold-shimmer" />
                    </div>
                    <div>
                      <span className="text-sm font-amiri text-gold-light font-bold block mb-0.5">
                        {invitation.dressCodeLabel}
                      </span>
                      <strong className="text-base sm:text-lg text-gold-light font-bold block leading-snug">
                        {invitation.dressCodeValue}
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Handwritten Note at the bottom */}
                <div className="text-center pt-6 pb-2">
                  <p className="font-amiri text-xl sm:text-2xl text-gold-shimmer font-semibold leading-relaxed tracking-wide drop-shadow">
                    “{invitation.handwrittenNote}”
                  </p>
                </div>
              </div>

              {/* Perforated Stub Effect */}
              <div className="relative flex items-center justify-between px-6 py-2.5 bg-black/60 border-t border-dashed border-gold/50">
                <span className="text-xs font-cormorant italic tracking-widest text-gold-light uppercase">
                  TICKET DI INVITO ESCLUSIVO • NOI, OGGI E DOMANI
                </span>
                <Heart className="w-4 h-4 text-burgundy-light fill-burgundy" />
              </div>
            </div>

            {/* Two Action Buttons with Bold Contrast & Clear Labels */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full" dir="rtl">
              {/* Accept Button */}
              <button
                onClick={onAccept}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-burgundy via-burgundy-light to-burgundy text-ivory font-amiri text-2xl font-bold shadow-[0_10px_35px_rgba(114,47,55,0.7)] border-2 border-gold hover:border-gold-light hover:brightness-110 transition-all duration-300 active:scale-95 group cursor-pointer"
              >
                <span>{invitation.acceptButton}</span>
                <Check className="w-6 h-6 text-gold-shimmer group-hover:scale-125 transition-transform" />
              </button>

              {/* Inquire Details Button */}
              <button
                onClick={() => setShowDetailsModal(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-[#1F1915] hover:bg-midnight border-2 border-gold/60 hover:border-gold text-ivory font-amiri text-xl font-semibold transition-all duration-300 active:scale-95 shadow-lg shadow-black/60 cursor-pointer"
              >
                <Info className="w-5 h-5 text-gold" />
                <span>{invitation.detailsButton}</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Details Modal (High-Contrast & Large Clear Fonts) */}
      <AnimatePresence>
        {showDetailsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/90 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 15 }}
              transition={{ duration: 0.3 }}
              dir="rtl"
              className="relative w-full max-w-lg bg-gradient-to-b from-[#2A0E13] via-[#1C0A0E] to-[#120508] text-ivory rounded-2xl p-6 sm:p-8 shadow-[0_25px_80px_rgba(0,0,0,0.95)] border-2 border-gold/70"
            >
              <button
                onClick={() => setShowDetailsModal(false)}
                className="absolute top-5 left-5 p-1.5 rounded-full bg-black/40 text-gold-light hover:text-ivory border border-gold/40 transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-6 border-b border-gold/30 pb-4">
                <span className="font-cormorant italic text-sm text-gold tracking-widest block uppercase font-semibold">
                  Tutti i dettagli per te
                </span>
                <h4 className="font-amiri text-2xl sm:text-3xl text-ivory-warm font-bold mt-1">
                  {invitation.detailsModalContent.title}
                </h4>
              </div>

              <div className="font-amiri text-lg sm:text-xl text-ivory/95 leading-relaxed space-y-5 my-6 text-right">
                <p>{invitation.detailsModalContent.text}</p>
                <div className="p-4 rounded-xl bg-black/60 border border-gold/40 text-base font-amiri text-gold-light leading-relaxed space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-gold shrink-0" />
                    <span><strong>المكان:</strong> سيظل مفاجأة تسعد قلبكِ، لكنه هادئ وفاخر ويليق بكِ.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5 text-gold shrink-0" />
                    <span><strong>الساعة:</strong> متى ما شئتِ وفي الوقت الذي يريحكِ تماماً.</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-3 border-t border-gold/30">
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    onAccept();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-full bg-gradient-to-r from-burgundy via-burgundy-light to-burgundy text-ivory font-amiri text-xl font-bold border border-gold shadow-lg transition-all active:scale-95 cursor-pointer"
                >
                  <span>أقبل الدعوة بكل حب ♡</span>
                </button>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="w-full py-2.5 text-center text-base font-amiri text-gold-light hover:text-ivory transition-colors cursor-pointer"
                >
                  أحتاج القليل من الوقت لأفكر :)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
