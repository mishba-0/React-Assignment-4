import React, { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

// SVG Icons
const IconOne = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <rect x="2" y="10" width="8" height="8" fill="#004080" />
    <rect x="10" y="2" width="8" height="8" fill="#004080" fillOpacity="0.6" />
    <rect x="14" y="10" width="8" height="8" fill="#004080" fillOpacity="0.3" />
  </svg>
);

const IconTwo = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22" stroke="#004080" strokeWidth="3" strokeLinecap="round"/>
    <path d="M12 7C9.24 7 7 9.24 7 12C7 14.76 9.24 17 12 17" stroke="#004080" strokeWidth="3" strokeLinecap="round" strokeOpacity="0.6"/>
  </svg>
);

const IconThree = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
    <path d="M4 12L12 4L20 12L12 20L4 12Z" fill="#004080" />
    <path d="M10 12L14 8L18 12L14 16L10 12Z" fill="white" fillOpacity="0.5" />
  </svg>
);

// Solutions array
const solutions = [
  { id: "01.", title: "Business Strategy Development", desc: "Through a combination of data-driven insights and innovative approaches to business.", icon: <IconOne /> },
  { id: "02.", title: "Customer Experience Solutions", desc: "Through a combination of data-driven insights and innovative approaches to business.", icon: <IconTwo /> },
  { id: "03.", title: "Sustainability and ESG Consulting", desc: "Through a combination of data-driven insights and innovative approaches to business.", icon: <IconThree /> },
];

const Card = () => {
  const cardsRef = useRef([]);

  useEffect(() => {
    // GSAP stagger animation
    gsap.from(cardsRef.current, {
      y: 50,
      // opacity: 0,
      duration: 1,
      stagger: 0.2,
      ease: 'power3.out'
    });
  }, []);

  return (
    <div className="bg-[#e6f0ff] py-20 px-6 md:px-10 font-sans">
      
      {/* Header Section */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
        <div>
          <h4 className="text-[#004080] font-bold tracking-widest text-sm mb-4">
            ■ OUR SOLUTIONS
          </h4>
          <h2 className="text-4xl md:text-5xl font-bold text-[#004080] leading-tight">
            Tailor Business Solutions <br /> for Corporates.
          </h2>
        </div>
        <button className="bg-[#004080] text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-[#00264d] transition-all duration-300">
          Explore More <ArrowUpRight size={20} className="bg-white rounded-full p-1 text-[#004080]" />
        </button>
      </div>

      {/* Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        {solutions.map((item, index) => (
          <div
            key={index}
            ref={el => cardsRef.current[index] = el}
            className="group relative bg-white p-10 rounded-2xl shadow-sm border border-gray-100 overflow-hidden
                       transform transition-all duration-500 hover:shadow-xl hover:-translate-y-2 hover:scale-105 cursor-pointer"
          >
            {/* Number Badge */}
            <div className="absolute top-0 right-0 bg-[#cce0ff] text-[#004080] font-bold px-4 py-2 rounded-bl-2xl">
              {item.id}
            </div>

            {/* Icon/Circle */}
            <div className="w-24 h-24 bg-[#cce0ff] rounded-full flex items-center justify-center mb-10
                            transition-transform duration-500 group-hover:scale-110">
              {item.icon}
            </div>

            {/* Content */}
            <h3 className="text-2xl font-bold mb-4 text-[#004080] leading-snug transition-colors duration-300 group-hover:text-[#00264d]">
              {item.title}
            </h3>
            <p className="text-[#004080] leading-relaxed mb-8">
              {item.desc}
            </p>

            {/* Arrow Link */}
            <div className="w-10 h-10 bg-[#004080] text-white rounded-full flex items-center justify-center cursor-pointer
                            transition-colors duration-300 group-hover:bg-[#00264d]">
              <ArrowUpRight size={18} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;