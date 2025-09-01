
import React from 'react';
import { ArrowRightIcon } from './Icons';

interface IndustryCardProps {
    title: string;
    description: string;
    imageUrl: string;
}

const IndustryCard: React.FC<IndustryCardProps> = ({ title, description, imageUrl }) => (
    <div className="group rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
        <div className="relative">
            <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
        <div className="p-6 bg-emerald-800 text-white">
            <h3 className="text-2xl font-bold">{title}</h3>
            <p className="mt-2 text-emerald-200">{description}</p>
            <a href="#" className="flex items-center mt-4 font-semibold text-white group-hover:text-emerald-300">
                Learn more <ArrowRightIcon className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
            </a>
        </div>
    </div>
);

const Industries: React.FC = () => {
    const industryData = [
        {
            title: "Health & Life Sciences",
            description: "Enhance healthcare efficiency and compliance with AI-powered solutions that simplify operations and improve patient experiences.",
            imageUrl: "https://picsum.photos/400/300?random=2"
        },
        {
            title: "Finance",
            description: "Boost compliance and agility in financial services with AI-driven insights, workflow automation, and personalized customer solutions.",
            imageUrl: "https://picsum.photos/400/300?random=3"
        },
        {
            title: "eCommerce",
            description: "Accelerate growth with AI solutions that personalize shopping, predict behavior, and optimize the end-to-end customer journey.",
            imageUrl: "https://picsum.photos/400/300?random=4"
        },
        {
            title: "ESG & Sustainability",
            description: "Advance ESG goals with automated data, CSDD/GRI alignment, and platform-driven visibility that turns compliance into strategy.",
            imageUrl: "https://picsum.photos/400/300?random=5"
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Expertise across industries with AI and Data Solutions</h2>
                    <p className="text-lg text-gray-600 mt-4">We partner with you to bridge industry-specific gaps, accelerate innovation, and enable data-driven growth across complex environments</p>
                </div>
                <div className="text-center mt-8">
                     <a href="#" className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-8 rounded-md transition-colors text-lg">
                        Explore all industries
                    </a>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
                    {industryData.map(item => (
                        <IndustryCard key={item.title} {...item} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Industries;
