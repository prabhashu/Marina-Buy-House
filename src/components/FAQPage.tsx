import React, { useState } from 'react';
import ModernNavbar from './ModernNavbar';
import Footer from './Footer';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon, ChevronUpIcon, SearchIcon, HelpCircleIcon } from 'lucide-react';
const FAQPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = [{
    category: 'Process',
    question: 'How does the process work?',
    answer: "It's simple: 1) Tell us about your property. 2) We'll set up a quick appointment to view it (or view photos). 3) We'll give you a fair, no-obligation cash offer. 4) If you accept, we close at a local reputable title company on your timeline."
  }, {
    category: 'Timeline',
    question: 'How fast can I sell my house?',
    answer: 'We can close in as little as 7 days. However, if you need more time to move out, we can schedule the closing date whenever works best for you—30, 60, or even 90 days out.'
  }, {
    category: 'Financial',
    question: 'Are there any fees or commissions?',
    answer: 'None. Zero. Zip. Unlike listing with an agent where you pay 6% commission plus closing costs, we cover all closing costs and charge no fees. The offer we give you is the amount you walk away with.'
  }, {
    category: 'Property Condition',
    question: 'Do I need to clean or make repairs?',
    answer: "No! We buy houses in AS-IS condition. You don't need to paint, fix the roof, repair the foundation, or even clean the house. Leave behind whatever you don't want—we'll handle it."
  }, {
    category: 'Financial',
    question: 'How do you determine the price?',
    answer: "We look at the location of the property, what repairs are needed, the current condition, and values of comparable houses sold in the area recently. We're transparent about our process and happy to explain how we reached our offer."
  }, {
    category: 'Process',
    question: 'Am I obligated to accept your offer?',
    answer: "Not at all. Our offers are 100% no-obligation. We'll give you our best offer, and you can decide if it's right for you. No pressure, no harassing phone calls."
  }, {
    category: 'Situations',
    question: 'What if my house is in foreclosure?',
    answer: 'We can often help stop foreclosure by purchasing your home quickly before the auction date. We have experience dealing with banks and can help navigate this difficult situation.'
  }, {
    category: 'Situations',
    question: 'Do you buy houses with tenants?',
    answer: "Yes, we do. If you're a tired landlord, we can buy the property with the tenants in place, so you don't have to worry about evicting them before selling."
  }];
  const filteredFaqs = faqs.filter(faq => faq.question.toLowerCase().includes(searchTerm.toLowerCase()) || faq.answer.toLowerCase().includes(searchTerm.toLowerCase()));
  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };
  return <div className="min-h-screen bg-gray-50">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-[#0a192f] text-white text-center px-4">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="max-w-3xl mx-auto">
          <HelpCircleIcon className="w-16 h-16 text-[#ffc107] mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Frequently Asked Questions
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Selling a house can be confusing. We're here to make it simple and
            transparent.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-xl mx-auto">
            <input type="text" placeholder="Search for answers..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full px-6 py-4 rounded-full text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#ffc107] shadow-lg pl-12" />
            <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          </div>
        </motion.div>
      </section>

      {/* FAQ List */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <div className="space-y-4">
          {filteredFaqs.length > 0 ? filteredFaqs.map((faq, index) => <motion.div key={index} initial={{
          opacity: 0,
          y: 10
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          delay: index * 0.05
        }} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
                <button className="w-full flex justify-between items-center p-6 text-left bg-white hover:bg-gray-50 transition-colors" onClick={() => toggleFAQ(index)}>
                  <div className="flex items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#ffc107] bg-[#0a192f] px-2 py-1 rounded mr-4 hidden sm:block">
                      {faq.category}
                    </span>
                    <span className="font-bold text-lg text-[#0a192f]">
                      {faq.question}
                    </span>
                  </div>
                  {openIndex === index ? <ChevronUpIcon className="h-5 w-5 text-gray-500 flex-shrink-0 ml-4" /> : <ChevronDownIcon className="h-5 w-5 text-gray-500 flex-shrink-0 ml-4" />}
                </button>
                <AnimatePresence>
                  {openIndex === index && <motion.div initial={{
              height: 0,
              opacity: 0
            }} animate={{
              height: 'auto',
              opacity: 1
            }} exit={{
              height: 0,
              opacity: 0
            }} transition={{
              duration: 0.3
            }}>
                      <div className="p-6 pt-0 text-gray-600 leading-relaxed border-t border-gray-100 mt-2">
                        {faq.answer}
                      </div>
                    </motion.div>}
                </AnimatePresence>
              </motion.div>) : <div className="text-center py-12">
              <p className="text-gray-500 text-lg">
                No questions found matching "{searchTerm}"
              </p>
              <button onClick={() => setSearchTerm('')} className="mt-4 text-[#0a192f] font-semibold hover:underline">
                Clear search
              </button>
            </div>}
        </div>
      </section>

      {/* Still Have Questions CTA */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-[#0a192f] mb-4">
            Still have questions?
          </h2>
          <p className="text-gray-600 mb-8">
            We're happy to answer any other questions you might have. Give us a
            call or send us a message.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-[#0a192f] hover:bg-[#152747] text-white font-bold px-8 py-3 rounded-md transition">
              Contact Us
            </button>
            <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] font-bold px-8 py-3 rounded-md transition">
              Get Your Offer
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default FAQPage;