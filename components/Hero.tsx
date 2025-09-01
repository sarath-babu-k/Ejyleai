
import React, { useState, useEffect, useCallback } from 'react';

const slides = [
  {
    supertitle: "SmartAssist",
    description: "Your AI-powered business assistant for instant support and workflow automation.",
  },
  {
    supertitle: "SmartFlow",
    description: "Intelligent automation to streamline business processes and enhance productivity.",
  },
  {
    supertitle: "SmartSense",
    description: "Real-time analytics and AI-driven insights for better decision-making.",
  },
  {
    supertitle: "SmartTrends",
    description: "Predictive intelligence to anticipate market shifts and stay ahead of competition.",
  },
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  }, []);

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  useEffect(() => {
    const slideInterval = setInterval(nextSlide, 5000);
    return () => clearInterval(slideInterval);
  }, [nextSlide]);


  return (
    <section className="relative animated-gradient-bg text-white py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl text-center mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Empower Your Business with EjyleAI – Smarter, Faster, Secure
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Unlock enterprise-grade AI solutions designed to accelerate innovation, strengthen security, and transform customer experiences.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-colors w-full sm:w-auto">
              Get Started with EjyleAI
            </a>
            <a href="#" className="border border-white hover:bg-white hover:text-black font-semibold py-3 px-8 rounded-md transition-colors w-full sm:w-auto">
              Book a Demo
            </a>
          </div>

          <div className="mt-16">
            <div className="relative h-28">
              {slides.map((slide, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                  <h2 className="text-2xl font-bold text-emerald-400">{slide.supertitle}</h2>
                  <p className="mt-2 text-lg text-gray-300 max-w-2xl mx-auto">
                    {slide.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="absolute bottom-10 right-10 flex items-center space-x-4 z-10">
        <button onClick={prevSlide} className="w-10 h-10 rounded-full border border-gray-600 hover:bg-gray-800 flex items-center justify-center transition-colors">&larr;</button>
        <button onClick={nextSlide} className="w-10 h-10 rounded-full border border-gray-600 hover:bg-gray-800 flex items-center justify-center transition-colors">&rarr;</button>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
        {slides.map((_, index) => (
            <button key={index} onClick={() => setCurrentSlide(index)} className={`w-2 h-2 rounded-full transition-colors ${index === currentSlide ? 'bg-white' : 'bg-gray-600 hover:bg-gray-400'}`}></button>
        ))}
      </div>
      <style>{`
        .animated-gradient-bg {
          background: linear-gradient(-45deg, #000000, #0a191f, #002d2d, #031414);
          background-size: 400% 400%;
          animation: gradient-shift 15s ease infinite;
        }

        @keyframes gradient-shift {
            0% {
                background-position: 0% 50%;
            }
            50% {
                background-position: 100% 50%;
            }
            100% {
                background-position: 0% 50%;
            }
        }
      
        .bg-grid-pattern {
          background-image:
            linear-gradient(to right, rgba(0, 255, 150, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 150, 0.1) 1px, transparent 1px);
          background-size: 4rem 4rem;
        }
      `}</style>
    </section>
  );
};

export default Hero;