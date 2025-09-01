
import React, { useState } from 'react';
import { ArrowRightIcon } from './Icons';

const serviceTabs = [
    { id: 'data_ai', title: 'DATA & AI' },
    { id: 'cybersecurity', title: 'CYBERSECURITY' },
    { id: 'lowcode', title: 'LOWCODE / NO CODE PLATFORM' },
    { id: 'cx', title: 'CUSTOMER EXPERIENCE' },
];

const Services: React.FC = () => {
    const [activeTab, setActiveTab] = useState('data_ai');

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Our Services</h2>
                    <p className="text-lg text-gray-600 mt-4">We empower your business with AI-driven solutions that drive growth, security, and digital success.</p>
                </div>

                <div className="mt-12 max-w-5xl mx-auto">
                    <div className="flex flex-col md:flex-row rounded-lg overflow-hidden border border-gray-200">
                        <div className="md:w-1/3 flex flex-col">
                            {serviceTabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id)}
                                    className={`p-6 text-left font-semibold transition-colors w-full h-full ${activeTab === tab.id ? 'bg-emerald-800 text-white' : 'bg-emerald-50 hover:bg-emerald-100 text-gray-700'}`}
                                >
                                    {tab.title}
                                </button>
                            ))}
                        </div>
                        <div className="md:w-2/3">
                            {activeTab === 'data_ai' && (
                                <div className="bg-emerald-800 text-white p-8 md:p-12 h-full flex flex-col md:flex-row items-center gap-8">
                                    <div className="flex-1">
                                        <h3 className="text-2xl font-bold">We empower your business with AI-driven solutions that drive growth, security, and digital success.</h3>
                                        <a href="#" className="flex items-center mt-6 font-semibold hover:text-emerald-300">
                                            Learn more <ArrowRightIcon className="w-4 h-4 ml-1" />
                                        </a>
                                    </div>
                                    <div className="flex-1">
                                        <img src="https://picsum.photos/400/300?random=1" alt="Data & AI" className="rounded-lg shadow-lg" />
                                    </div>
                                </div>
                            )}
                             {activeTab !== 'data_ai' && (
                                <div className="bg-white p-8 md:p-12 h-full flex items-center">
                                   <div>
                                     <h3 className="text-2xl font-bold text-gray-800">Details for {serviceTabs.find(t=>t.id === activeTab)?.title}</h3>
                                     <p className="text-gray-600 mt-4">Discover our comprehensive solutions tailored for your business needs in this domain.</p>
                                      <a href="#" className="flex items-center mt-6 font-semibold text-emerald-600 hover:text-emerald-800">
                                            Learn more <ArrowRightIcon className="w-4 h-4 ml-1" />
                                        </a>
                                   </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
