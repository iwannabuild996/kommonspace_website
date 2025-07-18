
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Priya Nair",
      business: "Digital Marketing Agency",
      quote: "KommonSpace's virtual office service gave my startup the professional credibility we needed. The mail handling is seamless, and having a prestigious business address has opened doors with bigger clients.",
      rating: 5
    },
    {
      name: "Rajesh Kumar",
      business: "IT Consultant",
      quote: "The GST registration support was a game-changer for my consulting business. What would have taken weeks, KommonSpace helped me complete in days. Highly recommended for any entrepreneur in Kerala.",
      rating: 5
    },
    {
      name: "Sneha Thomas",
      business: "E-commerce Startup",
      quote: "Starting at just ₹5,999/year, this service is incredibly affordable. The business address legitimized our online store, and customers trust us more. Best investment for any small business owner."
    }
  ];

  return (
    <section id="testimonials" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What Our Clients Say
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join hundreds of successful businesses who trust KommonSpace
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-white border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl transform hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-5 h-5 ${i < (testimonial.rating || 5) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                    />
                  ))}
                </div>
                <blockquote className="text-muted-foreground mb-6 leading-relaxed">
                  "{testimonial.quote}"
                </blockquote>
                <div className="border-t pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="text-sm text-primary">{testimonial.business}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
