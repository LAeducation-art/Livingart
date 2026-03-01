import { Card, CardContent } from "@/components/ui/card";
import TiltCard from "@/components/TiltCard";
import { PaintBucket, Brush, SprayCan, Hammer } from "lucide-react";

const services = [
  {
    title: "Wall Art / Graffiti",
    description: "Bold murals and street art that transform spaces with vibrant storytelling and cultural expression.",
    image: "https://images.unsplash.com/photo-1569163139394-de4798aa62b6?w=800&q=80"
  },
  {
    title: "Portraits",
    description: "Capturing the essence of individuals through detailed and expressive portrait work.",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800&q=80"
  },
  {
    title: "Plein Air",
    description: "Outdoor painting that captures the beauty and energy of natural landscapes in real-time.",
    image: "https://images.unsplash.com/photo-1579783928621-7a13d66a62d1?w=800&q=80"
  }
];

const Services = () => {
  return (
    <section className="py-16 md:py-24 bg-background relative overflow-hidden" id="services">
      {/* Animated Paint Tools Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-30">
        <PaintBucket className="absolute top-[10%] left-[5%] w-14 h-14 text-accent/20 animate-float" style={{ animationDelay: '0.5s' }} />
        <Brush className="absolute bottom-[30%] right-[10%] w-16 h-16 text-accent/15 animate-spin-slow" />
        <SprayCan className="absolute top-[45%] right-[5%] w-12 h-12 text-accent/25 animate-float" style={{ animationDelay: '1.5s' }} />
        <Hammer className="absolute bottom-[15%] left-[8%] w-14 h-14 text-accent/18 animate-float" style={{ animationDelay: '2s' }} />
      </div>
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12 md:mb-16 animate-fade-in">
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold mb-4">
            What We <span className="text-accent">Do</span>
          </h2>
          <div className="w-16 md:w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8 perspective-1000">
          {services.map((service, index) => (
            <TiltCard key={index}>
              <Card 
                className="group overflow-hidden border-2 border-foreground hover:border-accent active:border-accent transition-all duration-300 bg-background morph-hover touch-manipulation"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-0">
                  <div className="relative h-64 sm:h-72 md:h-80 overflow-hidden">
                    <img 
                      src={service.image} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-110 group-active:scale-110 transition-transform duration-500 color-shift"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-90"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6">
                      <h3 className="font-display text-xl md:text-2xl font-bold mb-2 glitch-text">{service.title}</h3>
                      <p className="text-xs md:text-sm text-muted-foreground">{service.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
