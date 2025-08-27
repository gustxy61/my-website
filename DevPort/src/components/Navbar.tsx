import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <div className="text-lg font-bold">
                    <Link href="/">DevPort</Link>
                </div>
                <div className="space-x-4">
                    <Link href="#projects" className="hover:text-gray-400">Projects</Link>
                    <Link href="#experiments" className="hover:text-gray-400">Experiments</Link>
                    <Link href="#tools" className="hover:text-gray-400">Tools</Link>
                    <Link href="#contact" className="hover:text-gray-400">Contact</Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;