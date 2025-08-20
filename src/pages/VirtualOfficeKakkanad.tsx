
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Building, Mail, Phone, Check, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import { Helmet } from "react-helmet-async";

const VirtualOfficeKakkanad = () => {
  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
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

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Virtual Office in Kakkanad - Professional Business Address | KommonSpace</title>
        <meta
          name="description"
          content="Get a prestigious virtual office in Kakkanad, Kochi. Professional business address, mail handling, GST registration support. Starting at ₹5,999/year."
        />
        <link rel="canonical" href={canonicalUrl} />

        <meta property="og:title" content="Virtual Office in Kakkanad - Professional Business Address | KommonSpace" />
        <meta property="og:description" content="Get a prestigious virtual office in Kakkanad, Kochi. Professional business address, mail handling, GST registration support. Starting at ₹5,999/year." />

        <meta property="og:url" content={canonicalUrl} />

        <meta name="twitter:title" content="Virtual Office in Kakkanad - Professional Business Address | KommonSpace" />
        <meta name="twitter:description" content="Get a prestigious virtual office in Kakkanad, Kochi. Professional business address, mail handling, GST registration support. Starting at ₹5,999/year." />
        <script type="application/ld+json">
          {JSON.stringify(structuredData)}
        </script>
      </Helmet>
      <Navbar />
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Virtual Office in <span className="text-primary">Kakkanad</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Establish your business presence in Kakkanad's prime IT hub with our professional virtual office services.
              Get a prestigious business address, mail handling, and complete business support.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#virtual-office-plans">
                <Button size="lg" className="border-2 border-primary bg-primary hover:bg-transparent hover:border-primary hover:text-primary px-8 py-6 text-md font-semibold rounded-full">
                  View Plans & Pricing
                </Button>
              </a>
              <Button size="lg" asChild className="bg-transparent rounded-full px-8 py-6 text-black text-md font-semibold border-2 border-tertiary hover:bg-tertiary">
                <Link to="/virtual-office-kochi">
                  <MapPin className="w-8 h-8 " />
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
                <CardHeader >
                  <Building className="w-8 h-8 text-primary mb-2" />
                  <CardTitle>
                    IT Hub Location</CardTitle>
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
                  <MapPin className="w-8 h-8 text-primary mb-2" />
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
                  <Users className="w-8 h-8 text-primary mb-2" />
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
      <VirtualOfficePlans />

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
              <Button size="lg" className="border-2 border-primary hover:bg-transparent hover:border-primary hover:text-primary rounded-full px-8 py-6 text-md font-semibold">
                <Phone className="w-5 h-5" />
                Call +919633611224
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-tertiary bg-transparent hover:bg-tertiary rounded-full px-8 py-6 text-md font-semibold">
                <Mail className="w-5 h-5" />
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
