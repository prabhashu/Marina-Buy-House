import React from 'react';
const HowItWorksCTA = () => {
  return <section className="py-16 md:py-24 bg-[#0a192f] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to Sell Your House the Easy Way?
        </h2>
        <div className="w-20 h-1 bg-[#ffc107] mx-auto mb-8"></div>
        <div className="max-w-3xl mx-auto">
          <p className="text-xl mb-4">
            You don't have to clean. You don't have to fix it. You don't have to
            wait.
          </p>
          <p className="text-xl mb-8">
            Let Marine Buys Houses give you a better way out — the veteran way.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 mb-10">
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div className="p-4">
                <div className="bg-[#ffc107]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#ffc107] text-2xl font-bold">1</span>
                </div>
                <p className="text-gray-200">Contact us about your property</p>
              </div>
              <div className="p-4">
                <div className="bg-[#ffc107]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#ffc107] text-2xl font-bold">2</span>
                </div>
                <p className="text-gray-200">Get your fair cash offer</p>
              </div>
              <div className="p-4">
                <div className="bg-[#ffc107]/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-[#ffc107] text-2xl font-bold">3</span>
                </div>
                <p className="text-gray-200">Close when you're ready</p>
              </div>
            </div>
          </div>
          <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] text-lg font-bold px-8 py-4 rounded-md transition transform hover:scale-105">
            👉 Get My Cash Offer Now
          </button>
          <div className="mt-10 flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="bg-[#152747] px-4 py-2 rounded-md">
              <span className="font-medium">VETERAN-OWNED</span>
            </div>
            <div className="bg-[#152747] px-4 py-2 rounded-md">
              <span className="font-medium">NO REPAIRS NEEDED</span>
            </div>
            <div className="bg-[#152747] px-4 py-2 rounded-md">
              <span className="font-medium">CLOSE IN 7 DAYS</span>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default HowItWorksCTA;