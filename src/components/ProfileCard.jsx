import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { Star, ShoppingCart } from "lucide-react"; // Icons ke liye
// import image from "../assets/image 2.jpg"; // Apni image path check kar lein

const ProfileCard = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animation for image (Left to Right)
      gsap.from(imageRef.current, {
        x: -100,
        scale: 0.9,
        opacity: 0,
        duration: 1.2,
        ease: "power4.out",
      });

      // Entrance animation for text (Right to Left)
      gsap.from(textRef.current.children, {
        x: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out",
        delay: 0.2,
      });

      // Hover Effect for Image
      const imgElement = imageRef.current;
      imgElement.addEventListener("mouseenter", () => {
        gsap.to(imgElement, {
          scale: 1.03,
          boxShadow: "0px 20px 40px rgba(59, 130, 246, 0.3)", // Light Blue glow
          duration: 0.4,
        });
      });

      imgElement.addEventListener("mouseleave", () => {
        gsap.to(imgElement, {
          scale: 1,
          boxShadow: "0px 10px 20px rgba(0, 0, 0, 0.2)",
          duration: 0.4,
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    // Background: Deep Dark Blue Gradient
    <section className="bg-[#000b18] min-h-screen flex items-center overflow-hidden font-sans" ref={containerRef}>
      <div className="container px-6 py-24 mx-auto">
        <div className="flex flex-wrap items-center lg:flex-nowrap lg:space-x-16 bg-[#00152b] p-8 lg:p-12 rounded-[2rem] border border-blue-900/30 shadow-2xl">

          {/* Image Left Section */}
          <div className="lg:w-1/2 w-full overflow-hidden rounded-2xl" ref={imageRef}>
            <img
              alt="Business Course"
              className="w-full h-[400px] object-cover cursor-pointer transition-transform"
              src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=800&q=80" // Placeholder image
            />
          </div>

          {/* Text Right Section */}
          <div className="lg:w-1/2 w-full mt-10 lg:mt-0" ref={textRef}>
            {/* Badge & Rating */}
            <div className="flex items-center mb-6">
              <div className="flex gap-1 text-blue-400">
                {[...Array(5)].map((_, i) => <Star key={i} size={18} fill="currentColor" />)}
              </div>
              <span className="text-blue-300 ml-4 text-sm font-semibold tracking-wide uppercase">
                4.8 / 5.0 Rating
              </span>
            </div>

            {/* Title: Light Blue Focus */}
            <h1 className="text-white text-4xl lg:text-5xl font-black mb-6 leading-[1.1]">
              Digital Marketing for <br />
              <span className="text-blue-400">Business Growth</span>
            </h1>

            {/* Description: Subtle Blue/Gray */}
            <p className="leading-relaxed text-blue-100/70 text-lg mb-8 max-w-lg">
              Learn powerful business marketing strategies to grow your
              brand online. Master social media, SEO, and digital 
              advertising to scale your business to the next level.
            </p>

            {/* Price & Action Section */}
            <div className="flex items-center border-t border-blue-900/50 pt-8">
              <div className="flex flex-col">
                <span className="text-blue-400 text-sm font-bold uppercase tracking-widest">Price</span>
                <div className="flex items-baseline">
                  <span className="font-black text-5xl text-white">$599</span>
                  <span className="text-blue-300 ml-2 font-medium">/ lifetime</span>
                </div>
              </div>

              {/* Button: Light Blue to Dark Blue Gradient */}
              <button className="ml-auto flex items-center gap-2 text-[#000b18] bg-blue-400 font-bold py-4 px-10 rounded-2xl hover:bg-white transition-all duration-300 shadow-lg shadow-blue-500/20 active:scale-95">
                <ShoppingCart size={20} />
                Buy Now
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ProfileCard;