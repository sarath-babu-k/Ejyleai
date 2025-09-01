
import React, { useState } from 'react';
import { ArrowRightIcon } from './Icons';

const serviceTabs = [
    { id: 'data_ai', title: 'DATA & AI' },
    { id: 'cybersecurity', title: 'CYBERSECURITY' },
    { id: 'lowcode', title: 'LOWCODE / NO CODE PLATFORM' },
    { id: 'cx', title: 'CUSTOMER EXPERIENCE' },
];

const serviceContent = {
    data_ai: {
        title: 'Harness the full power of data-driven intelligence',
        description: 'Harness the full power of data-driven intelligence with services covering data engineering & integration, AI-driven analytics & machine learning, real-time business intelligence dashboards, and scalable AI models for enterprises.',
        imageUrl: 'https://picsum.photos/400/300?random=1',
        bgColor: 'bg-emerald-800',
        textColor: 'text-white',
        linkColor: 'hover:text-emerald-300',
    },
    cybersecurity: {
        title: 'Secure your business with AI-powered cybersecurity',
        description: 'Secure your business with AI-powered services including threat detection & prevention, risk assessment & compliance management, zero-trust architecture with AI-driven monitoring, and automated incident response.',
        imageUrl: 'https://picsum.photos/400/300?random=6',
        bgColor: 'bg-white',
        textColor: 'text-gray-800',
        linkColor: 'text-emerald-600 hover:text-emerald-800',
    },
    lowcode: {
        title: 'Enable faster innovation with low-code/no-code',
        description: 'Enable faster innovation by building apps without coding complexity, automating workflows seamlessly, integrating with enterprise-grade platforms, and scaling applications quickly and securely.',
        imageUrl: 'https://picsum.photos/400/300?random=7',
        bgColor: 'bg-white',
        textColor: 'text-gray-800',
        linkColor: 'text-emerald-600 hover:text-emerald-800',
    },
    cx: {
        title: 'Redefine customer journeys with AI-driven CX',
        description: 'Redefine customer journeys with intelligent chatbots & virtual assistants, personalized recommendations, omnichannel customer engagement, and predictive customer analytics.',
        imageUrl: 'https://picsum.photos/400/300?random=8',
        bgColor: 'bg-white',
        textColor: 'text-gray-800',
        linkColor: 'text-emerald-600 hover:text-emerald-800',
    }
};

const Services: React.FC = () => {
    const [activeTab, setActiveTab] = useState('data_ai');
    const activeContent = serviceContent[activeTab as keyof typeof serviceContent];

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
                           <div className={`${activeContent.bgColor} p-8 md:p-12 h-full flex flex-col md:flex-row items-center gap-8`}>
                                <div className="flex-1">
                                    <h3 className={`text-2xl font-bold ${activeContent.textColor}`}>{activeContent.title}</h3>
                                    <p className={`mt-4 ${activeContent.bgColor === 'bg-white' ? 'text-gray-600' : 'text-emerald-200'}`}>{activeContent.description}</p>
                                    <a href="#" className={`flex items-center mt-6 font-semibold ${activeContent.linkColor}`}>
                                        Learn more <ArrowRightIcon className="w-4 h-4 ml-1" />
                                    </a>
                                </div>
                                <div className="flex-1">
                                    <img src={activeContent.imageUrl} alt={serviceTabs.find(t=>t.id === activeTab)?.title} className="rounded-lg shadow-lg" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;