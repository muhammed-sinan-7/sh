import { useEffect, useState } from 'react';
import Navbar from './Navbar';

const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <section className="relative w-full h-screen bg-white overflow-hidden">
      {/* Navbar */}
      <Navbar/>
      
      {/* Brand Name - Top Center */}
      <div className="absolute top-10 left-0 right-0 flex flex-col items-center justify-center pointer-events-none z-10">
        {/* Brand Name */}
        <h2 
          className={`text-[15vw] sm:text-[12vw] md:text-[10vw] lg:text-[12vw] font-bold tracking-tighter text-black/80 text-center transition-all duration-1000 delay-300 mix-blend-multiply ${
            isLoaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ lineHeight: '0.85', fontFamily:'Jersey 25,sans-serif'}}
        >
          SH
          <br />
          PHOTOGRAPHY
        </h2>

        {/* Split Tagline - Horizontal */}
        <div className="flex items-center justify-between w-full max-w-6xl mt-6 px-8 md:px-12">
          {/* Left: "Photographer" */}
          <p 
            className={`text-xs md:text-sm tracking-[0.3em] text-black uppercase transition-all duration-1000 delay-500 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
            }`}
          >
            Photographer
          </p>

          {/* Right: "Visual Artist" */}
          <p 
            className={`text-xs md:text-sm tracking-[0.3em] text-black uppercase transition-all duration-1000 delay-700 ${
              isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
            }`}
          >
            Visual Artist
          </p>
        </div>
      </div>

      {/* Image Container - Center */}
      <div className="absolute left-1/2 -translate-x-1/2 top-0 h-full flex w-full justify-center items-center z-10">
        <div 
          className={`relative transition-all duration-1000 delay-500 ${
            isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="relative">
            <img
              src="/banner2.png"
              alt="Your Photography Portfolio"
              className="h-[calc(125vh-160px)] pt-40 w-full object-cover "
            />
            <div className="absolute -inset-2 -z-10"></div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div 
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 transition-all duration-1000 delay-1100 ${
          isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs tracking-widest text-black/40 uppercase">Explore</span>
          <div className="w-[1px] h-10 bg-black/20 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
