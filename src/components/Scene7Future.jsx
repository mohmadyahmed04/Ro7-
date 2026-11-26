import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Calendar, Download, ExternalLink, RotateCcw, Heart, CheckCircle2 } from 'lucide-react';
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
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      transition={{ duration: 1.6 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-between px-4 sm:px-8 py-12 bg-gradient-to-b from-midnight via-midnight-surface to-burgundy-deep text-center overflow-x-hidden selection:bg-gold selection:text-midnight"
    >
      {/* Golden glow ambience */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          background: 'radial-gradient(circle at 50% 40%, #B69B76 0%, transparent 70%)',
        }}
      />

      {/* Header */}
      <div className="relative z-10 pt-4 max-w-xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          dir="ltr"
          className="font-cormorant italic text-3xl sm:text-4xl text-gold-shimmer tracking-wide"
        >
          “{italianHeader}”
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          dir="rtl"
          className="font-amiri text-2xl sm:text-3xl text-ivory font-semibold mt-1"
        >
          {arabicHeader}
        </motion.h2>

        {/* Reflection */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.7 }}
          dir="rtl"
          className="font-amiri text-xl sm:text-2xl text-ivory/90 leading-relaxed font-normal mt-6 max-w-md"
        >
          {arabicReflection}
        </motion.p>
      </div>

      {/* Countdown Clock Display */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, delay: 1 }}
        className="relative z-10 my-8 w-full max-w-lg"
      >
        <div className="text-center mb-3">
          <span className="font-cormorant italic text-xs tracking-widest text-gold uppercase">
            Conto alla rovescia • Africa/Cairo
          </span>
          <p className="font-amiri text-sm text-ivory/70">
            الوقت المتبقي حتى موعدنا في 2 ديسمبر 2026
          </p>
        </div>

        {/* Time Units Grid */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 p-4 sm:p-6 rounded-2xl bg-midnight/80 backdrop-blur-md border border-gold/40 shadow-[0_15px_40px_rgba(0,0,0,0.6)]" dir="rtl">
          {/* Days */}
          <div className="flex flex-col items-center p-2 rounded-xl bg-ivory/5 border border-gold/20">
            <span className="font-cormorant text-3xl sm:text-5xl font-light text-gold-shimmer">
              {String(timeLeft.days).padStart(2, '0')}
            </span>
            <span className="font-amiri text-xs sm:text-sm text-ivory/80 mt-1">يوم</span>
          </div>

          {/* Hours */}
          <div className="flex flex-col items-center p-2 rounded-xl bg-ivory/5 border border-gold/20">
            <span className="font-cormorant text-3xl sm:text-5xl font-light text-gold-shimmer">
              {String(timeLeft.hours).padStart(2, '0')}
            </span>
            <span className="font-amiri text-xs sm:text-sm text-ivory/80 mt-1">ساعة</span>
          </div>

          {/* Minutes */}
          <div className="flex flex-col items-center p-2 rounded-xl bg-ivory/5 border border-gold/20">
            <span className="font-cormorant text-3xl sm:text-5xl font-light text-gold-shimmer">
              {String(timeLeft.minutes).padStart(2, '0')}
            </span>
            <span className="font-amiri text-xs sm:text-sm text-ivory/80 mt-1">دقيقة</span>
          </div>

          {/* Seconds */}
          <div className="flex flex-col items-center p-2 rounded-xl bg-ivory/5 border border-gold/20">
            <span className="font-cormorant text-3xl sm:text-5xl font-light text-gold">
              {String(timeLeft.seconds).padStart(2, '0')}
            </span>
            <span className="font-amiri text-xs sm:text-sm text-ivory/80 mt-1">ثانية</span>
          </div>
        </div>

        {/* Calendar Add Action */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <button
            onClick={handleDownloadIcs}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-burgundy/80 hover:bg-burgundy text-ivory font-amiri text-sm sm:text-base border border-gold/40 shadow-md transition-all active:scale-95"
          >
            <Download className="w-4 h-4 text-gold-light" />
            <span>{calendar.buttonText} (iCal / Apple)</span>
          </button>

          <button
            onClick={handleGoogleCalendar}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-midnight hover:bg-midnight/70 text-ivory/90 hover:text-ivory font-amiri text-sm sm:text-base border border-gold/30 shadow-md transition-all active:scale-95"
          >
            <ExternalLink className="w-4 h-4 text-gold/80" />
            <span>Google Calendar</span>
          </button>
        </div>

        {calendarSaved && (
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs text-gold font-amiri mt-2 flex items-center justify-center gap-1"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            تم حفظ الموعد في تقويمكِ ♡
          </motion.p>
        )}
      </motion.div>

      {/* Climax Closing Dedication */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8, delay: 1.4 }}
        className="relative z-10 my-4 text-center max-w-lg"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="h-[1px] w-12 bg-gold/40" />
          <Heart className="w-4 h-4 text-gold fill-gold/40" />
          <span className="h-[1px] w-12 bg-gold/40" />
        </div>

        <h3 dir="ltr" className="font-cormorant italic text-3xl sm:text-4xl text-gold-shimmer tracking-wider">
          “{closingItalian}”
        </h3>

        <p dir="rtl" className="font-amiri text-2xl sm:text-3xl text-ivory font-semibold mt-2">
          {closingArabic}
        </p>

        <p dir="rtl" className="font-amiri text-xl sm:text-2xl text-gold-light font-bold mt-4 tracking-wide">
          {closingDedication}
        </p>
      </motion.div>

      {/* Replay Movie Button */}
      <div className="relative z-10 pt-6 pb-2">
        <button
          onClick={onReplay}
          className="flex items-center gap-2 px-6 py-2.5 rounded-full border border-gold/30 hover:border-gold/70 bg-midnight/60 text-ivory/70 hover:text-gold font-amiri text-sm transition-all active:scale-95"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{replayButton}</span>
        </button>
      </div>
    </motion.section>
  );
}
