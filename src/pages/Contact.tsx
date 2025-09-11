import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Contact = () => {
  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    const whatsappMessage = `Name: ${name}\nEmail: ${email}\nMessage: ${message}`;
    const whatsappUrl = `https://wa.me/+919633611224?text=${encodeURIComponent(whatsappMessage)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Contact Us | KommonSpace</title>
        <meta
          name="description"
          content="Get in touch with KommonSpace for virtual office, managed office, and coworking space inquiries in Kochi."
        />
        <link rel="canonical" href={`${window.location.origin}/contact`} />
        <meta property="og:title" content="Contact Us | KommonSpace" />
        <meta property="og:description" content="Get in touch with KommonSpace for virtual office, managed office, and coworking space inquiries in Kochi." />
        <meta property="og:url" content={`${window.location.origin}/contact`} />
        <meta name="twitter:title" content="Contact Us | KommonSpace" />
        <meta name="twitter:description" content="Get in touch with KommonSpace for virtual office, managed office, and coworking space inquiries in Kochi." />
      </Helmet>

      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-transparent ">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-tertiary/15 to-tertiary/10 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

        {/* Animated grid with Framer Motion */}
        <motion.svg
          className="absolute inset-0 w-full h-full text-primary/30"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            {/* Animate the grid itself instead of moving rect */}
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
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke="currentColor"
                strokeWidth="0.5"
              />
            </motion.pattern>

            <radialGradient id="fade" cx="50%" cy="50%" r="70%">
              <stop offset="0%" stopColor="white" stopOpacity="1" />
              <stop offset="100%" stopColor="white" stopOpacity="0" />
            </radialGradient>

            <mask id="fade-mask" maskUnits="userSpaceOnUse">
              <rect width="100%" height="100%" fill="url(#fade)" />
            </mask>
          </defs>

          {/* Fixed rect covering whole area */}
          <rect
            width="100%"
            height="100%"
            fill="url(#grid)"
            mask="url(#fade-mask)"
          />
        </motion.svg>
      </div>

        <div className="container mx-auto px-4 relative z-10 py-12 mt-12 md:py-24">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              className="inline-block text-sm font-medium text-primary mb-4 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              GET IN TOUCH
            </motion.span>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              Contact Us
            </motion.h1>

            <motion.p
              className="text-lg text-muted-foreground max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              We'd love to hear from you. Reach out via phone or email, or visit us at our office.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div 
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-3xl font-bold  mb-2">Send us a message</h2>
                <p className="text-muted-foreground mb-8">We'll get back to you as soon as possible</p>
              </motion.div>
              
              <form className="space-y-6" onSubmit={handleSubmit}>
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 }}
                >
                  <div className="relative group">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-1.5 group-focus-within:text-primary transition-colors duration-200">Name</label>
                    <div className="relative">
                      <input 
                        id="name"
                        name="name" 
                        required 
                        className="w-full border-2 border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 bg-white/50 backdrop-blur-sm" 
                        placeholder="Your name"
                      />
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/20 pointer-events-none transition-all duration-300"></div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.15 }}
                >
                  <div className="relative group">
                    <label htmlFor="email" className="block text-sm font-medium text-gray-600 mb-1.5 group-focus-within:text-primary transition-colors duration-200">Email</label>
                    <div className="relative">
                      <input 
                        id="email"
                        name="email" 
                        required 
                        type="email" 
                        className="w-full border-2 border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 bg-white/50 backdrop-blur-sm" 
                        placeholder="you@example.com"
                      />
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/20 pointer-events-none transition-all duration-300"></div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <div className="relative group">
                    <label htmlFor="message" className="block text-sm font-medium text-gray-600 mb-1.5 group-focus-within:text-primary transition-colors duration-200">Message</label>
                    <div className="relative">
                      <textarea 
                        id="message"
                        name="message" 
                        required 
                        rows={5}
                        className="w-full border-2 border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50 transition-all duration-300 bg-white/50 backdrop-blur-sm resize-none" 
                        placeholder="How can we help you today?"
                      />
                      <div className="absolute inset-0 rounded-xl border-2 border-transparent group-hover:border-primary/20 pointer-events-none transition-all duration-300"></div>
                    </div>
                  </div>
                </motion.div>
                
                <motion.div
                  className="pt-2"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.3 }}
                >
                  <Button 
                    type="submit" 
                    className="w-full text-white font-semibold py-3.5 rounded-full border-0 hover:shadow-lg hover:scale-[1.02] active:scale-100 transition-all duration-300 group"
                  >
                    <span className="relative z-10 flex items-center justify-center">
                      <span >
                        Send Message
                      </span>
                      <ChevronRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300" />
                    </span>
                  </Button>
                </motion.div>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100 h-full">
                <h3 className="text-xl font-semibold text-foreground mb-8">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-primary/5 p-2 rounded-lg text-primary">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-sm font-medium text-gray-500">Our Location</h4>
                      <p className="text-foreground mt-1">Loomian Developers Pvt Ltd,<br/>10/1744, 1st Floor,<br/>Sowbhagya building, Athani,<br/>Kakkanad, Kochi - 682030</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-primary/5 p-2 rounded-lg text-primary">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-sm font-medium text-gray-500">Phone Number</h4>
                      <a href="tel:+919633611224" className="text-foreground hover:text-primary transition-colors duration-200">+91 96336 11224</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-primary/5 p-2 rounded-lg text-primary">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-sm font-medium text-gray-500">Email Address</h4>
                      <a href="mailto:hello@kommonspace.in" className="text-foreground hover:text-primary transition-colors duration-200">hello@kommonspace.in</a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-primary/5 p-2 rounded-lg text-primary">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="ml-4">
                      <h4 className="text-sm font-medium text-gray-500">Working Hours</h4>
                      <p className="text-foreground">Monday - Saturday: 9:00 AM - 6:00 PM</p>
                      <p className="text-foreground">Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 bg-tertiary/10">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100">
            <div className="h-96 w-full">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.999!2d76.320!3d10.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b080d0f8c5f5f5f%3A0x5f5f5f5f5f5f5f5f!2sLoomian%20Developers%20Pvt%20Ltd!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin&z=17&markers=10.0%2C76.32&marker_color=0x3B82F6" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy"
                title="KommonSpace Location"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
