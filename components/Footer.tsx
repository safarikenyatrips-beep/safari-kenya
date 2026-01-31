
import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brandGreen text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <h3 className="font-serif text-3xl font-bold text-brandGold">SAFARI KENYA</h3>
            <p className="text-gray-300 leading-relaxed">
              Your gateway to Kenya. We specialize in seamless relocation, authentic travel experiences, and building community for expats and travelers.
            </p>
            <div className="flex space-x-4">
              <a 
                href="https://www.instagram.com/safarikenya.travel?igsh=MWN2ZG53djl3aXlweA==" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-brandGold transition-colors"
              >
                <Instagram size={24} />
              </a>
              <a 
                href="https://www.facebook.com/profile.php?id=61587469371089" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-brandGold transition-colors"
              >
                <Facebook size={24} />
              </a>
              <a 
                href="https://www.linkedin.com/in/safari-kenya-257967356/" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="hover:text-brandGold transition-colors"
              >
                <Linkedin size={24} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-brandGold uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-4 text-gray-300">
              <li><Link to="/arrival" className="hover:text-brandGold transition-colors">Relocation Services</Link></li>
              <li><Link to="/stays" className="hover:text-brandGold transition-colors">Stays & Escapes</Link></li>
              <li><Link to="/safaris" className="hover:text-brandGold transition-colors">Safaris & Holidays</Link></li>
              <li><Link to="/city-tours" className="hover:text-brandGold transition-colors">Nairobi City Tours</Link></li>
              <li><Link to="/community" className="hover:text-brandGold transition-colors">Expat Community</Link></li>
              <li><Link to="/about" className="hover:text-brandGold transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-brandGold uppercase tracking-wider">Services</h4>
            <ul className="space-y-4 text-gray-300">
              <li><Link to="/house-hunting" className="hover:text-brandGold transition-colors">House Hunting</Link></li>
              <li><Link to="/itinerary-planning" className="hover:text-brandGold transition-colors">Itinerary Planning</Link></li>
              <li><Link to="/arrival" className="hover:text-brandGold transition-colors">Settling-In Support</Link></li>
              <li><Link to="/contact" className="hover:text-brandGold transition-colors">Request Custom Plan</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 text-brandGold uppercase tracking-wider">Contact Info</h4>
            <ul className="space-y-4 text-gray-300">
              <li className="flex items-center gap-3">
                <MapPin size={20} className="text-brandGold shrink-0" />
                <span>Nairobi, Kenya</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brandGold shrink-0" />
                <span>+254 790 992 114</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brandGold shrink-0" />
                <span>safarikenya.trips@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Safari Kenya. All rights reserved. Locally rooted, globally minded.</p>
        </div>
      </div>
    </footer>
  );
}
