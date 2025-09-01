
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
                        <h2 className="text-4xl md:text-5xl font-bold text-emerald-900">Why Choose EjyleAI?</h2>
                        <p className="mt-4 text-lg text-emerald-800 leading-relaxed">
                            EjyleAI is an advanced enterprise AI platform designed to help organizations harness the power of artificial intelligence, automation, and data security. Our mission is to simplify complex business challenges through smart, secure, and scalable solutions that empower enterprises to innovate with confidence.
                        </p>
                        <div className="mt-8">
                             <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-colors text-lg">
                                Let's talk
                            </a>
                        </div>
                    </div>
                    <div className="space-y-4">
                        <ListItem>Enterprise-Grade Security</ListItem>
                        <ListItem>Future-Ready Innovation</ListItem>
                        <ListItem>Customizable & Scalable</ListItem>
                        <ListItem>AI + Human Expertise</ListItem>
                        <ListItem>Proven Results</ListItem>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhyChoose;