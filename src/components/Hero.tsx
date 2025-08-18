import { Button } from "@/components/ui/button";
import { Building2, Mails, MapPin, MapPinned, Shield } from "lucide-react";
const Hero = () => {
  const scrollToPlans = () => {
    const plansSection = document.getElementById('virtual-office-plans');
    plansSection?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="relative bg-gradient-to-br from-primary/5 via-primary/5 to-primary/20 pt-16 pb-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 justify-between mb-16">
            <div className="text-left my-auto">
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-3">
                <span className="text-primary relative leading-tight md:leading-snug">
                  The Smarter Office
                </span>
                {" "} for Modern {" "}
                <span className="text-tertiary"> Businesses.</span>
              </h1>
              <p className="text-xl md:text-xl text-muted-foreground mb-8 max-w-xl leading-relaxed">Get your company professionally represented with a premium coworking address.</p>
              <Button onClick={scrollToPlans} size="lg" className="bg-primary hover:bg-primary-foreground hover:text-primary text-primary-foreground px-8 py-6 text-md font-semibold rounded-full shadow-sm border-2 border-primary">Explore Office Plans</Button>
            </div>
            
            <div className="relative hidden lg:block">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Modern office building representing professional business address" className="w-full h-[400px] object-cover" />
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
            <div className="text-center p-6 border border-primary/50 rounded-2xl  transition-all duration-300 transform ">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Professional Address</h3>
              <p className="text-muted-foreground">Establish credibility with a prestigious business address for all your documentation.</p>
            </div>

            <div className="text-center p-6 border border-primary/50 rounded-2xl transition-all duration-300 transform ">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mails className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Mail Handling</h3>
              <p className="text-muted-foreground">Never miss important mail with our professional mail collection and forwarding service.</p>
            </div>

            <div className="text-center p-6 border border-primary/50 rounded-2xl transition-all duration-300 transform ">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">Business Support</h3>
              <p className="text-muted-foreground">Complete assistance with registrations, GST, and bank account setup for your business.</p>
            </div>
          </div>
        </div>
    </section>;
};
export default Hero;