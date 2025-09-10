import { motion } from 'framer-motion';
import { Building2, Users2, ShieldCheck, MapPin, Headphones, type LucideIcon, ArrowRight, Wifi, Coffee, Monitor, Zap } from 'lucide-react';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import CallToActionBanner from '@/components/CallToActionBanner';

const MiniFeature = ({ icon: Icon, title, description }: { icon: LucideIcon; title: string; description: string }) => (
  <motion.div
    whileHover={{ y: -4 }}
    whileTap={{ scale: 0.98 }}
    className="group relative overflow-hidden p-6 bg-white/50 backdrop-blur-sm rounded-xl border border-gray-100 hover:border-primary/20 transition-all duration-300 hover:shadow-lg"
  >
    <div className="flex items-start">
      <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-300">
        <Icon className="h-5 w-5" />
      </div>
      <div className="ml-4">
        <h3 className="text-sm font-semibold text-gray-900 group-hover:text-primary transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
    </div>
  </motion.div>
);

const ManagedOffice = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-white">
      <Helmet>
        <title>Managed Office in Kochi | Private, Fully Managed Workspaces | KommonSpace</title>
        <meta
          name="description"
          content="Fully managed office spaces in Kochi with premium amenities, professional support, and flexible terms. Move-in ready workspaces for teams of all sizes."
        />
        <link rel="canonical" href={`${window.location.origin}/managed-office`} />
      </Helmet>
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-transparent py-24 md:py-32">
        {/* Background */}

        {/* Animated grid */}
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

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="relative z-10"
            >
              <div className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                Premium Managed Offices
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Fully Managed Office Spaces
                <span className="block text-primary mt-2">in Kochi</span>
              </h1>
              <p className="text-lg text-gray-500 mb-8 max-w-xl leading-relaxed">
                Move into a professionally managed office space with all amenities included. Focus on your business while we handle the rest.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-base font-medium rounded-full transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Get Started
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="outline"
                  className="bg-white/90 hover:bg-white text-gray-700 border-gray-200 px-8 py-6 text-base font-medium rounded-full transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-md"
                >
                  View Pricing
                </Button>
              </div>

            </motion.div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg">
              <MiniFeature
                icon={Building2}
                title="Prime Locations"
                description="Prestigious business addresses in Kochi"
              />
              <MiniFeature
                icon={Users2}
                title="Flexible Terms"
                description="Monthly or annual contracts available"
              />
              <MiniFeature
                icon={ShieldCheck}
                title="All Inclusive"
                description="Utilities, maintenance & support included"
              />
              <MiniFeature
                icon={Headphones}
                title="Dedicated Support"
                description="24/7 professional assistance"
              />
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Everything Included in Your Managed Office
            </h2>
            <p className="text-lg text-gray-500 max-w-3xl mx-auto">
              We take care of all the details so you can focus on what matters most - growing your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <MiniFeature
              icon={Wifi}
              title="High-Speed Internet"
              description="Enterprise-grade connectivity with 99.9% uptime guarantee"
            />
            <MiniFeature
              icon={Monitor}
              title="Fully Furnished"
              description="Ergonomic furniture and modern workstations"
            />
            <MiniFeature
              icon={ShieldCheck}
              title="Security"
              description="24/7 security, CCTV, and access control"
            />
            <MiniFeature
              icon={Users2}
              title="Meeting Rooms"
              description="Access to well-equipped meeting spaces"
            />
            <MiniFeature
              icon={Coffee}
              title="Pantry & Breakout"
              description="Refreshment areas with complimentary beverages"
            />
            <MiniFeature
              icon={Zap}
              title="Utilities & Maintenance"
              description="All bills and maintenance included"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-white">
            <div className="absolute inset-0 opacity-5">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNTkgMUgxdjU4IiBzdHJva2U9IiNmZmYiIHN0cm9rZS13aWR0aD0iMSIgc3Ryb2tlLW9wYWNpdHk9IjAuMSIvPjwvc3ZnPg==')]"></div>
            </div>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Elevate Your Workspace?</h2>
              <p className="text-lg text-white/90 mb-8">
                Schedule a tour of our premium managed office spaces and experience the KommonSpace difference.
              </p>
              <Button
                onClick={() => navigate('/contact')}
                className="bg-white text-primary hover:bg-gray-100 px-8 py-6 text-base font-medium rounded-full transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                Get Started Today
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Prime Locations Across Kochi
            </h2>
            <p className="text-lg text-gray-500 max-w-3xl mx-auto">
              Our managed offices are strategically located in Kochi's most prestigious business districts.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Kakkanad',
                address: 'Infopark Phase 1, Seaport-Airport Road',
                features: ['Near IT Parks', 'Premium Business District', 'Easy Access to Metro']
              },
              {
                name: 'MG Road',
                address: 'Marine Drive, Ernakulam',
                features: ['City Center Location', 'Luxury Business Address', 'Premium Retail & Dining']
              },
              {
                name: 'Vytilla',
                address: 'Vytilla Mobility Hub',
                features: ['Transportation Hub', 'Upcoming Business District', 'Excellent Connectivity']
              }
            ].map((location, index) => (
              <motion.div
                key={location.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition-shadow duration-300"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <MapPin className="h-5 w-5 text-primary mr-2" />
                    <h3 className="text-xl font-bold text-gray-900">{location.name}</h3>
                  </div>
                  <p className="text-gray-600 mb-4">{location.address}</p>
                  <ul className="space-y-2">
                    {location.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm text-gray-500">
                        <svg className="h-4 w-4 text-primary mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CallToActionBanner />

      <Footer />
    </div>
  );
};

export default ManagedOffice;
