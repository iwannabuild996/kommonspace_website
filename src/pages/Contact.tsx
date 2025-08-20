import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";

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
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="text-center mb-10 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            We’d love to hear from you. Reach out via phone or email, or visit us at our office.
          </p>
        </div>

        <div className="max-w-3xl mx-auto gap-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-primary mb-4">Send us a message</h2>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input name="name" required className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input name="email" required type="email" className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea name="message" required className="w-full border rounded-md px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="How can we help?" />
              </div>
              <div className="flex justify-end">
                <Button type="submit" className=" bg-tertiary text-black font-semibold px-5 py-2 rounded-full border-2 border-tertiary hover:bg-transparent">
                  Submit
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
