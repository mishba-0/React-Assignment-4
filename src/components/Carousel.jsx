import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ChevronLeft, ChevronRight } from "lucide-react"; // Behtar icons ke liye

const images = [
  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000",
  "https://i.pinimg.com/1200x/dd/72/65/dd7265b2dabbfbc2a21df9cf1fa9aea6.jpg",
  "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1000",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1000",
  "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1000",
];

const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef(null);
  const intervalRef = useRef(null);

  const startAutoPlay = () => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 5000);
  };

  const stopAutoPlay = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, []);

  useEffect(() => {
    if (containerRef.current) {
      gsap.to(containerRef.current, {
        xPercent: -current * 100,
        duration: 1,
        ease: "expo.inOut", // Smooth premium transition
      });
    }
  }, [current]);

  const nextSlide = () => setCurrent((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? images.length - 1 : prev - 1));

  return (
    // Background: Dark Blue
    <div className="py-20 px-4 bg-[#000b18] min-h-screen font-sans overflow-hidden">
      
      {/* Decorative Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-cyan-500/10 blur-[120px] pointer-events-none" />

      {/* Heading Section */}
      <div className="text-center mb-16 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-2 h-2 bg-blue-400 rotate-45 shadow-[0_0_10px_#60a5fa]"></div>
          <h4 className="text-xs font-black text-blue-400 tracking-[0.4em] uppercase">
            Creative Portfolio
          </h4>
        </div>
        <h2 className="text-5xl font-black text-white mb-5 tracking-tight">
          Explore Our <span className="text-blue-500">Masterpieces</span>
        </h2>
        <p className="text-blue-100/50 max-w-2xl mx-auto text-base leading-relaxed">
          A visual journey through our most impactful digital experiences and 
          business transformations. Crafting the future, one pixel at a time.
        </p>
      </div>

      {/* Main Carousel Wrapper */}
      <div 
        className="relative max-w-6xl mx-auto group"
        onMouseEnter={stopAutoPlay}
        onMouseLeave={startAutoPlay}
      >
        {/* Carousel Container with Blue Border */}
        <div className="overflow-hidden rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)] border border-blue-900/40 bg-[#00152b]">
          <div 
            ref={containerRef}
            className="flex"
            style={{ width: "100%" }}
          >
            {images.map((img, idx) => (
              <div key={idx} className="w-full flex-shrink-0 relative aspect-video md:aspect-[21/9]">
                <img
                  src={img}
                  alt={`Project ${idx + 1}`}
                  className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-700"
                />
                {/* Dark to Blue Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#000b18]/80 via-transparent to-transparent"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Buttons: Electric Blue Theme */}
        <button
          onClick={prevSlide}
          className="absolute top-1/2 -left-4 md:-left-8 -translate-y-1/2 w-16 h-16 bg-blue-500/10 backdrop-blur-xl border border-blue-400/30 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-500 z-20 opacity-0 group-hover:opacity-100 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
        >
          <ChevronLeft size={32} strokeWidth={2.5} />
        </button>
        
        <button
          onClick={nextSlide}
          className="absolute top-1/2 -right-4 md:-right-8 -translate-y-1/2 w-16 h-16 bg-blue-500/10 backdrop-blur-xl border border-blue-400/30 rounded-full flex items-center justify-center text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-500 z-20 opacity-0 group-hover:opacity-100 shadow-[0_0_20px_rgba(59,130,246,0.2)]"
        >
          <ChevronRight size={32} strokeWidth={2.5} />
        </button>

        {/* Dots Navigation: Futuristic Look */}
        <div className="flex justify-center items-center mt-12 gap-4">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`transition-all duration-500 rounded-full ${
                current === idx 
                ? "w-12 h-2.5 bg-blue-500 shadow-[0_0_15px_#3b82f6]" 
                : "w-2.5 h-2.5 bg-blue-900 hover:bg-blue-700"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Carousel;