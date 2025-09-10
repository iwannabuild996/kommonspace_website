import { Button } from "@/components/ui/button";
import { Check, MapPin, Building, FileText, CreditCard, Shield, Users, Link, ArrowRight, Phone, Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface ListItem {
  id: number;
  text: string;
}

// Animation variants
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.8 } }
};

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
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-primary/10 pt-28 pb-24">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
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
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </motion.svg>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div 
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6"
            >
              Premium Business Solutions
            </motion.div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Virtual Office in <span className="bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">Kochi, Kerala</span>
            </h1>
            <motion.p 
              className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              Establish your business presence in Kochi with our premium virtual office services.
              Get a prestigious business address, mail handling, and complete business support.
            </motion.p>
            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <a href="#virtual-office-plans" className="block w-full sm:w-auto">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-primary to-primary/90 hover:opacity-90 text-white px-8 py-6 text-lg font-semibold rounded-full group transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  <span className="flex items-center">
                    View Plans & Pricing
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </a>
              <Button
                onClick={() => navigate("/contact")}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto border-2 border-primary/20 hover:border-primary/40 bg-white/50 backdrop-blur-sm text-foreground px-8 py-6 text-lg font-semibold rounded-full group transition-all duration-300 hover:shadow-lg"
              >
                <span className="flex items-center">
                  Book a Free Consultation
                  <Phone className="ml-2 w-4 h-4 group-hover:animate-pulse" />
                </span>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Location Details */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-16">
              <motion.span 
                className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Prime Business Location
              </motion.span>
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-foreground mb-6"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Strategic Location in <span className="text-primary">Kakkanad, Kochi</span>
              </motion.h2>
              <motion.p 
                className="text-lg text-muted-foreground max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Our virtual office is strategically located in the heart of Kochi's business district, offering you a prestigious address in one of Kerala's most sought-after locations.
              </motion.p>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div className="space-y-6">
                  <div className="flex items-start space-x-4 p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">Strategic Business Address</h3>
                      <p className="text-muted-foreground">10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Building className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">IT Hub Location</h3>
                      <p className="text-muted-foreground">Located in Kakkanad, the heart of Kochi's IT corridor with excellent connectivity to major business centers.</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-4 p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                    <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Shield className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-1">Government Approved</h3>
                      <p className="text-muted-foreground">Fully compliant address for company registration, GST, and all banking requirements.</p>
                    </div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div 
                className="bg-white rounded-2xl overflow-hidden shadow-xl border border-gray-100"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <div className="p-8">
                  <h3 className="text-2xl font-semibold text-foreground mb-6">Why Choose Kochi?</h3>
                  <ul className="space-y-4">
                    {[
                      { 
                        id: 1, 
                        text: "Major commercial hub of Kerala"
                      },
                      { 
                        id: 2, 
                        text: "Excellent connectivity to major cities"
                      },
                      { 
                        id: 3, 
                        text: "Growing IT and startup ecosystem"
                      },
                      { 
                        id: 4, 
                        text: "Business-friendly environment"
                      },
                      { 
                        id: 5, 
                        text: "Skilled workforce availability"
                      },
                      { 
                        id: 6, 
                        text: "Quality infrastructure and amenities"
                      }
                    ].map((item) => (
                      <motion.li 
                        key={item.id}
                        className="flex items-start space-x-3 group"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5 }}
                      >
                        <div className="flex-shrink-0 mt-1">
                          <div className="w-6 h-6 rounded-full bg-green-50 flex items-center justify-center text-green-500">
                            <Check className="w-3.5 h-3.5" />
                          </div>
                        </div>
                        <span className="text-muted-foreground group-hover:text-foreground transition-colors">{item.text}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Plans Section */}
      <VirtualOfficePlans />

      {/* Benefits Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-6xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-16">
              <motion.span 
                className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                Why Choose Us
              </motion.span>
              <motion.h2 
                className="text-3xl md:text-4xl font-bold text-foreground mb-6"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Benefits of Our <span className="text-primary">Virtual Office</span>
              </motion.h2>
              <motion.p 
                className="text-lg text-muted-foreground max-w-3xl mx-auto"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                Everything you need to establish and grow your business with a professional presence in Kochi.
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
              {[
                {
                  icon: <MapPin className="w-6 h-6" />,
                  title: "Prestigious Business Address",
                  description: "Establish credibility with a prime Kochi business address in the heart of the city's commercial district."
                },
                {
                  icon: <CreditCard className="w-6 h-6" />,
                  title: "Cost Effective Solution",
                  description: "Save up to 70% compared to traditional office space with no long-term leases or hidden costs."
                },
                {
                  icon: <FileText className="w-6 h-6" />,
                  title: "Legal & Compliance Ready",
                  description: "Fully compliant address for company registration, GST, and all banking requirements."
                },
                {
                  icon: <Users className="w-6 h-6" />,
                  title: "Professional Support Team",
                  description: "Dedicated team to handle your mail, calls, and business needs with the utmost professionalism."
                },
                {
                  icon: <Building className="w-6 h-6" />,
                  title: "Meeting Room Access",
                  description: "Access to well-equipped meeting rooms and business lounges for client meetings and presentations."
                },
                {
                  icon: <Shield className="w-6 h-6" />,
                  title: "Secure & Confidential",
                  description: "Your business information and mail are handled with the highest level of security and confidentiality."
                }
              ].map((feature, index) => (
                <motion.div 
                  key={index}
                  className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-br from-primary to-primary/90 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTkgMUgxdjU4IiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Establish Your Business in Kochi?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-3xl mx-auto">
              Get started with your virtual office today and give your business the professional presence it deserves in Kochi's premier business district.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.a 
                href="#virtual-office-plans"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="inline-block"
              >
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-lg font-semibold rounded-full shadow-lg"
                >
                  <span className="flex items-center">
                    View Pricing Plans
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </span>
                </Button>
              </motion.a>
              
              <motion.div 
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <Button
                  onClick={() => navigate("/contact")}
                  variant="outline"
                  size="lg"
                  className="border-2 border-white/30 bg-transparent text-white hover:bg-white/10 px-8 py-6 text-lg font-semibold rounded-full backdrop-blur-sm"
                >
                  <span className="flex items-center">
                    Get in Touch
                    <Phone className="ml-2 w-5 h-5" />
                  </span>
                </Button>
              </motion.div>
            </div>
            
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-white/80">
              <div className="flex items-center">
                <div className="flex -space-x-2 mr-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-white/20 border-2 border-white/30"></div>
                  ))}
                </div>
                <span>Trusted by 500+ businesses</span>
              </div>
              <div className="hidden sm:block w-px h-6 bg-white/30"></div>
              <div className="flex items-center">
                <div className="flex items-center text-amber-300 mr-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span>Rated 4.9/5 from 120+ reviews</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default VirtualOfficeKochi;
