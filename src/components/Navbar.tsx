
import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Building2, Users, FileText, Phone, Menu, Globe, MessageSquareText } from "lucide-react";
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
          <div className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:text-primary">
                    <Globe className="w-4 h-4 mr-2" />
                    Virtual Office
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[400px]">
                      <div className="grid gap-1">
                        <h4 className="font-medium leading-none">Virtual Office Solutions</h4>
                        <p className="text-sm text-muted-foreground">
                          Professional business address solutions
                        </p>
                      </div>
                      <div className="grid gap-2">
                        <NavigationMenuLink 
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer"
                          onClick={() => scrollToSection('virtual-office-plans')}
                        >
                          <div className="text-sm font-medium leading-none">Essential Plan - ₹5,999/year</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Prime location address and reception support
                          </p>
                        </NavigationMenuLink>
                        <NavigationMenuLink 
                          className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground cursor-pointer"
                          onClick={() => scrollToSection('virtual-office-plans')}
                        >
                          <div className="text-sm font-medium leading-none">Professional Plan - ₹11,999/year</div>
                          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            Complete business support with GST registration
                          </p>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link 
                            to="/virtual-office-kakkanad"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">Virtual Office Kakkanad</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Premium IT hub location
                            </p>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link 
                            to="/virtual-office-for-startups-kochi"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">For Startups</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Perfect for entrepreneurs
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuTrigger className="bg-transparent hover:text-primary">
                    <FileText className="w-4 h-4 mr-2" />
                    Services
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid gap-3 p-6 w-[400px]">
                      <div className="grid gap-1">
                        <h4 className="font-medium leading-none">Business Services</h4>
                        <p className="text-sm text-muted-foreground">
                          Complete business setup and compliance solutions
                        </p>
                      </div>
                      <div className="grid gap-2">
                        <NavigationMenuLink asChild>
                          <Link 
                            to="/company-registration-virtual-office-kochi"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">Company Registration</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Register your company with virtual office
                            </p>
                          </Link>
                        </NavigationMenuLink>
                        <NavigationMenuLink asChild>
                          <Link 
                            to="/gst-registration-virtual-office-kochi"
                            className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                          >
                            <div className="text-sm font-medium leading-none">GST Registration</div>
                            <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                              Get GSTIN with virtual office address
                            </p>
                          </Link>
                        </NavigationMenuLink>
                      </div>
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink 
                    className={navigationMenuTriggerStyle() + " cursor-pointer hover:text-primary bg-transparent"}
                    onClick={() => scrollToSection('coworking-teaser')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    Coworking
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink 
                    className={navigationMenuTriggerStyle() + " cursor-pointer hover:text-primary bg-transparent"}
                    onClick={() => scrollToSection('testimonials')}
                  >
                    <MessageSquareText className="w-4 h-4 mr-2" />
                    Testimonials
                  </NavigationMenuLink>
                </NavigationMenuItem>

                <NavigationMenuItem>
                  <NavigationMenuLink 
                    className={navigationMenuTriggerStyle() + " cursor-pointer hover:text-primary bg-transparent"}
                    onClick={() => scrollToSection('contact')}
                  >
                    <Phone className="w-4 h-4 mr-2" />
                    Contact
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>

            <Button 
              onClick={() => scrollToSection('virtual-office-plans')}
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
                onClick={() => scrollToSection('virtual-office-plans')}
              >
                <Building2 className="w-4 h-4 mr-2" />
                Virtual Office
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/virtual-office-kakkanad">
                  <Building2 className="w-4 h-4 mr-2" />
                  Virtual Office Kakkanad
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/virtual-office-startups">
                  <Building2 className="w-4 h-4 mr-2" />
                  For Startups
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/company-registration-virtual-office-kochi">
                  <FileText className="w-4 h-4 mr-2" />
                  Company Registration
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                asChild
              >
                <Link to="/gst-registration-virtual-office-kochi">
                  <FileText className="w-4 h-4 mr-2" />
                  GST Registration
                </Link>
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection('coworking-teaser')}
              >
                <Users className="w-4 h-4 mr-2" />
                Coworking
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection('testimonials')}
              >
                <FileText className="w-4 h-4 mr-2" />
                Testimonials
              </Button>
              <Button
                variant="ghost"
                className="w-full justify-start"
                onClick={() => scrollToSection('contact')}
              >
                <Phone className="w-4 h-4 mr-2" />
                Contact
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
