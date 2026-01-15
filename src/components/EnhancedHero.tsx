import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRightIcon, CheckCircleIcon, StarIcon } from 'lucide-react';
const EnhancedHero = () => {
  return <section className="relative min-h-screen flex items-center bg-[#0a192f] text-white overflow-hidden pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-cover bg-center opacity-20 transform scale-105" style={{
        backgroundImage: "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')"
      }} />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a192f] via-[#0a192f]/90 to-[#0a192f]/60" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-0 w-64 h-64 bg-[#ffc107] rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob" />
      <div className="absolute bottom-1/4 left-10 w-64 h-64 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-2000" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full py-12 md:py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content Column */}
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8,
          ease: 'easeOut'
        }}>
            <motion.div initial={{
            opacity: 0,
            x: -20
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            delay: 0.2,
            duration: 0.6
          }} className="inline-flex items-center bg-[#152747] border border-gray-700 rounded-full px-4 py-1.5 mb-6">
              <StarIcon className="w-4 h-4 text-[#ffc107] mr-2 fill-current" />
              <span className="text-sm font-medium text-gray-300">
                Veteran-Owned & Operated
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Sell Your House <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ffc107] to-[#ffdb58]">
                Fast for Cash
              </span>
              <br /> The Marine Way
            </h1>

            <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-lg leading-relaxed">
              We buy houses in Florida in any condition. No fees, no repairs, no
              commissions. Experience an honorable, hassle-free sale with a team
              you can trust.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <motion.button whileHover={{
              scale: 1.05
            }} whileTap={{
              scale: 0.95
            }} className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] text-lg font-bold px-8 py-4 rounded-lg transition shadow-lg shadow-[#ffc107]/20 flex items-center justify-center">
                Get Cash Offer
                <ArrowRightIcon className="ml-2 w-5 h-5" />
              </motion.button>
              <motion.button whileHover={{
              scale: 1.05,
              backgroundColor: 'rgba(255,255,255,0.1)'
            }} whileTap={{
              scale: 0.95
            }} className="bg-transparent border-2 border-gray-600 hover:border-gray-400 text-white text-lg font-semibold px-8 py-4 rounded-lg transition flex items-center justify-center">
                How It Works
              </motion.button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-400">
              <div className="flex items-center">
                <CheckCircleIcon className="w-5 h-5 text-[#ffc107] mr-2" />
                <span>Close in 7 days</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="w-5 h-5 text-[#ffc107] mr-2" />
                <span>No repairs needed</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="w-5 h-5 text-[#ffc107] mr-2" />
                <span>No commissions</span>
              </div>
              <div className="flex items-center">
                <CheckCircleIcon className="w-5 h-5 text-[#ffc107] mr-2" />
                <span>Fair cash offer</span>
              </div>
            </div>
          </motion.div>

          {/* Visual Column */}
          <motion.div initial={{
          opacity: 0,
          scale: 0.9
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          delay: 0.4,
          duration: 0.8
        }} className="relative hidden md:block">
            <div className="relative z-10 bg-white p-2 rounded-2xl shadow-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Happy family sold house" className="rounded-xl w-full object-cover h-[500px]" />

              {/* Floating Card 1 */}
              <motion.div initial={{
              x: 50,
              opacity: 0
            }} animate={{
              x: 0,
              opacity: 1
            }} transition={{
              delay: 0.8,
              duration: 0.6
            }} className="absolute -bottom-6 -left-6 bg-[#0a192f] p-4 rounded-lg shadow-xl border border-gray-700 max-w-xs">
                <div className="flex items-center mb-2">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-[#0a192f]" />)}
                  </div>
                  <span className="ml-3 text-[#ffc107] font-bold text-lg">
                    500+
                  </span>
                </div>
                <p className="text-white text-sm font-medium">
                  Families helped in Florida
                </p>
              </motion.div>

              {/* Floating Card 2 */}
              <motion.div initial={{
              y: -50,
              opacity: 0
            }} animate={{
              y: 0,
              opacity: 1
            }} transition={{
              delay: 1,
              duration: 0.6
            }} className="absolute top-10 -right-10 bg-white p-4 rounded-lg shadow-xl max-w-[180px]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-500 text-xs uppercase font-bold">
                    Rating
                  </span>
                  <div className="flex text-[#ffc107]">
                    <StarIcon className="w-3 h-3 fill-current" />
                    <StarIcon className="w-3 h-3 fill-current" />
                    <StarIcon className="w-3 h-3 fill-current" />
                    <StarIcon className="w-3 h-3 fill-current" />
                    <StarIcon className="w-3 h-3 fill-current" />
                  </div>
                </div>
                <p className="text-[#0a192f] font-bold text-2xl">4.9/5</p>
                <p className="text-gray-500 text-xs">Based on Google Reviews</p>
              </motion.div>
            </div>

            {/* Background decorative blob */}
            <div className="absolute inset-0 bg-[#ffc107] rounded-2xl transform -rotate-2 scale-105 z-0 opacity-20 blur-sm"></div>
          </motion.div>
        </div>
      </div>
    </section>;
};
export default EnhancedHero;