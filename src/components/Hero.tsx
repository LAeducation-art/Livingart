import MagneticButton from "@/components/MagneticButton";
import { ArrowRight, Paintbrush, PaintBucket, Pipette, SprayCan, Construction } from "lucide-react";
import logoImage from "@/assets/logo_final.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20 pb-12 md:pt-0 md:pb-0">
      {/* Decorative line art pattern */}
      <div className="absolute inset-0 opacity-5 md:opacity-10">
        <svg className="w-full h-full" viewBox="0 0 1200 800" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 400 Q 300 100, 600 400 T 1100 400" stroke="currentColor" strokeWidth="3" className="animate-draw-line" strokeDasharray="1000" strokeDashoffset="1000"/>
          <circle cx="200" cy="200" r="50" stroke="currentColor" strokeWidth="2" fill="none"/>
          <circle cx="1000" cy="600" r="80" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M400 100 L 450 150 L 400 200 L 350 150 Z" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M800 100 Q 850 150, 800 200" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </div>

      {/* Animated Paint Tools */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Paintbrush className="absolute top-20 left-[10%] w-12 h-12 md:w-16 md:h-16 text-accent/20 animate-float" style={{ animationDelay: '0s' }} />
        <PaintBucket className="absolute top-[30%] right-[15%] w-16 h-16 md:w-20 md:h-20 text-accent/15 animate-float" style={{ animationDelay: '1s' }} />
        <Pipette className="absolute bottom-[35%] left-[20%] w-10 h-10 md:w-14 md:h-14 text-accent/25 animate-spin-slow" />
        <SprayCan className="absolute bottom-[20%] right-[25%] w-14 h-14 md:w-18 md:h-18 text-accent/20 animate-float" style={{ animationDelay: '2s' }} />
        <Construction className="absolute top-[60%] right-[10%] w-10 h-10 md:w-12 md:h-12 text-accent/15 animate-spin-slow" style={{ animationDelay: '1.5s' }} />
        <PaintBucket className="absolute bottom-[50%] left-[5%] w-12 h-12 md:w-16 md:h-16 text-accent/10 animate-float" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-6 md:space-y-8 animate-fade-in">
            <div className="relative inline-block">
              <img 
                src={logoImage} 
                alt="LIVINGART" 
                className="w-full max-w-xs sm:max-w-md md:max-w-2xl mx-auto transition-all duration-300 hover:scale-110 hover:rotate-2 active:scale-110 active:rotate-2 cursor-pointer animate-fade-in"
                style={{ filter: 'drop-shadow(0 0 20px rgba(255, 0, 0, 0))' }}
                onMouseEnter={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(255, 0, 0, 0.5))'}
                onMouseLeave={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(255, 0, 0, 0))'}
                onTouchStart={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(255, 0, 0, 0.5))'}
                onTouchEnd={(e) => e.currentTarget.style.filter = 'drop-shadow(0 0 20px rgba(255, 0, 0, 0))'}
              />
              <span className="absolute -top-2 -right-4 sm:-right-6 md:-right-10 text-sm sm:text-lg md:text-2xl font-extrabold text-accent select-none drop-shadow-sm">™</span>
            </div>
          
          <div className="mt-4 md:mt-6"></div>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed px-4">
            A blend of art, nature, and culture. Our collective of artists and sculptors takes inspiration from the beauty of the natural world.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 md:pt-8 px-4">
            <MagneticButton className="text-base md:text-lg group bg-primary hover:bg-primary/90 text-primary-foreground animate-pulse-glow w-full sm:w-auto">
              Explore Our Work
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>
            <MagneticButton variant="outline" className="text-base md:text-lg border-2 border-foreground hover:bg-foreground hover:text-background w-full sm:w-auto">
              Get In Touch
            </MagneticButton>
          </div>

          {/* Floating words - Shantell Martin style */}
          <div className="absolute top-20 left-10 font-display text-sm opacity-30 hidden lg:block">Create</div>
          <div className="absolute bottom-40 right-20 font-display text-sm opacity-30 hidden lg:block">Inspire</div>
          <div className="absolute top-1/3 right-10 font-display text-sm opacity-30 hidden lg:block">Transform</div>
          <div className="absolute bottom-1/3 left-20 font-display text-sm opacity-30 hidden lg:block">Nature</div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
