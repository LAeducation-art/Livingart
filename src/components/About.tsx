import { Paintbrush, Palette, SprayCan, Hammer } from "lucide-react";

const About = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" id="about">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-20 h-20 md:w-32 md:h-32 border-2 border-foreground/20 rounded-full"></div>
      <div className="absolute bottom-20 left-10 w-16 h-16 md:w-24 md:h-24 border-2 border-accent/30 rotate-45"></div>
      
      {/* Animated Paint Tools Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
        <Paintbrush className="absolute top-[15%] right-[8%] w-16 h-16 text-accent/30 animate-float" style={{ animationDelay: '1s' }} />
        <Palette className="absolute bottom-[25%] left-[12%] w-20 h-20 text-accent/20 animate-spin-slow" />
        <SprayCan className="absolute top-[50%] right-[20%] w-12 h-12 text-accent/25 animate-float" style={{ animationDelay: '2.5s' }} />
        <Hammer className="absolute bottom-[40%] right-[8%] w-14 h-14 text-accent/20 animate-spin-slow" style={{ animationDelay: '1.8s' }} />
      </div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="space-y-4 md:space-y-6 animate-fade-in">
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
                Art That <span className="text-accent">Lives</span> & <span className="text-accent">Breathes</span>
              </h2>
              <div className="w-12 md:w-16 h-1 bg-accent"></div>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                Livingart is where creativity meets nature. Our collective of passionate artists and sculptors draws inspiration from the organic world around us, transforming spaces with bold expressions of art and culture.
              </p>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed">
                We believe art should be accessible, impactful, and deeply connected to the world we inhabit. Every piece tells a story of nature, culture, and human experience.
              </p>
            </div>

            <div className="relative">
              <div className="aspect-square border-4 border-foreground overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&q=80" 
                  alt="Art in progress"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative corner lines */}
              <div className="absolute -top-2 -left-2 md:-top-4 md:-left-4 w-8 h-8 md:w-12 md:h-12 border-l-4 border-t-4 border-accent"></div>
              <div className="absolute -bottom-2 -right-2 md:-bottom-4 md:-right-4 w-8 h-8 md:w-12 md:h-12 border-r-4 border-b-4 border-accent"></div>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-12 md:mt-20 pt-8 md:pt-12 border-t-2 border-foreground">
            <div className="text-center">
              <div className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-2">100+</div>
              <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Projects</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-2">50+</div>
              <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Artists</div>
            </div>
            <div className="text-center">
              <div className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-accent mb-2">15+</div>
              <div className="text-xs md:text-sm text-muted-foreground uppercase tracking-wide">Years</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
