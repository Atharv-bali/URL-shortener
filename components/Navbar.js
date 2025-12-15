import React from 'react';
import Link from 'next/link';

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between px-8 py-4 bg-gray-900 text-white shadow-md">

            <div className="text-2xl font-bold tracking-wide text-blue-400 hover:text-blue-300 transition-colors duration-300">
                Bitlinks
            </div>

            <ul className="flex space-x-8 text-sm font-medium">
                <Link href="/" ><li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Home</li></Link>
                <Link href="/" ><li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Contact</li></Link>
                <Link href="/shorten" ><li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">Shorten</li></Link>
                <Link href="/" ><li className="hover:text-blue-400 transition-colors duration-300 cursor-pointer">GitHub</li></Link>
            </ul>
        </nav>
    );
};

export default Navbar;
