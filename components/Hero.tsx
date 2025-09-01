
import React, { useState, useEffect, useCallback } from 'react';

const slides = [
  {
    supertitle: "SmartAssist",
    title: "The AI Assistant That Knows Your Business",
    description: "Smart Assist is an AI-native virtual assistant that instantly answers questions, solves problems, and executes workflows using your company's data. It connects to all your internal tools, knowledge bases, and repositories to deliver accurate, context-rich answers - instantly and at scale.",
  },
  {
    supertitle: "SmartFlow",
    title: "No-Code Orchestration for Complex Workflows",
    description: "Visually build, deploy, and manage complex AI-driven workflows without writing a single line of code. SmartFlow empowers your business teams to automate processes and accelerate innovation.",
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
    <section className="relative bg-black text-white py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl">
          <div className="relative h-48 md:h-56">
            {slides.map((slide, index) => (
              <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                  <span className="text-emerald-400">{slide.supertitle}:</span> {slide.title}
                </h1>
                <p className="mt-4 text-lg md:text-xl text-gray-300">
                  {slide.description}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a href="#" className="border border-white hover:bg-white hover:text-black font-semibold py-3 px-8 rounded-md transition-colors">
              Request Demo
            </a>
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
