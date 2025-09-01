
import React from 'react';

const InnovationCTA: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800">The Ejyle Way</h2>
          <p className="text-lg text-gray-600 mt-4">
            At EjyleAI, we believe in delivering practical, intelligent, and ethical AI. Our approach is built around Innovation First, Human-Centric AI, Collaboration, and Sustainability: empowering people, working alongside your teams, and building AI that is efficient, transparent, and responsible.
          </p>
        </div>

        <div className="mt-16 max-w-5xl mx-auto bg-gray-900 text-white rounded-2xl p-12 text-center relative overflow-hidden">
             <div className="absolute -top-20 -left-20 w-60 h-60 bg-gradient-to-br from-emerald-500 to-cyan-500 rounded-full opacity-20 filter blur-3xl"></div>
             <div className="absolute -bottom-20 -right-20 w-60 h-60 bg-gradient-to-br from-purple-500 to-indigo-500 rounded-full opacity-20 filter blur-3xl"></div>
             <div className="relative z-10">
                <h3 className="text-4xl font-bold">Let's Innovate Together</h3>
                <p className="mt-4 text-lg text-gray-300 max-w-2xl mx-auto">
                    Discover how EjyleAI can drive your business forward. We are committed to your success and ready to help you navigate the digital future with confidence.
                </p>
                <div className="mt-8">
                    <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-colors text-lg">
                        Contact us
                    </a>
                </div>
             </div>
        </div>
      </div>
    </section>
  );
};

export default InnovationCTA;