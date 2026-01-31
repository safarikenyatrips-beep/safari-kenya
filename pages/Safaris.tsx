
import React from 'react';
import { Compass, Stars, Mountain, Trees, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Safaris() {
  const categories = [
    { 
      title: "Budget Safaris", 
      desc: "Authentic, rugged, and close to nature. Best for adventurers and solo travelers.", 
      color: "bg-blue-50",
      link: "https://www.notion.so/Budget-Safaris-2f9b6696ac2a80828474e375769fb5d6?source=copy_link"
    },
    { 
      title: "Mid-Range Safaris", 
      desc: "The perfect balance of comfort and adventure. High-quality lodges and expert guides.", 
      color: "bg-green-50",
      link: "https://www.notion.so/Mid-Range-Safaris-2f9b6696ac2a80a38c14c980ae549dd8?source=copy_link"
    },
    { 
      title: "Luxury Safaris", 
      desc: "Ultimate exclusivity. Private conservancies, luxury tented camps, and fly-in options.", 
      color: "bg-orange-50",
      link: "https://www.notion.so/Luxury-Safaris-2f9b6696ac2a80f69b5ef5ca30ea5ada?source=copy_link"
    }
  ];

  return (
    <div className="bg-brandNeutral">
      <section className="relative h-[60vh] flex items-center justify-center text-center text-white overflow-hidden bg-brandGreen">
        <div className="absolute inset-0 bg-black/50 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover" 
          alt="Safari Vehicle in Kenya Savannah" 
        />
        <div className="relative z-20 max-w-4xl px-4">
          <h1 className="text-6xl font-serif font-bold mb-6">Safari & Holidays</h1>
          <p className="text-xl text-brandGold font-medium uppercase tracking-widest">Bespoke adventures planned by people who live here.</p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="text-4xl font-serif font-bold text-brandGreen mb-6">Personalized Planning, Trusted Operators</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                Safari Kenya doesn't just sell packages; we design experiences. We only work with vetted local operators who treat staff fairly and prioritize conservation. Our value lies in tailoring the journey to your pace and budget, ensuring you see the heart of the wild.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="https://wa.me/message/OPIS3ZEL7TDAK1" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-brandGold text-brandGreen px-8 py-4 rounded-full font-bold shadow-lg shadow-brandGold/20 hover:scale-105 transition-transform"
                >
                  Request a Custom Safari
                </a>
                <Link to="/itinerary-planning" className="border-2 border-brandGreen text-brandGreen px-8 py-4 rounded-full font-bold hover:bg-brandGreen/5 transition-colors">
                  View Planning Services
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-3xl overflow-hidden h-[500px] shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800&auto=format&fit=crop" 
                  className="h-full w-full object-cover hover:scale-110 transition-transform duration-700" 
                  alt="Giraffes in the wild" 
                />
              </div>
              <div className="rounded-3xl overflow-hidden h-[500px] shadow-xl translate-y-12">
                <img 
                  src="https://images.unsplash.com/photo-1519066629447-267fffa62d4b?q=80&w=800&auto=format&fit=crop" 
                  className="h-full w-full object-cover hover:scale-110 transition-transform duration-700" 
                  alt="Elephants in Amboseli with Kilimanjaro" 
                />
              </div>
            </div>
          </div>

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {categories.map((cat, i) => (
              <div key={i} className={`${cat.color} p-10 rounded-[40px] border border-gray-100 shadow-sm flex flex-col h-full hover:shadow-md transition-shadow`}>
                <h3 className="text-2xl font-bold text-brandGreen mb-4">{cat.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow">{cat.desc}</p>
                {cat.link ? (
                  <a 
                    href={cat.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-brandGreen text-white w-full py-4 rounded-full font-bold hover:bg-brandGreen/90 flex items-center justify-center gap-2 transition-colors"
                  >
                    View Packages <ArrowRight size={18} />
                  </a>
                ) : (
                  <button className="bg-brandGreen text-white w-full py-4 rounded-full font-bold hover:bg-brandGreen/90 flex items-center justify-center gap-2 transition-colors">
                    View Packages <ArrowRight size={18} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Visual Break */}
      <section className="py-20 bg-brandGreen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="rounded-2xl overflow-hidden h-64">
              <img src="https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Giraffes" />
            </div>
            <div className="rounded-2xl overflow-hidden h-64">
              <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Safari Jeep" />
            </div>
            <div className="rounded-2xl overflow-hidden h-64">
              <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" alt="Leopard" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
