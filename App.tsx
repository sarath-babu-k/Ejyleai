
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductSuite from './components/ProductSuite';
import Services from './components/Services';
import Vision from './components/Vision';
import InnovationCTA from './components/InnovationCTA';
import WhyChoose from './components/WhyChoose';
import Industries from './components/Industries';
import Footer from './components/Footer';
import { ChatIcon } from './components/Icons';


const App: React.FC = () => {
  return (
    <div className="bg-white font-sans">
      <Header />
      <main>
        <Hero />
        <ProductSuite />
        <Services />
        <Vision />
        <InnovationCTA />
        <WhyChoose />
        <Industries />
      </main>
      <Footer />
      <button className="fixed bottom-6 right-6 bg-white p-3 rounded-full shadow-lg hover:bg-gray-100 transition-colors">
        <ChatIcon />
      </button>
    </div>
  );
};

export default App;
