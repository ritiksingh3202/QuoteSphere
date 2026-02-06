"use client";
import Link from "next/link";
import { useState } from "react";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="w-full bg-white text-black shadow-md fixed top-0 left-0 z-50">
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-16 py-4">
                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <img
                        src="/assets/logo.png"
                        alt="QuoteSphere"
                        className="w-28 h-auto"
                    />
                </Link>

                {/* Desktop Navigation */}
                <nav className="hidden md:flex items-center space-x-8">
                    <Link href="/" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg">Home</Link>
                    <Link href="/about" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg">About</Link>
                    <Link href="/blog" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg">Blog</Link>
                    <Link href="/contact" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg">Contact</Link>
                    <button className="text-white text-lg font-semibold bg-[#0c056d] rounded-lg px-5 py-2 hover:bg-[#1d1388] transition-all">
                        Sign Up
                    </button>
                </nav>

                {/* Mobile Menu Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className="md:hidden text-[#0c056d] focus:outline-none"
                >
                    {menuOpen ? (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                        </svg>
                    )}
                </button>
            </div>

            {/* Mobile Menu Dropdown */}
            {menuOpen && (
                <div className="md:hidden bg-white shadow-lg border-t border-gray-200">
                    <nav className="flex flex-col items-center space-y-4 py-4">
                        <Link href="/" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg" onClick={() => setMenuOpen(false)}>Home</Link>
                        <Link href="/about" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg" onClick={() => setMenuOpen(false)}>About</Link>
                        <Link href="/blog" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg" onClick={() => setMenuOpen(false)}>Blog</Link>
                        <Link href="/contact" className="text-[#000000] hover:text-[#0c056d] font-semibold text-lg" onClick={() => setMenuOpen(false)}>Contact</Link>
                        <button
                            className="text-white text-lg font-semibold bg-[#0c056d] rounded-lg px-5 py-2 hover:bg-[#1d1388] transition-all"
                            onClick={() => setMenuOpen(false)}
                        >
                            Sign Up
                        </button>
                    </nav>
                </div>
            )}
        </header>
    );
}
