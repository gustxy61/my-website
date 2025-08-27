import React, { useEffect, useState } from 'react';

const ExperimentsSection = () => {
    const [experiments, setExperiments] = useState([]);

    useEffect(() => {
        const fetchExperiments = async () => {
            const response = await fetch('/api/experiments');
            const data = await response.json();
            setExperiments(data);
        };

        fetchExperiments();
    }, []);

    return (
        <section id="experiments" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Experiments</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">Explore our latest experiments and innovations in video editing.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {experiments.map((experiment) => (
                        <div key={experiment.id} className="bg-white rounded-xl shadow-md p-6">
                            <h3 className="text-xl font-bold text-gray-900 mb-2">{experiment.title}</h3>
                            <p className="text-gray-600 mb-4">{experiment.description}</p>
                            <a href={experiment.link} className="text-purple-600 hover:underline">Learn More</a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ExperimentsSection;