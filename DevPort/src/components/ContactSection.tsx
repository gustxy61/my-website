import React from 'react';

const ContactSection: React.FC = () => {
    return (
        <section id="contact" className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">Have a question or want to discuss a project? We'd love to hear from you!</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <form id="contact-form" className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div>
                                    <label htmlFor="contact-name" className="block text-gray-700 font-medium mb-2">Name</label>
                                    <input type="text" id="contact-name" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" required />
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="block text-gray-700 font-medium mb-2">Email</label>
                                    <input type="email" id="contact-email" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" required />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="contact-subject" className="block text-gray-700 font-medium mb-2">Subject</label>
                                <input type="text" id="contact-subject" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" required />
                            </div>
                            <div>
                                <label htmlFor="contact-message" className="block text-gray-700 font-medium mb-2">Message</label>
                                <textarea id="contact-message" rows={5} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" required></textarea>
                            </div>
                            <button type="submit" className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-4 rounded-lg transition duration-300">
                                Send Message
                            </button>
                        </form>
                    </div>
                    
                    <div className="space-y-8">
                        <div className="flex items-start">
                            <div className="flex-shrink-0 bg-purple-100 rounded-full p-3 mr-4">
                                <i className="fas fa-map-marker-alt text-purple-600"></i>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Location</h3>
                                <p className="text-gray-600">123 Video Lane, Film City, CA 90210</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start">
                            <div className="flex-shrink-0 bg-purple-100 rounded-full p-3 mr-4">
                                <i className="fas fa-envelope text-purple-600"></i>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Email</h3>
                                <p className="text-gray-600">contact@devport.com</p>
                            </div>
                        </div>
                        
                        <div className="flex items-start">
                            <div className="flex-shrink-0 bg-purple-100 rounded-full p-3 mr-4">
                                <i className="fas fa-phone text-purple-600"></i>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4">Phone</h3>
                                <p className="text-gray-600">(123) 456-7890</p>
                            </div>
                        </div>
                        
                        <div className="pt-4">
                            <h3 className="text-lg font-bold text-gray-900 mb-4">Follow Us</h3>
                            <div className="flex space-x-4">
                                <a href="#" className="text-purple-600 hover:text-purple-700"><i className="fab fa-facebook-f"></i></a>
                                <a href="#" className="text-purple-600 hover:text-purple-700"><i className="fab fa-twitter"></i></a>
                                <a href="#" className="text-purple-600 hover:text-purple-700"><i className="fab fa-instagram"></i></a>
                                <a href="#" className="text-purple-600 hover:text-purple-700"><i className="fab fa-linkedin-in"></i></a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContactSection;