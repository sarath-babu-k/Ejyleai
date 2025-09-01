
import React from 'react';
import { CheckCircleIcon } from './Icons';

const ListItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <li className="flex items-center space-x-3">
        <CheckCircleIcon />
        <span className="text-lg text-gray-700">{children}</span>
    </li>
);

const WhyChoose: React.FC = () => {
    return (
        <section className="py-20 bg-emerald-50">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-bold text-emerald-900">Why Choose Ejyle?</h2>
                        <p className="mt-4 text-lg text-emerald-800 leading-relaxed">
                            Ejyle helps forward-thinking organizations operationalize AI — bridging strategy, systems, and people to build adaptive, insight-driven enterprises that lead with intelligence and scale with purpose.
                        </p>
                        <div className="mt-8">
                             <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-colors text-lg">
                                Let's talk
                            </a>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <ListItem>AI That Works, Not Just Talks</ListItem>
                        <ListItem>Trusted by Global Enterprises and Fast-Moving Innovators</ListItem>
                        <ListItem>Modular Platforms, Tailored Deployments</ListItem>
                        <ListItem>Built for Scale. Designed for People.</ListItem>
                        <ListItem>Ethical, Responsible, and Secure by Design</ListItem>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;
