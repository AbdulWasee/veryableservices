
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-clean-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-4 text-clean-green">Very Able Services</h3>
            <p className="text-clean-gray mb-4">
              Professional cleaning and gardening services with attention to detail and customer satisfaction.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4 text-clean-green">Services</h4>
            <ul className="space-y-2">
              <li><Link to="/services/commercial" className="text-clean-gray hover:text-clean-cyan transition-colors">Commercial Cleaning</Link></li>
              <li><Link to="/services/office" className="text-clean-gray hover:text-clean-cyan transition-colors">Office Cleaning</Link></li>
              <li><Link to="/services/apartment" className="text-clean-gray hover:text-clean-cyan transition-colors">Apartment Cleaning</Link></li>
              <li><Link to="/services/house" className="text-clean-gray hover:text-clean-cyan transition-colors">House Cleaning</Link></li>
              <li><Link to="/services/end-of-lease" className="text-clean-gray hover:text-clean-cyan transition-colors">End of Lease Cleaning</Link></li>
              <li><Link to="/services/ndis" className="text-clean-gray hover:text-clean-cyan transition-colors">NDIS & Aged Care Cleaning</Link></li>
              <li><Link to="/services/gardening" className="text-clean-gray hover:text-clean-cyan transition-colors">Gardening Services</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4 text-clean-green">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-clean-gray hover:text-clean-cyan transition-colors">About Us</Link></li>
              <li><Link to="/contact" className="text-clean-gray hover:text-clean-cyan transition-colors">Contact Us</Link></li>
              <li><Link to="/services#faq"className="text-clean-gray hover:text-clean-cyan transition-colors">FAQ</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-medium mb-4 text-clean-green">Contact</h4>
            <ul className="space-y-2 text-clean-gray">
              <li>7/87-89, Meredith Street</li>
              <li>Bankstone, NSW, Australia</li>
              <li>Phone: +61476649815</li>
              <li>Phone: +61423718202</li>
              <li>Email: info@veryableservices.com</li>
              <li>Email: veryableservices@gmail.com</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-clean-gray/30 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-clean-gray text-sm">
            &copy; {currentYear} Very Able Services. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="text-clean-gray hover:text-clean-cyan transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-clean-gray hover:text-clean-cyan transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
