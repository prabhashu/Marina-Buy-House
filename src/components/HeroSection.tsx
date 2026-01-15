import React from 'react';
const HeroSection = () => {
  return <section className="relative bg-[#0a192f] text-white">
      <div className="absolute inset-0 z-0 opacity-20" style={{
      backgroundImage: "url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80')",
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }}></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 relative z-10">
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Sell Your House Fast for Cash – The Marine Way
          </h1>
          <p className="text-xl mb-8 text-gray-200">
            We're a veteran-owned home buyer offering fast, fair cash offers for
            homes in Florida. No fees. No repairs. No commissions. Close in as
            little as 7 days.
          </p>
          <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] text-lg font-bold px-8 py-4 rounded-md transition transform hover:scale-105">
            Get Your Free Cash Offer Now
          </button>
          <div className="mt-8 flex items-center">
            <div className="bg-[#ffc107] p-2 rounded-full">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#0a192f]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <span className="ml-2 text-gray-200">Veteran-Owned & Operated</span>
          </div>
        </div>
      </div>
    </section>;
};
export default HeroSection;