import { MapPin, Phone, Mail, Instagram, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const quickLinks = [
    { name: 'Virtual Office Kochi', path: '/virtual-office-kochi' },
    { name: 'Virtual Office Kakkanad', path: '/virtual-office-kakkanad' },
    { name: 'For Startups', path: '/virtual-office-for-startups-kochi' },
    { name: 'Company Registration', path: '/company-registration-virtual-office-kochi' },
    { name: 'GST Registration', path: '/gst-registration-virtual-office-kochi' },
    { name: 'Managed Office', path: '/managed-office' },
  ];

  const companyLinks = [
    { name: 'Home', path: '/' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Terms of Service', path: '/terms-of-service' },
    { name: 'Refund Policy', path: '/refund-policy' },
    { name: 'Shipping Policy', path: '/shipping-policy' },
  ];

  const socialLinks = [
    { icon: Instagram, url: 'https://instagram.com/kommonspace', label: 'Instagram' },
    { icon: Linkedin, url: 'https://linkedin.com/company/kommonspace', label: 'LinkedIn' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer */}
      <div className="py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Company Info - Takes up 6 columns on md+ screens */}
          <div className="md:col-span-6 lg:col-span-5">
            <div className="flex items-center mb-6">
              <Link to="/" className="bg-white rounded-md p-2">
                <img 
                  src="/lovable-uploads/3c4001c2-6d41-4f8e-9912-0c9008f9b116.png" 
                  alt="KommonSpace Logo" 
                  className="h-10" 
                />
              </Link>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-sm">
              Empowering businesses with professional virtual office solutions and flexible coworking spaces in Kochi. 
              Your success is our mission.
            </p>
            <div className="flex space-x-4 mb-8">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links - Takes up 3 columns on md+ screens */}
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company - Takes up 3 columns on md+ screens */}
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="text-lg font-semibold text-white mb-6">Company</h4>
            <ul className="space-y-3">
              {companyLinks.map((link, index) => (
                <li key={index}>
                  <Link 
                    to={link.path} 
                    className="text-gray-400 text-sm hover:text-white transition-colors flex items-center group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-tertiary mr-2 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - Takes up 6 columns on md+ screens */}
          <div className="md:col-span-6 lg:col-span-3">
            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 text-tertiary mt-0.5 mr-3 flex-shrink-0" />
                <span className="text-gray-400 text-sm">
                  Loomian Developers Pvt Ltd,<br />
                  10/1744, 1st Floor,<br />
                  Sowbhagya building, Athani,<br />
                  Kakkanad, Kochi - 682030
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 text-tertiary mr-3 flex-shrink-0" />
                <a href="tel:+919633611224" className="text-gray-400 text-sm hover:text-white transition-colors">
                  +91 96336 11224
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 text-tertiary mr-3 flex-shrink-0" />
                <a href="mailto:hello@kommonspace.com" className="text-gray-400 text-sm hover:text-white transition-colors">
                  hello@kommonspace.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex flex-col items-center md:items-start">
              <p className="text-gray-500 text-sm">
                &copy; {currentYear} KommonSpace. All rights reserved.
              </p>
              <span className="text-white/80 text-xs mt-1">
                Powered by <a href="https://www.iwannabuild.com/" target="_blank" rel="noopener noreferrer" className="underline hover:text-primary transition-colors">IWB</a>
              </span>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              {legalLinks.map((link, index) => (
                <Link 
                  key={index}
                  to={link.path} 
                  className="text-xs text-gray-500 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <p className="text-gray-500 text-xs text-center md:text-left mt-4">
            KommonSpace is a private service provider, not a government body. Registrations are filed with the relevant government portals on your behalf.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;