import React from 'react';
import { MessageSquare, DollarSign, Calendar } from 'lucide-react';
const HowItWorksProcess = () => {
  const steps = [{
    icon: <MessageSquare className="h-10 w-10 text-[#ffc107]" />,
    title: 'Step 1: Tell Us About Your Property',
    description: "Fill out our short form or give us a quick call. It only takes a few minutes. We buy houses in any condition — so don't worry about cleaning or fixing a thing.",
    highlight: 'No judgment. No pressure. Just a quick conversation about your home.'
  }, {
    icon: <DollarSign className="h-10 w-10 text-[#ffc107]" />,
    title: 'Step 2: Get a Fair Cash Offer Within 24 Hours',
    description: "After reviewing your property, we'll send you a no-obligation cash offer within 24 hours. We base our offers on local market data and the home's condition — not lowball tactics.",
    highlight: 'No hidden fees. No commissions. 100% transparency.'
  }, {
    icon: <Calendar className="h-10 w-10 text-[#ffc107]" />,
    title: 'Step 3: Pick Your Closing Date and Get Paid',
    description: "If you accept our offer, you choose the closing date that works best for you — whether that's 7 days or 70. We work with a reputable local title company to close the deal and get cash into your hands quickly.",
    highlight: 'Move on your terms—Stress-free and on your timeline.'
  }];
  return <section className="py-16 md:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
            Our Simple 3-Step Process
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Selling your home shouldn't be complicated. We've streamlined the
            process to make it as easy as possible for you.
          </p>
        </div>
        <div className="space-y-16">
          {steps.map((step, index) => <div key={index} className={`flex flex-col ${index % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'} gap-8 items-center`}>
              <div className="md:w-1/3 flex justify-center">
                <div className="relative">
                  <div className="bg-[#0a192f] w-32 h-32 rounded-full flex items-center justify-center z-10 relative shadow-lg">
                    {step.icon}
                    <div className="absolute -top-4 -right-4 bg-[#ffc107] w-10 h-10 rounded-full flex items-center justify-center font-bold text-xl text-[#0a192f]">
                      {index + 1}
                    </div>
                  </div>
                  <div className="absolute -inset-4 bg-[#0a192f]/10 rounded-full z-0"></div>
                </div>
              </div>
              <div className="md:w-2/3">
                <h3 className="text-2xl font-bold text-[#0a192f] mb-4">
                  ✅ {step.title}
                </h3>
                <p className="text-gray-700 mb-6 text-lg">{step.description}</p>
                <div className="bg-white p-4 border-l-4 border-[#ffc107] rounded-r-md shadow-md">
                  <p className="text-[#0a192f] font-medium">
                    📌 {step.highlight}
                  </p>
                </div>
              </div>
            </div>)}
        </div>
      </div>
    </section>;
};
export default HowItWorksProcess;