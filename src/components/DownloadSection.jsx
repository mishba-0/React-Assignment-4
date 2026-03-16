import React, { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const blogs = [
  {
    category: "Business",
    author: "By Mitman Loma",
    date: "June 20, 2024",
    title: "Harnessing Digital Transform a Roadmap Businesses.",
    img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=400",
  },
  {
    category: "Success",
    author: "By Mitman Loma",
    date: "June 20, 2024",
    title: "Mastering Change Management Lessons for Businesses.",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=400",
  },
  {
    category: "Consult",
    author: "By Mitman Loma",
    date: "June 20, 2024",
    title: "Leading Through Change: Proven Lessons for Effective Business.",
    img: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=400",
  },
];

const DownloadSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const cards = gsap.utils.toArray(".blog-card");
    
    gsap.fromTo(
      cards, 
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#cce7ff] py-20 px-4 md:px-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[#004080] text-sm font-bold tracking-widest uppercase">■ Insights & Ideas</span>
            </div>
            <h2 className="text-4xl font-bold text-[#004080]">The Ultimate Resource.</h2>
          </div>
          <button className="bg-[#004080] text-white px-6 py-3 rounded-full flex items-center gap-2 font-bold hover:bg-[#80b3ff] transition-colors">
            More Blogs <ArrowUpRight size={18} />
          </button>
        </div>

        {/* Blog List */}
        <div className="space-y-6">
          {blogs.map((blog, idx) => (
            <div
              key={idx}
              className="blog-card bg-white rounded-2xl p-6 flex flex-col md:flex-row items-center gap-8 group hover:shadow-xl cursor-pointer transition-shadow"
            >
              {/* Meta Info */}
              <div className="md:w-1/4">
                <p className="text-[#004080] text-sm font-medium">{blog.author}</p>
                <p className="text-[#004080] text-xs mb-4">{blog.date}</p>
                <span className="bg-[#80b3ff] text-[#004080] px-4 py-1.5 rounded-full text-xs font-bold uppercase">
                  {blog.category}
                </span>
              </div>

              {/* Title & Read More */}
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-[#004080] group-hover:text-[#80b3ff] transition-colors mb-6 leading-snug">
                  {blog.title}
                </h3>
                <div className="flex items-center gap-2 font-bold text-sm text-[#004080]">
                  Read More
                  <div className="w-8 h-8 bg-[#004080] text-white rounded-full flex items-center justify-center group-hover:bg-[#80b3ff] transition-colors">
                    <ArrowUpRight size={14} />
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="md:w-1/3 h-48 overflow-hidden rounded-xl">
                <img
                  src={blog.img}
                  alt="blog"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DownloadSection;