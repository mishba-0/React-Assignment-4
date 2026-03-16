import React from 'react';
import { Layout, Smartphone, BarChart3, Globe, Shield, Search } from 'lucide-react';
import Footer from '../components/Footer.jsx';

const Services = () => {
  const allServices = [
    {
      icon: <Layout className="w-10 h-10 text-blue-500" />,
      title: "Web Development",
      desc: "Hum modern aur fast websites banate hain jo React aur Vite par based hoti hain.",
      shadow: "hover:shadow-blue-500/20"
    },
    {
      icon: <Smartphone className="w-10 h-10 text-purple-500" />,
      title: "App Design",
      desc: "User-friendly mobile application designs jo aapke business ko grow karein.",
      shadow: "hover:shadow-purple-500/20"
    },
    {
      icon: <BarChart3 className="w-10 h-10 text-emerald-500" />,
      title: "Digital Marketing",
      desc: "Smart strategies ke saath aapke brand ki reach ko puri duniya tak pahunchana.",
      shadow: "hover:shadow-emerald-500/20"
    },
    {
      icon: <Search className="w-10 h-10 text-orange-500" />,
      title: "SEO Optimization",
      desc: "Aapki website ko Google ke top results mein laane ke liye expert SEO services.",
      shadow: "hover:shadow-orange-500/20"
    },
    {
      icon: <Globe className="w-10 h-10 text-cyan-500" />,
      title: "Cloud Solutions",
      desc: "Secure aur scalable cloud hosting taake aapka business kabhi stop na ho.",
      shadow: "hover:shadow-cyan-500/20"
    },
    {
      icon: <Shield className="w-10 h-10 text-rose-500" />,
      title: "Cyber Security",
      desc: "Aapke data aur customer ki privacy ko mehfooz rakhne ke liye advance security.",
      shadow: "hover:shadow-rose-500/20"
    }
  ];

  return (
    <>
    <section className="py-24 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom duration-1000">
          <h4 className="text-blue-500 font-bold tracking-[0.2em] uppercase text-sm mb-3">
            What We Offer
          </h4>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Expertise.</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            Hum sirf services nahi dete, hum solutions dete hain jo aapke business vision ko reality mein badalte hain.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allServices.map((service, index) => (
            <div 
              key={index}
              className={`group relative p-10 rounded-[2.5rem] bg-white/5 border border-white/10 transition-all duration-500 hover:bg-white/10 hover:-translate-y-3 shadow-2xl ${service.shadow}`}
            >
              {/* Animated Icon Circle */}
              <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-[15deg] transition-all duration-500">
                {service.icon}
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold mb-4 group-hover:text-blue-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-400 leading-relaxed group-hover:text-gray-200 transition-colors">
                {service.desc}
              </p>

              {/* Bottom Decorative Line */}
              <div className="absolute bottom-0 left-10 right-10 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>
            </div>
          ))}
        </div>

        {/* Call to Action Button */}
        <div className="mt-20 text-center">
          <button className="px-12 py-5 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-black text-lg hover:shadow-[0_0_30px_rgba(37,150,190,0.5)] transition-all hover:scale-105 active:scale-95">
            Discuss Your Project
          </button>
        </div>

      </div>
    </section>
     <Footer />
    </>
  );
};

export default Services;