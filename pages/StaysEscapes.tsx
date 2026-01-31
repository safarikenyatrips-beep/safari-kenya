
import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Coffee, ShieldCheck, Map, Calendar, ArrowRight, Bed, Ship, Trees, Mountain } from 'lucide-react';

export default function StaysEscapes() {
  const notionLink = "https://troubled-adjustment-55f.notion.site/Safari-Kenya-Curated-Stays-Short-Escapes-2f9b6696ac2a80609678f628a723b611?";

  return (
    <div className="bg-brandNeutral">
      {/* Hero Section */}
      <section className="bg-brandGreen text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-6 text-brandGold">Stays & Short Escapes</h1>
            <p className="text-xl text-gray-200 leading-relaxed mb-10">
              Finding the right place to land is the first step to feeling at home. We curate secure, furnished, and reliable stays for transitions and restful escapes.
            </p>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-white/5 skew-x-12 -translate-y-20"></div>
      </section>

      {/* Section 1: Curated Stays */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl font-serif font-bold text-brandGreen mb-6">Curated Stays for Relocation, Transitions & Longer Living</h2>
            <p className="text-lg text-gray-600 max-w-3xl">
              We partner with trusted hosts and hospitality groups to offer vetted accommodation. These are more than just rentals; they are secure, furnished homes located in Nairobi's most practical neighborhoods.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-brandGreen/5 text-brandGreen rounded-2xl flex items-center justify-center mb-8">
                <Calendar size={32} />
              </div>
              <h3 className="text-2xl font-bold text-brandGreen mb-4">Arrival & Transitional Stays</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Perfect for your first few days or weeks in Kenya. We prioritize locations with reliable power backups, fast Wi-Fi, and 24/7 security so you can focus on settling in or house-hunting.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-brandGold rounded-full"></div>
                  Fully furnished & serviced
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-brandGold rounded-full"></div>
                  Secure neighborhoods (Kilimani, Westlands, Karen)
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-brandGold rounded-full"></div>
                  Ideal for new arrivals & short-term professionals
                </li>
              </ul>
            </div>

            <div className="bg-white p-10 rounded-[40px] shadow-sm border border-gray-100">
              <div className="w-14 h-14 bg-brandGreen/5 text-brandGreen rounded-2xl flex items-center justify-center mb-8">
                <Home size={32} />
              </div>
              <h3 className="text-2xl font-bold text-brandGreen mb-4">Medium to Long-Term Stays</h3>
              <p className="text-gray-600 mb-8 leading-relaxed">
                For stays spanning 1 to 6 months. These properties offer the comfort of a permanent home without the long-term commitment of a traditional lease, perfect for those on assignment or vetting neighborhoods.
              </p>
              <ul className="space-y-4 mb-10">
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-brandGold rounded-full"></div>
                  Fixed-term flexible contracts
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-brandGold rounded-full"></div>
                  Utilities handled by the host/partner
                </li>
                <li className="flex items-center gap-3 text-gray-700 font-medium">
                  <div className="w-2 h-2 bg-brandGold rounded-full"></div>
                  Suitable for digital nomads and relocators
                </li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href="https://wa.me/message/OPIS3ZEL7TDAK1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-brandGold text-brandGreen px-10 py-5 rounded-full font-bold text-lg text-center shadow-lg hover:scale-105 transition-transform"
            >
              Request a Custom Stay
            </a>
            <a 
              href={notionLink}
              target="_blank"
              rel="noopener noreferrer"
              className="border-2 border-brandGreen text-brandGreen px-10 py-5 rounded-full font-bold text-lg text-center hover:bg-brandGreen/5 transition-colors"
            >
              View Available Stays
            </a>
          </div>
          <p className="text-center text-gray-400 mt-6 text-sm">
            Note: Availability and pricing vary based on duration, location, and partner property.
          </p>
        </div>
      </section>

      {/* Section 2: Short Escapes */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-brandGreen mb-6">Short Escapes When You Need a Reset</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Kenya's true beauty lies just outside the city. We curate weekend resets for those living in Nairobi who want to reconnect with nature without the complexity of a full safari.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { 
                icon: Ship, 
                title: "Lake Naivasha", 
                desc: "Bird watching, boat rides, and cycling in Hell's Gate. Ideal for families and quick nature resets.",
                type: "Water & Nature"
              },
              { 
                icon: Mountain, 
                title: "Lake Nakuru", 
                desc: "Flamingos, rhinos, and dramatic cliff views. A compact but powerful wildlife experience.",
                type: "Wildlife & Views"
              },
              { 
                icon: Trees, 
                title: "Tigoni / Limuru", 
                desc: "Rolling tea plantations and cooler air. Perfect for slow travel and quiet weekend walks.",
                type: "Slow Travel"
              },
              { 
                icon: Map, 
                title: "Narok / Mara Edge", 
                desc: "The edge of the great savannah. Short, high-impact trips to the Mara without the luxury price tag.",
                type: "Savannah Reset"
              }
            ].map((escape, i) => (
              <div key={i} className="bg-brandNeutral p-8 rounded-[32px] border border-gray-100 hover:shadow-xl transition-shadow flex flex-col h-full">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center text-brandGreen mb-6 shadow-sm">
                  <escape.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-brandGreen mb-2">{escape.title}</h4>
                <p className="text-sm font-bold text-brandGold uppercase tracking-widest mb-4">{escape.type}</p>
                <p className="text-gray-600 mb-6 flex-grow leading-relaxed">{escape.desc}</p>
                <p className="text-sm font-bold text-gray-400">1–3 Nights • Flexible</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <a 
              href={notionLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-brandGreen text-white px-10 py-5 rounded-full font-bold text-lg text-center shadow-lg hover:bg-brandGreen/90 transition-all"
            >
              View Escape Options
            </a>
            <a 
              href="https://wa.me/message/OPIS3ZEL7TDAK1" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-brandGold text-brandGreen px-10 py-5 rounded-full font-bold text-lg text-center shadow-lg hover:scale-105 transition-transform"
            >
              Customize This Escape
            </a>
          </div>
        </div>
      </section>

      {/* Trust & Due Diligence */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border-2 border-brandGold/30 p-12 rounded-[40px] text-center">
            <ShieldCheck className="text-brandGold mx-auto mb-6" size={48} />
            <h3 className="text-2xl font-serif font-bold text-brandGreen mb-4">Our Commitment to Quality</h3>
            <p className="text-lg text-gray-600 leading-relaxed">
              Safari Kenya does not own these properties. Instead, all stays and escapes are meticulously curated through <strong>trusted partners and vetted hosts</strong>. We prioritize safety, reliability, and suitability—especially for clients who are new to Kenya or exploring alone.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-brandGreen text-white">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl lg:text-5xl font-serif font-bold mb-8">Need a Home or a Break?</h2>
          <p className="text-xl text-gray-300 mb-12 leading-relaxed">
            Tell us your dates and preferences, and we'll handle the vetting and coordination for you.
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 bg-brandGold text-brandGreen px-10 py-5 rounded-full font-bold text-xl hover:bg-brandGold/90 transition-all">
            Get in Touch <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
