
import { Button } from "@/components/ui/button";
import { Users, Coffee, Wifi } from "lucide-react";

const CoworkingTeaser = () => {
  return (
    <section id="coworking-teaser" className="py-20 bg-gradient-to-r from-primary/5 to-primary/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-12 shadow-xl">
            <div className="flex justify-center space-x-8 mb-8">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-primary" />
              </div>
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                <Coffee className="w-8 h-8 text-primary" />
              </div>
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center">
                <Wifi className="w-8 h-8 text-primary" />
              </div>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Need a Space to Work Occasionally?
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              KommonSpace also offers flexible coworking desks and meeting rooms in our vibrant community space. 
              Perfect for when you need to meet clients, collaborate with your team, or just work in a professional environment.
            </p>
            
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
            >
              Explore Our Space
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoworkingTeaser;
