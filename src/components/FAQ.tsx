import React, { useState } from 'react';
import { ChevronDownIcon, ChevronUpIcon } from 'lucide-react';
const FAQ = () => {
  const faqs = [{
    question: 'How fast can I sell my house?',
    answer: 'In many cases, you can close in as little as 7 days. You choose the timeline that works for you.'
  }, {
    question: 'Do I need to make repairs?',
    answer: "Nope. We buy houses as-is—you don't even have to clean out the property."
  }, {
    question: 'Are there any fees or commissions associated with this service?',
    answer: 'Not. There are no realtor fees and no hidden charges. You get 100% of the offer.'
  }, {
    question: 'What kinds of homes do you buy?',
    answer: 'We buy inherited homes, homes in foreclosure, homes in need of repairs, homes during relocation or divorce, and properties from tired landlords.'
  }, {
    question: 'Are Marine Buys Houses veteran-owned?',
    answer: 'Yes. Our founder is a proud U.S. Marine Corps veteran, and our business operates on the same values of honor, service, and commitment.'
  }];
  const [openIndex, setOpenIndex] = useState(0);
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };
  return <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
            Frequently Asked Questions
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto"></div>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, index) => <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
              <button className="w-full flex justify-between items-center p-5 text-left bg-gray-50 hover:bg-gray-100" onClick={() => toggleFAQ(index)}>
                <span className="font-medium text-[#0a192f]">
                  {faq.question}
                </span>
                {openIndex === index ? <ChevronUpIcon className="h-5 w-5 text-[#0a192f]" /> : <ChevronDownIcon className="h-5 w-5 text-[#0a192f]" />}
              </button>
              {openIndex === index && <div className="p-5 bg-white">
                  <p className="text-gray-600">{faq.answer}</p>
                </div>}
            </div>)}
        </div>
      </div>
    </section>;
};
export default FAQ;