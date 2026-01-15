import React from 'react';
import { Medal, Shield, Clock } from 'lucide-react';
const WhyChooseVeteran = () => {
  const benefits = [{
    icon: <Medal className="h-8 w-8 text-[#ffc107]" />,
    title: 'Military Precision',
    description: 'We execute home purchases with the same attention to detail and efficiency that defined our military service.'
  }, {
    icon: <Shield className="h-8 w-8 text-[#ffc107]" />,
    title: 'Integrity & Honor',
    description: 'Our word is our bond. When we make an offer, we stand by it—no games, no last-minute changes.'
  }, {
    icon: <Clock className="h-8 w-8 text-[#ffc107]" />,
    title: 'Rapid Response',
    description: 'We understand urgency and move quickly to provide solutions when you need to sell your house fast.'
  }];
  return <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:space-x-12">
          <div className="md:w-1/2 mb-10 md:mb-0">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#ffc107]/20 rounded-full z-0"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#0a192f]/10 rounded-full z-0"></div>
              <img src="https://images.unsplash.com/photo-1603969072881-b0fc7f3d77d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Marine veteran in uniform" className="rounded-lg shadow-xl w-full h-[400px] md:h-[500px] object-cover relative z-10" />
              <div className="absolute -bottom-6 -right-6 bg-[#ffc107] p-6 rounded-lg shadow-lg hidden md:block">
                <p className="text-[#0a192f] font-bold text-xl">USMC</p>
                <p className="text-[#0a192f] text-sm">Values</p>
              </div>
            </div>
          </div>
          <div className="md:w-1/2">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
              🪖 Why Choose a Veteran Home Buyer?
            </h2>
            <div className="w-20 h-1 bg-[#ffc107] mb-6"></div>
            <p className="text-gray-700 mb-8">
              We're a veteran-owned business committed to honor, integrity, and
              service. We buy houses off-market directly from homeowners like
              you. That means no listings, no commissions, and no hassles.
            </p>
            <div className="space-y-8">
              {benefits.map((benefit, index) => <div key={index} className="flex">
                  <div className="flex-shrink-0">
                    <div className="bg-[#0a192f] w-14 h-14 rounded-full flex items-center justify-center">
                      {benefit.icon}
                    </div>
                  </div>
                  <div className="ml-6">
                    <h3 className="text-xl font-bold text-[#0a192f] mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-gray-600">{benefit.description}</p>
                  </div>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default WhyChooseVeteran;