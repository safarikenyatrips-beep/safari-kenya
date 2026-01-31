
import React from 'react';
import { Search, Eye, MapPin, FileCheck, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function HouseHunting() {
  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6 text-brandGold">Find Your Home in Kenya</h1>
          <p className="text-xl max-w-3xl leading-relaxed text-gray-200">
            Nairobi's property market is complex. We act as your eyes and ears on the ground, ensuring your new home is safe, fairly priced, and professionally vetted.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
            <div>
              <h2 className="text-3xl font-serif font-bold text-brandGreen mb-8">Professional Property Vetting</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Relocating internationally often means you can't be here in person to view every option. We specialize in supporting international clients by providing:
              </p>
              <div className="space-y-6">
                {[
                  { icon: Eye, title: "Physical Inspections", text: "We visit properties on your behalf, checking everything from plumbing to security." },
                  { icon: MapPin, title: "Area Guidance", text: "Not all neighborhoods are created equal. We find the area that fits your work and school needs." },
                  { icon: FileCheck, title: "Contract Review & Vetting", text: "Basic checks to ensure the property and landlord are legitimate before you pay." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="w-12 h-12 bg-brandGold/20 rounded-xl flex items-center justify-center shrink-0">
                      <item.icon className="text-brandGreen" size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg text-brandGreen">{item.title}</h4>
                      <p className="text-gray-600">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-gray-100 relative">
              <div className="absolute top-0 right-0 bg-brandGold text-brandGreen font-bold px-6 py-2 rounded-bl-3xl rounded-tr-[40px]">BEST VALUE</div>
              <h3 className="text-2xl font-bold text-brandGreen mb-4">Transparent Pricing</h3>
              <p className="text-5xl font-serif font-bold text-brandGreen mb-2">$100</p>
              <p className="text-lg text-brandGold font-bold mb-8">Per 10 Houses Viewed</p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brandGold" size={20} /> Professional video walkthroughs</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brandGold" size={20} /> Detailed neighborhood report</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brandGold" size={20} /> Security assessment</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-brandGold" size={20} /> Negotiation assistance</li>
              </ul>
              <div className="space-y-4">
                <a 
                  href="https://docs.google.com/forms/d/e/1FAIpQLScgeu5POzFUjzdhcJaoHeiVT2H-p9IsHarTXqjqJJtjYgBPuw/viewform?usp=sharing&ouid=102203424896739724354" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block text-center bg-brandGreen text-white py-4 rounded-full font-bold hover:bg-brandGreen/90 transition-all shadow-md active:scale-95"
                >
                  Book House Hunting Service
                </a>
                <a 
                  href="https://cal.com/safari-kenya-6vu3mt" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="block text-center border-2 border-brandGreen text-brandGreen py-4 rounded-full font-bold hover:bg-brandGreen/5 transition-all"
                >
                  Talk to Us Before You Relocate
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
