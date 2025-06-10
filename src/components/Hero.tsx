
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Shield } from "lucide-react";

const Hero = () => {
  const scrollToPlans = () => {
    const plansSection = document.getElementById('virtual-office-plans');
    plansSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 pt-8 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Logo */}
          <div className="text-center mb-12">
            <img 
              src="/lovable-uploads/ca92b9d6-d584-4cfd-9eef-3dc2b654a880.png" 
              alt="KommonSpace Logo" 
              className="h-16 mx-auto mb-8"
            />
          </div>

          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              A Business Address That{" "}
              <span className="text-blue-600 relative">
                Opens Doors
                <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-blue-400 rounded-full"></div>
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Get your company professionally represented—without the need for a physical office.
            </p>
            <Button 
              onClick={scrollToPlans}
              size="lg" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Explore Virtual Office Plans
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Professional Address</h3>
              <p className="text-muted-foreground">Establish credibility with a prestigious business address for all your documentation.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Mail Handling</h3>
              <p className="text-muted-foreground">Never miss important mail with our professional mail collection and forwarding service.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-blue-600" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Business Support</h3>
              <p className="text-muted-foreground">Complete assistance with registrations, GST, and bank account setup for your business.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
