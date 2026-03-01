import MagneticButton from "@/components/MagneticButton";
import { Mail, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-16 md:py-24 bg-foreground text-background relative overflow-hidden" id="contact">
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 md:left-20 w-24 h-24 md:w-32 md:h-32 border-2 border-accent/30 rounded-full animate-spin-slow"></div>
      <div className="absolute bottom-20 right-10 md:right-20 w-32 h-32 md:w-40 md:h-40 border-2 border-accent/20 animate-float"></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-6 md:space-y-8">
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold animate-fade-in glitch-text">
            Let's Create <span className="text-accent glitch-text">Together</span>
          </h2>
          <p className="font-display text-2xl sm:text-3xl md:text-4xl font-bold tracking-wide">
            LIVINGART<span className="text-accent font-extrabold">™</span>
          </p>
          
          <p className="text-lg md:text-xl text-background/80 max-w-2xl mx-auto px-4">
            Have a project in mind? We'd love to hear from you and bring your vision to life.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4 md:pt-8 px-4">
            <MagneticButton 
              className="text-base md:text-lg bg-accent hover:bg-accent/90 text-background border-2 border-accent animate-pulse-glow w-full sm:w-auto"
            >
              <Mail className="mr-2 h-5 w-5" />
              Get In Touch
            </MagneticButton>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 md:gap-6 justify-center pt-8 md:pt-12">
            <a 
              href="#" 
              className="w-12 h-12 md:w-14 md:h-14 border-2 border-background/50 hover:border-accent active:border-accent flex items-center justify-center transition-all hover:scale-110 active:scale-110 touch-manipulation"
              aria-label="Instagram"
            >
              <Instagram className="h-5 w-5 md:h-6 md:w-6" />
            </a>
            <a 
              href="#" 
              className="w-12 h-12 md:w-14 md:h-14 border-2 border-background/50 hover:border-accent active:border-accent flex items-center justify-center transition-all hover:scale-110 active:scale-110 touch-manipulation"
              aria-label="Facebook"
            >
              <Facebook className="h-5 w-5 md:h-6 md:w-6" />
            </a>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="container mx-auto px-4 md:px-6 mt-16 md:mt-24 pt-8 md:pt-12 border-t border-background/20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs md:text-sm text-background/60">
          <p>© 2024 LIVINGART™. All rights reserved.</p>
          <p className="font-display">Art • Nature • Culture</p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
