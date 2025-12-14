import { useState, useRef, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ArchiveImage {
  id: number;
  src: string;
  caption?: string;
}

interface LocationData {
  id: string;
  name: string;
  days: string;
  companies: string[];
  description: string;
  images: ArchiveImage[];
}

const locations: LocationData[] = [
  {
    id: "cebu",
    name: "Cebu",
    days: "Day 1 – Day 2",
    companies: ["Accenture", "Lexmark", "IBM Philippines"],
    description: "Exploring the tech hub of the Visayas, visiting leading multinational companies and experiencing the vibrant innovation ecosystem.",
    images: [
      { id: 1, src: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80", caption: "Office Tour" },
      { id: 2, src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80", caption: "Team Meeting" },
      { id: 3, src: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80", caption: "Workshop Session" },
      { id: 4, src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=800&q=80", caption: "Networking" },
      { id: 5, src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80", caption: "Collaboration" },
    ],
  },
  {
    id: "bohol",
    name: "Bohol",
    days: "Day 3 – Day 4",
    companies: ["Bohol IT Park", "Provincial Tourism Office"],
    description: "Discovering the emerging tech scene and sustainable tourism initiatives in the island province.",
    images: [
      { id: 1, src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=800&q=80", caption: "Documentation" },
      { id: 2, src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80", caption: "Site Visit" },
      { id: 3, src: "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=800&q=80", caption: "Presentation" },
      { id: 4, src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&q=80", caption: "Discussion" },
    ],
  },
];

const LocationCard = ({ location, index }: { location: LocationData; index: number }) => {
  const [selectedImage, setSelectedImage] = useState<ArchiveImage | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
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

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={cardRef}
      className="mb-32 last:mb-0"
    >
      {/* Location header */}
      <div className="mb-16 text-center">
        <div className="overflow-hidden mb-4">
          <p 
            className={`caption transition-all duration-700 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {location.days}
          </p>
        </div>
        
        <div className="overflow-hidden">
          <h3 
            className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light text-display transition-all duration-1000 ${
              isVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            }`}
            style={{ transitionDelay: `${100 + index * 100}ms` }}
          >
            {location.name}
          </h3>
        </div>
        
        <div 
          className={`w-16 h-px bg-divider mx-auto my-10 transition-all duration-700 ${
            isVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
          }`}
          style={{ transitionDelay: `${200 + index * 100}ms` }}
        />
        
        <p 
          className={`text-body max-w-2xl mx-auto font-sans font-light transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
          style={{ transitionDelay: `${300 + index * 100}ms` }}
        >
          {location.description}
        </p>
      </div>

      {/* Companies */}
      <div 
        className={`flex flex-wrap justify-center gap-4 mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
        style={{ transitionDelay: `${400 + index * 100}ms` }}
      >
        {location.companies.map((company, i) => (
          <span
            key={i}
            className="px-5 py-2.5 border border-border text-sm tracking-wider text-caption hover:border-foreground/30 hover:text-body transition-all duration-500"
          >
            {company}
          </span>
        ))}
      </div>

      {/* Image Carousel */}
      <div 
        className={`relative px-4 md:px-12 transition-all duration-1000 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
        style={{ transitionDelay: `${500 + index * 100}ms` }}
      >
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4 md:-ml-6">
            {location.images.map((image, imgIndex) => (
              <CarouselItem
                key={image.id}
                className="pl-4 md:pl-6 basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <div
                  className="archive-card image-shine"
                  onClick={() => setSelectedImage(image)}
                  style={{ 
                    animationDelay: `${imgIndex * 100}ms`,
                  }}
                >
                  <img
                    src={image.src}
                    alt={image.caption || `${location.name} image`}
                    loading="lazy"
                  />
                  <div className="archive-label">
                    <p className="font-serif text-lg text-display">
                      {image.caption}
                    </p>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-0 bg-background/90 border-border hover:bg-background hover:scale-110 transition-all duration-300">
            <ChevronLeft className="h-4 w-4" />
          </CarouselPrevious>
          <CarouselNext className="right-0 bg-background/90 border-border hover:bg-background hover:scale-110 transition-all duration-300">
            <ChevronRight className="h-4 w-4" />
          </CarouselNext>
        </Carousel>
      </div>

      {/* Image viewer dialog */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-5xl bg-background border-border p-0 overflow-hidden animate-scale-in">
          <VisuallyHidden>
            <DialogTitle>{selectedImage?.caption}</DialogTitle>
          </VisuallyHidden>
          {selectedImage && (
            <div>
              <img
                src={selectedImage.src}
                alt={selectedImage.caption || "Archive image"}
                className="w-full h-auto"
              />
              {selectedImage.caption && (
                <div className="p-8 text-center">
                  <p className="font-serif text-2xl text-display">
                    {selectedImage.caption}
                  </p>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

const ArchiveSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isHeaderVisible, setIsHeaderVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsHeaderVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} id="archive" className="section-plate py-32">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center mb-32">
          <div className="overflow-hidden mb-4">
            <p 
              className={`caption transition-all duration-700 ${
                isHeaderVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
            >
              Visual Record
            </p>
          </div>
          
          <div className="overflow-hidden">
            <h2 
              className={`font-serif text-5xl md:text-6xl lg:text-7xl font-light transition-all duration-1000 ${
                isHeaderVisible ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
              }`}
              style={{ transitionDelay: "100ms" }}
            >
              Archive
            </h2>
          </div>
          
          <div 
            className={`w-16 h-px bg-divider mx-auto my-10 transition-all duration-700 ${
              isHeaderVisible ? "opacity-100 scale-x-100" : "opacity-0 scale-x-0"
            }`}
            style={{ transitionDelay: "200ms" }}
          />
          
          <p 
            className={`text-body max-w-xl mx-auto font-sans font-light transition-all duration-700 ${
              isHeaderVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            A curated collection documenting the internship experience across
            Cebu and Bohol, captured through visual moments and quiet observations.
          </p>
        </div>

        {/* Location sections */}
        {locations.map((location, index) => (
          <LocationCard key={location.id} location={location} index={index} />
        ))}
      </div>
    </section>
  );
};

export default ArchiveSection;
