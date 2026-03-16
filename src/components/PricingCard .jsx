import React from 'react';
import { Check, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

const plans = [
  {
    name: "Basic Plan",
    price: "99",
    tagline: "Personal Business Services",
    features: ["Access to core services", "Limited customer support (email)", "Standard pre-awards", "Basic reporting and analytics", "Standard templates and tools", "Basic performance tracking"],
    isPopular: false,
  },
  {
    name: "Standard Plan",
    price: "249",
    tagline: "Complete Business Solutions",
    features: ["All features in Basic Plan", "Priority customer support", "Up to 3 awards per month", "Monthly performance reviews", "Collaborative tools for teams", "Custom reporting"],
    isPopular: true,
  },
  {
    name: "Premium Plan",
    price: "499",
    tagline: "Advanced Business Services",
    features: ["All features in Standard Plan", "Dedicated account manager", "Unlimited strategy sessions", "Quarterly performance audits", "Priority support", "24/7 emergency service"],
    isPopular: false,
  }
];

const PricingCard = () => {
  return (
    // Background: Dark Blue to Deep Navy Gradient
    <div className="bg-gradient-to-b from-[#000b18] via-[#001a33] to-[#000b18] py-24 px-4 font-sans min-h-screen">
      
      <div className="max-w-7xl mx-auto text-center mb-16">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="flex items-center justify-center gap-2 mb-4"
        >
          {/* Light Blue Accent Square */}
          <div className="w-2.5 h-2.5 bg-blue-400 rotate-45"></div>
          <h4 className="text-xs font-bold text-blue-400 tracking-[0.3em] uppercase">Our Pricing Plan</h4>
        </motion.div>
        <h2 className="text-5xl font-extrabold text-white tracking-tight">
          Ready to <span className="text-blue-400">Grow?</span>
        </h2>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {plans.map((plan, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            // Card: Dark Blue with Light Blue Glow on Hover
            className={`relative p-8 rounded-[2.5rem] transition-all duration-500 border group ${
              plan.isPopular 
              ? 'bg-[#002855] text-white border-blue-400 shadow-[0_20px_50px_rgba(30,144,255,0.3)] scale-105 z-10' 
              : 'bg-[#00152b] text-white border-blue-900/50 hover:border-blue-400/50'
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-[10px] font-black py-1.5 px-4 rounded-full flex items-center gap-1 shadow-lg shadow-blue-500/40 uppercase tracking-widest">
                ⭐ Most Popular
              </span>
            )}

            <h3 className={`text-2xl font-bold mb-1 ${plan.isPopular ? 'text-white' : 'text-blue-100'}`}>{plan.name}</h3>
            <p className="text-sm mb-8 text-blue-300/70 font-medium">
              {plan.tagline}
            </p>

            <div className="flex items-start mb-8">
              <span className="text-2xl font-bold mt-2 text-blue-400">$</span>
              <span className="text-7xl font-black tracking-tighter">{plan.price}</span>
              <span className="text-sm ml-2 self-end mb-3 text-blue-300/50">
                /monthly
              </span>
            </div>

            <div className={`w-full h-[1px] mb-8 ${plan.isPopular ? 'bg-blue-400/30' : 'bg-blue-900/50'}`}></div>

            <h4 className="font-bold mb-6 uppercase text-[10px] tracking-[0.2em] text-blue-400">Features Included</h4>
            <ul className="space-y-4 mb-10">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <div className={`shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                    plan.isPopular ? 'bg-blue-400 text-[#002855]' : 'bg-blue-900/50 text-blue-400'
                  }`}>
                    <Check size={12} strokeWidth={3} />
                  </div>
                  <span className="text-blue-100/90 leading-tight">{feature}</span>
                </li>
              ))}
            </ul>

            <button className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all duration-300 ${
              plan.isPopular 
              ? 'bg-blue-400 text-[#000b18] hover:bg-white shadow-lg' 
              : 'bg-transparent border-2 border-blue-800 text-blue-100 hover:border-blue-400 hover:text-blue-400'
            }`}>
              Choose Plan 
              <div className={`rounded-full p-1 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 ${
                plan.isPopular ? 'bg-[#000b18] text-white' : 'bg-blue-800 text-white'
              }`}>
                <ArrowUpRight size={16} />
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default PricingCard;