
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Mail, Phone, Check, Star, Lightbulb, TrendingUp, Shield, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import { Helmet } from "react-helmet-async";

const VirtualOfficeStartups = () => {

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



  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Helmet>
        <title>Virtual Office for Startups in Kochi - Launch Your Business | KommonSpace</title>
        <meta name="description" content="Perfect virtual office solutions for startups in Kochi. Get professional business address, GST registration support, and mail handling from ₹5,999/year. Start your entrepreneurial journey today." />
        <link rel="canonical" href={window.location.origin + window.location.pathname} />

        <meta property="og:title" content="Virtual Office for Startups in Kochi - Launch Your Business | KommonSpace" />
        <meta property="og:description" content="Perfect virtual office solutions for startups in Kochi. Get professional business address, GST registration support, and mail handling from ₹5,999/year. Start your entrepreneurial journey today." />

        <meta property="og:url" content={window.location.origin + window.location.pathname} />

        <meta name="twitter:title" content="Virtual Office for Startups in Kochi - Launch Your Business | KommonSpace" />
        <meta name="twitter:description" content="Perfect virtual office solutions for startups in Kochi. Get professional business address, GST registration support, and mail handling from ₹5,999/year. Start your entrepreneurial journey today." />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Virtual Office for <span className="text-primary">Startups</span> in Kochi
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Launch your startup with confidence. Get a professional business address in Kochi,
              complete registration support, and all the tools you need to establish credibility from day one.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#virtual-office-plans">
                <Button className="border-2 text-md border-primary bg-primary hover:bg-transparent hover:border-primary hover:text-primary px-8 py-6 font-semibold rounded-full">
                  <Lightbulb className="w-7 h-7" />
                  Start Your Journey
                </Button>
              </a>
              <Button variant="outline" className="border-tertiary bg-transparent border-2 text-md text-black hover:bg-tertiary px-8 py-6 font-semibold rounded-full" asChild>
                <Link to="/virtual-office-kochi">
                  <MapPin className="w-7 h-7" />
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
                  <TrendingUp className="w-8 h-8 text-tertiary mb-2" />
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
                  <Shield className="w-8 h-8 text-tertiary mb-2" />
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
                  <Clock className="w-8 h-8 text-tertiary mb-2" />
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
      <VirtualOfficePlans />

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
              <Button className="border-2 border-primary text-white hover:bg-transparent hover:text-primary bg-primary text-md px-8 py-6 font-semibold rounded-full">
                <Phone className="w-5 h-5" />
                Call +919633611224
              </Button>
              <Button variant="outline" className="border-tertiary bg-transparent border-2 text-black hover:bg-tertiary px-8 py-6  font-semibold rounded-full text-md">
                <Mail className="w-5 h-5" />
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
