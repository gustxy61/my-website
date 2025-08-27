import React from 'react';

const ToolsSection = () => {
    const tools = [
        { name: 'Adobe Premiere Pro', description: 'Professional video editing software.' },
        { name: 'Final Cut Pro', description: 'Video editing software for macOS.' },
        { name: 'DaVinci Resolve', description: 'Comprehensive video editing and color correction tool.' },
        { name: 'After Effects', description: 'Motion graphics and visual effects software.' },
        { name: 'Camtasia', description: 'Screen recording and video editing software.' },
    ];

    return (
        <section id="tools" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Tools We Use</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">Explore the tools that help us create stunning videos.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tools.map((tool, index) => (
                        <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition duration-300">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{tool.name}</h3>
                            <p className="text-gray-600">{tool.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ToolsSection;