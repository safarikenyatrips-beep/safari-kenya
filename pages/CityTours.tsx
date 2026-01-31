
import React from 'react';
import { Camera, Utensils, Palette, TreePine, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CityTours() {
  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-serif font-bold mb-6">Nairobi City Tours</h1>
          <p className="text-xl max-w-3xl mx-auto text-gray-200">
            Beyond the skyscrapers and traffic lies a city pulsing with art, food, and soul. Experience the real Nairobi with locals who know every corner.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8 mb-20">
            <div className="bg-white p-12 rounded-[40px] shadow-lg border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-brandGold/20 p-3 rounded-2xl"><Users className="text-brandGreen" size={32} /></div>
                  <h3 className="text-2xl font-bold text-brandGreen">Free Group City Tours</h3>
                </div>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  We believe community starts with discovery. That’s why we host <strong>2 free group city tours every month</strong>. Perfect for newcomers to meet people and get their bearings.
                </p>
              </div>
              <a 
                href="https://docs.google.com/forms/d/e/1FAIpQLSeezgUKxPeKluMgwiH3y0oYz1O_k73jlRF3TLyLvgzrGlZSqA/viewform?usp=sharing&ouid=102203424896739724354" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-brandGold text-brandGreen w-full py-4 rounded-full font-bold hover:bg-brandGold/90 shadow-md text-center block"
              >
                Join a Free Group Tour
              </a>
            </div>

            <div className="bg-brandGreen p-12 rounded-[40px] shadow-lg text-white flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="bg-white/10 p-3 rounded-2xl"><Camera className="text-brandGold" size={32} /></div>
                  <h3 className="text-2xl font-bold">Private / Custom Tours</h3>
                </div>
                <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                  A personalized experience tailored to your interests. Whether it's high-end art galleries, hidden street food spots, or architectural history, we build it for you.
                </p>
              </div>
              <a 
                href="https://tally.so/r/GxlxrL" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white text-brandGreen w-full py-4 rounded-full font-bold hover:bg-gray-100 text-center block"
              >
                Book a Custom City Tour
              </a>
            </div>
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-brandGreen">What We'll Explore</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Utensils, label: "Food Culture", text: "From Nyama Choma to the finest fusion dining." },
              { icon: Palette, label: "Art & Design", text: "Galleries, workshops, and local craft markets." },
              { icon: TreePine, label: "Nature in City", text: "Forest walks and conservation hotspots." },
              { icon: Users, label: "Daily Life", text: "Navigating markets and local vibrant hubs." }
            ].map((item, i) => (
              <div key={i} className="text-center group">
                <div className="w-20 h-20 bg-white shadow-md rounded-full flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                  <item.icon className="text-brandGreen" size={32} />
                </div>
                <h4 className="font-bold text-xl text-brandGreen mb-2">{item.label}</h4>
                <p className="text-gray-600 px-4">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
