import { motion } from 'framer-motion';
import { Star, Quote, ChevronRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const testimonials = [
  {
    name: "Priya Nair",
    business: "Digital Marketing Agency",
    quote: "KommonSpace's virtual office service gave my startup the professional credibility we needed. The mail handling is seamless, and having a prestigious business address has opened doors with bigger clients.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/43.jpg",
    date: "2 months ago"
  },
  {
    name: "Rajesh Kumar",
    business: "IT Consultant",
    quote: "The GST registration support was a game-changer for my consulting business. What would have taken weeks, KommonSpace helped me complete in days. Highly recommended for any entrepreneur in Kerala.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    date: "1 month ago"
  },
  {
    name: "Sneha Thomas",
    business: "E-commerce Startup",
    quote: "Starting at just ₹12,000/year, this service is incredibly affordable. The business address legitimized our online store, and customers trust us more. Best investment for any small business owner.",
    rating: 5,
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    date: "3 weeks ago"
  },
];

const Testimonials = () => {
  const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Customer Testimonials | KommonSpace</title>
        <meta name="description" content="Read real customer stories about our virtual and managed office solutions in Kochi." />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Customer Testimonials | KommonSpace" />
        <meta property="og:description" content="Read real customer stories about our virtual and managed office solutions in Kochi." />
        <meta property="og:url" content={canonicalUrl} />
        <meta name="twitter:title" content="Customer Testimonials | KommonSpace" />
        <meta name="twitter:description" content="Read real customer stories about our virtual and managed office solutions in Kochi." />
      </Helmet>

      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-transparent">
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

        <div className="container mx-auto px-4 relative z-10 py-12 mt-12 md:py-20">
          <div className="max-w-3xl mx-auto text-center">
            <motion.span
              className="inline-block text-sm font-medium text-primary mb-4 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              TESTIMONIALS
            </motion.span>

            <motion.h1
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              What Our Clients Say
            </motion.h1>

            <motion.p
              className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Join hundreds of successful businesses who trust KommonSpace for their business solutions
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex justify-center space-x-4"
            >
              <Button asChild size="lg" className="rounded-full">
                <Link to="/contact">Get Started</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="flex justify-between items-start mb-6">
                  {/* Author info and rating */}
                  <div className="flex-1">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 mr-3">
                        <div className="relative group">
                          <div className="absolute -inset-1 bg-gradient-to-r from-tertiary/30 to-primary/30 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
                          <img
                            className="relative h-10 w-10 rounded-full object-cover border-2 border-white"
                            src={testimonial.avatar}
                            alt={testimonial.name}
                          />
                        </div>
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 text-md">{testimonial.name}</h3>
                        <p className="text-xs text-gray-500">{testimonial.business}</p>
                      </div>
                    </div>

                    {/* Rating */}
                    <div className="flex items-center mt-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-3 h-3 ${i < testimonial.rating ? 'text-yellow-400 fill-current' : 'text-gray-200'}`}
                        />
                      ))}
                      <span className="ml-1 text-xs text-gray-400">{testimonial.date}</span>
                    </div>
                  </div>

                  {/* Decorative quote */}
                  <div className="text-gray-100 group-hover:text-tertiary transition-colors duration-300">
                    <Quote className="w-6 h-6 opacity-30" />
                  </div>
                </div>

                {/* Testimonial text */}
                <blockquote className="text-gray-700 text-sm leading-relaxed relative z-10">
                  "{testimonial.quote}"
                </blockquote>


              </motion.div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button asChild className="bg-tertiary hover:bg-tertiary/90 text-black font-medium rounded-full px-8 h-12 group transition-all duration-300 hover:shadow-lg">
              <Link to="/contact" className="flex items-center">
                Share Your Experience
                <ChevronRight className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Testimonials;
