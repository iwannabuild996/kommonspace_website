import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CallToActionBanner from "@/components/CallToActionBanner";
import { Building2, Users2, ShieldCheck, Cog, MapPin, Headphones, type LucideIcon } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Feature = ({ icon: Icon, title, desc }: { icon: LucideIcon; title: string; desc: string }) => (
  <div className="p-6 bg-white rounded-lg border border-gray-200">
    <div className="flex items-center mb-3">
      <Icon className="w-5 h-5 text-primary mr-2" />
      <h3 className="text-lg font-semibold text-primary">{title}</h3>
    </div>
    <p className="text-gray-600">{desc}</p>
  </div>
);

const ManagedOffice = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Managed Office in Kochi | Private, Fully Managed Workspaces | KommonSpace</title>
        <meta
          name="description"
          content="Flexible managed office solutions in Kochi (3–50 seats). Private branded spaces, IT-ready, security, onsite support, and prime locations."
        />
        <link rel="canonical" href={`${window.location.origin}/managed-office`} />
      
        <meta property="og:title" content="Managed Office in Kochi | Private, Fully Managed Workspaces | KommonSpace" />
        <meta property="og:description" content="Flexible managed office solutions in Kochi (3–50 seats). Private branded spaces, IT-ready, security, onsite support, and prime locations." />

        <meta property="og:url" content={`${window.location.origin}/managed-office`} />

        <meta name="twitter:title" content="Managed Office in Kochi | Private, Fully Managed Workspaces | KommonSpace" />
        <meta name="twitter:description" content="Flexible managed office solutions in Kochi (3–50 seats). Private branded spaces, IT-ready, security, onsite support, and prime locations." />
      </Helmet>
      <Navbar />

      {/* Hero */}
      <section className="bg-white border-b border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-primary leading-tight">
                Flexible Managed Office Solutions in Kochi
              </h1>
              <p className="text-gray-600 mt-4 max-w-xl">
                Move-in ready office spaces tailored to your team, fully managed by us. Focus on growth while we handle
                operations, utilities, and support.
              </p>
            </div>
            <div className="bg-primary/10 rounded-xl p-6 border border-primary/20">
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-white rounded-lg border">
                  <p className="text-3xl font-bold text-primary">100%+</p>
                  <p className="text-gray-500">Operational Support</p>
                </div>
                <div className="p-4 bg-white rounded-lg border">
                  <p className="text-3xl font-bold text-primary">24x7</p>
                  <p className="text-gray-500">Security & Access</p>
                </div>
                <div className="p-4 bg-white rounded-lg border">
                  <p className="text-3xl font-bold text-primary">Scalable</p>
                  <p className="text-gray-500">From 3 to 50 seats</p>
                </div>
                <div className="p-4 bg-white rounded-lg border">
                  <p className="text-3xl font-bold text-primary">Plug & Play</p>
                  <p className="text-gray-500">IT & Furniture ready</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <h2 className="text-2xl md:text-3xl font-bold text-primary mb-6">Why choose Managed Office</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Feature icon={Building2} title="Private & Branded" desc="Your own secured space with branding, meeting rooms, and collaboration areas." />
          <Feature icon={Cog} title="Fully Managed" desc="We handle housekeeping, utilities, IT, and facility management end-to-end." />
          <Feature icon={ShieldCheck} title="Secure" desc="Access control, CCTV, and compliance-ready infrastructure for teams." />
          <Feature icon={Users2} title="Team-Ready" desc="Ergonomic furniture, high-speed internet, conference rooms, and more." />
          <Feature icon={Headphones} title="Onsite Support" desc="Dedicated onsite support team for smooth operations and quick resolutions." />
          <Feature icon={MapPin} title="Prime Locations" desc="Strategic hubs across Kochi including Kakkanad and Infopark vicinity." />
        </div>
      </section>

      {/* CTA Banner reuse */}
      <CallToActionBanner />

      {/* Contact CTA */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="bg-primary/10 border border-primary/20 p-6 rounded-xl">
          <h3 className="text-xl font-semibold text-primary">Looking for a custom managed office?</h3>
          <p className="text-gray-600 mt-2">Tell us your team size, location preference, and move-in date. We’ll share options fast.</p>
          <div className="mt-4">
            <Button onClick={()=>navigate("/contact")} className="inline-block bg-tertiary text-black font-semibold px-5 py-2 rounded-full border-2 border-tertiary hover:bg-transparent">
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ManagedOffice;
