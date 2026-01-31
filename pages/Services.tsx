
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Plane, 
  Home as HomeIcon, 
  Map as MapIcon, 
  Compass, 
  Bed, 
  Search, 
  ArrowRight,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

const ServiceCard = ({ icon: Icon, title, description, path, features }: any) => (
  <div className="bg-white rounded-[40px] p-10 shadow-sm border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col h-full">
    <div className="w-16 h-16 bg-brandGreen/5 text-brandGreen rounded-2xl flex items-center justify-center mb-8">
      <Icon size={32} />
    </div>
    <h3 className="text-2xl font-bold text-brandGreen mb-4">{title}</h3>
    <p className="text-gray-600 mb-8 flex-grow leading-relaxed">{description}</p>
    
    <div className="space-y-3 mb-8">
      {features.map((feature: string, i: number) => (
        <div key={i} className="flex items-center gap-2 text-sm text-gray-500 font-medium">
          <div className="w-1.5 h-1.5 bg-brandGold rounded-full"></div>
          {feature}
        </div>
      ))}
    </div>
    
    <Link 
      to={path} 
      className="inline-flex items-center justify-center gap-2 bg-brandGreen text-white py-4 rounded-full font-bold hover:bg-brandGreen/90 transition-all"
    >
      View Details <ArrowRight size={18} />
    </Link>
  </div>
);

export default function Services() {
  const allServices = [
    {
      icon: Plane,
      title: "Arrival & Settling-In",
      description: "Complete ground support for your first 48 hours. We handle airport pickups, SIM cards, and local orientation.",
      path: "/arrival",
      features: ["Airport Transfer", "M-PESA Setup", "Cultural Briefing"]
    },
    {
      icon: HomeIcon,
      title: "House Hunting",
      description: "Professional property vetting for international clients. We find, inspect, and report on houses so you can decide remotely.",
      path: "/house-hunting",
      features: ["Physical Inspections", "Video Walkthroughs", "Contract Review"]
    },
    {
      icon: Bed,
      title: "Stays & Escapes",
      description: "Vetted furnished accommodation for transitions and short weekend escapes just outside the city.",
      path: "/stays",
      features: ["Serviced Apartments", "Nature Resets", "Vetted Hosts"]
    },
    {
      icon: Compass,
      title: "Safaris & Holidays",
      description: "Bespoke safari experiences from budget to luxury. Planned by locals who know the true wild.",
      path: "/safaris",
      features: ["Vetted Operators", "Custom Routes", "Conservation Focus"]
    },
    {
      icon: MapIcon,
      title: "Nairobi City Tours",
      description: "Cultural immersion through food, art, and nature. Discover the real pulse of Kenya's capital.",
      path: "/city-tours",
      features: ["Free Group Tours", "Private Experiences", "Hidden Gems"]
    },
    {
      icon: Search,
      title: "Itinerary Planning",
      description: "Expert consulting for independent travelers who want the insider plan without the group tour feel.",
      path: "/itinerary-planning",
      features: ["Consultation Call", "Route Optimization", "Local Contact List"]
    }
  ];

  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-24 lg:py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl lg:text-7xl font-serif font-bold mb-6">Our Services</h1>
          <p className="text-xl max-w-2xl mx-auto text-brandGold font-medium">
            Professional support for every step of your Kenyan journey.
          </p>
        </div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-brandGold/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            {allServices.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="bg-brandNeutral p-12 lg:p-20 rounded-[60px] border border-brandGold/20">
            <h2 className="text-3xl lg:text-4xl font-serif font-bold text-brandGreen mb-6">Not Sure Which One You Need?</h2>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Every relocation and trip is unique. Contact us for a free consultation and we'll help you build the perfect package.
            </p>
            <Link to="/contact" className="bg-brandGold text-brandGreen px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform inline-block shadow-lg">
              Get a Custom Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
