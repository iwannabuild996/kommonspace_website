
import { Button } from "@/components/ui/button";
import { Users, Coffee, Wifi } from "lucide-react";

const CoworkingTeaser = () => {
  return (
    <section id="coworking-teaser" className="py-20 bg-gradient-to-br from-primary/5 via-white to-tertiary/10">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl flex justify-center">
          {/* Left: Content */}
          <div className="bg-white rounded-3xl p-10 md:p-12 shadow-xl border border-primary/10 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Need a Space to Work Occasionally?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              KommonSpace also offers flexible coworking desks and meeting rooms in our vibrant community space.
              Perfect for when you need to meet clients, collaborate with your team, or just work in a professional environment.
            </p>

            {/* Feature grid */}
            <div className="grid grid-cols-3 gap-4 mb-8 place-items-center justify-center max-w-sm mx-auto">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-2">
                  <Users className="w-7 h-7 text-primary" />
                </div>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-tertiary/20 flex items-center justify-center mb-2">
                  <Coffee className="w-7 h-7 text-black" />
                </div>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-2">
                  <Wifi className="w-7 h-7 text-gray-800" />
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#workspace-gallery">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-tertiary font-semibold text-black bg-tertiary hover:bg-transparent hover:border-tertiary px-8 py-6 text-lg rounded-full"
                >
                  Explore Our Space
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CoworkingTeaser;
