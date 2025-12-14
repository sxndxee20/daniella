import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface Certificate {
  id: number;
  title: string;
  issuer: string;
  date: string;
  image: string;
}

const certificates: Certificate[] = [
  {
    id: 1,
    title: "Certificate of Completion",
    issuer: "Institution Name",
    date: "2024",
    image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=800&q=80",
  },
  {
    id: 2,
    title: "Professional Training",
    issuer: "Organization",
    date: "2024",
    image: "https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?w=800&q=80",
  },
  {
    id: 3,
    title: "Academic Achievement",
    issuer: "University",
    date: "2024",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
  },
];

const CertificatesSection = () => {
  const [selectedCert, setSelectedCert] = useState<Certificate | null>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="certificates" className="section-plate bg-elevated py-32">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="overflow-hidden mb-4">
            <p 
              className={`caption transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              Achievements
            </p>
          </div>
          
          <div className="overflow-hidden">
            <h2 
              className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light transition-all duration-1000 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              Certificates
            </h2>
          </div>
          
          <div 
            className={`w-16 h-px bg-divider mx-auto my-10 transition-all duration-700 ${
              isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          />
          
          <p 
            className={`text-body max-w-xl mx-auto font-sans font-light transition-all duration-700 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            Formal recognition of academic accomplishments and professional development milestones.
          </p>
        </div>

        {/* Certificates grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certificates.map((cert, index) => (
            <div
              key={cert.id}
              className={`document-card cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              } ${hoveredId && hoveredId !== cert.id ? "opacity-40 scale-[0.98]" : ""}`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
              onClick={() => setSelectedCert(cert)}
              onMouseEnter={() => setHoveredId(cert.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Certificate thumbnail */}
              <div className="aspect-[4/3] bg-muted mb-6 overflow-hidden image-shine">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-all duration-700 grayscale-[20%] hover:grayscale-0 hover:scale-105"
                  loading="lazy"
                />
              </div>

              {/* Certificate info */}
              <h3 className="font-serif text-xl text-display mb-3 hover-line inline-block">
                {cert.title}
              </h3>
              <p className="caption mb-1">{cert.issuer}</p>
              <p className="caption">{cert.date}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate viewer dialog */}
      <Dialog open={!!selectedCert} onOpenChange={() => setSelectedCert(null)}>
        <DialogContent className="max-w-4xl bg-background border-border p-0 overflow-hidden animate-scale-in">
          <VisuallyHidden>
            <DialogTitle>{selectedCert?.title}</DialogTitle>
          </VisuallyHidden>
          {selectedCert && (
            <div>
              <img
                src={selectedCert.image}
                alt={selectedCert.title}
                className="w-full h-auto"
              />
              <div className="p-10 text-center">
                <h3 className="font-serif text-3xl text-display mb-3">
                  {selectedCert.title}
                </h3>
                <p className="caption mb-1">{selectedCert.issuer}</p>
                <p className="caption">{selectedCert.date}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default CertificatesSection;
