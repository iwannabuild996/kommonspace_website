
import { Button } from "@/components/ui/button";
import { Building2, MapPin, Shield } from "lucide-react";

const Hero = () => {
  const scrollToPlans = () => {
    const plansSection = document.getElementById('virtual-office-plans');
    plansSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-primary/5 via-white to-primary/5 pt-16 pb-16">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="text-left">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
                <span className="text-primary relative">
                  The Smarter Office
                  <div className="absolute -bottom-2 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/70 rounded-full"></div>
                </span>
                {" "}for Modern Businesses.
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl leading-relaxed">
                Get your company professionally represented—without the need for a physical office.
              </p>
              <Button 
                onClick={scrollToPlans}
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                Explore Virtual Office Plans
              </Button>
            </div>
            
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="Modern office building representing professional business address"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <Building2 className="w-6 h-6 text-primary" />
                  <span className="text-sm font-semibold text-foreground">Professional Address</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mt-16">
            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Professional Address</h3>
              <p className="text-muted-foreground">Establish credibility with a prestigious business address for all your documentation.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Mail Handling</h3>
              <p className="text-muted-foreground">Never miss important mail with our professional mail collection and forwarding service.</p>
            </div>

            <div className="text-center p-6 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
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
