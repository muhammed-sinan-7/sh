import { useEffect, useState, useRef } from 'react';

const ServicesSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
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

  const services = [
    {
      title: 'Wedding Photography',
      subtitle: 'Timeless moments captured forever',
      description: 'Complete wedding day coverage with artistic vision and attention to every detail',
    },
    {
      title: 'Wedding Videography',
      subtitle: 'Cinematic storytelling at its finest',
      description: '4K video production with professional editing and drone footage',
    },
    {
      title: 'Nikah Ceremonies',
      subtitle: 'Sacred traditions honored beautifully',
      description: 'Culturally sensitive coverage of your special religious ceremony',
    },
    {
      title: 'Photo Editing',
      subtitle: 'Professional enhancement services',
      description: 'Color correction, retouching, and creative post-processing',
    },
    {
      title: 'Video Editing',
      subtitle: 'Expert post-production',
      description: 'Cinematic cuts, color grading, and audio enhancement',
    },
    {
      title: 'Album Design',
      subtitle: 'Custom wedding keepsakes',
      description: 'Premium albums with elegant layouts and quality materials',
    },
    {
      title: 'Outdoor Shooting',
      subtitle: 'Natural light sessions',
      description: 'Stunning outdoor photography in scenic locations',
    },
    {
      title: 'Indoor Shooting',
      subtitle: 'Studio-quality portraits',
      description: 'Professional indoor setups with perfect lighting control',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="relative w-full min-h-screen bg-white py-20 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-8 md:px-12 lg:px-16">
        
        {/* Section Header */}
        <div 
          className={`mb-20 md:mb-32 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-[2px] bg-black"></div>
            <span className="text-sm tracking-[0.3em] text-black/50 uppercase">Services</span>
          </div>
          
          <h2 className="text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tighter text-black/90 leading-none mb-8">
            What I
            <br />
            Offer
          </h2>
          
          <p className="text-lg md:text-xl text-black/60 font-light max-w-2xl">
            Comprehensive photography and videography services for weddings and special occasions
          </p>
        </div>

        {/* Services Grid - 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {services.map((service, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`group relative pb-8 border-b border-black/10 transition-all duration-700 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
              }`}
              style={{ 
                transitionDelay: isVisible ? `${index * 80}ms` : '0ms' 
              }}
            >
              {/* Service Number */}
              <div className="text-8xl md:text-9xl font-bold text-black/5 absolute top-0 right-0 leading-none transition-all duration-300 group-hover:text-black/10">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Content */}
              <div className="relative space-y-4">
                {/* Title */}
                <h3 className="text-3xl md:text-4xl font-bold tracking-tight text-black/90 group-hover:text-black transition-colors duration-300">
                  {service.title}
                </h3>

                {/* Subtitle */}
                <p className="text-sm md:text-base tracking-[0.2em] text-black/50 uppercase">
                  {service.subtitle}
                </p>

                {/* Description */}
                <p className="text-base md:text-lg text-black/60 font-light leading-relaxed pt-2">
                  {service.description}
                </p>

                {/* Hover Line */}
                <div className={`w-0 h-[2px] bg-black transition-all duration-500 ${
                  hoveredIndex === index ? 'w-24' : 'w-0'
                }`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div 
          className={`mt-20 md:mt-32 text-center transition-all duration-1000 delay-800 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          <div className="inline-block">
            <p className="text-black/60 mb-8 text-base md:text-lg font-light">
              Ready to discuss your project?
            </p>
            <a
              href="#contact"
              className="group inline-flex items-center gap-4 text-sm tracking-[0.3em] text-black uppercase transition-all duration-300"
            >
              <span className="px-12 py-5 border-2 border-black group-hover:bg-black group-hover:text-white transition-all duration-300">
                Contact Me
              </span>
              <svg 
                className="group-hover:translate-x-2 transition-transform duration-300" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2"
              >
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
