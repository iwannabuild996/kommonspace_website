import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TestimonialsSection from "@/components/Testimonials";
import { Helmet } from "react-helmet-async";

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
      <TestimonialsSection />
      <Footer />
    </div>
  );
};

export default Testimonials;
