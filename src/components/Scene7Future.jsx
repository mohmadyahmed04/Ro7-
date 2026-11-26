import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Download, ExternalLink, RotateCcw, Heart, CheckCircle2 } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';
import { generateIcsFile, generateGoogleCalendarUrl } from '../utils/calendar';

export default function Scene7Future({ onReplay }) {
  const {
    targetEventDateIso,
    italianHeader,
    arabicHeader,
    arabicReflection,
    closingItalian,
    closingArabic,
    closingDedication,
    calendar,
    replayButton,
  } = siteConfig.scene7;

  // Trigger refined golden confetti celebration on mount
  useEffect(() => {
    const end = Date.now() + 2.5 * 1000;
    const colors = ['#B69B76', '#D4C0A1', '#722F37', '#FAF6EE', '#EAD7BD'];

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: colors,
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  // Live Countdown to target date in Africa/Cairo (UTC+2)
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isArrived: false,
  });

  useEffect(() => {
    const target = new Date(targetEventDateIso).getTime();

    const calculate = () => {
      const now = new Date().getTime();
      const diff = target - now;

      if (diff <= 0) {
        setTimeLeft({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isArrived: true,
        });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isArrived: false });
    };

    calculate();
    const interval = setInterval(calculate, 1000);
    return () => clearInterval(interval);
  }, [targetEventDateIso]);

  // Calendar Actions
  const [calendarSaved, setCalendarSaved] = useState(false);

  const handleDownloadIcs = () => {
    generateIcsFile({
      title: calendar.eventTitle,
      description: calendar.eventDescription,
      location: calendar.eventLocation,
      dateIso: siteConfig.scene6.invitation.dateIso,
    });
    setCalendarSaved(true);
  };

  const handleGoogleCalendar = () => {
    const url = generateGoogleCalendarUrl({
      title: calendar.eventTitle,
      description: calendar.eventDescription,
      location: calendar.eventLocation,
      dateIso: siteConfig.scene6.invitation.dateIso,
    });
    window.open(url, '_blank');
    setCalendarSaved(true);
  };

  return (
    <motion.section
      key="scene-7"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.4 } }}
      transition={{ duration: 1.5 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 sm:px-6 md:px-8 py-10 bg-gradient-to-b from-midnight via-[#1D0A0E] to-burgundy-deep text-center overflow-x-hidden selection:bg-gold selection:text-midnight"
    >
      {/* Golden glow ambience */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle at 50% 35%, #B69B76 0%, #722F37 50%, transparent 80%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 pt-4 max-w-xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          dir="ltr"
          className="font-cormorant italic text-3xl sm:text-4xl md:text-5xl text-gold-shimmer font-bold tracking-wide drop-shadow-md"
        >
          “{italianHeader}”
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          dir="rtl"
          className="font-amiri text-3xl sm:text-4xl text-ivory-warm font-bold mt-1"
        >
          {arabicHeader}
        </motion.h2>

        {/* Reflection */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.5 }}
          dir="rtl"
          className="font-amiri text-2xl sm:text-3xl text-ivory leading-relaxed font-semibold mt-6 max-w-lg drop-shadow"
        >
          {arabicReflection}
        </motion.p>
      </div>

      {/* Countdown Clock Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.8 }}
        className="relative z-10 my-8 w-full max-w-xl"
      >
        <div className="text-center mb-4">
          <span className="font-cormorant italic text-sm tracking-widest text-gold-shimmer font-bold uppercase block">
            Conto alla rovescia • Africa/Cairo
          </span>
          <p className="font-amiri text-lg text-ivory/90 font-medium mt-1">
            الوقت المتبقي حتى موعدنا في 2 ديسمبر 2026
          </p>
        </div>

        {/* Time Units Grid */}
        <div className="grid grid-cols-4 gap-3 sm:gap-5 p-5 sm:p-7 rounded-2xl bg-black/75 backdrop-blur-md border-2 border-gold/60 shadow-[0_20px_60px_rgba(0,0,0,0.85)]" dir="rtl">
          {/* Days */}
          <div className="flex flex-col items-center p-3 rounded-xl bg-black/60 border border-gold/40 shadow-inner">
            <span className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-bold text-gold-shimmer leading-none">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="font-amiri text-sm sm:text-base text-ivory font-bold mt-2">يوم</span>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center p-3 rounded-xl bg-black/60 border border-gold/40 shadow-inner">
            <span className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-bold text-gold-shimmer leading-none">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-amiri text-sm sm:text-base text-ivory font-bold mt-2">ساعة</span>
          </div>

          {/* Minutes */}
          <div className="flex flex-col items-center p-3 rounded-xl bg-black/60 border border-gold/40 shadow-inner">
            <span className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-bold text-gold-shimmer leading-none">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-amiri text-sm sm:text-base text-ivory font-bold mt-2">دقيقة</span>
          </div>

          {/* Seconds */}
          <div className="flex flex-col items-center p-3 rounded-xl bg-black/60 border border-gold/40 shadow-inner">
            <span className="font-cormorant text-4xl sm:text-6xl md:text-7xl font-bold text-gold leading-none">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-amiri text-sm sm:text-base text-ivory font-bold mt-2">ثانية</span>
          </div>
        </div>

        {/* Calendar Add Action */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={handleDownloadIcs}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-burgundy hover:bg-burgundy-light text-ivory font-amiri text-base sm:text-lg font-bold border-2 border-gold shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <Download className="w-5 h-5 text-gold-shimmer" />
            <span>{calendar.buttonText} (iCal / Apple)</span>
          </button>

          <button
            onClick={handleGoogleCalendar}
            className="flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-black/80 hover:bg-black text-ivory font-amiri text-base sm:text-lg font-bold border-2 border-gold/60 hover:border-gold shadow-lg transition-all active:scale-95 cursor-pointer"
          >
            <ExternalLink className="w-5 h-5 text-gold" />
            <span>Google Calendar</span>
          </button>
        </div>

        {calendarSaved && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-base text-gold font-amiri font-bold mt-3 flex items-center justify-center gap-1.5"
          >
            <CheckCircle2 className="w-4 h-4" />
            تم حفظ الموعد في تقويمكِ بكل حب ♡
          </motion.p>
        )}
      </motion.div>

      {/* Climax Closing Dedication */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, delay: 1.2 }}
        className="relative z-10 my-6 text-center max-w-xl"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <span className="h-[2px] w-16 bg-gold/50" />
          <Heart className="w-5 h-5 text-burgundy-light fill-burgundy" />
          <span className="h-[2px] w-16 bg-gold/50" />
        </div>

        <h3 dir="ltr" className="font-cormorant italic text-3xl sm:text-4xl md:text-5xl text-gold-shimmer font-bold tracking-wider drop-shadow-md">
          “{closingItalian}”
        </h3>

        <p dir="rtl" className="font-amiri text-3xl sm:text-4xl text-ivory-warm font-bold mt-3">
          {closingArabic}
        </p>

        <p dir="rtl" className="font-amiri text-2xl sm:text-3xl text-gold font-bold mt-4 tracking-wide drop-shadow-sm">
          {closingDedication}
        </p>
      </motion.div>

      {/* Replay Movie Button */}
      <div className="relative z-10 pt-4 pb-2">
        <button
          onClick={onReplay}
          className="flex items-center gap-2.5 px-8 py-3 rounded-full border-2 border-gold/40 hover:border-gold bg-black/60 text-ivory/80 hover:text-gold-light font-amiri text-base font-bold transition-all active:scale-95 cursor-pointer shadow-md"
        >
          <RotateCcw className="w-4 h-4" />
          <span>{replayButton}</span>
        </button>
      </div>
    </motion.section>
  );
}
