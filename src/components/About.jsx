import { useEffect, useState, useRef } from 'react';

const AboutSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen bg-black flex items-center justify-center py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left: About Image */}
          <div 
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src="/ab.jpeg"
                alt="About SH Photography"
                className="w-full border-r-2 rounded-4xl h-ful object-cover grayscale"
              />
              {/* Border accent */}
              <div className="absolute -inset-4 border border-black/10 -z-10"></div>
            </div>
          </div>

          {/* Right: About Content */}
          <div 
            className={`space-y-8 transition-all duration-1000 delay-500 ${
              isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
            }`}
          >
            {/* Section Label */}
            <div className="flex items-center gap-4">
              <span className="w-12 h-[1px] bg-white/30"></span>
              <span className="text-xs tracking-[0.3em] text-white/40 uppercase">About</span>
            </div>

            {/* Heading */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white/80 leading-tight">
              Capturing
              <br />
              Moments That
              <br />
              Matter
            </h2>

            {/* Bio Text */}
            <div className="space-y-6 text-white/60 leading-relaxed">
              <p className="text-base md:text-lg font-light">
                With over 9 years of experience in photography, I specialize in creating 
                timeless images that tell authentic stories. My approach combines technical 
                precision with artistic vision to deliver photographs that resonate.
              </p>
              
              <p className="text-base md:text-lg font-light">
                Based in Dubai, I work with clients worldwide, capturing everything from 
                intimate portraits to large-scale commercial projects. Every project is an 
                opportunity to create something extraordinary.
              </p>
            </div>

            {/* Stats or Highlights */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/40">
              <div>
                <p className="text-3xl md:text-4xl font-bold text-white/80">9+</p>
                <p className="text-xs tracking-[0.2em] text-white/40 uppercase mt-2">Years Experience</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-white/80">500+</p>
                <p className="text-xs tracking-[0.2em] text-white/40 uppercase mt-2">Projects</p>
              </div>
              <div>
                <p className="text-3xl md:text-4xl font-bold text-white/80">50+</p>
                <p className="text-xs tracking-[0.2em] text-white/40 uppercase mt-2">Awards</p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <a
                href="#work"
                className="inline-block px-10 py-4 text-xs tracking-[0.3em] text-white border border-white/30 hover:bg-black hover:text-white transition-all duration-300 uppercase"
              >
                View My Work
              </a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
