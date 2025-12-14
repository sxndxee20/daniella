import { useState, useRef, useEffect } from "react";

const HomeSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / (rect.height * 0.5)));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="section-plate min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Animated background elements */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{ 
          opacity: 1 - scrollProgress * 0.8,
          transform: `translateY(${scrollProgress * 100}px)`
        }}
      >
        {/* Floating geometric elements */}
        <div 
          className="absolute top-1/4 left-[10%] w-px h-48 bg-divider opacity-20 float"
          style={{ animationDelay: '0s' }}
        />
        <div 
          className="absolute top-1/3 right-[15%] w-px h-32 bg-divider opacity-15 float"
          style={{ animationDelay: '1s' }}
        />
        <div 
          className="absolute bottom-1/4 left-[20%] w-32 h-px bg-divider opacity-15 float"
          style={{ animationDelay: '2s' }}
        />
        <div 
          className="absolute bottom-1/3 right-[25%] w-24 h-px bg-divider opacity-10 float"
          style={{ animationDelay: '3s' }}
        />
        
        {/* Subtle circles */}
        <div 
          className="absolute top-1/2 left-1/4 w-64 h-64 rounded-full border border-divider/10 float"
          style={{ animationDelay: '0.5s' }}
        />
        <div 
          className="absolute top-1/3 right-1/4 w-48 h-48 rounded-full border border-divider/5 float"
          style={{ animationDelay: '1.5s' }}
        />
      </div>

      <div 
        className="text-center max-w-4xl mx-auto relative z-10"
        style={{
          opacity: 1 - scrollProgress * 0.9,
          transform: `translateY(${scrollProgress * 60}px) scale(${1 - scrollProgress * 0.05})`
        }}
      >
        {/* Decorative element */}
        <div 
          className={`w-px h-20 bg-divider mx-auto mb-12 transition-all duration-1000 ${
            isVisible ? "opacity-30 scale-y-100" : "opacity-0 scale-y-0"
          }`}
          style={{ transformOrigin: "top", transitionDelay: "200ms" }}
        />

        {/* Caption */}
        <div className="overflow-hidden mb-8">
          <p 
            className={`caption transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            Portfolio & Archive
          </p>
        </div>

        {/* Name - animated reveal */}
        <div className="overflow-hidden">
          <h1 
            className={`font-serif text-5xl md:text-7xl lg:text-[6rem] font-light tracking-tight transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
            style={{ transitionDelay: "600ms" }}
          >
            Daniella Anne
          </h1>
        </div>
        
        <div className="overflow-hidden mt-2">
          <p
            className={`font-serif text-4xl md:text-6xl lg:text-7xl italic transition-all duration-1000 text-display ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
            style={{ transitionDelay: "800ms" }}
          >
            Andebor
          </p>
        </div>

        {/* Descriptor */}
        <p 
          className={`font-sans text-lg md:text-xl text-body font-light max-w-lg mx-auto leading-relaxed mt-10 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: "1000ms" }}
        >
          A curated digital record of academic growth, professional experience, and creative endeavor.
        </p>

        {/* Animated divider */}
        <div 
          className={`w-16 h-px bg-divider mx-auto my-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
          style={{ transitionDelay: "1200ms" }}
        />

        {/* Scroll indicator */}
        <div 
          className={`transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
          style={{ transitionDelay: "1400ms" }}
        >
          <p className="caption mb-6">Scroll to explore</p>
          <div className="scroll-indicator" />
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
