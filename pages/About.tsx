
import React from 'react';
import { ShieldCheck, Heart, Globe, Footprints, Quote } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-32 lg:py-48 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-6xl lg:text-8xl font-serif font-bold mb-8 text-brandGold">Locally Rooted. <br/><span className="italic">Globally Minded.</span></h1>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto text-gray-200 leading-relaxed font-light">
            We exist to make Kenya easier, safer, and richer to experience for everyone who chooses to visit or call this beautiful country home.
          </p>
        </div>
        {/* Decorative mask */}
        <div className="absolute bottom-0 left-0 w-full h-24 bg-brandNeutral skew-y-2 translate-y-12"></div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center mb-32">
            <div className="relative">
              <div className="rounded-[48px] overflow-hidden shadow-2xl aspect-[4/5] relative z-10">
                <img 
                  src="https://images.unsplash.com/photo-1599739291060-4578e77dac5d?q=80&w=1200&auto=format&fit=crop" 
                  alt="Nairobi city skyline view" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-brandGold/20 rounded-full blur-3xl -z-0"></div>
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brandGreen mb-10 italic">Our Story</h2>
              <div className="space-y-8 text-xl text-gray-600 leading-relaxed">
                <p>
                  Safari Kenya was born from a simple realization: there is a significant gap between the Kenya shown in glossy travel brochures and the complex reality of navigating life on the ground.
                </p>
                <p>
                  Our founder, having bridged both local traditions and international professional standards, saw the need for a service that offered <strong>unfiltered advice, secure logistics, and genuine hospitality.</strong>
                </p>
                <p>
                  Today, we are a dedicated team of experts in relocation, property vetting, and bespoke tourism. We ensure your first few months in Kenya aren't spent worrying about logistics, but enjoying the beauty of our country.
                </p>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-12">
                <div>
                  <h4 className="font-bold text-5xl text-brandGold mb-2 font-serif">150+</h4>
                  <p className="text-gray-500 uppercase tracking-widest font-bold text-sm">Families Relocated</p>
                </div>
                <div>
                  <h4 className="font-bold text-5xl text-brandGold mb-2 font-serif">250+</h4>
                  <p className="text-gray-500 uppercase tracking-widest font-bold text-sm">Curated Tours</p>
                </div>
              </div>
            </div>
          </div>

          {/* Founder's Quote */}
          <div className="max-w-4xl mx-auto mb-32">
            <div className="bg-white p-12 lg:p-20 rounded-[60px] shadow-xl border border-gray-100 text-center relative">
              <Quote className="text-brandGold/20 absolute top-10 left-10" size={80} />
              <h3 className="text-2xl lg:text-3xl font-serif italic text-brandGreen mb-10 leading-relaxed relative z-10">
                "We don't just sell services; we sell peace of mind. Every client we serve is a future neighbor, and we treat every relocation as if it were our own family moving home."
              </h3>
              <div className="flex flex-col items-center">
                <p className="text-xl font-bold text-brandGreen">Yvonne Nawade</p>
                <p className="text-brandGold font-medium uppercase tracking-widest text-sm mt-1">Founder, Safari Kenya</p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: "Trust", text: "Honest advice, zero shortcuts. We value your safety above all else." },
              { icon: Footprints, title: "Experience", text: "Lived local knowledge that helps you avoid common pitfalls." },
              { icon: Globe, title: "Standards", text: "International service levels delivered with authentic local warmth." },
              { icon: Heart, title: "Purpose", text: "We're here to build bridges between cultures and communities." }
            ].map((item, i) => (
              <div key={i} className="text-center p-10 bg-white rounded-[40px] border border-gray-50 shadow-sm hover:shadow-xl transition-shadow">
                <div className="w-16 h-16 bg-brandGold/10 rounded-2xl flex items-center justify-center mx-auto mb-6 text-brandGreen">
                  <item.icon size={32} />
                </div>
                <h4 className="font-bold text-xl text-brandGreen mb-4">{item.title}</h4>
                <p className="text-gray-600 leading-relaxed text-sm">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
