
import React from 'react';
import { Shield, Plane, Smartphone, Navigation, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ArrivalServices() {
  const packages = [
    {
      name: "Standard Arrival Package",
      price: "From $150",
      features: [
        "Private airport pickup & luggage help",
        "SIM card & high-speed data setup",
        "Essential grocery pack for day one",
        "Orientation pack (maps, safety, contacts)",
        "24/7 emergency support for first week"
      ],
      cta: "Book Now",
      url: "https://tally.so/r/LZ9YZl"
    },
    {
      name: "Custom Arrival Support",
      price: "Custom Quote",
      features: [
        "Everything in Standard Package",
        "Utility setup (water, power, gas)",
        "Bank account opening guidance",
        "Local school orientation assistance",
        "Personalized area walk-through"
      ],
      cta: "Request Custom Plan",
      url: "https://wa.me/message/OPIS3ZEL7TDAK1"
    }
  ];

  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-serif font-bold mb-6">Arrival & Settling-In</h1>
          <p className="text-xl text-brandGold max-w-2xl leading-relaxed">
            Landing in a new country shouldn't be stressful. We handle the logistics so you can start your Kenyan journey with confidence.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              { icon: Plane, title: "Airport Pickup", text: "Secure, vetted drivers waiting for you upon arrival." },
              { icon: Smartphone, title: "Connectivity", text: "Immediate SIM card and mobile money setup (M-PESA)." },
              { icon: Navigation, title: "Orientation", text: "Cultural briefing and navigation around your neighborhood." },
              { icon: Shield, title: "Security Briefing", text: "Expert advice on staying safe and comfortable in Nairobi." }
            ].map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
                <item.icon className="text-brandGold mb-4" size={40} />
                <h3 className="font-bold text-xl text-brandGreen mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-bold text-brandGreen">Packages Designed for You</h2>
            <p className="text-gray-600 mt-2">Whether you're here for a month or a decade.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {packages.map((pkg, i) => {
              const buttonClass = `block text-center py-4 rounded-full font-bold transition-all ${i === 0 ? 'bg-brandGreen text-white' : 'bg-brandGold text-brandGreen'}`;
              
              if (pkg.url) {
                return (
                  <div key={i} className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 flex flex-col h-full">
                    <div className="mb-8">
                      <h3 className="text-2xl font-bold text-brandGreen mb-2">{pkg.name}</h3>
                      <p className="text-3xl font-serif text-brandGold font-bold">{pkg.price}</p>
                    </div>
                    <ul className="space-y-4 mb-10 flex-grow">
                      {pkg.features.map((feat, fi) => (
                        <li key={fi} className="flex items-center gap-3 text-gray-700">
                          <CheckCircle size={18} className="text-brandGreen shrink-0" />
                          {feat}
                        </li>
                      ))}
                    </ul>
                    <a href={pkg.url} target="_blank" rel="noopener noreferrer" className={buttonClass}>
                      {pkg.cta}
                    </a>
                  </div>
                );
              }

              return (
                <div key={i} className="bg-white rounded-3xl p-10 shadow-xl border border-gray-100 flex flex-col h-full">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-brandGreen mb-2">{pkg.name}</h3>
                    <p className="text-3xl font-serif text-brandGold font-bold">{pkg.price}</p>
                  </div>
                  <ul className="space-y-4 mb-10 flex-grow">
                    {pkg.features.map((feat, fi) => (
                      <li key={fi} className="flex items-center gap-3 text-gray-700">
                        <CheckCircle size={18} className="text-brandGreen shrink-0" />
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Link to={'/contact'} className={buttonClass}>
                    {pkg.cta}
                  </Link>
                </div>
              );
            })}
          </div>

          <div className="mt-20 bg-brandGold/10 p-12 rounded-[40px] text-center max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-brandGreen mb-4">Who is this for?</h3>
            <p className="text-lg text-gray-700 leading-relaxed">
              These services are meticulously designed for <strong>expats, long-term visitors, and families</strong> relocating to Kenya. We bridge the gap between "visiting" and "belonging."
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
