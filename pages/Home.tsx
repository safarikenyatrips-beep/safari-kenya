
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  CheckCircle2, 
  Home as HomeIcon, 
  Map as MapIcon, 
  ShieldCheck, 
  Search, 
  CalendarCheck, 
  Coffee, 
  Sparkles 
} from 'lucide-react';

const ServiceSummaryCard = ({ icon: Icon, title, desc, link }: any) => (
  <div className="group bg-white p-8 rounded-[32px] border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">
    <div className="w-16 h-16 bg-brandGreen/5 text-brandGreen rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brandGold group-hover:text-brandGreen transition-colors duration-300">
      <Icon size={32} />
    </div>
    <h3 className="text-2xl font-bold text-brandGreen mb-3">{title}</h3>
    <p className="text-gray-600 mb-8 leading-relaxed">{desc}</p>
    <Link to={link} className="text-brandGreen font-bold flex items-center gap-2 hover:gap-3 transition-all">
      View Details <ArrowRight size={18} />
    </Link>
  </div>
);

const Step = ({ number, title, text }: { number: string, title: string, text: string }) => (
  <div className="relative p-8 bg-brandNeutral rounded-3xl border border-gray-100">
    <div className="absolute -top-4 -left-4 w-12 h-12 bg-brandGold text-brandGreen rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
      {number}
    </div>
    <h4 className="text-xl font-bold text-brandGreen mb-3 mt-2">{title}</h4>
    <p className="text-gray-600 leading-relaxed">{text}</p>
  </div>
);

export default function Home() {
  return (
    <div className="bg-brandNeutral">
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 lg:pt-40 lg:pb-56 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 bg-brandGold/20 text-brandGreen px-4 py-2 rounded-full text-sm font-bold uppercase tracking-widest mb-8 animate-pulse">
              <Sparkles size={16} /> Locally Rooted • Globally Minded
            </div>
            <h1 className="text-6xl lg:text-8xl font-serif font-bold text-brandGreen mb-8 leading-[1.1]">
              Your Gateway to <span className="text-brandGold italic">Seamless</span> Kenya.
            </h1>
            <p className="text-2xl text-gray-700 mb-6 font-medium max-w-2xl leading-relaxed">
              Relocating or traveling shouldn't feel like a leap of faith. We provide the ground support, housing, and local expertise you need to land softly.
            </p>
            <div className="flex flex-col sm:flex-row gap-5">
              <Link to="/services" className="bg-brandGreen text-white px-10 py-5 rounded-full font-bold text-xl text-center hover:bg-brandGreen/90 shadow-2xl shadow-brandGreen/30 transition-all active:scale-95 flex items-center justify-center gap-2">
                Book a Service <ArrowRight size={20} />
              </Link>
              <a 
                href="https://wa.me/message/OPIS3ZEL7TDAK1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-white text-brandGreen border-2 border-brandGreen px-10 py-5 rounded-full font-bold text-xl text-center hover:bg-brandNeutral transition-all active:scale-95"
              >
                Request a Custom Plan
              </a>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Design */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brandGreen/5 -z-10 rounded-l-[200px] hidden lg:block opacity-50"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-brandGold/10 rounded-full blur-[120px] -z-10"></div>
      </section>

      {/* Services Grid */}
      <section className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brandGreen mb-6 italic">Comprehensive Ground Support</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We handle the complexities of Kenyan logistics so you can focus on the experiences that matter.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            <ServiceSummaryCard 
              icon={ShieldCheck} 
              title="Arrival & Relocation" 
              desc="From airport greeting to SIM cards and bank accounts. We ensure your first 48 hours are stress-free."
              link="/arrival"
            />
            <ServiceSummaryCard 
              icon={HomeIcon} 
              title="House Hunting" 
              desc="Expert vetting of properties in Nairobi's best neighborhoods. We find you a home, not just a house."
              link="/house-hunting"
            />
            <ServiceSummaryCard 
              icon={MapIcon} 
              title="Safaris & Tours" 
              desc="Authentic, personalized adventures led by locals. Discover the soul of Kenya beyond the clichés."
              link="/safaris"
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-32 bg-brandNeutral">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-brandGreen mb-4">How It Works</h2>
              <p className="text-xl text-gray-600">Your journey to Kenya, simplified in four clear steps.</p>
            </div>
            <div className="hidden lg:block w-32 h-[2px] bg-brandGold mb-6"></div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Step 
              number="01" 
              title="Choose a Service" 
              text="Select from our range of relocation, house hunting, or travel services tailored to your needs."
            />
            <Step 
              number="02" 
              title="Request & Consult" 
              text="Book directly or request a custom plan. We'll connect for a brief call to align on your preferences."
            />
            <Step 
              number="03" 
              title="Confirm & Prepare" 
              text="Once we have the roadmap, we handle the logistics while you prepare for your transition or trip."
            />
            <Step 
              number="04" 
              title="Experience Kenya" 
              text="Arrive to a warm welcome and ongoing support. We ensure you feel like a local from day one."
            />
          </div>
        </div>
      </section>

      {/* Trust & Community */}
      <section className="py-32 bg-brandGreen text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-24 items-center">
            <div>
              <h2 className="text-5xl font-serif font-bold mb-10 text-brandGold italic leading-tight">Expertise You <br/>Can Lean On</h2>
              <div className="space-y-10">
                {[
                  { title: "Vetted Partners", desc: "Every driver, house, and safari operator is personally vetted by our team." },
                  { title: "On-the-Ground Knowledge", desc: "Avoid the 'expat tax'. We know the fair prices and the safest routes." },
                  { title: "24/7 Priority Support", desc: "When you book a package, we're just a WhatsApp message away." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-6">
                    <div className="w-10 h-10 bg-brandGold/20 rounded-full flex items-center justify-center shrink-0 border border-brandGold/40 text-brandGold">
                      <CheckCircle2 size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                      <p className="text-gray-400 text-lg leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-white/5 backdrop-blur-md p-12 rounded-[48px] border border-white/10 shadow-3xl">
                <Coffee className="text-brandGold mb-8" size={48} />
                <blockquote className="text-3xl font-serif italic mb-10 leading-relaxed">
                  "Relocating with a family is daunting. Safari Kenya didn't just find us a house; they found us a community. They handled everything from the SIM cards to the school orientations."
                </blockquote>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-gradient-to-br from-brandGold to-orange-400 rounded-full"></div>
                  <div>
                    <p className="text-xl font-bold">David Richardson</p>
                    <p className="text-brandGold font-medium">Regional Director, NGO</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Community Push */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="bg-brandNeutral border border-brandGold/20 rounded-[60px] p-12 lg:p-24 text-center relative overflow-hidden">
            <div className="relative z-10">
              <h2 className="text-4xl lg:text-6xl font-serif font-bold text-brandGreen mb-8">Ready to Join Our Community?</h2>
              <p className="text-2xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
                Our expat network isn't just about information—it's about connection. Meet your new tribe in Nairobi.
              </p>
              <a 
                href="https://chat.whatsapp.com/K9CJCBviMlNDoxMvDSbaA7?mode=gi_t" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-3 bg-[#25D366] text-white px-12 py-6 rounded-full font-bold text-2xl hover:scale-105 transition-transform shadow-2xl active:scale-95"
              >
                Join WhatsApp Group <ArrowRight size={28} />
              </a>
            </div>
            {/* Pattern Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          </div>
        </div>
      </section>
    </div>
  );
}
