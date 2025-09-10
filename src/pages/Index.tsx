
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WorkspaceGallery from "@/components/WorkspaceGallery";
import VirtualOfficePlans from "@/components/VirtualOfficePlans";
import CoworkingTeaser from "@/components/CoworkingTeaser";
import CallToActionBanner from "@/components/CallToActionBanner";
import Footer from "@/components/Footer";
import { Helmet } from "react-helmet-async";
import FAQSection from "@/components/FAQSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Virtual Office & Coworking Space in Kochi | KommonSpace</title>
        <meta
          name="description"
          content="Start your business in Kochi with KommonSpace. Virtual Office plans from ₹499/month include business address, mail handling, GST & company registration. Coworking spaces also available."
        />
        <link rel="canonical" href={`${window.location.origin}/`} />
      
        <meta property="og:title" content="Virtual Office & Coworking Space in Kochi | KommonSpace" />
        <meta property="og:description" content="Start your business in Kochi with KommonSpace. Virtual Office plans from ₹499/month include business address, mail handling, GST & company registration. Coworking spaces also available." />

        <meta property="og:url" content={`${window.location.origin}/`} />

        <meta name="twitter:title" content="Virtual Office & Coworking Space in Kochi | KommonSpace" />
        <meta name="twitter:description" content="Start your business in Kochi with KommonSpace. Virtual Office plans from ₹499/month include business address, mail handling, GST & company registration. Coworking spaces also available." />
      </Helmet>
      <Navbar />
      <main>
        <Hero />
        <VirtualOfficePlans />
        <WorkspaceGallery />
        <CoworkingTeaser />
        <CallToActionBanner />
        <FAQSection />
        <Footer />
      </main>
    </div>
  );
};

export default Index;
