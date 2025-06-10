
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import CoworkingTeaser from "@/components/CoworkingTeaser";
import Testimonials from "@/components/Testimonials";
import CallToActionBanner from "@/components/CallToActionBanner";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <VirtualOfficePlans />
      <CoworkingTeaser />
      <Testimonials />
      <CallToActionBanner />
      <Footer />
    </div>
  );
};

export default Index;
