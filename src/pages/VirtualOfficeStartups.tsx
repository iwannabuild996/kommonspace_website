
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Building, Mail, Phone, Check, Star, Users, FileText, Lightbulb, TrendingUp, Shield, Clock, Badge, CreditCard } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const VirtualOfficeStartups = () => {
  useEffect(() => {
    document.title = "Virtual Office for Startups in Kochi - Launch Your Business | KommonSpace";
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Perfect virtual office solutions for startups in Kochi. Get professional business address, GST registration support, and mail handling from ₹5,999/year. Start your entrepreneurial journey today.');
    } else {
      const meta = document.createElement('meta');
      meta.name = 'description';
      meta.content = 'Perfect virtual office solutions for startups in Kochi. Get professional business address, GST registration support, and mail handling from ₹5,999/year. Start your entrepreneurial journey today.';
      document.getElementsByTagName('head')[0].appendChild(meta);
    }

    // Add structured data for startups
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "Service",
      "name": "Virtual Office for Startups Kochi",
      "provider": {
        "@type": "LocalBusiness",
        "name": "KommonSpace",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "10/1744, 1st Floor, Sowbhagya building, Athani",
          "addressLocality": "Kakkanad",
          "addressRegion": "Kerala",
          "postalCode": "682030",
          "addressCountry": "IN"
        }
      },
      "description": "Affordable virtual office solutions designed specifically for startups in Kochi. Professional business address, mail handling, GST registration support.",
      "offers": {
        "@type": "Offer",
        "priceRange": "₹5,999-₹17,999",
        "priceCurrency": "INR"
      },
      "audience": {
        "@type": "Audience",
        "audienceType": "Startups, Entrepreneurs, New Businesses"
      }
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
    const plansSection = document.getElementById('startup-plans');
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
              Virtual Office for <span className="text-primary">Startups</span> in Kochi
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Launch your startup with confidence. Get a professional business address in Kochi, 
              complete registration support, and all the tools you need to establish credibility from day one.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button onClick={scrollToPlans} size="lg" className="bg-primary hover:bg-primary/90">
                <Lightbulb className="w-5 h-5 mr-2" />
                Start Your Journey
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link to="/virtual-office-kochi">
                  <MapPin className="w-5 h-5 mr-2" />
                  All Virtual Office Locations
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Why Startups Choose Virtual Office */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Why Startups Choose Virtual Office Solutions
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <TrendingUp className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Cost-Effective Launch</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Save up to 90% on office costs. Start with just ₹499/month instead of spending 
                    ₹15,000+ on physical office rent and deposits.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Shield className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Professional Credibility</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Build trust with clients and investors using a prestigious Kochi business address 
                    on all your documents and marketing materials.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border hover:border-primary/30 transition-colors">
                <CardHeader>
                  <Clock className="w-12 h-12 text-primary mb-4" />
                  <CardTitle>Quick Setup</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Get your business address and start operations within 24 hours. 
                    No lengthy lease agreements or setup delays.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Startup-Specific Benefits */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Everything Your Startup Needs to Get Started
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Instant Business Address</h3>
                  <p className="text-muted-foreground">
                    Use your professional Kochi address immediately for company incorporation, 
                    website, and business cards.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Complete Registration Support</h3>
                  <p className="text-muted-foreground">
                    Full assistance with OPC, LLP, or Private Limited company registration 
                    using your virtual office address.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">GST Registration Made Easy</h3>
                  <p className="text-muted-foreground">
                    Hassle-free GST registration with your virtual office address, 
                    ensuring compliance from day one.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Professional Mail Handling</h3>
                  <p className="text-muted-foreground">
                    Never miss important documents. We collect, scan, and forward 
                    all your business mail promptly.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Bank Account Opening Support</h3>
                  <p className="text-muted-foreground">
                    Get assistance with current account opening using your virtual office 
                    address for smooth banking operations.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <Check className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="font-semibold text-lg mb-2">Flexible & Scalable</h3>
                  <p className="text-muted-foreground">
                    Start small and scale up. No long-term commitments, 
                    upgrade or downgrade plans as your startup grows.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Startup Success Stories */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Startup Success Stories
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "KommonSpace helped us launch our fintech startup in just 2 days. 
                    The professional address gave us credibility with investors and clients from day one."
                  </p>
                  <div className="font-semibold">Rahul Krishnan</div>
                  <div className="text-sm text-muted-foreground">Founder, PayFlow Solutions</div>
                </CardContent>
              </Card>

              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">
                    "Started my digital marketing agency with their virtual office. 
                    Saved thousands on office rent and could focus budget on growing the business."
                  </p>
                  <div className="font-semibold">Priya Nair</div>
                  <div className="text-sm text-muted-foreground">CEO, Digital Boost Marketing</div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Section */}
      <section id="startup-plans" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Startup-Friendly Virtual Office Plans
            </h2>
            <p className="text-xl text-muted-foreground">
              Comprehensive annual plans designed for startups and growing businesses
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
            {/* Essential Plan */}
            <Card className="border-2 border-border hover:border-primary/30 transition-all">
              <CardHeader className="text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-2xl text-foreground">Essential Plan</CardTitle>
                <div className="text-4xl font-bold text-blue-600 mt-2">
                  ₹5,999<span className="text-lg text-muted-foreground">/year</span>
                </div>
                <p className="text-sm text-muted-foreground">Perfect for early-stage startups</p>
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
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Essential Plan (₹5,999/year) for virtual office services for my startup. Please provide more details.', '_blank')}
                >
                  Start Your Startup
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
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Standard Plan (₹8,999/year) for virtual office services for my startup. Please provide more details.', '_blank')}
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
                  Recommended for Startups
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
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Professional Plan (₹11,999/year) for virtual office services for my startup. Please provide more details.', '_blank')}
                >
                  Choose Professional
                </Button>
              </CardContent>
            </Card>

            {/* Business Plus Plan */}
            <Card className="border-2 border-border hover:border-primary/30 transition-all">
              <CardHeader className="text-center">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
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
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Business Plus Plan (₹14,999/year) for virtual office services for my startup. Please provide more details.', '_blank')}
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
                  onClick={() => window.open('https://wa.me/919633611224?text=Hi, I am interested in the Enterprise Plan (₹17,999/year) for virtual office services for my startup. Please provide more details.', '_blank')}
                >
                  Choose Enterprise
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
              Frequently Asked Questions for Startups
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Can I register my startup with a virtual office address?</h4>
                <p className="text-muted-foreground">Absolutely! Our virtual office address is fully compliant for all types of business registrations including OPC, LLP, and Private Limited companies.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">What documents do I need to get started?</h4>
                <p className="text-muted-foreground">Just your basic identification documents. We'll guide you through the entire process and help with all required paperwork for registration.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Can I upgrade my plan as my startup grows?</h4>
                <p className="text-muted-foreground">Yes! Our plans are designed to scale with your business. You can upgrade anytime without any hassle or additional setup fees.</p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Do you provide support for funding applications?</h4>
                <p className="text-muted-foreground">While we don't provide funding directly, having a professional business address significantly improves your credibility with investors and lenders.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Launch Your Startup in Kochi?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join the growing community of successful startups who started their journey with KommonSpace.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90">
                <Phone className="w-5 h-5 mr-2" />
                Call +919633611224
              </Button>
              <Button variant="outline" size="lg">
                <Mail className="w-5 h-5 mr-2" />
                Email Us Today
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VirtualOfficeStartups;
