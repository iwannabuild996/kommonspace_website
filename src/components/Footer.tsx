import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Footer = () => {
  const faqs = [
    {
      question: "Can I use the virtual office address for company registration?",
      answer: "Yes, our virtual office address can be used for all legal documentation and company registration purposes."
    },
    {
      question: "How quickly will I receive mail notifications?",
      answer: "You'll receive instant notifications via email and SMS whenever mail or packages arrive at your virtual office."
    },
    {
      question: "Is there a setup fee for virtual office services?",
      answer: "No setup fees! You only pay the monthly subscription. Cancel anytime with 30 days notice."
    }
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* FAQ Section */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h3>
            <div className="space-y-8">
              {faqs.map((faq, index) => (
                <div key={index} className="bg-gray-800 rounded-lg p-6">
                  <h4 className="text-lg font-semibold text-blue-400 mb-3">{faq.question}</h4>
                  <p className="text-gray-300">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center mb-4">
              <img 
                src="/lovable-uploads/ca92b9d6-d584-4cfd-9eef-3dc2b654a880.png" 
                alt="KommonSpace Logo" 
                className="h-12 mr-4 bg-white p-2 rounded"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Empowering businesses with professional virtual office solutions and flexible coworking spaces. 
              Your success is our mission.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                Get Started Today
              </Button>
              <Button size="sm" variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
                Book a Tour
              </Button>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Information</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-gray-300 text-sm">123 Business District</p>
                  <p className="text-gray-300 text-sm">Kochi, Kerala 682001</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-blue-400" />
                <p className="text-gray-300">+91 98765 43210</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-blue-400" />
                <p className="text-gray-300">hello@kommonspace.com</p>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="w-5 h-5 text-blue-400" />
                <p className="text-gray-300">Mon-Fri: 9AM-6PM</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#virtual-office-plans" className="block text-gray-300 hover:text-blue-400 transition-colors">
                Virtual Office Plans
              </a>
              <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                Coworking Spaces
              </a>
              <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                Meeting Rooms
              </a>
              <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                Business Registration
              </a>
              <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                About Us
              </a>
              <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                Contact
              </a>
            </div>
          </div>
        </div>

        {/* Location Map Placeholder */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <h4 className="text-lg font-semibold mb-4">Our Location</h4>
          <div className="bg-gray-800 rounded-lg p-8 text-center">
            <MapPin className="w-12 h-12 text-blue-400 mx-auto mb-4" />
            <p className="text-gray-300 mb-2">Visit us at our prime business location in Kochi</p>
            <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-800">
              View on Google Maps
            </Button>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-400">
            © 2024 KommonSpace. All rights reserved. | Privacy Policy | Terms of Service
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
