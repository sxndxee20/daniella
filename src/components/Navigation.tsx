import { useState, useEffect } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Archive", href: "#archive" },
  { label: "Companies", href: "#companies" },
  { label: "Certificates", href: "#certificates" },
  { label: "Journal", href: "#journal" },
];

const Navigation = () => {
  const [activeSection, setActiveSection] = useState("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Delay nav visibility for entrance animation
    const timer = setTimeout(() => setIsVisible(true), 500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = navItems.map((item) => item.href.slice(1));
      for (const section of sections.reverse()) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.getElementById(href.slice(1));
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-md border-b border-divider"
          : "bg-transparent"
      } ${isVisible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between h-20">
          {/* Logo/Name */}
          <a
            href="#home"
            onClick={(e) => handleClick(e, "#home")}
            className="font-serif text-xl tracking-wide text-display hover:opacity-70 transition-opacity duration-500"
          >
            D.A.A
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-10">
            {navItems.map((item, index) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleClick(e, item.href)}
                className={`nav-link transition-all duration-500 ${
                  activeSection === item.href.slice(1) ? "active" : ""
                }`}
                style={{ 
                  transitionDelay: `${index * 50}ms`,
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(-10px)"
                }}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 group" aria-label="Menu">
            <div className="w-6 h-px bg-foreground mb-1.5 transition-all duration-300 group-hover:w-4"></div>
            <div className="w-6 h-px bg-foreground transition-all duration-300 group-hover:w-5"></div>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
