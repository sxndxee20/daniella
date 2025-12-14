import { useRef, useEffect, useState } from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const footerRef = useRef<HTMLElement>(null);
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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer ref={footerRef} className="py-24 px-6 md:px-12 lg:px-24 border-t border-divider">
      <div className="max-w-7xl mx-auto">
        <div 
          className={`flex flex-col md:flex-row items-center justify-between gap-12 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Logo/Name */}
          <div className="text-center md:text-left">
            <h3 className="font-serif text-3xl text-display mb-3">
              Daniella Anne Andebor
            </h3>
            <p className="caption">Portfolio & Internship Archive</p>
          </div>

          {/* Quick links */}
          <nav 
            className={`flex flex-wrap justify-center gap-8 transition-all duration-1000 ${
              isVisible ? "opacity-100" : "opacity-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          >
            <a href="#home" onClick={(e) => handleNavClick(e, "#home")} className="nav-link">Home</a>
            <a href="#archive" onClick={(e) => handleNavClick(e, "#archive")} className="nav-link">Archive</a>
            <a href="#companies" onClick={(e) => handleNavClick(e, "#companies")} className="nav-link">Companies</a>
            <a href="#certificates" onClick={(e) => handleNavClick(e, "#certificates")} className="nav-link">Certificates</a>
            <a href="#journal" onClick={(e) => handleNavClick(e, "#journal")} className="nav-link">Journal</a>
          </nav>
        </div>

        <div 
          className={`w-16 h-px bg-divider mx-auto my-16 transition-all duration-700 ${
            isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
          style={{ transitionDelay: "400ms" }}
        />

        {/* Copyright */}
        <div 
          className={`text-center transition-all duration-700 ${
            isVisible ? "opacity-100" : "opacity-0"
          }`}
          style={{ transitionDelay: "600ms" }}
        >
          <p className="caption">
            © {currentYear} Daniella Anne Andebor. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
