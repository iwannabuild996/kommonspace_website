
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { to: "/virtual-office-kakkanad", label: "Virtual Office" },
    { to: "/managed-office", label: "Managed Office" },
    { to: "/virtual-office-for-startups-kochi", label: "For Startups" },
    { to: "/testimonials", label: "Testimonials" },
    { to: "/contact", label: "Contact Us" },
  ];

  const handleWhatsAppClick = () => {
    window.open(
      `https://wa.me/919633611224?text=Hello%20KommonSpace`,
      "_blank"
    );
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/70 backdrop-blur-md' 
        : 'bg-transparent backdrop-blur-md'
    }`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img
              src="/lovable-uploads/3c4001c2-6d41-4f8e-9912-0c9008f9b116.png"
              alt="KommonSpace Logo"
              className="h-10 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-1 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.pathname === link.to 
                    ? 'text-primary' 
                    : 'text-gray-700 hover:text-primary/90'
                } group`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-0 h-0.5 bg-primary/50 transition-all duration-300 ${
                  location.pathname === link.to ? 'w-full' : 'w-0 group-hover:w-full'
                }`}></span>
              </Link>
            ))}
            <Button
              onClick={handleWhatsAppClick}
              className="relative overflow-hidden group bg-tertiary text-black hover:bg-primary hover:text-white font-semibold rounded-full border-2 border-tertiary transition-all duration-300 px-6 h-10"
            >
              <span className="relative z-10">Get Started</span>
              <span className="absolute inset-0 bg-primary transform translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:bg-gray-100 rounded-full p-2 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div 
        className={`lg:hidden bg-white/95 backdrop-blur-sm transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileMenuOpen ? 'max-h-96 border-t border-gray-100' : 'max-h-0'
        }`}
      >
        <div className="px-4 py-3 space-y-1">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                location.pathname === link.to
                  ? 'bg-primary/10 text-primary'
                  : 'text-gray-700 hover:bg-gray-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Button
            onClick={() => {
              handleWhatsAppClick();
              setIsMobileMenuOpen(false);
            }}
            className="w-full mt-2 bg-tertiary text-black hover:bg-primary hover:text-white font-semibold rounded-full border-2 border-tertiary transition-colors duration-300 h-12 text-base"
          >
            Get Started
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
