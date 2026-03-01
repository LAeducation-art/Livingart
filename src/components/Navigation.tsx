import { useState, useEffect } from "react";
import MagneticButton from "@/components/MagneticButton";
import { Menu, X } from "lucide-react";
import logoImage from "@/assets/logo_final.png";

const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background border-b-2 border-foreground py-3 md:py-4" : "bg-transparent py-4 md:py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a 
            href="/" 
            className="flex items-center touch-manipulation"
            onMouseEnter={(e) => {
              const img = e.currentTarget.querySelector('img');
              if (img) img.style.filter = 'drop-shadow(0 0 10px rgba(255, 0, 0, 0.6))';
            }}
            onMouseLeave={(e) => {
              const img = e.currentTarget.querySelector('img');
              if (img) img.style.filter = 'drop-shadow(0 0 0px rgba(255, 0, 0, 0))';
            }}
            onTouchStart={(e) => {
              const img = e.currentTarget.querySelector('img');
              if (img) img.style.filter = 'drop-shadow(0 0 10px rgba(255, 0, 0, 0.6))';
            }}
            onTouchEnd={(e) => {
              const img = e.currentTarget.querySelector('img');
              if (img) img.style.filter = 'drop-shadow(0 0 0px rgba(255, 0, 0, 0))';
            }}
          >
            <div className="relative inline-flex items-center">
              <img 
                src={logoImage} 
                alt="LIVINGART" 
                className="h-7 sm:h-9 md:h-10 w-auto transition-all duration-300 hover:scale-105 active:scale-105"
                style={{ filter: 'drop-shadow(0 0 0px rgba(255, 0, 0, 0))' }}
              />
              <span className="absolute -top-1 -right-3 text-[8px] sm:text-[10px] md:text-xs font-bold text-foreground select-none">™</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => handleSmoothScroll(e, link.href)}
                className="font-display text-sm uppercase tracking-wider hover:text-accent transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <MagneticButton className="bg-accent hover:bg-accent/90 text-background" size="default">
              Let's Talk
            </MagneticButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 touch-manipulation"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden pt-6 pb-4 border-t-2 border-foreground mt-6 animate-fade-in">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleSmoothScroll(e, link.href)}
                  className="font-display text-lg uppercase tracking-wider hover:text-accent active:text-accent transition-all hover:translate-x-2 touch-manipulation py-2"
                >
                  {link.label}
                </a>
              ))}
              <MagneticButton className="bg-accent hover:bg-accent/90 text-background mt-2 w-full" size="default">
                Let's Talk
              </MagneticButton>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
