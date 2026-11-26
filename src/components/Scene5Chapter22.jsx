import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowLeft } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export default function Scene5Chapter22({ onNext }) {
  const { age, italianChapter, arabicChapter, arabicBlessing, arabicWishes, continueLabel } = siteConfig.scene5;
  const canvasRef = useRef(null);

  // Gentle floating golden particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 0.8,
      speedY: -Math.random() * 0.4 - 0.1,
      speedX: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.6 + 0.2,
      pulse: Math.random() * 0.02,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(Date.now() * 0.002) * p.pulse;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(182, 155, 118, ${Math.max(0.1, Math.min(0.8, p.opacity))})`;
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(234, 215, 189, 0.6)';
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <motion.section
      key="scene-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.5 } }}
      transition={{ duration: 1.6 }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-12 bg-gradient-to-b from-burgundy-deep via-burgundy-dark to-midnight text-center overflow-hidden"
    >
      {/* Floating Golden Sparks Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none z-10" />

      {/* Cinematic Spotlight Halo */}
      <div 
        className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] h-[60vh] rounded-full blur-[120px] pointer-events-none opacity-30"
        style={{
          background: 'radial-gradient(circle, #B69B76 0%, #722F37 50%, transparent 80%)',
        }}
      />

      <div className="relative z-20 max-w-xl mx-auto flex flex-col items-center">
        {/* Large Elegant Number: 22 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-6 select-none"
        >
          <span className="font-cormorant font-light text-8xl sm:text-9xl md:text-[11rem] leading-none text-gold tracking-tight drop-shadow-[0_10px_25px_rgba(0,0,0,0.6)]">
            {age}
          </span>
          <div className="absolute inset-0 bg-gradient-to-t from-midnight/40 via-transparent to-transparent pointer-events-none" />
        </motion.div>

        {/* Capitolo XXII & الفصل الثاني والعشرون */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 1 }}
          className="mb-8"
        >
          <h2 dir="ltr" className="font-cormorant italic text-3xl sm:text-4xl text-gold-shimmer tracking-wide mb-1">
            “{italianChapter}”
          </h2>
          <p dir="rtl" className="font-amiri text-xl sm:text-2xl text-ivory/90 font-medium">
            {arabicChapter}
          </p>
        </motion.div>

        {/* Heartfelt Message */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.8, delay: 2.2 }}
          dir="rtl"
          className="space-y-4 max-w-md mx-auto"
        >
          <p className="font-amiri text-lg sm:text-xl md:text-2xl text-ivory/90 leading-relaxed font-normal">
            {arabicBlessing}
          </p>
          <p className="font-amiri text-2xl sm:text-3xl text-gold font-bold drop-shadow pt-2">
            {arabicWishes}
          </p>
        </motion.div>

        {/* Continuation Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, delay: 3.5 }}
          className="mt-12"
        >
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-gold/40 hover:border-gold bg-midnight/70 hover:bg-burgundy/40 text-ivory font-amiri text-lg backdrop-blur-md shadow-[0_0_25px_rgba(182,155,118,0.2)] hover:shadow-[0_0_35px_rgba(182,155,118,0.4)] transition-all active:scale-95"
          >
            <span>{continueLabel}</span>
            <ArrowLeft className="w-4 h-4 text-gold" />
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}
