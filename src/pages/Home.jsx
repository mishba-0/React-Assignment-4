import React from 'react'
import Card from '../components/Card.jsx';
import ProfileCard from '../components/ProfileCard';
import Carousel from '../components/Carousel.jsx';
import PricingCard from '../components/PricingCard .jsx';
import DownloadSection from '../components/DownloadSection.jsx';
import Footer from '../components/Footer.jsx';

const Home = () => {
  return (
    <>
      {/* Video Container */}
      <div className="h-screen w-full bg-black relative overflow-hidden flex items-center justify-center">
        
        {/* YouTube Video */}
        <iframe
          className="absolute top-1/2 left-1/2 w-[177.77vh] h-[56.25vw] min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          src="https://www.youtube.com/embed/29pIjZs8XUc?autoplay=1&mute=1&loop=1&playlist=29pIjZs8XUc&controls=0"
          title="YouTube video"
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
        ></iframe>

        {/* Text Overlay Section */}
        <div className="relative z-10 text-center px-4">
          <h1 className="text-white text-5xl md:text-7xl font-bold mb-4 drop-shadow-lg">
            Welcome to My Website
          </h1>
          <p className="text-gray-200 text-lg md:text-2xl max-w-2xl mx-auto drop-shadow-md">
            Transforming your business vision into reality. We scale your brand to the next level with 
            cutting-edge technology and smart digital strategies.
          </p>
          <button className="mt-8 px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition">
            Get Started
          </button>
        </div>

        {/* Optional: Dark Overlay (Video ko thoda dark karne ke liye taake text saaf dikhe) */}
        <div className="absolute inset-0 bg-black/40 z-0"></div>
      </div>

      <Card />
      <ProfileCard />
      <Carousel />
      <PricingCard />
      <DownloadSection />
      <Footer />
    </>
  )
}

export default Home