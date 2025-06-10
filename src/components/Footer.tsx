import { Button } from "@/components/ui/button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const scrollToPlans = () => {
    const plansSection = document.getElementById('virtual-office-plans');
    plansSection?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <footer id="contact" className="bg-gray-900 text-white">
      {/* FAQ Section */}
      <div className="bg-gray-800 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-blue-400">Frequently Asked Questions</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-700 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-blue-300">Can I use the virtual office address for company registration?</h4>
                <p className="text-gray-300">Yes, our virtual office address is fully compliant for company registration, GST registration, and bank account opening.</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-blue-300">How quickly can I get started?</h4>
                <p className="text-gray-300">You can start using your virtual office address immediately after signing up. We'll have everything set up within 24 hours.</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-blue-300">What happens to my mail?</h4>
                <p className="text-gray-300">We collect all your mail and packages, notify you instantly, and you can either pick them up or have them forwarded to your preferred address.</p>
              </div>
              <div className="bg-gray-700 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-blue-300">Is there a contract period?</h4>
                <p className="text-gray-300">Our virtual office plans are flexible with monthly billing. You can upgrade, downgrade, or cancel anytime with 30 days notice.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <img src="/lovable-uploads/ca92b9d6-d584-4cfd-9eef-3dc2b654a880.png" alt="KommonSpace Logo" className="h-12 mr-4 bg-white p-2 rounded" />
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">
                Empowering businesses with professional virtual office solutions and flexible coworking spaces. 
                Your success is our mission.
              </p>
              <Button onClick={scrollToPlans} className="bg-blue-600 hover:bg-blue-700 text-white">
                Start Your Journey
              </Button>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">+91 9876543210</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">hello@kommonspace.com</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-blue-400 mr-3 flex-shrink-0" />
                  <span className="text-gray-300">Mon-Fri: 9AM-6PM</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-blue-400">Quick Links</h4>
              <div className="space-y-2">
                <button onClick={scrollToPlans} className="block text-gray-300 hover:text-blue-400 transition-colors text-left">
                  Virtual Office Plans
                </button>
                <Link to="/virtual-office-kochi" className="block text-gray-300 hover:text-blue-400 transition-colors">
                  Virtual Office Kochi
                </Link>
                <button onClick={() => {
                const section = document.getElementById('coworking-teaser');
                section?.scrollIntoView({
                  behavior: 'smooth'
                });
              }} className="block text-gray-300 hover:text-blue-400 transition-colors text-left">
                  Coworking Space
                </button>
                <button onClick={() => {
                const section = document.getElementById('testimonials');
                section?.scrollIntoView({
                  behavior: 'smooth'
                });
              }} className="block text-gray-300 hover:text-blue-400 transition-colors text-left">
                  Testimonials
                </button>
                <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                  Privacy Policy
                </a>
                <a href="#" className="block text-gray-300 hover:text-blue-400 transition-colors">
                  Terms of Service
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400">
            <p>&copy; 2024 KommonSpace. All rights reserved. | Designed for modern businesses.</p>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;
