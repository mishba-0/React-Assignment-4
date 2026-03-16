import React from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import Footer from '../components/Footer.jsx';

const Contact = () => {
  return (
    <>
    <div className="min-h-screen bg-[#0a0a0a] py-24 px-6 text-white">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-4">Get In <span className="text-blue-500">Touch.</span></h2>
          <p className="text-gray-400">Koi sawal hai? Hamein message karein aur hamari team jald rabta karegi.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-[#111] p-10 rounded-[3rem] border border-blue-900/30 shadow-2xl">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all">
                <Mail className="text-blue-500 group-hover:text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Email Us</h4>
                <p className="text-gray-400 text-sm">contact@growthia.com</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all">
                <Phone className="text-blue-500 group-hover:text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Call Us</h4>
                <p className="text-gray-400 text-sm">+92 300 1234567</p>
              </div>
            </div>

            <div className="flex items-center gap-6 group">
              <div className="w-14 h-14 bg-blue-600/10 border border-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-all">
                <MapPin className="text-blue-500 group-hover:text-white" />
              </div>
              <div>
                <h4 className="font-bold text-lg">Our Office</h4>
                <p className="text-gray-400 text-sm">Karachi, Pakistan</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-6">
            <input type="text" placeholder="Your Name" className="w-full bg-black border border-blue-900/50 rounded-xl p-4 focus:border-blue-500 outline-none transition-all" />
            <input type="email" placeholder="Your Email" className="w-full bg-black border border-blue-900/50 rounded-xl p-4 focus:border-blue-500 outline-none transition-all" />
            <textarea placeholder="Message" rows="4" className="w-full bg-black border border-blue-900/50 rounded-xl p-4 focus:border-blue-500 outline-none transition-all"></textarea>
            <button className="w-full bg-blue-600 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-500 transition-all">
              Send Message <Send size={18} />
            </button>
          </form>
        </div>
      </div>
    </div>
     <Footer />
    </>
  );
};

export default Contact;