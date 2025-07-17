
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, MapPin, Mail, Building, FileText, CreditCard } from "lucide-react";

const VirtualOfficePlans = () => {
  return (
    <section id="virtual-office-plans" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Choose Your Virtual Office Plan
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Flexible solutions designed to grow with your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Plan A - Starter */}
          <Card className="relative border-2 border-border hover:border-primary/30 transition-all duration-300 hover:shadow-xl bg-white">
            <CardHeader className="text-center pb-4">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">Starter Plan</CardTitle>
              <div className="text-4xl font-bold text-primary mt-2">
                ₹499<span className="text-lg text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center">
                    <MapPin className="w-4 h-4 mr-2 text-primary" />
                    Business Address
                  </p>
                  <p className="text-sm text-muted-foreground">Use our prestigious address on your website, business cards, and legal documents.</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center">
                    <Mail className="w-4 h-4 mr-2 text-primary" />
                    Postage Handling
                  </p>
                  <p className="text-sm text-muted-foreground">We'll collect your mail and packages. Get instant notifications, pick them up anytime, or have them forwarded to you.</p>
                </div>
              </div>
              <Button 
                className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Starter Plan (₹499/mo) for virtual office services. Please provide more details.', '_blank')}
              >
                Start with Starter Plan
              </Button>
            </CardContent>
          </Card>

          {/* Plan B - Deluxe */}
          <Card className="relative border-2 border-primary hover:border-primary/80 transition-all duration-300 hover:shadow-2xl bg-gradient-to-br from-primary/5 to-white">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <span className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>
            <CardHeader className="text-center pb-4 pt-8">
              <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building className="w-8 h-8 text-primary-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold text-foreground">Deluxe Plan</CardTitle>
              <div className="text-4xl font-bold text-primary mt-2">
                ₹799<span className="text-lg text-muted-foreground">/mo</span>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm font-medium text-primary mb-4">Includes everything in Plan A, plus:</p>
              
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center">
                    <CreditCard className="w-4 h-4 mr-2 text-primary" />
                    Bank Account Creation Support
                  </p>
                  <p className="text-sm text-muted-foreground">We assist you in opening a business bank account in Kerala.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center">
                    <FileText className="w-4 h-4 mr-2 text-primary" />
                    Company Registration
                  </p>
                  <p className="text-sm text-muted-foreground">Receive all documentation required for registering your company (annual subscription required).</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-foreground flex items-center">
                    <Building className="w-4 h-4 mr-2 text-primary" />
                    GST Registration
                  </p>
                  <p className="text-sm text-muted-foreground">Get a GSTIN for your OPC, LLP, Private Limited, or Proprietorship.</p>
                </div>
              </div>
              
              <Button 
                className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground py-6 text-lg font-semibold rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
                onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Deluxe Plan (₹799/mo) for virtual office services. Please provide more details.', '_blank')}
              >
                Choose Deluxe Plan
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default VirtualOfficePlans;
