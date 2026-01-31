
import React from 'react';
import { Lightbulb, ListChecks, HelpCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ItineraryPlanning() {
  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl font-serif font-bold mb-6">Expert Itinerary Planning</h1>
            <p className="text-xl text-gray-200 leading-relaxed mb-10">
              For travelers who prefer to book independently but want the insider knowledge to avoid traps and find the gems. We consult, you explore.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://wa.me/message/OPIS3ZEL7TDAK1" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="bg-brandGold text-brandGreen px-8 py-4 rounded-full font-bold shadow-lg shadow-brandGold/20 hover:scale-105 transition-transform"
              >
                Book Itinerary Planning
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: Lightbulb, 
                title: "Expert Knowledge", 
                text: "We know the travel times, the seasonal changes, and the spots that aren't on TripAdvisor yet." 
              },
              { 
                icon: ListChecks, 
                title: "Logistical Sanity", 
                text: "Don't spend your holiday in a car. We optimize your route for maximum experience and minimum stress." 
              },
              { 
                icon: HelpCircle, 
                title: "Independent Support", 
                text: "We provide the plan and the contacts, and you maintain complete control over your bookings and budget." 
              }
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 bg-brandGold/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-brandGreen" size={32} />
                </div>
                <h3 className="text-xl font-bold text-brandGreen mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-24 bg-white p-12 lg:p-20 rounded-[40px] border border-gray-100 shadow-2xl">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="text-3xl font-serif font-bold text-brandGreen mb-6">How It Works</h2>
                <div className="space-y-8">
                  {[
                    "15-minute discovery call about your preferences",
                    "Customized draft itinerary within 48 hours",
                    "One round of revisions and local contact list",
                    "Final PDF guide for your self-booked adventure"
                  ].map((step, i) => (
                    <div key={i} className="flex gap-4 items-center">
                      <div className="w-10 h-10 bg-brandGreen text-white rounded-full flex items-center justify-center font-bold shrink-0">{i + 1}</div>
                      <p className="text-lg text-gray-700">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-brandNeutral p-10 rounded-3xl border border-gray-200">
                <h4 className="text-xl font-bold text-brandGreen mb-4 italic">"I wanted to plan my own trip but was overwhelmed by the choices. Safari Kenya's planning service gave me the confidence to book exactly what I wanted. Highly recommended!"</h4>
                <p className="font-bold text-brandGold">— Mark T., Digital Nomad</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
