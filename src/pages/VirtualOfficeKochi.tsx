import { Button } from "@/components/ui/button";
import { Check, MapPin, Building, FileText, CreditCard, Shield, Users, Link } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const VirtualOfficeKochi = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Virtual Office in Kochi | KommonSpace</title>
        <meta
          name="description"
          content="Get a virtual office in Kochi with KommonSpace. Establish your business presence in Kochi with our premium virtual office services."
        />
        <link rel="canonical" href={`${window.location.origin}/virtual-office-kochi`} />
      
        <meta property="og:title" content="Virtual Office in Kochi | KommonSpace" />
        <meta property="og:description" content="Get a virtual office in Kochi with KommonSpace. Establish your business presence in Kochi with our premium virtual office services." />

        <meta property="og:url" content={`${window.location.origin}/virtual-office-kochi`} />

        <meta name="twitter:title" content="Virtual Office in Kochi | KommonSpace" />
        <meta name="twitter:description" content="Get a virtual office in Kochi with KommonSpace. Establish your business presence in Kochi with our premium virtual office services." />
      </Helmet>
      <Navbar />
    

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 via-white to-primary/5 pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Virtual Office in <span className="text-primary">Kochi, Kerala</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
              Establish your business presence in Kochi with our premium virtual office services.
              Get a prestigious business address, mail handling, and complete business support.
            </p>
            <a href="#virtual-office-plans">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full"
              >
                View Plans & Pricing
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Location Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-6">
                  Prime Location in Kakkanad, Kochi
                </h2>
                <div className="space-y-4 mb-8">
                  <div className="flex items-start space-x-3">
                    <MapPin className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground">Strategic Business Address</h3>
                      <p className="text-muted-foreground">10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Building className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground">IT Hub Location</h3>
                      <p className="text-muted-foreground">Located in Kakkanad, the heart of Kochi's IT corridor with excellent connectivity</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Shield className="w-6 h-6 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-foreground">Government Approved</h3>
                      <p className="text-muted-foreground">Fully compliant address for company registration, GST, and banking requirements</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 p-8 rounded-xl">
                <h3 className="text-xl font-semibold mb-4 text-foreground">Why Choose Kochi?</h3>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-muted-foreground">Major commercial hub of Kerala</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-muted-foreground">Excellent connectivity to major cities</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-muted-foreground">Growing IT and startup ecosystem</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <Check className="w-5 h-5 text-green-500" />
                    <span className="text-muted-foreground">Business-friendly environment</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <VirtualOfficePlans />

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-foreground mb-12">
              Benefits of Virtual Office in Kochi
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Prestigious Address</h3>
                <p className="text-muted-foreground text-sm">Establish credibility with a prime Kochi business address</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Cost Effective</h3>
                <p className="text-muted-foreground text-sm">Save on expensive office rent and setup costs</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Legal Compliance</h3>
                <p className="text-muted-foreground text-sm">Fully compliant for all legal and regulatory requirements</p>
              </div>
              <div className="text-center">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-foreground">Professional Support</h3>
                <p className="text-muted-foreground text-sm">Dedicated support for all your business needs</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-foreground mb-6">
              Ready to Start Your Virtual Office in Kochi?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join hundreds of businesses who trust KommonSpace for their virtual office needs in Kochi
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#virtual-office-plans">
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-full"
              >
                Choose Your Plan
              </Button>
              </a>
              <Button
                onClick={() => navigate("/contact")}
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary/10 px-8 py-6 text-lg font-semibold rounded-full"
              >
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VirtualOfficeKochi;
