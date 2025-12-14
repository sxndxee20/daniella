import { useState, useRef, useEffect } from "react";

interface Company {
  id: number;
  name: string;
  role: string;
  period: string;
  description: string;
}

const companies: Company[] = [
  {
    id: 1,
    name: "Company Name",
    role: "Intern Position",
    period: "2024",
    description: "Brief description of the role and key responsibilities undertaken during the internship period.",
  },
  {
    id: 2,
    name: "Organization",
    role: "Trainee",
    period: "2024",
    description: "Overview of the learning experience and professional skills developed through hands-on work.",
  },
];

const CompaniesSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredId, setHoveredId] = useState<number | null>(null);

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
    <section ref={sectionRef} id="companies" className="section-plate py-32">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="overflow-hidden mb-4">
            <p 
              className={`caption transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              Professional Experience
            </p>
          </div>
          
          <div className="overflow-hidden">
            <h2 
              className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light transition-all duration-1000 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              Companies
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
            Organizations that have contributed to professional development and practical learning.
          </p>
        </div>

        {/* Companies list */}
        <div className="space-y-6">
          {companies.map((company, index) => (
            <div
              key={company.id}
              className={`document-card transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              } ${hoveredId && hoveredId !== company.id ? "opacity-50" : ""}`}
              style={{ transitionDelay: `${400 + index * 150}ms` }}
              onMouseEnter={() => setHoveredId(company.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl text-display mb-2 hover-line inline-block">
                    {company.name}
                  </h3>
                  <p className="caption">{company.role}</p>
                </div>
                <p className="caption md:pt-2">{company.period}</p>
              </div>
              <p className="text-body font-sans font-light leading-relaxed">
                {company.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CompaniesSection;
