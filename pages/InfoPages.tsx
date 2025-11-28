import React, { useState } from 'react';
import { Mail, Phone, MapPin, Globe, Loader2, CheckCircle } from 'lucide-react';

export const About: React.FC = () => (
  <div className="min-h-screen bg-white">
    <div className="bg-vision-ice/50 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-vision-navy mb-4">About Visionique</h1>
        <p className="text-vision-grey max-w-2xl mx-auto px-6">We are redefining the optical industry by combining advanced medical technology with high-end aesthetic design.</p>
    </div>
    <div className="max-w-4xl mx-auto px-6 py-20 space-y-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
                <h2 className="text-3xl font-bold text-vision-navy mb-4">Our Mission</h2>
                <p className="text-vision-grey leading-relaxed">To provide the world with the clearest, most comfortable vision possible, without compromising on style. We believe that eyewear is not just a medical necessity, but a fashion statement.</p>
            </div>
            <div className="bg-vision-light h-64 rounded-3xl"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-12 items-center">
             <div className="bg-vision-light h-64 rounded-3xl md:order-1"></div>
            <div>
                <h2 className="text-3xl font-bold text-vision-navy mb-4">Clinical Precision</h2>
                <p className="text-vision-grey leading-relaxed">Every Visionique lens undergoes rigorous dermatological and ophthalmological testing. Our labs are ISO certified and use the latest hydrogel technology.</p>
            </div>
        </div>
    </div>
  </div>
);

export const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch("https://formspree.io/f/meoblnvr", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setStatus('success');
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <div className="min-h-screen bg-vision-light py-12 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 bg-white rounded-[40px] shadow-soft overflow-hidden">
          <div className="p-12 bg-vision-navy text-white flex flex-col justify-between">
              <div>
                  <h1 className="text-4xl font-heading font-bold mb-6">Get in Touch</h1>
                  <p className="text-vision-ice/70 mb-12">Have questions about your prescription or need help choosing a style? Our team is here for you.</p>
                  <div className="space-y-6">
                      <div className="flex items-center gap-4"><Mail className="text-vision-blue" /> hello@visionique.com</div>
                      <div className="flex items-center gap-4"><Phone className="text-vision-blue" /> +1 (800) 999-9999</div>
                      <div className="flex items-center gap-4"><MapPin className="text-vision-blue" /> New York, NY</div>
                  </div>
              </div>
              <div className="mt-12 flex gap-4">
                  <Globe />
                  <span>www.visionique.com</span>
              </div>
          </div>
          <div className="p-12">
            {status === 'success' ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
                        <CheckCircle size={32} />
                    </div>
                    <h2 className="text-2xl font-bold text-vision-navy">Message Sent!</h2>
                    <p className="text-vision-grey">Thank you for contacting us. We will get back to you shortly.</p>
                    <button onClick={() => setStatus('idle')} className="text-vision-blue font-semibold hover:underline mt-4">Send another message</button>
                </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                      <label className="block text-sm font-bold text-vision-navy mb-2">Name</label>
                      <input required name="name" type="text" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-vision-blue outline-none" />
                  </div>
                  <div>
                      <label className="block text-sm font-bold text-vision-navy mb-2">Email</label>
                      <input required name="email" type="email" className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-vision-blue outline-none" />
                  </div>
                  <div>
                      <label className="block text-sm font-bold text-vision-navy mb-2">Message</label>
                      <textarea required name="message" rows={4} className="w-full p-4 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-vision-blue outline-none"></textarea>
                  </div>
                  <button 
                    type="submit" 
                    disabled={status === 'submitting'}
                    className="w-full py-4 bg-vision-navy text-white rounded-xl font-bold hover:bg-vision-blue transition-colors flex justify-center items-center gap-2 disabled:opacity-70"
                  >
                    {status === 'submitting' ? <Loader2 className="animate-spin" /> : 'Send Message'}
                  </button>
                  {status === 'error' && <p className="text-red-500 text-center text-sm">Something went wrong. Please try again.</p>}
              </form>
            )}
          </div>
      </div>
    </div>
  );
};

export const TrackOrder: React.FC = () => (
    <div className="min-h-[80vh] flex flex-col items-center justify-center bg-white px-6">
        <div className="max-w-md w-full text-center space-y-6">
            <h1 className="text-3xl font-heading font-bold text-vision-navy">Track Your Order</h1>
            <p className="text-vision-grey">Enter your Order ID to see the current status of your shipment.</p>
            <div className="relative">
                <input type="text" placeholder="Order ID (e.g. VSQ-1234)" className="w-full p-4 pl-6 bg-vision-light rounded-full border border-gray-200 focus:border-vision-blue outline-none text-center" />
                <button className="absolute right-2 top-2 p-2 bg-vision-navy text-white rounded-full hover:bg-vision-blue transition-colors">
                    <Globe size={20} />
                </button>
            </div>
        </div>
    </div>
)