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

// Import Cebu images
import cebu1 from "@/assets/cebu/1cc9f8df-0fa0-4fde-b72d-bc72387b85e9.jpg";
import cebu2 from "@/assets/cebu/2b116ba1-f969-4c9e-8c8f-123bd2576919.jpg";
import cebu3 from "@/assets/cebu/2c0a4047-d35a-4644-9049-acd1a74fdf98.jpg";
import cebu4 from "@/assets/cebu/3a5f6943-b8e5-420c-b918-16e931214133.jpg";
import cebu5 from "@/assets/cebu/4b59e8e7-4aff-4937-97e3-a40b39290c5a.jpg";
import cebu6 from "@/assets/cebu/57f97689-990e-4fed-b8a2-9332c435c868.jpg";
import cebu7 from "@/assets/cebu/227bc298-a174-458f-9f2e-c925b8ac2c23.jpg";
import cebu8 from "@/assets/cebu/19763256-c6e4-4c36-bd22-684672c28431.jpg";
import cebu9 from "@/assets/cebu/a5aafd23-d1f8-49cd-99f4-088f95b78589.jpg";
import cebu10 from "@/assets/cebu/a0601369-7606-4bf5-ae57-7e561873ead1.jpg";
import cebu11 from "@/assets/cebu/cc461671-2e35-4453-b21d-ccc9170b88eb.jpg";
import cebu12 from "@/assets/cebu/cdda62a0-611c-47bd-bdf7-e694bae13a84.jpg";
import cebu13 from "@/assets/cebu/dae7f90e-bb53-4a3d-b80c-159a26bf75f9.jpg";

// Import Bohol images
import bohol1 from "@/assets/bohol/1bdbce8e-fdfc-4f4b-b419-15a05c3f50ff.jpg";
import bohol2 from "@/assets/bohol/4fe7c1c5-f680-4c55-ab71-fdbc253885e4.jpg";
import bohol3 from "@/assets/bohol/05a9a2ea-93c1-4e79-b04d-6c3d78188f78.jpg";
import bohol4 from "@/assets/bohol/7e736674-ab31-4b34-8727-98561d1b6674.jpg";
import bohol5 from "@/assets/bohol/8ec81b50-5f6f-4135-a4f0-a146bad8c2ce.jpg";
import bohol6 from "@/assets/bohol/28b803dc-ceb7-4783-b2b7-3059e22c5138.jpg";
import bohol7 from "@/assets/bohol/30ee87f1-f041-4c62-96ed-2f180d381a8e.jpg";
import bohol8 from "@/assets/bohol/56a20298-16a9-471e-9e61-c683ca114175.jpg";
import bohol9 from "@/assets/bohol/93f55e7f-cd11-4701-9a79-45c39304df3e.jpg";
import bohol10 from "@/assets/bohol/806ab79d-36ba-4b29-84f2-b23fd1ed945a.jpg";
import bohol11 from "@/assets/bohol/5909a882-c9fe-4259-9150-2008ccca2e6d.jpg";
import bohol12 from "@/assets/bohol/998250fe-1d5f-4b9c-be7e-d91aed3e99cd.jpg";
import bohol13 from "@/assets/bohol/ad2bf206-930c-42e6-8769-9846cc4abc31.jpg";
import bohol14 from "@/assets/bohol/b71d8d49-3424-4eed-a674-c072935ce295.jpg";
import bohol15 from "@/assets/bohol/bb29ccde-19c3-4b8b-8986-634ac0f7ecc6.jpg";
import bohol16 from "@/assets/bohol/d7025a2e-0bd9-4be4-ba4b-a2811110f99b.jpg";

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
    companies: ["WORLDTECH INFORMATION SOLUTIONS", "RIVAN IT CEBU", "CODECHUM", "MATA TECHNOLOGIES INC"],
    description: "Exploring the tech hub of the Visayas, visiting leading technology companies and experiencing the vibrant innovation ecosystem.",
    images: [
      { id: 1, src: cebu1, caption: "Cebu" },
      { id: 2, src: cebu2, caption: "Cebu" },
      { id: 3, src: cebu3, caption: "Cebu" },
      { id: 4, src: cebu4, caption: "Cebu" },
      { id: 5, src: cebu5, caption: "Cebu" },
      { id: 6, src: cebu6, caption: "Cebu" },
      { id: 7, src: cebu7, caption: "Cebu" },
      { id: 8, src: cebu8, caption: "Cebu" },
      { id: 9, src: cebu9, caption: "Cebu" },
      { id: 10, src: cebu10, caption: "Cebu" },
      { id: 11, src: cebu11, caption: "Cebu" },
      { id: 12, src: cebu12, caption: "Cebu" },
      { id: 13, src: cebu13, caption: "Cebu" },
    ],
  },
  {
    id: "bohol",
    name: "Bohol",
    days: "Day 3 – Day 4",
    companies: ["T.A.R.S.I.E.R. 117"],
    description: "Discovering the emerging tech scene and sustainable tourism initiatives in the island province.",
    images: [
      { id: 1, src: bohol1, caption: "Bohol" },
      { id: 2, src: bohol2, caption: "Bohol" },
      { id: 3, src: bohol3, caption: "Bohol" },
      { id: 4, src: bohol4, caption: "Bohol" },
      { id: 5, src: bohol5, caption: "Bohol" },
      { id: 6, src: bohol6, caption: "Bohol" },
      { id: 7, src: bohol7, caption: "Bohol" },
      { id: 8, src: bohol8, caption: "Bohol" },
      { id: 9, src: bohol9, caption: "Bohol" },
      { id: 10, src: bohol10, caption: "Bohol" },
      { id: 11, src: bohol11, caption: "Bohol" },
      { id: 12, src: bohol12, caption: "Bohol" },
      { id: 13, src: bohol13, caption: "Bohol" },
      { id: 14, src: bohol14, caption: "Bohol" },
      { id: 15, src: bohol15, caption: "Bohol" },
      { id: 16, src: bohol16, caption: "Bohol" },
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
