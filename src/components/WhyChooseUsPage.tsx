import React from 'react';
import ModernNavbar from './ModernNavbar';
import Footer from './Footer';
import { motion } from 'framer-motion';
import { CheckIcon, XIcon, ShieldCheckIcon, ClockIcon, DollarSignIcon, HeartIcon } from 'lucide-react';
const WhyChooseUsPage = () => {
  const benefits = [{
    icon: <ShieldCheckIcon className="w-8 h-8 text-[#ffc107]" />,
    title: 'Veteran Integrity',
    description: "We operate with the same core values learned in the Marine Corps: Honor, Courage, and Commitment. We do what we say we'll do."
  }, {
    icon: <ClockIcon className="w-8 h-8 text-[#ffc107]" />,
    title: 'Speed & Convenience',
    description: "Skip the months of waiting. We can close in as little as 7 days, or on your specific timeline. You're in control."
  }, {
    icon: <DollarSignIcon className="w-8 h-8 text-[#ffc107]" />,
    title: 'Fair Cash Offers',
    description: 'We analyze local market data to provide a competitive cash offer. No lowballing, just a fair price for a quick sale.'
  }, {
    icon: <HeartIcon className="w-8 h-8 text-[#ffc107]" />,
    title: 'We Help People',
    description: "Whether it's foreclosure, divorce, inheritance, or just needing to move, we focus on solving your problem with dignity."
  }];
  const comparisonData = [{
    feature: 'Commissions & Fees',
    us: 'None (Save 6%)',
    agent: '6% on average',
    investor: 'Varies'
  }, {
    feature: 'Closing Costs',
    us: 'We Pay 100%',
    agent: 'You Pay 2%',
    investor: 'Often You Pay'
  }, {
    feature: 'Inspection & Repairs',
    us: 'None (As-Is)',
    agent: 'Negotiated/Required',
    investor: 'Varies'
  }, {
    feature: 'Time to Close',
    us: '7-14 Days',
    agent: '30-90 Days',
    investor: '14-30 Days'
  }, {
    feature: 'Appraisal Needed',
    us: 'None',
    agent: 'Yes, Mandatory',
    investor: 'Sometimes'
  }, {
    feature: 'Showings & Open Houses',
    us: 'None',
    agent: 'Many & Frequent',
    investor: 'One or Two'
  }];
  return <div className="min-h-screen bg-white">
      <ModernNavbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-[#0a192f] text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial={{
          opacity: 0,
          y: 20
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.6
        }}>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose{' '}
              <span className="text-[#ffc107]">Marine Buys Houses</span>?
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Selling your home is a big decision. Here's why hundreds of
              Florida homeowners have trusted us to buy their homes for cash.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Core Values Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => <motion.div key={index} initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} transition={{
            delay: index * 0.1,
            duration: 0.5
          }} className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 border-t-4 border-[#ffc107]">
                <div className="bg-[#0a192f]/5 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0a192f] mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {benefit.description}
                </p>
              </motion.div>)}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
              The Marine Buys Houses Difference
            </h2>
            <div className="w-24 h-1 bg-[#ffc107] mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              See how we stack up against listing with a traditional agent or
              selling to other investors.
            </p>
          </div>

          <div className="overflow-x-auto">
            <motion.table initial={{
            opacity: 0,
            y: 20
          }} whileInView={{
            opacity: 1,
            y: 0
          }} viewport={{
            once: true
          }} className="w-full min-w-[800px] border-collapse">
              <thead>
                <tr>
                  <th className="p-4 text-left bg-gray-50 border-b-2 border-gray-200 w-1/4">
                    Feature
                  </th>
                  <th className="p-4 text-center bg-[#0a192f] text-white border-b-4 border-[#ffc107] w-1/4 rounded-t-lg">
                    <span className="block text-lg font-bold">
                      Marine Buys Houses
                    </span>
                    <span className="text-[#ffc107] text-sm font-medium">
                      Veteran Owned
                    </span>
                  </th>
                  <th className="p-4 text-center bg-gray-50 border-b-2 border-gray-200 w-1/4">
                    Traditional Agent
                  </th>
                  <th className="p-4 text-center bg-gray-50 border-b-2 border-gray-200 w-1/4">
                    Other Investors
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((row, index) => <tr key={index} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="p-4 font-semibold text-[#0a192f] border-b border-gray-100">
                      {row.feature}
                    </td>
                    <td className="p-4 text-center font-bold text-[#0a192f] bg-[#ffc107]/10 border-b border-[#ffc107]/20 border-x border-[#ffc107]/20">
                      <div className="flex items-center justify-center">
                        <CheckIcon className="w-5 h-5 text-green-600 mr-2" />
                        {row.us}
                      </div>
                    </td>
                    <td className="p-4 text-center text-gray-600 border-b border-gray-100">
                      <div className="flex items-center justify-center">
                        <XIcon className="w-5 h-5 text-red-400 mr-2" />
                        {row.agent}
                      </div>
                    </td>
                    <td className="p-4 text-center text-gray-600 border-b border-gray-100">
                      {row.investor}
                    </td>
                  </tr>)}
              </tbody>
            </motion.table>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-20 bg-[#0a192f] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Trust is Earned, Never Given
              </h2>
              <p className="text-lg text-gray-300 mb-6">
                In the Marine Corps, our word is our bond. We bring that same
                level of integrity to every real estate transaction. We don't
                hide fees, we don't change our offer last minute, and we treat
                every homeowner with respect.
              </p>
              <p className="text-lg text-gray-300 mb-8">
                We're not a faceless corporation or a "we buy houses" franchise.
                We're local, we're veteran-owned, and we care about our Florida
                community.
              </p>
              <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] font-bold px-8 py-4 rounded-md transition transform hover:scale-105 shadow-lg">
                Get Your Fair Cash Offer
              </button>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-[#ffc107] rounded-lg transform rotate-3 opacity-20"></div>
              <img src="https://images.unsplash.com/photo-1577415124269-fc1140a69e91?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="Handshake" className="relative rounded-lg shadow-2xl w-full object-cover h-[400px]" />
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>;
};
export default WhyChooseUsPage;