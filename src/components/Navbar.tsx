import React, { useState } from 'react';
import { MenuIcon, XIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  return <nav className="bg-[#0a192f] text-white sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-bold text-xl md:text-2xl">
              Marine <span className="text-[#ffc107]">Buys Houses</span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-4">
              <Link to="/about" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#152747] transition">
                About Us
              </Link>
              <Link to="/how-it-works" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#152747] transition">
                How It Works
              </Link>
              <a href="#why-choose-us" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#152747] transition">
                Why Choose Us
              </a>
              <a href="#testimonials" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#152747] transition">
                Testimonials
              </a>
              <a href="#faq" className="px-3 py-2 rounded-md text-sm font-medium hover:bg-[#152747] transition">
                FAQ
              </a>
              <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] font-bold px-4 py-2 rounded-md transition">
                Get Your Offer
              </button>
            </div>
          </div>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-md text-white hover:bg-[#152747]">
              {isOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile menu */}
      {isOpen && <div className="md:hidden bg-[#0a192f]">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-[#152747]" onClick={() => setIsOpen(false)}>
              About Us
            </Link>
            <Link to="/how-it-works" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-[#152747]" onClick={() => setIsOpen(false)}>
              How It Works
            </Link>
            <a href="#why-choose-us" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-[#152747]" onClick={() => setIsOpen(false)}>
              Why Choose Us
            </a>
            <a href="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-[#152747]" onClick={() => setIsOpen(false)}>
              Testimonials
            </a>
            <a href="#faq" className="block px-3 py-2 rounded-md text-base font-medium hover:bg-[#152747]" onClick={() => setIsOpen(false)}>
              FAQ
            </a>
            <button className="w-full text-center bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] font-bold px-4 py-2 rounded-md mt-3" onClick={() => setIsOpen(false)}>
              Get Your Offer
            </button>
          </div>
        </div>}
    </nav>;
};
export default Navbar;