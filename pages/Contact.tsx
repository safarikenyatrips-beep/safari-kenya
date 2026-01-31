
import React, { useState } from 'react';
import { MessageCircle, Mail, Phone, MapPin, Send, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';

const FAQItem = ({ question, answer }: { question: string; answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-gray-100 last:border-0">
      <button 
        className="w-full py-6 flex justify-between items-center text-left hover:text-brandGreen transition-colors"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-lg font-bold">{question}</span>
        {isOpen ? <ChevronUp className="text-brandGold" /> : <ChevronDown className="text-brandGold" />}
      </button>
      {isOpen && <p className="pb-6 text-gray-600 leading-relaxed">{answer}</p>}
    </div>
  );
};

export default function Contact() {
  const [formType, setFormType] = useState('book');
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    service: 'Arrival & Settling-In',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = encodeURIComponent(`New ${formType === 'book' ? 'Booking' : 'Quote Request'} - ${formData.service}`);
    const body = encodeURIComponent(
      `Full Name: ${formData.fullName}\n` +
      `Email: ${formData.email}\n` +
      `Service: ${formData.service}\n\n` +
      `Message:\n${formData.message}`
    );
    
    // Redirect to mailto
    window.location.href = `mailto:safarikenya.trips@gmail.com?subject=${subject}&body=${body}`;
    
    // Show feedback to the user
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="bg-brandNeutral">
      <section className="bg-brandGreen text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-serif font-bold mb-4">Get in Touch</h1>
          <p className="text-xl text-brandGold">Tell us how we can make your Kenya experience better.</p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2">
              <div className="bg-white p-10 lg:p-16 rounded-[40px] shadow-2xl border border-gray-100">
                <div className="flex gap-4 mb-10 overflow-x-auto pb-2">
                  <button 
                    onClick={() => setFormType('book')} 
                    className={`px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all ${formType === 'book' ? 'bg-brandGreen text-white' : 'bg-gray-100 text-gray-500'}`}
                  >
                    Book a Service
                  </button>
                  <button 
                    onClick={() => setFormType('quote')} 
                    className={`px-8 py-3 rounded-full font-bold whitespace-nowrap transition-all ${formType === 'quote' ? 'bg-brandGreen text-white' : 'bg-gray-100 text-gray-500'}`}
                  >
                    Request Custom Quote
                  </button>
                </div>

                {submitted ? (
                  <div className="text-center py-12 animate-in fade-in zoom-in duration-500">
                    <div className="w-20 h-20 bg-brandGreen/5 text-brandGreen rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle2 size={48} />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-brandGreen mb-4">Opening your email app...</h3>
                    <p className="text-gray-600 max-w-sm mx-auto">
                      Your inquiry details have been prepared. Please click <strong>"Send"</strong> in your email application to finish.
                    </p>
                    <button 
                      onClick={() => setSubmitted(false)}
                      className="mt-8 text-brandGreen font-bold underline"
                    >
                      Fill out another inquiry
                    </button>
                  </div>
                ) : (
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Full Name</label>
                        <input 
                          type="text" 
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          required
                          className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGold outline-none transition-all" 
                          placeholder="John Doe" 
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Email Address</label>
                        <input 
                          type="email" 
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGold outline-none transition-all" 
                          placeholder="john@example.com" 
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Select Service</label>
                      <select 
                        name="service"
                        value={formData.service}
                        onChange={handleInputChange}
                        className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGold outline-none transition-all"
                      >
                        <option>Arrival & Settling-In</option>
                        <option>House Hunting</option>
                        <option>Safari Planning</option>
                        <option>City Tours</option>
                        <option>Itinerary Consulting</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-2 uppercase tracking-wide">Message / Details</label>
                      <textarea 
                        name="message"
                        rows={5} 
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 rounded-xl bg-gray-50 border border-gray-200 focus:border-brandGold outline-none transition-all" 
                        placeholder="Tell us about your trip or relocation plans..."
                      ></textarea>
                    </div>
                    <button type="submit" className="w-full bg-brandGold text-brandGreen py-5 rounded-full font-bold text-xl flex items-center justify-center gap-2 hover:bg-brandGold/90 transition-all shadow-xl shadow-brandGold/10 active:scale-[0.98]">
                      Send Inquiry <Send size={20} />
                    </button>
                    <p className="text-center text-gray-400 text-sm italic">
                      This will open your email app to send the details directly to our team.
                    </p>
                  </form>
                )}
              </div>
            </div>

            <div className="space-y-12">
              <div>
                <h3 className="text-2xl font-serif font-bold text-brandGreen mb-6">Contact Details</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-brandGreen shrink-0">
                      <Phone size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Phone / WhatsApp</p>
                      <p className="text-lg font-bold text-brandGreen">+254 790 992 114</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-brandGreen shrink-0">
                      <Mail size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Email</p>
                      <p className="text-lg font-bold text-brandGreen">safarikenya.trips@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-white rounded-xl shadow-sm border border-gray-100 flex items-center justify-center text-brandGreen shrink-0">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400 uppercase font-bold tracking-widest">Office</p>
                      <p className="text-lg font-bold text-brandGreen">The Atrium, Kilimani. Nairobi, Kenya.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-brandGold p-8 rounded-[40px] text-brandGreen shadow-xl">
                <h3 className="text-xl font-bold mb-4">Quick WhatsApp Chat</h3>
                <p className="mb-6 opacity-80">Prefer a faster response? Message us directly on WhatsApp for quick questions.</p>
                <a 
                  href="https://wa.me/message/OPIS3ZEL7TDAK1" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-brandGreen text-white w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:scale-105 transition-transform shadow-lg"
                >
                  <MessageCircle size={20} /> Chat Now
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-serif font-bold text-brandGreen mb-12 text-center">Frequently Asked Questions</h2>
          <div className="bg-brandNeutral px-8 lg:px-12 rounded-[40px] border border-gray-100">
            <FAQItem 
              question="How do I pay for services?" 
              answer="We accept payments via M-PESA, direct Bank Transfer (USD/KES), and credit cards via secure online links. For larger relocation packages, a 50% deposit is usually required." 
            />
            <FAQItem 
              question="Can I customize a package?" 
              answer="Absolutely. Every relocation and trip is unique. We provide standard packages as a baseline, but we prefer to custom-build solutions that fit your specific needs." 
            />
            <FAQItem 
              question="Who are your services for?" 
              answer="We serve international expats moving to Kenya, digital nomads, long-term visitors, and travelers who want an authentic, professionally managed experience." 
            />
            <FAQItem 
              question="How does House Hunting work if I'm not in Kenya yet?" 
              answer="We act as your representative. We visit the houses, take detailed videos, check the neighborhood security, and provide a full report so you can make an informed decision remotely." 
            />
            <FAQItem 
              question="Are the City Tours really free?" 
              answer="Yes! Our group tours twice a month are completely free. We do this to build community and help newcomers get their bearings. Our private tours, however, are paid services." 
            />
          </div>
        </div>
      </section>
    </div>
  );
}
