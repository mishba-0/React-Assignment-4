import React from 'react';
import { motion } from 'framer-motion';
import { Send, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import logo from "../assets/logo.png"

const Footer = () => {
  const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <footer className="relative bg-[#000b18] text-white py-20 px-8 font-sans overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-cyan-500/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          
          {/* Branding */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-6">
            <img
              src={logo}
              alt="GROWTHIA Logo"
              className="h-16 w-28 object-contain"
            />
            <span className="block text-xl font-semibold text-blue-400">GROWTHIA</span>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              href="mailto:hello@beon.com" 
              className="inline-block border border-blue-400 text-blue-400 rounded-full px-8 py-2.5 text-sm font-medium hover:bg-blue-400 hover:text-white transition-all duration-300 shadow-[0_0_15px_rgba(96,165,250,0.2)]"
            >
              hello@beon.com
            </motion.a>
          </motion.div>

          {/* Services */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-5">
            <h3 className="font-bold text-lg text-blue-100 uppercase tracking-widest">Services</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-blue-300 cursor-pointer transition-colors">Customer Experience</li>
              <li className="hover:text-blue-300 cursor-pointer transition-colors">Training Programs</li>
              <li className="hover:text-blue-300 cursor-pointer transition-colors">Business Strategy</li>
              <li className="hover:text-blue-300 cursor-pointer transition-colors">SEO Consulting</li>
            </ul>
          </motion.div>

          {/* Resources */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-5">
            <h3 className="font-bold text-lg text-blue-100 uppercase tracking-widest">Resources</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li className="hover:text-blue-300 cursor-pointer transition-colors">Contact Us</li>
              <li className="hover:text-blue-300 cursor-pointer transition-colors font-semibold">
                Careers <span className="bg-blue-500 text-white text-[10px] px-2 py-0.5 rounded-full ml-2">JOIN US</span>
              </li>
              <li className="hover:text-blue-300 cursor-pointer transition-colors">Team Member</li>
              <li className="hover:text-blue-300 cursor-pointer transition-colors">News & Feedback</li>
            </ul>
          </motion.div>

          {/* Office */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="space-y-5">
            <h3 className="font-bold text-lg text-blue-100 uppercase tracking-widest">Our Office</h3>
            <div className="space-y-2 text-gray-400 text-sm leading-relaxed">
              <p>882 Brown Ferry Road, <br /> MT 31202-212, USA</p>
              <p className="text-blue-200">P: +1 (205) 544-7123</p>
              <p>Mon - Fri: <span className="text-white">10am - 10pm</span></p>
            </div>
          </motion.div>
        </div>

        {/* Newsletter */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#00152b] to-[#002447] border border-blue-900/50 p-10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl"
        >
          <div className="text-2xl font-semibold text-blue-50">
            Subscribe to our <span className="text-blue-400">Newsletter.</span>
            <p className="text-sm font-normal text-gray-400 mt-1">Get the latest updates and business tips.</p>
          </div>
          <div className="relative w-full md:w-2/5">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="w-full bg-[#000b18] border border-blue-900/50 rounded-full py-4 px-8 text-sm focus:ring-2 ring-blue-500 outline-none transition-all placeholder:text-gray-600"
            />
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="absolute right-2 top-2 bg-blue-500 p-2.5 rounded-full hover:bg-blue-400 transition-colors shadow-lg shadow-blue-500/20"
            >
              <Send size={18} className="text-white" />
            </motion.button>
          </div>
        </motion.div>

        {/* Bottom Bar */}
        <div className="mt-20 pt-10 border-t border-blue-900/30 flex flex-col md:flex-row justify-between items-center text-[11px] text-gray-500 uppercase tracking-[0.2em]">
          <p>© 2026 <span className="text-blue-400 font-bold tracking-normal">BEON</span>. ALL RIGHTS RESERVED.</p>
          
          <div className="flex space-x-8 my-6 md:my-0">
            {[Facebook, Twitter, Instagram, Linkedin].map((Icon, idx) => (
              <motion.div key={idx} whileHover={{ y: -3, color: '#60a5fa' }} className="cursor-pointer transition-colors">
                <Icon size={18} />
              </motion.div>
            ))}
          </div>
          
          <div className="flex space-x-6">
            <span className="hover:text-blue-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-blue-300 cursor-pointer transition-colors">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;