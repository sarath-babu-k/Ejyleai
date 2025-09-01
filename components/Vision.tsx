
import React from 'react';
import { VisionEssenceIcon, VisionExpertiseIcon, VisionExecutionIcon } from './Icons';

interface VisionCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const VisionCard: React.FC<VisionCardProps> = ({ icon, title, description }) => (
    <div className="bg-emerald-50 rounded-lg p-8 text-center hover:shadow-xl transition-shadow transform hover:-translate-y-1">
        <div className="flex justify-center mb-4">
            {icon}
        </div>
        <h3 className="text-2xl font-bold text-gray-800">{title}</h3>
        <p className="text-gray-600 mt-3 leading-relaxed">{description}</p>
    </div>
);

const Vision: React.FC = () => {
    const visionItems = [
        {
            icon: <VisionEssenceIcon />,
            title: "Essence",
            description: "We exist to build AI-native systems that create measurable impact. Our essence lies in turning intelligence into action — and strategy into outcomes that evolve with your business."
        },
        {
            icon: <VisionExpertiseIcon />,
            title: "Expertise",
            description: "Ejyle's strength comes from multidisciplinary expertise spanning engineering, AI, and design. Our teams don't just implement; they enable, mentor, and elevate."
        },
        {
            icon: <VisionExecutionIcon />,
            title: "Execution",
            description: "We deliver through a modular, agile, and outcome-led execution model — ensuring scalable transformation from pilot to enterprise rollout, with speed, clarity, and governance."
        }
    ];

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center max-w-3xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-800">Our Vision & Approach</h2>
                    <p className="text-lg text-gray-600 mt-4">Our team is built with a strong background in Software and Services, united by a shared sense of purpose.</p>
                </div>
                <div className="grid md:grid-cols-3 gap-8 mt-12">
                    {visionItems.map(item => (
                        <VisionCard key={item.title} icon={item.icon} title={item.title} description={item.description} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Vision;
