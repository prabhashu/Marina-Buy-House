import React from 'react';
import { CheckCircleIcon } from 'lucide-react';
const AboutWhyChoose = () => {
  const benefits = [{
    title: 'Veteran Home Buyer You Can Trust',
    description: 'Our Marine Corps values — honor, courage, and commitment — guide every interaction we have. We treat each homeowner with dignity and strive to make the process easier.'
  }, {
    title: 'We Buy Houses As-Is',
    description: "No cleaning. No repairs. No stress. Sell your house in any condition — even if it's outdated, damaged, or in need of major work."
  }, {
    title: 'Fair, Fast Cash Offers',
    description: 'We offer honest and competitive cash offers with no realtor fees, commissions, or hidden costs. You keep more money in your pocket.'
  }, {
    title: 'Quick Closings',
    description: 'Need to move fast? We can close in as little as 7 days — or on your timeline.'
  }, {
    title: 'Local & Transparent',
    description: "As your trusted local cash home buyer, we are familiar with the area and genuinely care about the people who live there. You'll work directly with us — no middlemen, no runaround."
  }];
  return <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
            Why Choose Marine Buys Houses?
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="flex items-start">
                <CheckCircleIcon className="h-6 w-6 text-[#ffc107] mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-[#0a192f] mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default AboutWhyChoose;