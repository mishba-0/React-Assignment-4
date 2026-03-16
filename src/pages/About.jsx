import React from 'react';
import Footer from '../components/Footer.jsx';
const About = () => {
    
  return (
    <>
   <div className="bg-white min-h-screen font-sans selection:bg-blue-500 selection:text-white">
      
      {/* 1. Hero Section: Smooth Slide-In */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="container mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="w-full md:w-1/2 animate-in fade-in slide-in-from-left duration-1000">
            <h1 className="text-6xl md:text-8xl font-black text-gray-900 leading-[0.9] mb-6">
              WE ARE <br />
              <span className="text-blue-600 outline-text">GROWTHIA.</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-lg leading-relaxed">
              We don't just follow trends; we set them. Our team blends creativity with technical 
              precision to build digital assets that dominate the market.
            </p>
          </div>
          
          <div className="w-full md:w-1/2 relative group animate-in zoom-in duration-1000">
             <div className="absolute inset-0 bg-blue-600 rounded-3xl rotate-3 group-hover:rotate-0 transition-transform duration-500 -z-10"></div>
             <img 
               src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" 
               className="rounded-3xl shadow-2xl grayscale group-hover:grayscale-0 transition-all duration-700 h-[450px] w-full object-cover"
               alt="Team Workspace"
             />
          </div>
        </div>
      </section>

      {/* 2. Interactive Mission Section: Floating Cards */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Our Vision", desc: "To be the global leader in digital innovation.", icon: "🎯" },
              { title: "Our Mission", desc: "Empowering brands through smart technology.", icon: "⚡" },
              { title: "Our Values", desc: "Integrity, speed, and client-first approach.", icon: "💎" }
            ].map((item, i) => (
              <div key={i} className="p-10 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all hover:-translate-y-3 cursor-pointer group">
                <div className="text-4xl mb-6 group-hover:animate-bounce">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. The "Why Us" Section: Animated List */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-16 uppercase tracking-tighter">
            Why Partner With Us?
          </h2>
          
          <div className="flex flex-wrap justify-center gap-12">
            {[
              { label: "Modern Tech", value: "React/Vite" },
              { label: "Design", value: "Tailwind CSS" },
              { label: "Strategy", value: "Data Driven" },
              { label: "Support", value: "24/7 Live" }
            ].map((feature, idx) => (
              <div key={idx} className="flex flex-col items-center group">
                <div className="w-24 h-24 rounded-full border-2 border-dashed border-blue-600 flex items-center justify-center group-hover:rotate-180 transition-transform duration-1000">
                  <span className="font-bold text-blue-600 rotate-0 group-hover:-rotate-180 transition-transform duration-1000">
                    0{idx + 1}
                  </span>
                </div>
                <h4 className="mt-4 font-bold text-gray-900">{feature.label}</h4>
                <p className="text-sm text-gray-500">{feature.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Final CTA: Pulse Animation Button */}
      <section className="py-20 bg-blue-600">
        <div className="container mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-5xl font-bold mb-8 animate-pulse">
            Ready to Build Something Extraordinary?
          </h2>
          <button className="px-10 py-4 bg-white text-blue-600 font-black rounded-full hover:scale-110 transition-transform shadow-2xl">
            LET'S TALK NOW
          </button>
        </div>
      </section>

    </div>
     <Footer />
    </>
  );
};

export default About;