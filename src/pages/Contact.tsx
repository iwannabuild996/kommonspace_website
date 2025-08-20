import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10">
        <div className="text-center mb-10 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            We’d love to hear from you. Reach out via phone or email, or visit us at our office.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-4 bg-primary/10 p-6 rounded-lg">
            <div className="flex items-start">
              <MapPin className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <p className="text-gray-700">Loomian Developers Pvt Ltd,<br/>10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030</p>
            </div>
            <div className="flex items-center">
              <Phone className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <p className="text-gray-700">+919633611224</p>
            </div>
            <div className="flex items-center">
              <Mail className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <p className="text-gray-700">hello@kommonspace.com</p>
            </div>
            <div className="flex items-center">
              <Clock className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
              <p className="text-gray-700">Mon-Fri: 9AM-6PM</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-primary mb-4">Send us a message</h2>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Your name" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea className="w-full border rounded-md px-3 py-2 h-28 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="How can we help?" />
              </div>
              <button type="submit" className="bg-tertiary text-black font-semibold px-5 py-2 rounded-full border-2 border-tertiary hover:bg-transparent">
                Submit
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
