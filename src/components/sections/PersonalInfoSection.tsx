import { useState, useRef, useEffect } from "react";
import profileImage from "@/assets/cebu/19763256-c6e4-4c36-bd22-684672c28431.jpg";

const PersonalInfoSection = () => {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });
  const cardRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const rotateY = ((e.clientX - centerX) / (rect.width / 2)) * 20;
    const rotateX = ((centerY - e.clientY) / (rect.height / 2)) * 20;
    
    const glareX = ((e.clientX - rect.left) / rect.width) * 100;
    const glareY = ((e.clientY - rect.top) / rect.height) * 100;
    
    setRotation({ x: rotateX, y: rotateY });
    setGlarePosition({ x: glareX, y: glareY });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setRotation({ x: 0, y: 0 });
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-plate bg-elevated relative"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div 
          className={`absolute top-1/4 -left-20 w-40 h-40 rounded-full border border-divider/10 transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        />
        <div 
          className={`absolute bottom-1/4 -right-20 w-60 h-60 rounded-full border border-divider/5 transition-all duration-1000 delay-300 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        />
      </div>

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Profile Card - Left */}
          <div
            className={`flex justify-center lg:justify-end transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-20"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <div
              ref={cardRef}
              className="relative w-72 h-[420px] cursor-pointer group"
              style={{ perspective: "1500px" }}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
            >
              <div
                className="relative w-full h-full transition-all duration-300 ease-out"
                style={{
                  transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) ${
                    isHovered ? "scale(1.02)" : "scale(1)"
                  }`,
                  transformStyle: "preserve-3d",
                }}
              >
                {/* Card shadow */}
                <div
                  className="absolute inset-0 transition-all duration-300"
                  style={{
                    background: "hsl(var(--foreground) / 0.1)",
                    transform: `translateZ(-40px) translateX(${rotation.y * 0.5}px) translateY(${-rotation.x * 0.5}px)`,
                    filter: "blur(30px)",
                    borderRadius: "4px",
                  }}
                />
                
                {/* Card */}
                <div
                  className="absolute inset-0 border border-border bg-card overflow-hidden"
                  style={{ transform: "translateZ(0)" }}
                >
                  {/* Profile image area */}
                  <div className="w-full h-3/4 bg-gradient-to-br from-muted to-accent flex items-center justify-center relative overflow-hidden">
                    {/* Animated background pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute inset-0" style={{
                        backgroundImage: `radial-gradient(circle at 30% 40%, hsl(var(--foreground)) 1px, transparent 1px)`,
                        backgroundSize: '24px 24px'
                      }} />
                    </div>
                    
                    <div className="w-full h-full flex items-center justify-center">
                      <img
                        src={profileImage}
                        alt="Daniella Anne"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                  </div>
                  
                  {/* Card info */}
                  <div className="p-6 text-center bg-card">
                    <h3 className="font-serif text-xl text-display mb-1">Daniella Anne</h3>
                    <p className="text-sm text-body">Student Intern</p>
                  </div>
                </div>
                
                {/* Glare effect */}
                <div
                  className="absolute inset-0 pointer-events-none transition-opacity duration-300 overflow-hidden"
                  style={{
                    background: `radial-gradient(circle at ${glarePosition.x}% ${glarePosition.y}%, hsl(var(--background) / 0.3) 0%, transparent 60%)`,
                    opacity: isHovered ? 1 : 0,
                    transform: "translateZ(1px)",
                  }}
                />
                
                {/* Edge highlights */}
                <div
                  className="absolute inset-0 pointer-events-none border border-white/10 transition-opacity duration-300"
                  style={{
                    opacity: isHovered ? 1 : 0,
                    transform: "translateZ(2px)",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Info - Right */}
          <div
            className={`text-center lg:text-left transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-20"
            }`}
            style={{ transitionDelay: "400ms" }}
          >
            <div className="overflow-hidden mb-4">
              <p 
                className={`caption transition-all duration-700 ${
                  isVisible ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: "600ms" }}
              >
                About
              </p>
            </div>
            
            <div className="overflow-hidden">
              <h2 
                className={`font-serif text-4xl md:text-5xl lg:text-6xl font-light transition-all duration-700 ${
                  isVisible ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: "700ms" }}
              >
                Daniella Anne
              </h2>
            </div>
            <div className="overflow-hidden">
              <p 
                className={`font-serif text-4xl md:text-5xl lg:text-6xl font-light italic text-display transition-all duration-700 ${
                  isVisible ? "translate-y-0" : "translate-y-full"
                }`}
                style={{ transitionDelay: "800ms" }}
              >
                Andebor
              </p>
            </div>
            
            <div 
              className={`w-16 h-px bg-divider my-10 mx-auto lg:mx-0 transition-all duration-700 ${
                isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
              }`}
              style={{ transitionDelay: "900ms", transformOrigin: "left" }}
            />
            
            <div 
              className={`space-y-4 text-body font-sans font-light transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "1000ms" }}
            >
              <p className="text-xl">BSIT, 3rd Year</p>
              <p className="text-xl">ADV 103</p>
              <p className="text-xl tracking-wider">Cebu • Bohol Trip</p>
            </div>
            
            <div 
              className={`mt-10 pt-8 border-t border-divider transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "1200ms" }}
            >
              <p className="text-sm text-caption leading-relaxed max-w-md lg:max-w-none">
                A documented journey through industry immersion, capturing moments of growth, 
                learning, and professional development across Cebu and Bohol.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PersonalInfoSection;
