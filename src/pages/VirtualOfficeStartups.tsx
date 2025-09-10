import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';
import { MapPin, Lightbulb, TrendingUp, Shield, Clock, Building, FileText, FileDigit, Mail, Landmark, Users, Phone, Star, MailOpen } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import { Helmet } from "react-helmet-async";
import { Card, CardContent } from "@/components/ui/card";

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
      <section className="relative overflow-hidden bg-transparent pt-24 md:py-28">
        {/* Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-white via-tertiary/15 to-tertiary/10 backdrop-blur-sm" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

          {/* Animated grid */}
          <motion.svg
            className="absolute inset-0 w-full h-full text-primary/30"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <defs>
              <motion.pattern
                id="grid"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
                animate={{ patternTransform: ["translate(0,0)", "translate(60,60)"] }}
                transition={{
                  duration: 40,
                  ease: "linear",
                  repeat: Infinity,
                }}
              >
                <path d="M 60 0 L 0 0 0 60" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </motion.pattern>

              <radialGradient id="fade" cx="50%" cy="50%" r="70%">
                <stop offset="0%" stopColor="white" stopOpacity="1" />
                <stop offset="100%" stopColor="white" stopOpacity="0" />
              </radialGradient>

              <mask id="fade-mask" maskUnits="userSpaceOnUse">
                <rect width="100%" height="100%" fill="url(#fade)" />
              </mask>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" mask="url(#fade-mask)" />
          </motion.svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="gap-12 lg:gap-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                Perfect for Startups & Entrepreneurs
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6">
                Virtual Office for <span className="text-primary">Startups</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed max-w-3xl mx-auto">
                Launch your startup with confidence. Get a professional business address in Kochi,
                complete registration support, and all the tools you need to establish credibility from day one.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="#virtual-office-plans">
                  <Button size="lg" className="border-2 border-primary bg-primary hover:bg-transparent hover:border-primary hover:text-primary px-8 py-6 text-md font-semibold rounded-full">
                    <Lightbulb className="w-5 h-5 mr-2" />
                    Start Your Journey
                  </Button>
                </a>
                <Button size="lg" asChild variant="outline" className="bg-transparent rounded-full px-8 py-6 text-foreground text-md font-semibold border-2 border-muted-foreground/20 hover:bg-muted/50">
                  <Link to="/virtual-office-kochi">
                    <MapPin className="w-5 h-5 mr-2" />
                    Explore All Locations
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Startups Choose Virtual Office */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-background to-muted/10">
        {/* Background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16 space-y-6"
          >
            <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Smart Business Solutions
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80">
              Why Startups Choose <span className="text-primary">Virtual Offices</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Modern solutions for modern businesses. Get all the benefits of a professional office without the overhead costs.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group"
            >
              <div className="h-full p-0.5 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl">
                <div className="h-full p-6 bg-background/80 backdrop-blur-sm rounded-[15px] border border-border/50 group-hover:border-primary/30 transition-all duration-300 group-hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">Cost-Effective Launch</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Save up to 90% on office costs. Start with just ₹499/month instead of spending ₹15,000+ on physical office rent and deposits.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group"
            >
              <div className="h-full p-0.5 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl">
                <div className="h-full p-6 bg-background/80 backdrop-blur-sm rounded-[15px] border border-border/50 group-hover:border-primary/30 transition-all duration-300 group-hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <Shield className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">Professional Credibility</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Build trust with clients and investors using a prestigious Kochi business address on all your documents and marketing materials.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group"
            >
              <div className="h-full p-0.5 bg-gradient-to-br from-primary/20 to-transparent rounded-2xl">
                <div className="h-full p-6 bg-background/80 backdrop-blur-sm rounded-[15px] border border-border/50 group-hover:border-primary/30 transition-all duration-300 group-hover:-translate-y-1">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300">
                    <Clock className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">Quick Setup</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Get your business address and start operations within 24 hours. No lengthy lease agreements or setup delays.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Startup-Specific Benefits */}
      <section className="relative py-24 overflow-hidden bg-gradient-to-b from-primary/20 to-muted/5">
        {/* Background elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] from-primary/5 via-transparent to-transparent" />
        </div>

        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16 space-y-6"
          >
            <div className="inline-flex items-center justify-center px-6 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
              Comprehensive Startup Package
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80">
              Everything Your <span className="text-primary">Startup Needs</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              All the essential services to launch and grow your business, all in one place.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: <Building className="w-5 h-5" />,
                title: "Instant Business Address",
                description: "Use your professional Kochi address immediately for company incorporation, website, and business cards."
              },
              {
                icon: <FileText className="w-5 h-5" />,
                title: "Complete Registration Support",
                description: "Full assistance with OPC, LLP, or Private Limited company registration using your virtual office address."
              },
              {
                icon: <FileDigit className="w-5 h-5" />,
                title: "GST Registration Made Easy",
                description: "Hassle-free GST registration with your virtual office address, ensuring compliance from day one."
              },
              {
                icon: <MailOpen className="w-5 h-5" />,
                title: "Professional Mail Handling",
                description: "Never miss important documents. We collect, scan, and forward all your business mail promptly."
              },
              {
                icon: <Landmark className="w-5 h-5" />,
                title: "Bank Account Opening Support",
                description: "Expert guidance for opening a business bank account with all required documentation support."
              },
              {
                icon: <Users className="w-5 h-5" />,
                title: "Meeting Room Access",
                description: "Professional meeting spaces available on-demand to impress clients and partners when needed."
              }
            ].map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * (index % 3) }}
                className="group"
              >
                <div className="h-full p-6 bg-background/80 backdrop-blur-sm rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 group-hover:-translate-y-1">
                  <div className="flex items-start space-x-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors duration-300 text-primary">
                      {benefit.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-2 text-foreground">{benefit.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-primary/5 to-primary/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Launch Your Startup?            
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Get started with a professional virtual office today and give your business the foundation it deserves.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-md font-semibold rounded-full">
                <Lightbulb className="w-5 h-5 mr-2" />
                Get Started Now
              </Button>
              <Button size="lg" variant="outline" className="bg-transparent border-2 border-foreground/20 hover:bg-foreground/5 px-8 py-6 text-md font-semibold rounded-full">
                <Phone className="w-5 h-5 mr-2" />
                Talk to an Expert
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/5">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 mb-6">
              Startup Success Stories
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hear from startups that launched successfully with our virtual office solutions
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <Card className="h-full bg-background/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    "KommonSpace helped us launch our fintech startup in just 2 days. The professional address gave us credibility with investors and clients from day one."
                  </p>
                  <div>
                    <div className="font-semibold text-foreground">Rahul Krishnan</div>
                    <div className="text-sm text-muted-foreground">Founder, PayFlow Solutions</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Card className="h-full bg-background/80 backdrop-blur-sm border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                <CardContent className="p-8">
                  <div className="flex text-yellow-400 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                    "Started my digital marketing agency with their virtual office. Saved thousands on office rent and could focus budget on growing the business."
                  </p>
                  <div>
                    <div className="font-semibold text-foreground">Priya Nair</div>
                    <div className="text-sm text-muted-foreground">CEO, Digital Boost Marketing</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-gradient-to-b from-background to-muted/5">
        <div className="container mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about our virtual office solutions for startups
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              {
                question: "Can I register my startup with a virtual office address?",
                answer: "Absolutely! Our virtual office address is fully compliant for all types of business registrations including OPC, LLP, and Private Limited companies."
              },
              {
                question: "What documents do I need to get started?",
                answer: "Just your basic identification documents. We'll guide you through the entire process and help with all required paperwork for registration."
              },
              {
                question: "Can I upgrade my plan as my startup grows?",
                answer: "Yes! Our plans are designed to scale with your business. You can upgrade anytime without any hassle or additional setup fees."
              },
              {
                question: "Do you provide support for funding applications?",
                answer: "While we don't provide funding directly, having a professional business address significantly improves your credibility with investors and lenders."
              }
            ].map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 * (index % 2) }}
              >
                <div className="h-full p-6 bg-background/80 backdrop-blur-sm rounded-2xl border border-border/50 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1">
                  <h4 className="text-lg font-semibold mb-3 text-foreground">{faq.question}</h4>
                  <p className="text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-br from-primary/80 to-primary/80">
      <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTkgMUgxdjU4IiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')]"></div>
        </div>
        <div className="container mx-auto px-4 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-white">
              Ready to Launch Your Startup in Kochi?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 text-white">
              Join the growing community of successful startups who started their journey with KommonSpace.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 px-8 py-6 text-md font-semibold rounded-full">
                <Phone className="w-5 h-5 mr-2" />
                Call +919633611224
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="bg-white/20 text-white border-2 border-white/20 hover:bg-white/5 px-8 py-6 text-md font-semibold rounded-full"
              >
                <Mail className="w-5 h-5 mr-2" />
                Email Us Today
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VirtualOfficeStartups;
