
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CallToActionBanner = () => {
  const navigate = useNavigate();
  const handleGetStarted = () => {
    window.open('https://wa.me/919633611224?text=I%27m%20interested%20in%20the%20Standard%20Plan%20(₹12,000/year%20%2B%20₹800%20documentation%20fee)%20for%20virtual%20office%20services', '_blank');
  };

  const handleScheduleCall = () => {
    navigate('/contact');
  };

  return (
    <section className="relative py-20 bg-gradient-to-r from-primary to-primary/80 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTkgMUgxdjU4IiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')]"></div>
      </div>
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-6 leading-[1.4]">
            Ready to Establish Your Business Identity
            <span className="block text-primary-foreground/80">the Smart Way?</span>
          </h2>

          <p className="text-lg text-primary-foreground/90 mb-8 max-w-xl mx-auto">
            Join thousands of successful entrepreneurs who chose KommonSpace for their virtual office needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="#pricing">
              <Button
                size="lg"
                className="relative z-10 bg-white border-2 border-white text-primary hover:bg-white/80 hover:border-primary/20 px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                <span className="flex items-center">
                  Get Started with ₹12,000/year
                  <ArrowRight className="w-5 h-5 ml-2 transition-transform group-hover:translate-x-1" />
                </span>
              </Button>
            </a>

            <Button
              onClick={handleScheduleCall}
              size="lg"
              className="relative z-10 bg-tertiary hover:bg-tertiary/90 text-foreground px-8 py-6 text-lg font-semibold rounded-full transition-all duration-300 border-2 border-tertiary shadow-lg hover:shadow-xl"
            >
              <Phone className="w-5 h-5 mr-2 inline" />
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
