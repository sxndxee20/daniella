import { useState, useEffect, useRef, useCallback } from "react";

interface ParallaxProviderProps {
  children: React.ReactNode;
}

const ParallaxProvider = ({ children }: ParallaxProviderProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    
    const scrollY = window.scrollY;
    const parallaxElements = containerRef.current.querySelectorAll('[data-parallax]');
    
    parallaxElements.forEach((element) => {
      const el = element as HTMLElement;
      const speed = parseFloat(el.dataset.parallax || '0.5');
      const rect = el.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const windowCenterY = window.innerHeight / 2;
      const distanceFromCenter = centerY - windowCenterY;
      
      const translateY = distanceFromCenter * speed * 0.1;
      el.style.transform = `translateY(${translateY}px)`;
    });
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div ref={containerRef}>
      {children}
    </div>
  );
};

export default ParallaxProvider;
