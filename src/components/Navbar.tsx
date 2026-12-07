
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="sticky top-0 bg-white shadow-sm z-50">
      <div className="container mx-auto px-4 flex items-center justify-between h-16">
        <Link to="/" className="flex items-center">
          <div className="flex flex-col items-center">
            <div className="flex items-center space-x-3 text-lg md:text-xl font-bold text-clean-black">
              <span className="border-r border-clean-black pr-3">V</span>
              <span className="border-r border-clean-black pr-3">A</span>
              <span>S</span>
            </div>
            <div className="text-xs md:text-sm text-clean-black tracking-wider">
              VERY ABLE SERVICES
            </div>
          </div>
        </Link>

        <nav className="hidden md:flex items-center space-x-6">
          <Link to="/" className="relative font-medium text-clean-black hover:text-clean-cyan transition-all duration-300 px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:shadow-lg hover:scale-105 active:scale-95 group">
            <span className="relative z-10">Home</span>
            <div className="absolute inset-0 bg-gradient-to-r from-clean-cyan/20 to-clean-green/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          </Link>
          <Link to="/services" className="relative font-medium text-clean-black hover:text-clean-cyan transition-all duration-300 px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:shadow-lg hover:scale-105 active:scale-95 group">
            <span className="relative z-10">Services</span>
            <div className="absolute inset-0 bg-gradient-to-r from-clean-cyan/20 to-clean-green/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          </Link>
          <Link to="/about" className="relative font-medium text-clean-black hover:text-clean-cyan transition-all duration-300 px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:shadow-lg hover:scale-105 active:scale-95 group">
            <span className="relative z-10">About</span>
            <div className="absolute inset-0 bg-gradient-to-r from-clean-cyan/20 to-clean-green/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          </Link>
          <Link to="/contact" className="relative font-medium text-clean-black hover:text-clean-cyan transition-all duration-300 px-3 py-2 rounded-md hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:shadow-lg hover:scale-105 active:scale-95 group">
            <span className="relative z-10">Contact</span>
            <div className="absolute inset-0 bg-gradient-to-r from-clean-cyan/20 to-clean-green/20 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
          </Link>
          <ThemeToggle />
          <Link to="/contact">
            <Button className="bg-clean-cyan hover:bg-clean-cyan/90 text-white hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10">Get Quote</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </Button>
          </Link>
        </nav>

        <div className="md:hidden flex items-center space-x-3">
          <ThemeToggle />
          <button
            onClick={toggleMenu}
            className="p-2 text-clean-black focus:outline-none"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white shadow-lg animate-fade-in">
          <div className="container mx-auto px-4 py-3 space-y-2">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md font-medium text-clean-black hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:text-clean-cyan hover:shadow-md transition-all duration-300 active:scale-95"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/services"
              className="block px-3 py-2 rounded-md font-medium text-clean-black hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:text-clean-cyan hover:shadow-md transition-all duration-300 active:scale-95"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              to="/about"
              className="block px-3 py-2 rounded-md font-medium text-clean-black hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:text-clean-cyan hover:shadow-md transition-all duration-300 active:scale-95"
              onClick={() => setIsMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md font-medium text-clean-black hover:bg-gradient-to-r hover:from-clean-cyan/10 hover:to-clean-green/10 hover:text-clean-cyan hover:shadow-md transition-all duration-300 active:scale-95"
              onClick={() => setIsMenuOpen(false)}
            >
              Contact
            </Link>



            <Link
              to="/contact"
              className="block w-full"
              onClick={() => setIsMenuOpen(false)}
            >
              <Button className="w-full bg-clean-cyan hover:bg-clean-cyan/90 text-white mt-3 hover:shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative overflow-hidden group">
                <span className="relative z-10">Get Quote</span>
                <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
