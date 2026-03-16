import React from 'react';
import { Calendar, User, ArrowRight, Clock } from 'lucide-react';
import Footer from '../components/Footer.jsx';


const Blog = () => {
  const posts = [
    {
      id: 1,
      title: "How to Scale Your Business in 2026",
      desc: "Modern strategies aur AI tools ke saath apne brand ko agle level par le jayein.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      date: "March 10, 2026",
      author: "Admin",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "The Future of Web Development",
      desc: "React aur Tailwind CSS kyun aaj bhi developers ki pehli pasand hain?",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
      date: "March 12, 2026",
      author: "Zeeshan",
      readTime: "8 min read"
    },
    {
      id: 3,
      title: "Digital Marketing Secrets",
      desc: "Social media algorithms ko samajhna ab aur bhi asaan ho gaya hai.",
      image: "https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=800&q=80",
      date: "March 15, 2026",
      author: "Sara",
      readTime: "6 min read"
    }
  ];

  return (
    <>
    <div className="min-h-screen bg-[#0a0a0a] py-24">
      <div className="container mx-auto px-6">
        
        {/* Header Section */}
        <div className="text-center mb-20 animate-in fade-in slide-in-from-top duration-1000">
          <h4 className="text-blue-500 font-bold tracking-widest uppercase text-sm mb-3">Latest Insights</h4>
          <h2 className="text-5xl md:text-7xl font-black text-white mb-6">
            Our <span className="text-blue-500">Blog.</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Tech, Design aur Business growth ke baare mein naye articles parhein.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <article 
              key={post.id} 
              className="group bg-[#111] border border-blue-900/20 rounded-[2.5rem] overflow-hidden hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-4 shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-blue-600 text-white text-xs font-bold px-4 py-2 rounded-full shadow-lg">
                  Business
                </div>
              </div>

              {/* Content Container */}
              <div className="p-8">
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <span className="flex items-center gap-1"><Calendar size={14} className="text-blue-500"/> {post.date}</span>
                  <span className="flex items-center gap-1"><Clock size={14} className="text-blue-500"/> {post.readTime}</span>
                </div>

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors">
                  {post.title}
                </h3>
                
                <p className="text-gray-400 mb-8 leading-relaxed line-clamp-2">
                  {post.desc}
                </p>

                <div className="flex items-center justify-between border-t border-gray-800 pt-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">
                      {post.author[0]}
                    </div>
                    <span className="text-sm text-gray-300">{post.author}</span>
                  </div>
                  
                  <button className="flex items-center gap-1 text-blue-500 font-bold text-sm group-hover:gap-3 transition-all">
                    Read More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter Section */}
        <div className="mt-24 p-12 rounded-[3rem] bg-gradient-to-r from-blue-900/20 to-transparent border border-blue-500/20 text-center">
          <h3 className="text-3xl font-bold text-white mb-4">Subscribe to our Newsletter</h3>
          <p className="text-gray-400 mb-8">Naye articles apne inbox mein haasil karein.</p>
          <div className="max-w-md mx-auto flex gap-4">
            <input 
              type="email" 
              placeholder="Your Email" 
              className="flex-1 bg-black border border-blue-900/50 rounded-full px-6 py-3 text-white focus:outline-none focus:border-blue-500"
            />
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-3 rounded-full font-bold transition-all">
              Join
            </button>
          </div>
        </div>

      </div>
    </div>
    <Footer />
    </>
  );
};

export default Blog;