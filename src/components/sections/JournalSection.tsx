import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface JournalEntry {
  id: number;
  day: string;
  title: string;
  date: string;
  preview: string;
  image: string;
}

const journalEntries: JournalEntry[] = [
  {
    id: 1,
    day: "Day 1",
    title: "Beginning",
    date: "Date",
    preview: "Initial observations and first day documentation of the internship experience.",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&q=80",
  },
  {
    id: 2,
    day: "Day 2",
    title: "Learning",
    date: "Date",
    preview: "Continued learning and adaptation to the professional environment.",
    image: "https://images.unsplash.com/photo-1517842645767-c639042777db?w=800&q=80",
  },
  {
    id: 3,
    day: "Day 3",
    title: "Progress",
    date: "Date",
    preview: "Documentation of skills development and project contributions.",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80",
  },
  {
    id: 4,
    day: "Day 4",
    title: "Conclusion",
    date: "Date",
    preview: "Final reflections and synthesis of the internship experience.",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&q=80",
  },
];

const JournalSection = () => {
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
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
    <section ref={sectionRef} id="journal" className="section-plate py-32">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-20">
          <div className="overflow-hidden mb-4">
            <p 
              className={`caption transition-all duration-700 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              Documentation
            </p>
          </div>
          
          <div className="overflow-hidden">
            <h2 
              className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light transition-all duration-1000 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              Journal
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
            Scanned pages from the internship journal, preserving the handwritten record of daily experiences and reflections.
          </p>
        </div>

        {/* Journal entries grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {journalEntries.map((entry, index) => (
            <div
              key={entry.id}
              className={`document-card cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              } ${hoveredId && hoveredId !== entry.id ? "opacity-40 scale-[0.98]" : ""}`}
              style={{ transitionDelay: `${400 + index * 100}ms` }}
              onClick={() => setSelectedEntry(entry)}
              onMouseEnter={() => setHoveredId(entry.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              <div className="flex gap-6">
                {/* Journal page preview */}
                <div className="w-28 h-36 bg-muted flex-shrink-0 overflow-hidden image-shine">
                  <img
                    src={entry.image}
                    alt={`Journal ${entry.day}`}
                    className="w-full h-full object-cover transition-all duration-700 grayscale-[20%] group-hover:grayscale-0"
                    loading="lazy"
                  />
                </div>

                {/* Entry info */}
                <div className="flex-1">
                  <p className="caption mb-3">{entry.day}</p>
                  <h3 className="font-serif text-xl md:text-2xl text-display mb-3 hover-line inline-block">
                    {entry.title}
                  </h3>
                  <p className="text-body font-sans font-light text-sm leading-relaxed">
                    {entry.preview}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Journal viewer dialog */}
      <Dialog open={!!selectedEntry} onOpenChange={() => setSelectedEntry(null)}>
        <DialogContent className="max-w-3xl bg-background border-border p-0 overflow-hidden animate-scale-in">
          <VisuallyHidden>
            <DialogTitle>{selectedEntry?.title}</DialogTitle>
          </VisuallyHidden>
          {selectedEntry && (
            <div>
              <img
                src={selectedEntry.image}
                alt={`Journal ${selectedEntry.day}`}
                className="w-full h-auto"
              />
              <div className="p-10">
                <p className="caption mb-3">{selectedEntry.day}</p>
                <h3 className="font-serif text-3xl text-display mb-4">
                  {selectedEntry.title}
                </h3>
                <p className="text-body font-sans font-light leading-relaxed">
                  {selectedEntry.preview}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default JournalSection;
