
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Linkedin, MessageCircle, ArrowRight, ChevronDown } from 'lucide-react';

// Pages
import Home from './pages/Home';
import Services from './pages/Services';
import ArrivalServices from './pages/ArrivalServices';
import HouseHunting from './pages/HouseHunting';
import CityTours from './pages/CityTours';
import Safaris from './pages/Safaris';
import ItineraryPlanning from './pages/ItineraryPlanning';
import Community from './pages/Community';
import About from './pages/About';
import Contact from './pages/Contact';
import StaysEscapes from './pages/StaysEscapes';

// Components
import Footer from './components/Footer';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  const navLinks = [
    { name: 'Relocation', path: '/arrival' },
    { name: 'Stays', path: '/stays' },
    { name: 'Tours', path: '/city-tours' },
    { name: 'Safaris', path: '/safaris' },
    { name: 'Community', path: '/community' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-serif font-bold text-brandGreen">SAFARI KENYA</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button 
                className="text-gray-700 hover:text-brandGreen font-medium flex items-center gap-1 transition-colors"
                onMouseEnter={() => setServicesOpen(true)}
              >
                Services <ChevronDown size={16} />
              </button>
              <div 
                className={`absolute left-0 mt-2 w-56 bg-white border border-gray-100 rounded-lg shadow-xl py-2 transition-all duration-200 ${servicesOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-2 invisible'}`}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <Link to="/services" className="block px-4 py-2 text-sm font-bold text-brandGold hover:bg-brandGreen hover:text-white border-b border-gray-50">All Services</Link>
                <Link to="/arrival" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brandGreen hover:text-white">Arrival & Settling-In</Link>
                <Link to="/house-hunting" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brandGreen hover:text-white">House Hunting</Link>
                <Link to="/stays" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brandGreen hover:text-white">Stays & Escapes</Link>
                <Link to="/itinerary-planning" className="block px-4 py-2 text-sm text-gray-700 hover:bg-brandGreen hover:text-white">Itinerary Planning</Link>
              </div>
            </div>
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className="text-gray-700 hover:text-brandGreen font-medium transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/contact" 
              className="bg-brandGold text-brandGreen px-6 py-2.5 rounded-full font-bold hover:bg-brandGold/90 transition-all shadow-md active:scale-95"
            >
              Contact Us
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`md:hidden absolute w-full bg-white border-b border-gray-100 transition-all duration-300 ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
        <div className="px-4 pt-2 pb-6 space-y-1">
          <Link to="/services" className="block px-3 py-4 text-lg font-bold text-brandGold" onClick={() => setIsOpen(false)}>All Services</Link>
          <Link to="/arrival" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>Arrival Services</Link>
          <Link to="/house-hunting" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>House Hunting</Link>
          <Link to="/stays" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>Stays & Escapes</Link>
          <Link to="/city-tours" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>Nairobi Tours</Link>
          <Link to="/safaris" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>Safaris</Link>
          <Link to="/community" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>Community</Link>
          <Link to="/about" className="block px-3 py-4 text-lg font-medium text-gray-800" onClick={() => setIsOpen(false)}>About Us</Link>
          <Link to="/contact" className="block w-full text-center bg-brandGold text-brandGreen py-4 rounded-xl font-bold mt-4" onClick={() => setIsOpen(false)}>Get Started</Link>
        </div>
      </div>
    </nav>
  );
};

const FloatingWhatsApp = () => (
  <a 
    href="https://wa.me/254790992114" 
    target="_blank" 
    rel="noopener noreferrer"
    className="fixed bottom-6 right-6 z-40 bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform active:scale-90"
  >
    <MessageCircle size={32} />
  </a>
);

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/arrival" element={<ArrivalServices />} />
            <Route path="/house-hunting" element={<HouseHunting />} />
            <Route path="/city-tours" element={<CityTours />} />
            <Route path="/safaris" element={<Safaris />} />
            <Route path="/stays" element={<StaysEscapes />} />
            <Route path="/itinerary-planning" element={<ItineraryPlanning />} />
            <Route path="/community" element={<Community />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </Router>
  );
}
