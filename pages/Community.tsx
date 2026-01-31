
import React from 'react';
import { MessageCircle, Users, Coffee, Sparkles, MapPin } from 'lucide-react';

export default function Community() {
  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-6 text-brandGold">The Safari Kenya <br/>Expat Community</h1>
          <p className="text-xl max-w-2xl mx-auto text-gray-200 leading-relaxed">
            Building bridges between cultures. A space for expats, international students, digital nomads, and long-term visitors to connect and thrive.
          </p>
        </div>
        {/* Decor */}
        <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-brandGold/10 rounded-full blur-3xl"></div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-24">
            {[
              { icon: Users, title: "Community", text: "Meet like-minded people through regular events." },
              { icon: MessageCircle, title: "Connections", text: "Direct access to local expertise and support." },
              { icon: Sparkles, title: "Experiences", text: "Shared cultural and adventure outings." },
              { icon: MapPin, title: "Local Guidance", text: "Verified info on living and working in Kenya." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all border border-gray-100">
                <item.icon className="text-brandGold mb-4" size={32} />
                <h3 className="font-bold text-xl text-brandGreen mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="max-w-4xl mx-auto bg-brandGreen rounded-[40px] p-12 lg:p-20 text-center text-white shadow-2xl relative">
            <h2 className="text-3xl lg:text-5xl font-serif font-bold mb-8">Ready to Connect?</h2>
            <p className="text-xl text-gray-300 mb-12 leading-relaxed">
              Our WhatsApp community is the heart of our network. Get instant answers to your questions and find out about our next meetup.
            </p>
            <a 
              href="https://chat.whatsapp.com/K9CJCBviMlNDoxMvDSbaA7?mode=gi_t" 
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform"
            >
              <MessageCircle size={28} /> Join Our WhatsApp Community
            </a>
            <p className="mt-6 text-gray-400">Completely free to join. Open to all international visitors & residents.</p>
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-serif font-bold text-brandGreen">Why We Built This</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Relocation is more than just moving boxes. It's about finding your tribe. We host <strong>coffee mornings, weekend tours, and networking nights</strong> to ensure no one feels like a stranger in Nairobi for long.
              </p>
              <div className="flex items-center gap-4 bg-brandNeutral p-6 rounded-2xl border border-gray-100">
                <Coffee className="text-brandGold" size={32} />
                <div>
                  <h4 className="font-bold text-brandGreen">Next Community Meetup</h4>
                  <p className="text-gray-600">First Saturday of every month at various locations in Westlands & Karen.</p>
                </div>
              </div>
            </div>
            <div className="rounded-[40px] overflow-hidden shadow-2xl aspect-video">
              <img 
                src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=1200&auto=format&fit=crop" 
                alt="Expat networking event in Nairobi" 
                className="w-full h-full object-cover" 
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
