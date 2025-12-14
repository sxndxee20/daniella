import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface JournalEntry {
  id: number;
  date: string;
  company: string;
  observation: string;
}

const journalEntries: JournalEntry[] = [
  {
    id: 1,
    date: "Nov 19, 2025",
    company: "Worldtech Information Solutions, Inc.",
    observation: "When we bus arrived in Worldtech, I noticed that their place was a little bit cramped and tight. When we went inside, I saw analog telephone and machines. I also perceived that the place wasn't suitable for having forty plus guests. However, the staffs were really accessible and we also engaged in their fairly good game. Overall, Worldtech is a small but terrific in terms of place but they are a huge company and has a lot of partners.",
  },
  {
    id: 2,
    date: "Nov 20, 2025",
    company: "Rivan IT Cebu",
    observation: "Their place was fresh and not crowded. I also noticed that they are very engaging and they teach students very well. They also explained certifications very well especially how important and connected it is in Information Technology.",
  },
  {
    id: 3,
    date: "Nov 20, 2025",
    company: "CodeChum",
    observation: "We went to CDU instead of their company but we still felt entertained and welcomed by Mr. Xavier. His brother is the creator of CodeChum and he decided to join to help other people. They talked about how CodeChum started as a thesis paper and his brother asked us to try their website.",
  },
  {
    id: 4,
    date: "Nov 22, 2025",
    company: "T.A.R.S.I.E.R. 117",
    observation: "Tagbilaran 911 was very accommodating and approachable. They were indeed on their jobs watching the city.",
  },
  {
    id: 5,
    date: "May 21, 2025",
    company: "Mata Technologies, Inc.",
    observation: "Their place was a bit small but its because their employees can actually work from home most of the time. Their staffs were kind and approachable.",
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
            Handwritten observations from the educational tour, documenting experiences and reflections from company visits.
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
              <div className="flex flex-col">
                {/* Entry info */}
                <div className="flex-1">
                  <p className="caption mb-3">{entry.date}</p>
                  <h3 className="font-serif text-xl md:text-2xl text-display mb-3 hover-line inline-block">
                    {entry.company}
                  </h3>
                  <p className="text-body font-sans font-light text-sm leading-relaxed line-clamp-4">
                    {entry.observation}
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
            <DialogTitle>{selectedEntry?.company}</DialogTitle>
          </VisuallyHidden>
          {selectedEntry && (
            <div className="p-10">
              <p className="caption mb-3">{selectedEntry.date}</p>
              <h3 className="font-serif text-3xl text-display mb-6">
                {selectedEntry.company}
              </h3>
              <div className="border-l-2 border-divider pl-6">
                <p className="text-body font-sans font-light leading-relaxed whitespace-pre-wrap">
                  {selectedEntry.observation}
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
