
import React from 'react';
import { ArrowRightIcon, GenericLogoIcon } from './Icons';

interface ProductCardProps {
  title: string;
  description: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, description }) => (
  <div className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-xl transition-shadow">
    <h3 className="text-xl font-bold text-gray-800">{title}</h3>
    <p className="text-gray-600 mt-2">{description}</p>
    <a href="#" className="flex items-center mt-4 text-emerald-600 font-semibold hover:text-emerald-800">
      View more <ArrowRightIcon className="w-4 h-4 ml-1" />
    </a>
  </div>
);

const ProductSuite: React.FC = () => {
    const products = [
        { title: 'SmartAssist', description: 'AI-powered business assistant for instant support and workflow automation.' },
        { title: 'SmartFlow', description: 'Intelligent automation to streamline business processes and enhance productivity.' },
        { title: 'SmartSense', description: 'Real-time analytics and AI-driven insights for better decision-making.' },
        { title: 'SmartTrends', description: 'Predictive intelligence to anticipate market shifts and stay ahead.' },
    ];

    const partners = [
        { name: "OpenAI", angle: 0 },
        { name: "Meta", angle: 45 },
        { name: "Microsoft", angle: 90 },
        { name: "RAP", angle: 135 },
        { name: "Groq", angle: 180 },
        { name: "Databricks", angle: 225 },
        { name: "Llama", angle: 270 },
        { name: "Hugging Face", angle: 315 },
    ];


  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-6 text-center">
        <p className="text-gray-500 font-semibold tracking-widest">PRODUCTS</p>
        <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mt-2">Our Product Suite</h2>
        
        <div className="relative w-full h-96 my-16 flex items-center justify-center">
            <div className="absolute w-96 h-96 border-2 border-dashed border-gray-300 rounded-full"></div>
            <div className="absolute w-64 h-64 border-2 border-gray-200 rounded-full"></div>
            <div className="relative w-48 h-48 bg-gradient-to-br from-cyan-400 to-emerald-500 rounded-full flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                Ejyle AI
            </div>
            
            {partners.map(partner => (
                <div key={partner.name} className="absolute w-16 h-16 bg-white rounded-full shadow-md flex items-center justify-center" style={{ transform: `rotate(${partner.angle}deg) translate(16rem) rotate(-${partner.angle}deg)` }}>
                   <GenericLogoIcon />
                </div>
            ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-12 max-w-4xl mx-auto">
            {products.map(product => (
                <ProductCard key={product.title} title={product.title} description={product.description} />
            ))}
        </div>

        <div className="mt-12">
            <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-colors text-lg">
                Explore all products
            </a>
        </div>
      </div>
    </section>
  );
};

export default ProductSuite;
