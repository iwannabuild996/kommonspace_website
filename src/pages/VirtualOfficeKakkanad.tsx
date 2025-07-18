
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Building, Mail, Phone, Check, Star, Users, FileText, Badge, CreditCard, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const VirtualOfficeKakkanad = () => {
  useEffect(() => {
    document.title = "Virtual Office in Kakkanad - Professional Business Address | KommonSpace";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Get a prestigious virtual office in Kakkanad, Kochi. Professional business address, mail handling, GST registration support. Starting at ₹5,999/year.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Get a prestigious virtual office in Kakkanad, Kochi. Professional business address, mail handling, GST registration support. Starting at ₹5,999/year.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }

    // Add structured data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "name": "KommonSpace Virtual Office Kakkanad",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "10/1744, 1st Floor, Sowbhagya building, Athani",
        "addressLocality": "Kakkanad",
        "addressRegion": "Kerala",
        "postalCode": "682030",
        "addressCountry": "IN"
      },
      "telephone": "+919633611224",
      "email": "hello@kommonspace.com",
      "description": "Professional virtual office services in Kakkanad, Kochi with business address, mail handling, and registration support.",
      "priceRange": "₹5,999-₹17,999"
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  const scrollToPlans = () => {
    const plansSection = document.getElementById('kakkanad-plans');
    plansSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
              Virtual Office in <span className="text-primary">Kakkanad</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Establish your business presence in Kakkanad's prime IT hub with our professional virtual office services. 
              Get a prestigious business address, mail handling, and complete business support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={scrollToPlans} size="lg" className="bg-primary hover:bg-primary/90">
                <Building className="w-5 h-5 mr-2" />
                View Plans & Pricing
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/virtual-office-kochi">
                  <MapPin className="w-5 h-5 mr-2" />
                  Explore All Locations
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Kakkanad Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Why Choose Kakkanad for Your Virtual Office?
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Building className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>IT Hub Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Kakkanad is Kochi's premier IT destination, home to major tech companies and startups, 
                    giving your business instant credibility.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <MapPin className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Strategic Location</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Excellent connectivity to Kochi International Airport, metro stations, and major highways 
                    makes it accessible for clients and partners.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Users className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Business Ecosystem</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Surrounded by corporate offices, banks, and business services, creating a professional 
                    environment for your virtual office address.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Benefits of Virtual Office in Kakkanad
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Prestigious Business Address</h3>
                  <p className="text-muted-foreground">
                    Use our Kakkanad address on your website, business cards, and legal documents to establish credibility.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Mail & Package Handling</h3>
                  <p className="text-muted-foreground">
                    Professional mail collection and forwarding services with instant notifications.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">GST Registration Support</h3>
                  <p className="text-muted-foreground">
                    Complete assistance with GST registration using your Kakkanad virtual office address.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Company Registration</h3>
                  <p className="text-muted-foreground">
                    Register your OPC, LLP, or Private Limited company with our compliant business address.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Cost-Effective Solution</h3>
                  <p className="text-muted-foreground">
                    Save on expensive office rent while maintaining a professional business presence.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Flexible Plans</h3>
                  <p className="text-muted-foreground">
                    Choose from 5 comprehensive annual plans designed for different business needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="kakkanad-plans" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Virtual Office Plans in Kakkanad
            </h2>
            <p className="text-xl text-muted-foreground">
              Professional business solutions starting at just ₹5,999/year
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {/* Essential Plan */}
            <Card className="border-2 border-border hover:border-primary/30 transition-all">
              <CardHeader className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-foreground">Essential Plan</CardTitle>
                <div className="text-4xl font-bold text-blue-600 mt-2">
                  ₹5,999<span className="text-lg text-muted-foreground">/year</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Prime Location Address</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Live Reception Support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Postage and Courier Handling</span>
                </div>
                <Button 
                  className="w-full mt-6 bg-blue-600 hover:bg-blue-700"
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Essential Plan (₹5,999/year) for virtual office services in Kakkanad. Please provide more details.', '_blank')}
                >
                  Get Started
                </Button>
              </CardContent>
            </Card>

            {/* Standard Plan */}
            <Card className="border-2 border-border hover:border-primary/30 transition-all">
              <CardHeader className="text-center">
                <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-2xl text-foreground">Standard Plan</CardTitle>
                <div className="text-4xl font-bold text-green-600 mt-2">
                  ₹8,999<span className="text-lg text-muted-foreground">/year</span>
                </div>
                <p className="text-sm text-orange-600 font-medium">+ ₹500 Stamp Paper Fee</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-medium text-green-600 mb-4">Everything in Essential, plus:</p>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Company Registration Documents</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Bank Account Support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Google Listing Assistance</span>
                </div>
                <Button 
                  className="w-full mt-6 bg-green-600 hover:bg-green-700"
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Standard Plan (₹8,999/year) for virtual office services in Kakkanad. Please provide more details.', '_blank')}
                >
                  Choose Standard
                </Button>
              </CardContent>
            </Card>

            {/* Professional Plan */}
            <Card className="border-2 border-primary relative xl:col-span-1 lg:col-span-1 md:col-span-2">
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <span className="bg-primary text-primary-foreground px-6 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
                  <Badge className="w-4 h-4" />
                  Most Popular
                </span>
              </div>
              <CardHeader className="text-center pt-8">
                <div className="bg-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="w-8 h-8 text-primary-foreground" />
                </div>
                <CardTitle className="text-2xl text-foreground">Professional Plan</CardTitle>
                <div className="text-4xl font-bold text-primary mt-2">
                  ₹11,999<span className="text-lg text-muted-foreground">/year</span>
                </div>
                <p className="text-sm text-orange-600 font-medium">+ ₹500 Stamp Paper Fee</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-medium text-primary mb-4">Everything in Standard, plus:</p>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>GST Registration</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Signage/Name Board</span>
                </div>
                <Button 
                  className="w-full mt-6"
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Professional Plan (₹11,999/year) for virtual office services in Kakkanad. Please provide more details.', '_blank')}
                >
                  Choose Professional
                </Button>
              </CardContent>
            </Card>

            {/* Business Plus Plan */}
            <Card className="border-2 border-border hover:border-primary/30 transition-all">
              <CardHeader className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-8 h-8 text-purple-600" />
                </div>
                <CardTitle className="text-2xl text-foreground">Business Plus Plan</CardTitle>
                <div className="text-4xl font-bold text-purple-600 mt-2">
                  ₹14,999<span className="text-lg text-muted-foreground">/year</span>
                </div>
                <p className="text-sm text-orange-600 font-medium">+ ₹500 Stamp Paper Fee</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-medium text-purple-600 mb-4">Everything in Professional, plus:</p>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Local Landline Number</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Meeting Room Access 2 Hours/Month</span>
                </div>
                <Button 
                  className="w-full mt-6 bg-purple-600 hover:bg-purple-700"
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Business Plus Plan (₹14,999/year) for virtual office services in Kakkanad. Please provide more details.', '_blank')}
                >
                  Choose Business Plus
                </Button>
              </CardContent>
            </Card>

            {/* Enterprise Plan */}
            <Card className="border-2 border-border hover:border-primary/30 transition-all">
              <CardHeader className="text-center">
                <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-orange-600" />
                </div>
                <CardTitle className="text-2xl text-foreground">Enterprise Plan</CardTitle>
                <div className="text-4xl font-bold text-orange-600 mt-2">
                  ₹17,999<span className="text-lg text-muted-foreground">/year</span>
                </div>
                <p className="text-sm text-orange-600 font-medium">+ ₹500 Stamp Paper Fee</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm font-medium text-orange-600 mb-4">Everything in Business Plus, plus:</p>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Meeting Room Access 4 Hours/Month</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>Workstation Access 40 Hours/Month</span>
                </div>
                <Button 
                  className="w-full mt-6 bg-orange-600 hover:bg-orange-700"
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Enterprise Plan (₹17,999/year) for virtual office services in Kakkanad. Please provide more details.', '_blank')}
                >
                  Choose Enterprise
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Establish Your Business in Kakkanad?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join hundreds of businesses who trust KommonSpace for their virtual office needs in Kakkanad.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Phone className="w-5 h-5 mr-2" />
                Call +919633611224
              </Button>
              <Button variant="outline" size="lg">
                <Mail className="w-5 h-5 mr-2" />
                Email Us
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VirtualOfficeKakkanad;
