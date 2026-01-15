import React from 'react';
import { ShieldIcon, HandshakeIcon, ClockIcon } from 'lucide-react';
const AboutPromise = () => {
  const promises = [{
    icon: <ShieldIcon className="h-10 w-10 text-[#ffc107]" />,
    title: 'Integrity',
    description: 'We operate with complete honesty and transparency in every transaction.'
  }, {
    icon: <HandshakeIcon className="h-10 w-10 text-[#ffc107]" />,
    title: 'Respect',
    description: 'We treat every homeowner with dignity and understanding, regardless of their situation.'
  }, {
    icon: <ClockIcon className="h-10 w-10 text-[#ffc107]" />,
    title: 'Communication',
    description: 'Clear, consistent communication throughout the entire process.'
  }];
  return <section className="py-16 md:py-24 bg-[#0a192f] text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our Promise to You
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            When you work with Marine Buys Houses, you're working with someone
            who understands commitment and follow-through. We promise to operate
            with integrity at all times, treat you with respect, and provide
            clear communication throughout the process.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {promises.map((promise, index) => <div key={index} className="bg-[#152747] p-8 rounded-lg text-center">
              <div className="flex justify-center mb-4">{promise.icon}</div>
              <h3 className="text-xl font-bold mb-3">{promise.title}</h3>
              <p className="text-gray-300">{promise.description}</p>
            </div>)}
        </div>
        <div className="text-center mt-12">
          <p className="text-xl">
            Whether you're looking to sell your house fast or explore your
            options, we're here to help — the Marine way.
          </p>
        </div>
      </div>
    </section>;
};
export default AboutPromise;