import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 mb-4 md:mb-0">© {new Date().getFullYear()} DevPort. All rights reserved.</p>
                    <div className="flex space-x-6">
                        <a href="/privacy" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a>
                        <a href="/terms" className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a>
                        <a href="/sitemap" className="text-gray-400 hover:text-white transition duration-300">Sitemap</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;