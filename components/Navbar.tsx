"use client"

import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Image from 'next/image';



const PractoNavbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-white shadow-sm px-4 lg:px-8 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center space-x-2">
                    <Image
                        className="dark:invert"
                        src="/practo.svg"
                        alt="practo logo"
                        width={180}
                        height={38}
                        priority
                    />
                </div>

                {/* Desktop Navigation */}
                <div className="hidden lg:flex items-center space-x-8">
                    <a
                        href="#"
                        className="text-blue-600 hover:text-blue-700 transition-colors font-medium border-b-2 border-blue-500 pb-1"
                    >
                        Find Doctors
                    </a>
                    <a
                        href="#"
                        className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                    >
                        Video Consult
                    </a>
                    <a
                        href="#"
                        className="text-gray-700 hover:text-blue-600 transition-colors font-medium"
                    >
                        Surgeries
                    </a>
                </div>

                {/* Desktop Right Menu */}
                <div className="hidden lg:flex items-center space-x-6">
                    <div className="flex items-center space-x-4 text-sm">
                        <div className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                            <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded font-medium">NEW</span>
                            <span className="font-medium">For Corporates</span>
                            <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                            <span className="font-medium">For Providers</span>
                            <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="flex items-center space-x-1 text-gray-700 hover:text-blue-600 transition-colors cursor-pointer">
                            <span className="font-medium">Security & help</span>
                            <ChevronDown className="w-4 h-4" />
                        </div>
                        <div className="flex items-center space-x-3">
                            <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-blue-50">
                                Login
                            </button>
                            <button className="bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium px-4 py-2 rounded-md shadow-sm">
                                Register
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="lg:hidden text-gray-700 hover:text-blue-600 transition-colors"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Navigation */}
            {isMenuOpen && (
                <div className="lg:hidden mt-4 bg-gray-50 rounded-lg p-4 border">
                    <div className="flex flex-col space-y-4">
                        <a
                            href="#"
                            className="text-blue-600 hover:text-blue-700 transition-colors font-medium py-2 border-b border-gray-200"
                        >
                            Find Doctors
                        </a>
                        <a
                            href="#"
                            className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
                        >
                            Video Consult
                        </a>
                        <a
                            href="#"
                            className="text-gray-700 hover:text-blue-600 transition-colors font-medium py-2"
                        >
                            Surgeries
                        </a>
                        <div className="border-t border-gray-200 pt-4 space-y-3">
                            <div className="flex items-center space-x-2 text-gray-700 py-2">
                                <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded font-medium">NEW</span>
                                <span className="font-medium">For Corporates</span>
                            </div>
                            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium block py-2">
                                For Providers
                            </a>
                            <a href="#" className="text-gray-700 hover:text-blue-600 transition-colors font-medium block py-2">
                                Security & help
                            </a>
                            <div className="flex flex-col space-y-3 pt-2">
                                <button className="text-gray-700 hover:text-blue-600 transition-colors font-medium px-4 py-2 rounded-md hover:bg-blue-50 text-left">
                                    Login
                                </button>
                                <button className="bg-blue-600 text-white hover:bg-blue-700 transition-colors font-medium px-4 py-2 rounded-md shadow-sm">
                                    Register
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};


export default PractoNavbar;

