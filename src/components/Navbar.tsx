
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="mx-auto max-w-7xl py-2 px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/">
              <img
                src="/lovable-uploads/3c4001c2-6d41-4f8e-9912-0c9008f9b116.png"
                alt="KommonSpace Logo"
                className="h-10 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-12">
            <Link to="/virtual-office-kakkanad" className="flex items-center text-[16px] font-semibold hover:text-primary ">
              Virtual Office
            </Link>
            <Link to="/managed-office" className="flex items-center gap-2 text-[15px] font-semibold hover:text-primary">
              Managed Office
            </Link>
            <Link to="/virtual-office-for-startups-kochi" className="flex items-center gap-2 text-[15px] font-semibold hover:text-primary">
              For Startups
            </Link>
            <Link to="/testimonials" className="flex items-center gap-2 text-[15px] font-semibold hover:text-primary">
              Testimonials
            </Link>
            <Link to="/contact" className="flex items-center gap-2 text-[15px] font-semibold hover:text-primary">
              Contact Us
            </Link>


            <Button
              onClick={() =>
                window.open(
                  `https://wa.me/919633611224?text=Hello%20KommonSpace`,
                  "_blank"
                )
              }
              className="bg-tertiary text-black hover:bg-transparent font-semibold  rounded-full border-tertiary border-2"
            >
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden py-2 border-gray-200 border-t">
            <div className="space-y-2 ">
              <Button
                variant="ghost"
                className="w-full justify-start "
              >
                <Link to="/virtual-office-kakkanad">Virtual Office</Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/managed-office">
                  Managed Office
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/virtual-office-for-startups-kochi">
                  For Startups
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/testimonials">
                  Testimonials
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/contact">
                  Contact
                </Link>
              </Button>
              <Button
                onClick={() => scrollToSection('virtual-office-plans')}
                className="w-full border-2 border-tertiary text-black bg-tertiary hover:bg-transparent mt-4 rounded-full font-semibold"
              >
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
