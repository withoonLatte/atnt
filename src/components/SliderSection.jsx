import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { heroSlides } from '../data/slidesData';

export default function SliderSection({ onSelectSlideCta }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const slide = heroSlides[currentSlide];

  // Highly vibrant, colorful imagery (Computer PC, Business Laptop, Network Infrastructure, Anti-Virus Shield)
  const vibrantSlideImages = [
    "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1800&q=80", // Commercial PC & Workstation
    "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1800&q=80", // Business Laptop & Notebook
    "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1800&q=80", // Enterprise Network & Switches
    "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1800&q=80", // Anti-Virus & Cybersecurity Shield
  ];

  // Colorful slide color themes
  const slideColors = [
    {
      gradient: "from-blue-900 via-indigo-950 to-blue-900",
      accentTag: "bg-blue-600 text-white",
      highlightText: "text-cyan-300",
    },
    {
      gradient: "from-cyan-900 via-slate-900 to-blue-950",
      accentTag: "bg-cyan-600 text-white",
      highlightText: "text-cyan-300",
    },
    {
      gradient: "from-emerald-950 via-teal-900 to-slate-950",
      accentTag: "bg-emerald-600 text-white",
      highlightText: "text-emerald-300",
    },
    {
      gradient: "from-purple-950 via-indigo-900 to-slate-950",
      accentTag: "bg-purple-600 text-white",
      highlightText: "text-purple-300",
    },
  ];

  const currentTheme = slideColors[currentSlide] || slideColors[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) handleNext();
    if (distance < -50) handlePrev();
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  return (
    <section id="solutions-slider" className="bg-white py-12 relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-6 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block">
                B2B PRODUCTS & ENTERPRISE HIGHLIGHTS
              </span>
            </div>
            <h2 className="font-normal text-2xl sm:text-3xl text-slate-900">
              ไฮไลท์สินค้าและโซลูชันสำหรับองค์กร (B2B)
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="brand-btn-circular"
              title={isPlaying ? "Pause" : "Play"}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            </button>
            <button
              onClick={handlePrev}
              className="brand-btn-circular"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="brand-btn-circular"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Full-Bleed Colorful Slide Banner Stage */}
        <div
          className={`relative w-full min-h-[460px] sm:min-h-[520px] rounded-3xl overflow-hidden shadow-2xl flex flex-col justify-end p-6 sm:p-12 lg:p-14 transition-all duration-700 bg-gradient-to-r ${currentTheme.gradient}`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Background Vibrant High-Tech Photo Layer */}
          <div
            className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-65 mix-blend-screen scale-100"
            style={{ backgroundImage: `url('${vibrantSlideImages[currentSlide] || vibrantSlideImages[0]}')` }}
          />

          {/* Dynamic Color Wash */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-900/40 to-transparent" />

          {/* Slide Tag / Badge */}
          <div className="absolute top-6 left-6 sm:top-10 sm:left-12 z-10 flex items-center gap-2">
            <span className={`${currentTheme.accentTag} text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-wider shadow-md`}>
              {slide.tag}
            </span>
            <span className="text-white text-xs font-bold uppercase bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30">
              0{currentSlide + 1} / 0{heroSlides.length}
            </span>
          </div>

          {/* Slide Content Stack */}
          <div className="relative z-10 max-w-3xl space-y-4">
            
            <h3 className="font-normal text-3xl sm:text-5xl text-white leading-tight drop-shadow-md">
              {slide.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-100 font-sans max-w-xl font-normal leading-relaxed">
              {slide.description}
            </p>

            {/* Bottom-Left Vibrant Pill CTA */}
            <div className="pt-2">
              <button
                onClick={() => onSelectSlideCta(slide.targetSection)}
                className="brand-btn-primary text-sm sm:text-base font-bold tracking-wide uppercase px-8 py-3.5 shadow-xl"
              >
                <span>{slide.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </button>
            </div>

          </div>

          {/* Bottom Dot Matrix */}
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-12 z-10 flex items-center gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx ? 'w-10 bg-cyan-400' : 'w-2.5 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
