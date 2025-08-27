import React from 'react';

const HeroSection: React.FC = () => {
    return (
        <section className="bg-gradient-to-r from-purple-600 to-blue-500 text-white py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                    Welcome to DevPort
                </h1>
                <p className="text-xl md:text-2xl mb-8">
                    Your personal hub for video editing projects, experiments, and tools.
                </p>
                <a href="#projects" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition duration-300">
                    Explore Projects
                </a>
            </div>
        </section>
    );
};

export default HeroSection;