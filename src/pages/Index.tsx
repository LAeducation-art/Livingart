import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";
import PaintEffect from "@/components/PaintEffect";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-display">
      <PaintEffect />
      <Navigation />
      <Hero />
      <Services />
      <Projects />
      <About />
      <Contact />
      <footer className="bg-background border-t border-border py-6 text-center">
        <p className="text-sm text-muted-foreground">© 2024 LIVINGART ™. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Index;
