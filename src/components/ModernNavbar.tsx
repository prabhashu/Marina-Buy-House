import React, { useEffect, useState } from 'react';
import { MenuIcon, XIcon, PhoneIcon, ShieldCheckIcon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
const ModernNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const navLinks = [{
    name: 'Home',
    path: '/'
  }, {
    name: 'About Us',
    path: '/about'
  }, {
    name: 'How It Works',
    path: '/how-it-works'
  }, {
    name: 'Why Choose Us',
    path: '/why-choose-us'
  }, {
    name: 'Testimonials',
    path: '/testimonials'
  }, {
    name: 'FAQ',
    path: '/faq'
  }];
  return <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#0a192f]/90 backdrop-blur-xl border-b border-white/10 py-3 shadow-2xl' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo Area */}
          <Link to="/" className="flex-shrink-0 flex items-center group relative z-50">
            <div className="bg-gradient-to-br from-[#ffc107] to-[#e0aa00] p-2 rounded-lg mr-3 shadow-lg shadow-[#ffc107]/20 group-hover:shadow-[#ffc107]/40 transition-all duration-300">
              <ShieldCheckIcon className="h-6 w-6 text-[#0a192f]" strokeWidth={2.5} />
            </div>
            <div className="flex flex-col">
              <span className="font-bold text-xl md:text-2xl text-white leading-none tracking-tight">
                Marine <span className="text-[#ffc107]">Buys Houses</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-medium mt-0.5 group-hover:text-gray-300 transition-colors">
                Veteran Owned & Operated
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center bg-white/5 backdrop-blur-sm rounded-full px-2 py-1.5 border border-white/10">
            {navLinks.map(link => {
            const isActive = location.pathname === link.path;
            return <Link key={link.name} to={link.path} className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full ${isActive ? 'text-[#0a192f]' : 'text-gray-300 hover:text-white'}`}>
                  {isActive && <motion.div layoutId="navbar-pill" className="absolute inset-0 bg-[#ffc107] rounded-full shadow-lg shadow-[#ffc107]/20" transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }} />}
                  <span className="relative z-10">{link.name}</span>
                </Link>;
          })}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center">
            <motion.button whileHover={{
            scale: 1.05
          }} whileTap={{
            scale: 0.95
          }} className="relative group overflow-hidden bg-gradient-to-r from-[#ffc107] to-[#ffdb58] text-[#0a192f] font-bold px-6 py-2.5 rounded-lg shadow-lg shadow-[#ffc107]/20 transition-all duration-300">
              <span className="absolute inset-0 w-full h-full bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-out -skew-x-12 -translate-x-full" />
              <div className="flex items-center relative z-10">
                <PhoneIcon className="w-4 h-4 mr-2" />
                <span>Get Cash Offer</span>
              </div>
            </motion.button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center z-50">
            <button onClick={() => setIsOpen(!isOpen)} className="inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 transition-colors focus:outline-none">
              {isOpen ? <XIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && <>
            <motion.div initial={{
          opacity: 0
        }} animate={{
          opacity: 1
        }} exit={{
          opacity: 0
        }} onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden" />
            <motion.div initial={{
          x: '100%'
        }} animate={{
          x: 0
        }} exit={{
          x: '100%'
        }} transition={{
          type: 'spring',
          damping: 25,
          stiffness: 200
        }} className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-[#0a192f] z-50 lg:hidden border-l border-white/10 shadow-2xl">
              <div className="flex flex-col h-full pt-24 px-6 pb-6">
                <div className="space-y-2 flex-1">
                  {navLinks.map((link, index) => <motion.div key={link.name} initial={{
                opacity: 0,
                x: 20
              }} animate={{
                opacity: 1,
                x: 0
              }} transition={{
                delay: index * 0.05 + 0.1
              }}>
                      <Link to={link.path} className={`block px-4 py-4 rounded-xl text-lg font-medium transition-all ${location.pathname === link.path ? 'bg-[#ffc107] text-[#0a192f] shadow-lg shadow-[#ffc107]/20' : 'text-gray-300 hover:bg-white/5 hover:text-white'}`} onClick={() => setIsOpen(false)}>
                        {link.name}
                      </Link>
                    </motion.div>)}
                </div>

                <motion.div initial={{
              opacity: 0,
              y: 20
            }} animate={{
              opacity: 1,
              y: 0
            }} transition={{
              delay: 0.4
            }} className="mt-auto">
                  <button className="w-full bg-gradient-to-r from-[#ffc107] to-[#ffdb58] text-[#0a192f] font-bold px-6 py-4 rounded-xl shadow-lg shadow-[#ffc107]/20 flex items-center justify-center text-lg">
                    <PhoneIcon className="w-5 h-5 mr-2" />
                    Get Your Cash Offer
                  </button>
                  <p className="text-center text-gray-500 text-sm mt-4">
                    Veteran Owned & Operated
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </>}
      </AnimatePresence>
    </nav>;
};
export default ModernNavbar;