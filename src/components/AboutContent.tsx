import React from 'react';
import { Target, Shield, TrendingUp, Handshake } from 'lucide-react';
const AboutContent = () => {
  const values = [{
    icon: <Target className="h-8 w-8 text-[#ffc107]" />,
    title: 'Our Mission',
    description: 'To provide homeowners with a fast, fair, and transparent way to sell their homes without the stress and uncertainty of traditional real estate.'
  }, {
    icon: <Shield className="h-8 w-8 text-[#ffc107]" />,
    title: 'Our Values',
    description: 'We operate with the same core values that define the Marine Corps: honor, courage, and an unwavering commitment to those we serve.'
  }, {
    icon: <TrendingUp className="h-8 w-8 text-[#ffc107]" />,
    title: 'Our Approach',
    description: 'We bring military precision and discipline to real estate, ensuring a smooth, efficient process from first contact to final closing.'
  }, {
    icon: <Handshake className="h-8 w-8 text-[#ffc107]" />,
    title: 'Our Promise',
    description: 'When we make an offer, we stand by it. No last-minute changes, no hidden fees, just straightforward transactions backed by military integrity.'
  }];
  return <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a192f] mb-4">
            Who We Are
          </h2>
          <div className="w-20 h-1 bg-[#ffc107] mx-auto mb-8"></div>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            More than just a home-buying company — we're a mission-driven,
            veteran-owned business serving our community with the same
            dedication we brought to our military service.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="relative">
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#ffc107]/20 rounded-full z-0"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-[#0a192f]/10 rounded-full z-0"></div>
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80" alt="Beautiful home" className="rounded-lg shadow-xl w-full h-full object-cover relative z-10" />
          </div>
          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold text-[#0a192f] mb-6">
              Our Story
            </h3>
            <p className="text-gray-700 mb-6">
              At Marine Buys Houses, we understand that life can bring
              unexpected challenges — from inherited properties and job
              relocations to foreclosures, divorces, or simply the need to sell
              a house quickly without hassle.
            </p>
            <p className="text-gray-700 mb-6">
              Founded by a former U.S. Marine, our company brings the same
              commitment, discipline, and honor to real estate that defined our
              service to this country. We're not just buying houses; we're
              providing solutions to homeowners who need a trusted partner
              during important transitions.
            </p>
            <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-[#ffc107]">
              <p className="text-gray-700 italic">
                "We treat every home sale with the same precision, attention to
                detail, and integrity that we brought to our military service.
                That's the Marine Buys Houses difference."
              </p>
            </div>
          </div>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, index) => <div key={index} className="bg-gray-50 p-6 rounded-lg shadow-md hover:shadow-lg transition">
              <div className="bg-[#0a192f] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-[#0a192f] mb-3 text-center">
                {value.title}
              </h3>
              <p className="text-gray-600 text-center">{value.description}</p>
            </div>)}
        </div>
      </div>
    </section>;
};
export default AboutContent;