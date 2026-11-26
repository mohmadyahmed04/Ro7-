import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Calendar, Clock, MapPin, Shirt, Gift, Check, Info, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Scene6SecondBirthday({ onAccept }) {
  const { buildupLines, invitation } = siteConfig.scene6;
  const [lineIndex, setLineIndex] = useState(0);
  const [showTicket, setShowTicket] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);

  // Auto-advance buildup lines with conversational pacing
  useEffect(() => {
    if (lineIndex < buildupLines.length - 1) {
      const timer = setTimeout(() => {
        setLineIndex((prev) => prev + 1);
      }, 2800);
      return () => clearTimeout(timer);
    } else if (lineIndex === buildupLines.length - 1 && !showTicket) {
      const timer = setTimeout(() => {
        setShowTicket(true);
      }, 3400);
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
      exit={{ opacity: 0, transition: { duration: 1.4 } }}
      transition={{ duration: 1.5 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-4 sm:px-8 py-12 bg-midnight text-ivory overflow-x-hidden selection:bg-gold selection:text-midnight"
    >
      {/* Background Ambience */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-25"
        style={{
          background: 'radial-gradient(circle at 50% 50%, #722F37 0%, #171510 75%)',
        }}
      />

      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        {!showTicket ? (
          /* Playful Romantic Sentence Buildup */
          <div
            onClick={handleSkipBuildup}
            className="cursor-pointer min-h-[300px] flex flex-col items-center justify-center text-center p-6 select-none"
          >
            <span className="font-cormorant italic text-sm text-gold/80 tracking-widest uppercase mb-8 block">
              Un momento speciale
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={lineIndex}
                initial={{ opacity: 0, y: 18, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -18, scale: 1.02 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                dir="rtl"
                className="max-w-md mx-auto"
              >
                <p className="font-amiri text-2xl sm:text-3xl md:text-4xl text-ivory leading-relaxed font-semibold">
                  {buildupLines[lineIndex]}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Pacing dots */}
            <div className="flex items-center gap-2 mt-12">
              {buildupLines.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === lineIndex ? 'w-6 bg-gold' : i < lineIndex ? 'w-2 bg-gold/50' : 'w-1.5 bg-ivory/20'
                  }`}
                />
              ))}
            </div>

            <p className="font-sans text-[11px] text-ivory/40 tracking-wider mt-6">
              المسي الشاشة لتسريع الكلمات
            </p>
          </div>
        ) : (
          /* The Special Invitation Ticket Card */
          <motion.div
            initial={{ opacity: 0, y: 35, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full"
          >
            {/* The Ticket Container */}
            <div className="relative bg-[#FAF6EE] text-midnight rounded-xl shadow-[0_25px_70px_rgba(0,0,0,0.85)] border-2 border-gold/40 overflow-hidden">
              {/* Golden Foil Accent Header Bar */}
              <div className="bg-gradient-to-r from-burgundy-deep via-burgundy to-burgundy-dark text-ivory px-6 py-4 flex items-center justify-between border-b border-gold/40">
                <span className="font-cormorant italic tracking-widest text-sm text-gold-shimmer font-semibold uppercase">
                  {invitation.italianBadge}
                </span>
                <span className="font-sans text-[10px] tracking-widest text-ivory/60">
                  N° 0212-2026
                </span>
              </div>

              {/* Ticket Body */}
              <div className="p-6 sm:p-8" dir="rtl">
                {/* Title */}
                <div className="text-center pb-6 border-b border-gold/30">
                  <h3 className="font-amiri text-2xl sm:text-3xl text-burgundy font-bold">
                    {invitation.arabicTitle}
                  </h3>
                  <p dir="ltr" className="font-cormorant italic text-sm text-brown/70 mt-1">
                    02 Dicembre 2026 • Il giorno ufficiale
                  </p>
                </div>

                {/* Grid of Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 font-amiri text-base border-b border-gold/30">
                  <div className="flex items-start gap-3 p-2 rounded-lg bg-ivory/50">
                    <Calendar className="w-5 h-5 text-burgundy mt-1 shrink-0" />
                    <div>
                      <span className="text-xs text-brown/70 font-sans block">{invitation.dateLabel}</span>
                      <strong className="text-lg text-brown-dark">{invitation.dateValueFormatted}</strong>
                      <span dir="ltr" className="block text-xs text-gold-dark font-sans">{invitation.dateItalian}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2 rounded-lg bg-ivory/50">
                    <Gift className="w-5 h-5 text-burgundy mt-1 shrink-0" />
                    <div>
                      <span className="text-xs text-brown/70 font-sans block">{invitation.occasionLabel}</span>
                      <strong className="text-base text-brown-dark">{invitation.occasionValue}</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2 rounded-lg bg-ivory/50">
                    <MapPin className="w-5 h-5 text-burgundy mt-1 shrink-0" />
                    <div>
                      <span className="text-xs text-brown/70 font-sans block">{invitation.locationLabel}</span>
                      <strong className="text-lg text-burgundy">{invitation.locationValue}</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2 rounded-lg bg-ivory/50">
                    <Clock className="w-5 h-5 text-burgundy mt-1 shrink-0" />
                    <div>
                      <span className="text-xs text-brown/70 font-sans block">{invitation.timeLabel}</span>
                      <strong className="text-base text-brown-dark">{invitation.timeValue}</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 p-2 rounded-lg bg-ivory/50 sm:col-span-2">
                    <Shirt className="w-5 h-5 text-burgundy mt-1 shrink-0" />
                    <div>
                      <span className="text-xs text-brown/70 font-sans block">{invitation.dressCodeLabel}</span>
                      <strong className="text-base text-burgundy italic">{invitation.dressCodeValue}</strong>
                    </div>
                  </div>
                </div>

                {/* Subtle Handwritten Note */}
                <div className="text-center pt-5 pb-2">
                  <p className="font-handwritten text-xl sm:text-2xl text-burgundy font-medium tracking-wide">
                    “{invitation.handwrittenNote}”
                  </p>
                </div>
              </div>

              {/* Perforated Stub Line Effect */}
              <div className="relative flex items-center justify-between px-4 py-1 bg-ivory-dark/40 border-t border-dashed border-brown/30">
                <span className="text-[10px] text-brown/50 font-sans tracking-widest uppercase">
                  TICKET VALID FOR TWO • NOI, OGGI E DOMANI
                </span>
                <Sparkles className="w-3.5 h-3.5 text-gold" />
              </div>
            </div>

            {/* Two Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full" dir="rtl">
              {/* Accept Button */}
              <button
                onClick={onAccept}
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-xl font-bold shadow-[0_10px_30px_rgba(114,47,55,0.4)] border border-gold/40 hover:border-gold transition-all duration-300 active:scale-95 group"
              >
                <span>{invitation.acceptButton}</span>
                <Check className="w-5 h-5 text-gold-light group-hover:scale-110 transition-transform" />
              </button>

              {/* Inquire Details Button */}
              <button
                onClick={() => setShowDetailsModal(true)}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-midnight/80 hover:bg-midnight border border-gold/30 hover:border-gold/60 text-ivory/90 hover:text-ivory font-amiri text-base transition-all duration-300 active:scale-95"
              >
                <Info className="w-4 h-4 text-gold/80" />
                <span>{invitation.detailsButton}</span>
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Details Modal (Respectful, without forcing acceptance) */}
      <AnimatePresence>
        {showDetailsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.3 }}
              dir="rtl"
              className="relative w-full max-w-md bg-[#FAF6EE] text-midnight rounded-2xl p-6 sm:p-8 shadow-2xl border-2 border-gold/50"
            >
              <button
                onClick={() => setShowDetailsModal(false)}
                className="absolute top-4 left-4 p-1 rounded-full text-brown/60 hover:text-burgundy transition-colors"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center mb-4">
                <span className="font-cormorant italic text-xs text-burgundy tracking-widest block uppercase">
                  Informazioni
                </span>
                <h4 className="font-amiri text-2xl text-burgundy font-bold mt-1">
                  {invitation.detailsModalContent.title}
                </h4>
              </div>

              <div className="font-amiri text-lg text-brown-dark leading-relaxed space-y-4 my-6 text-right">
                <p>{invitation.detailsModalContent.text}</p>
                <div className="p-3.5 rounded-xl bg-ivory border border-gold/30 text-sm font-sans text-brown">
                  📍 <strong>المكان:</strong> سيظل مفاجأة تسعد قلبكِ، لكنه هادئ وراقٍ.<br/>
                  ⏰ <strong>الساعة:</strong> متى ما شئتِ وكيفما يناسب راحتكِ.
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowDetailsModal(false);
                    onAccept();
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-lg font-bold shadow-md transition-all active:scale-95"
                >
                  <span>أقبل الدعوة بكل حب ♡</span>
                </button>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="w-full py-2.5 text-center text-sm font-amiri text-brown/80 hover:text-brown transition-colors"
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
