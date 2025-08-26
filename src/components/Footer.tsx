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
  return <footer id="contact" className="bg-white text-primary">
      {/* FAQ Section */}
      <div className="bg-white py-12">
        <div className="container mx-auto max-w-7xl px-4">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center mb-8 text-primary">Frequently Asked Questions</h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-primary/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Can I use the virtual office address for company registration?</h4>
                <p className="text-gray-600">Yes, our virtual office address is fully compliant for company registration, GST registration, and bank account opening.</p>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">How quickly can I get started?</h4>
                <p className="text-gray-600">You can start using your virtual office address immediately after signing up. We'll have everything set up within 24 hours.</p>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">What happens to my mail?</h4>
                <p className="text-gray-600">We collect all your mail and packages, notify you instantly, and you can either pick them up or have them forwarded to your preferred address.</p>
              </div>
              <div className="bg-primary/10 p-6 rounded-lg">
                <h4 className="font-semibold mb-3 text-primary">Is there a contract period?</h4>
                <p className="text-gray-600">Our virtual office plans are flexible with monthly billing. You can upgrade, downgrade, or cancel anytime with 30 days notice.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12 bg-[#111827]">
        <div className="mx-auto max-w-7xl px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <Link to="/" className="bg-white rounded-md p-2">
                  <img src="/lovable-uploads/3c4001c2-6d41-4f8e-9912-0c9008f9b116.png" alt="KommonSpace Logo" className="h-12 mr-4" />
                </Link>
              </div>
              <p className="text-gray-200 mb-6 leading-relaxed max-w-lg">
                Empowering businesses with professional virtual office solutions and flexible coworking spaces. 
                Your success is our mission.
              </p>
              <Button onClick={() =>
                window.open(
                  `https://wa.me/919633611224?text=Hello%20KommonSpace`,
                  "_blank"
                )
              } className="bg-tertiary font-semibold rounded-full border-2 border-tertiary text-black hover:bg-transparent hover:text-tertiary ">
                Start Your Journey
              </Button>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-tertiary">Contact Info</h4>
              <div className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 text-tertiary mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Loomian Developers Pvt Ltd,
10/1744, 1st Floor, Sowbhagya building, Athani, Kakkanad, Kochi, 682030</span>
                </div>
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-tertiary mr-3 flex-shrink-0" />
                  <span className="text-gray-200">+919633611224</span>
                </div>
                <div className="flex items-center">
                  <Mail className="w-5 h-5 text-tertiary mr-3 flex-shrink-0" />
                  <span className="text-gray-200">hello@kommonspace.com</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-5 h-5 text-tertiary mr-3 flex-shrink-0" />
                  <span className="text-gray-200">Mon-Fri: 9AM-6PM</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-lg font-semibold mb-4 text-tertiary">Quick Links</h4>
              <div className="space-y-2">
                <Link to="/virtual-office-kochi" className="block text-gray-200 hover:text-primary transition-colors">
                  Virtual Office Kochi
                </Link>
                <Link to="/virtual-office-kakkanad" className="block text-gray-200 hover:text-primary transition-colors">
                  Virtual Office Kakkanad
                </Link>
                <Link to="/virtual-office-for-startups-kochi" className="block text-gray-200 hover:text-primary transition-colors">
                  For Startups
                </Link>
                <Link to="/company-registration-virtual-office-kochi" className="block text-gray-200 hover:text-primary transition-colors">
                  Company Registration
                </Link>
                <Link to="/gst-registration-virtual-office-kochi" className="block text-gray-200 hover:text-primary transition-colors">
                  GST Registration
                </Link>
                <Link to="/managed-office" className="block text-gray-200 hover:text-primary transition-colors">
                  Managed Office
                </Link>
                <Link to="/testimonials" className="block text-gray-200 hover:text-primary transition-colors">
                  Testimonials
                </Link>
                <Link to="/privacy-policy" className="block text-gray-200 hover:text-primary transition-colors">
                  Privacy Policy
                </Link>
                <Link to="/terms-of-service" className="block text-gray-200 hover:text-primary transition-colors">
                  Terms of Service
                </Link>
                <Link to="/refund-policy" className="block text-gray-200 hover:text-primary transition-colors">
                  Refund Policy
                </Link>
                <Link to="/shipping-policy" className="block text-gray-200 hover:text-primary transition-colors">
                  Shipping Policy
                </Link>
              </div>
            </div>
          </div>
        </div>
        
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-300 py-6 bg-[#111827]">
        <div className="container mx-auto px-4">
          <div className="text-center text-gray-400">
            <p>&copy; 2024 KommonSpace. All rights reserved. | Designed for modern businesses.</p>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;