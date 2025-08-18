
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CallToActionBanner = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6">
            Ready to Establish Your Business Identity 
            <span className="block text-primary-foreground/80">the Smart Way?</span>
          </h2>
          
          <p className="text-lg text-primary-foreground/90 mb-8 max-w-xl mx-auto">
            Join thousands of successful entrepreneurs who chose KommonSpace for their virtual office needs.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-white border-2 border-grey-200 text-primary hover:text-tertiary px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300"
            >
              Get Started with ₹5,999/year
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 border-tertiary bg-tertiary text-black hover:bg-tertiary hover:bg-white px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300"
            >
              Schedule a Call
            </Button>
          </div>
          
          <p className="text-primary-foreground/80 mt-6 text-sm">
            No setup fees • Cancel anytime • 30-day money-back guarantee
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToActionBanner;
