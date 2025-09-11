import { Button } from "@/components/ui/button";
import { MapPin, Mails, Shield, Star } from "lucide-react";
import { motion } from "framer-motion";
import heroImg from '@/assets/hero.webp'

const MiniFeature = ({ icon: Icon, title }: { icon: React.ElementType; title: string }) => (
  <motion.div
    whileHover={{ y: -4 }}
    whileTap={{ scale: 0.97 }}
    className=" relative "
  >
    <div className="relative z-10 h-full p-4 bg-white/50 rounded-xl border border-gray-100 hover:border-primary/30 transition-all duration-300 group-hover:shadow-lg overflow-hidden">
      <div className="flex items-center space-x-3">
        <motion.div
          className="p-2.5 rounded-xl bg-primary/20 text-primary flex-shrink-0"
          whileHover={{ rotate: 5, scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 500, damping: 15 }}
        >
          <Icon className="w-5 h-5" />
        </motion.div>
        <div className="space-y-1">
          <h3 className="text-sm font-sans font-semibold text-gray-800 group-hover:text-gray-900 transition-colors">
            {title}
          </h3>
        </div>
      </div>
    </div>
  </motion.div>
);

const Hero = () => {
  const scrollToPlans = () => {
    const plansSection = document.getElementById("pricing");
    plansSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white h-full">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-tertiary/15 to-tertiary/10 backdrop-blur-sm" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent" />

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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-28 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-medium mb-4 border border-primary/10 hover:border-primary/20 transition-colors"
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-primary mr-2"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <span className="relative text-xs">
                Redefining Modern Workspaces
                <span className="absolute  left-0 w-full h-0.5 bg-primary/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight"
            >
              The{" "}
              <span className="relative">
                <span className="relative z-10 text-primary">Smarter Office</span>
              </span>{" "}
              for Modern Businesses
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="text-lg text-gray-500 mb-4 max-w-xl leading-relaxed"
            >
              Get your company professionally represented with a premium coworking address, complete with mail handling
              and full business support.
            </motion.p>

            {/* CTA with Mini Feature Cards */}
            <div className="flex flex-col gap-6 max-w-xl">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="group">
                <motion.div
                  className="relative overflow-hidden rounded-lg w-full sm:w-auto"
                >
                  <Button
                    onClick={scrollToPlans}
                    size="lg"
                    className="relative rounded-full "
                  >
                    <span className="relative z-10 flex items-center font-semibold text-md">
                      Explore Office Plans
                      <motion.span
                        className="ml-2"
                        initial={{ x: 0 }}
                        whileHover={{ x: 3 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                      >
                        →
                      </motion.span>
                    </span>
                  </Button>
                </motion.div>
              </motion.div>


              <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-500">
                <div className="flex items-center">
                  <div className="flex -space-x-2 mr-3">
                    <img 
                      src="https://randomuser.me/api/portraits/women/43.jpg" 
                      alt="Business owner"
                      className="w-8 h-8 rounded-full bg-white/20 border-2 border-white"
                    />
                    <img 
                      src="https://randomuser.me/api/portraits/men/32.jpg" 
                      alt="Business owner"
                      className="w-8 h-8 rounded-full bg-white/20 border-2 border-white"
                    />
                    <img 
                      src="https://randomuser.me/api/portraits/women/68.jpg" 
                      alt="Business owner"
                      className="w-8 h-8 rounded-full bg-white/20 border-2 border-white"
                    />
                  </div>
                  <span>Trusted by 500+ businesses</span>
                </div>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-2 md:grid-cols-3  gap-3">
                <MiniFeature icon={MapPin} title="Prestigious Address" />
                <MiniFeature icon={Mails} title="Mail Handling" />
                <MiniFeature icon={Shield} title="Business Support" />
              </div>

            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <motion.div 
              className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white"
              initial={{ y: 0 }}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <img
                src={heroImg}
                alt="Modern office building"
                className="w-full h-[400px] object-cover transform hover:scale-105 transition-transform duration-500"
                loading="eager"
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
