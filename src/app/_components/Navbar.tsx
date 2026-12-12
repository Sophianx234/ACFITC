"use client";
import Image from "next/image";
import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 left-0 w-full z-50">
            <div className="max-w-7xl mx-auto px-4 md:px-12 py-4 md:py-10 flex justify-between items-center gap-3">
              <a href="#" className="flex items-center gap-2 md:gap-3 min-w-0">
                <Image
                  src="/imgs/logo.jpg"
                  alt="African Center for the Islamic Culture (ACFITC) logo"
                  width={90}
                  height={80}
                  className="object-contain w-12 h-12 md:w-[90px] md:h-[80px] shrink-0"
                />
                <h1 className="text-lg md:text-2xl font-anton font-bold text-[#237338] uppercase leading-tight">African Center for Islamic Culture</h1>
              </a>
              <div className="md:hidden">
                <button onClick={() => setMenuOpen(!menuOpen)}>
                  {menuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                </button>
              </div>
              <ul className="hidden md:flex space-x-6 font-medium">
                <li><a href="#" className="hover:text-[#237338]">Home</a></li>
                <li><a href="#mission" className="hover:text-[#237338]">Mission</a></li>
                <li><a href="#programs" className="hover:text-[#237338]">Programs</a></li>
                <li><a href="#governance" className="hover:text-[#237338]">Governance</a></li>
                <li><a href="#contact" className="hover:text-[#237338]">Contact</a></li>
              </ul>
            </div>
            {menuOpen && (
              <ul className="md:hidden bg-white px-4 pb-4 pt-2 space-y-2 border-t border-gray-100">
                <li><a href="#" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-[#237338]">Home</a></li>
                <li><a href="#mission" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-[#237338]">Mission</a></li>
                <li><a href="#programs" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-[#237338]">Programs</a></li>
                <li><a href="#governance" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-[#237338]">Governance</a></li>
                <li><a href="#contact" onClick={() => setMenuOpen(false)} className="block py-1 hover:text-[#237338]">Contact</a></li>
              </ul>
            )}
          </nav> 
  );
}