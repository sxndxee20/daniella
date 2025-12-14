import { useState, useEffect } from "react";

interface WelcomeScreenProps {
  onComplete: () => void;
}

const WelcomeScreen = ({ onComplete }: WelcomeScreenProps) => {
  const [phase, setPhase] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 300),
      setTimeout(() => setPhase(2), 800),
      setTimeout(() => setPhase(3), 1400),
      setTimeout(() => setPhase(4), 2000),
      setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 1200);
      }, 3500),
    ];

    return () => timers.forEach(clearTimeout);
  }, [onComplete]);

  const handleSkip = () => {
    setIsExiting(true);
    setTimeout(onComplete, 1000);
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-background cursor-pointer transition-all duration-1000 ${
        isExiting ? "opacity-0 scale-105" : "opacity-100 scale-100"
      }`}
      onClick={handleSkip}
    >
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Animated lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
        {/* Vertical center line */}
        <line
          x1="50%"
          y1="0"
          x2="50%"
          y2="100%"
          stroke="hsl(var(--divider))"
          strokeWidth="1"
          className={`transition-all duration-1000 ${phase >= 1 ? "opacity-30" : "opacity-0"}`}
          style={{
            strokeDasharray: "1000",
            strokeDashoffset: phase >= 1 ? 0 : 1000,
            transition: "stroke-dashoffset 1.5s ease-out, opacity 0.5s"
          }}
        />
        {/* Horizontal center line */}
        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="hsl(var(--divider))"
          strokeWidth="1"
          className={`transition-all duration-1000 ${phase >= 2 ? "opacity-20" : "opacity-0"}`}
          style={{
            strokeDasharray: "2000",
            strokeDashoffset: phase >= 2 ? 0 : 2000,
            transition: "stroke-dashoffset 1.5s ease-out 0.3s, opacity 0.5s 0.3s"
          }}
        />
      </svg>

      {/* Corner accents */}
      <div className={`absolute top-12 left-12 transition-all duration-700 ${phase >= 2 ? "opacity-100" : "opacity-0 -translate-x-4 -translate-y-4"}`}>
        <div className="w-16 h-px bg-divider mb-4" />
        <div className="h-16 w-px bg-divider" />
      </div>
      <div className={`absolute top-12 right-12 transition-all duration-700 delay-100 ${phase >= 2 ? "opacity-100" : "opacity-0 translate-x-4 -translate-y-4"}`}>
        <div className="w-16 h-px bg-divider mb-4 ml-auto" />
        <div className="h-16 w-px bg-divider ml-auto" />
      </div>
      <div className={`absolute bottom-12 left-12 transition-all duration-700 delay-200 ${phase >= 2 ? "opacity-100" : "opacity-0 -translate-x-4 translate-y-4"}`}>
        <div className="h-16 w-px bg-divider mb-4" />
        <div className="w-16 h-px bg-divider" />
      </div>
      <div className={`absolute bottom-12 right-12 transition-all duration-700 delay-300 ${phase >= 2 ? "opacity-100" : "opacity-0 translate-x-4 translate-y-4"}`}>
        <div className="h-16 w-px bg-divider mb-4 ml-auto" />
        <div className="w-16 h-px bg-divider ml-auto" />
      </div>

      {/* Center content */}
      <div className="text-center relative z-10">
        {/* Welcome caption */}
        <div className="overflow-hidden mb-8">
          <p 
            className={`caption transition-all duration-700 ${
              phase >= 1 ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            Welcome
          </p>
        </div>
        
        {/* Name - First part */}
        <div className="overflow-hidden">
          <h1 
            className={`font-serif text-5xl md:text-7xl lg:text-8xl font-light tracking-tight transition-all duration-1000 ${
              phase >= 2 ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            Educational Tour 2025
          </h1>
        </div>
        
        {/* Name - Second part */}
        <div className="overflow-hidden mt-2">
          <p
            className={`font-serif text-4xl md:text-6xl lg:text-7xl italic transition-all duration-1000 delay-200 ${
              phase >= 3 ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
          >
            Cebu & Bohol
          </p>
        </div>

        {/* Decorative line */}
        <div 
          className={`w-px h-12 bg-divider mx-auto mt-12 transition-all duration-1000 ${
            phase >= 3 ? "opacity-30 scale-y-100" : "opacity-0 scale-y-0"
          }`}
          style={{ transformOrigin: "top" }}
        />

        {/* Continue text */}
        <p
          className={`caption mt-8 transition-all duration-700 ${
            phase >= 4 ? "opacity-100" : "opacity-0"
          }`}
        >
          Click anywhere to continue
        </p>
      </div>

      {/* Loading bar */}
      <div className="absolute bottom-0 left-0 right-0 h-px overflow-hidden">
        <div 
          className="h-full bg-foreground/20 transition-transform duration-[3500ms] ease-out origin-left"
          style={{ transform: `scaleX(${isExiting ? 1 : phase / 4})` }}
        />
      </div>
    </div>
  );
};

export default WelcomeScreen;
