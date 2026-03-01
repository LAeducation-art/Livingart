import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories } from "@/data/categories";

const Projects = () => {
  const navigate = useNavigate();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-16 md:py-24 bg-secondary" id="projects">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4 glitch-text">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground">Explore our creative journey</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 perspective-1000">
          {categories.map((category, index) => (
            <div
              key={category.slug}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              onTouchStart={() => setHoveredIndex(index)}
              onClick={() => navigate(`/category/${category.slug}`)}
              className="group relative overflow-hidden aspect-square border-2 border-foreground hover:border-accent active:border-accent transition-all duration-500 cursor-pointer glitch-hover touch-manipulation"
              style={{
                animationDelay: `${index * 0.1}s`,
                transform: hoveredIndex !== null && hoveredIndex !== index ? 'scale(0.95)' : 'scale(1)',
                filter: hoveredIndex !== null && hoveredIndex !== index ? 'grayscale(1) blur(2px)' : 'grayscale(0)',
              }}
            >
              {/* Image with black & red tone */}
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-110 group-hover:rotate-2 group-active:scale-110 group-active:rotate-2 transition-all duration-500"
                style={{
                  filter: "grayscale(1) contrast(1.2) brightness(0.7)",
                  mixBlendMode: "multiply",
                }}
                loading="lazy"
              />
              {/* Red tint overlay */}
              <div className="absolute inset-0 bg-accent/20 mix-blend-multiply pointer-events-none" />

              {/* Always-visible text overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/40 backdrop-blur-[1px]">
                <span className="text-[10px] md:text-xs font-display uppercase tracking-widest text-accent mb-1 md:mb-2">
                  {category.description}
                </span>
                <h3 className="font-display text-xl md:text-3xl font-bold px-2 text-center text-foreground drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] glitch-text">
                  {category.title}
                </h3>
              </div>

              {/* Ripple effect */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-2 border-accent rounded-full opacity-0 group-hover:animate-[ripple_1s_ease-out_infinite]"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
