import React from 'react';
import { PhoneIcon, MailIcon, MapPinIcon, FacebookIcon, InstagramIcon, LinkedinIcon, ArrowRightIcon, ShieldCheckIcon, StarIcon, CheckCircleIcon } from 'lucide-react';
const Footer = () => {
  return <footer className="bg-[#05101e] text-white border-t border-white/5 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#ffc107] to-transparent opacity-50"></div>
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#ffc107] rounded-full mix-blend-multiply filter blur-[128px] opacity-5 pointer-events-none"></div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-5 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="bg-[#ffc107] p-1.5 rounded-md">
                <ShieldCheckIcon className="h-6 w-6 text-[#0a192f]" />
              </div>
              <div>
                <h3 className="text-xl font-bold leading-none">
                  Marine <span className="text-[#ffc107]">Buys Houses</span>
                </h3>
                <p className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">
                  Veteran Owned
                </p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              We are a veteran-owned real estate solutions company based in
              Florida. We focus on helping homeowners like you find solutions
              for your problem whether you're going through a foreclosure, can't
              sell your property, or just need to sell their house for all kinds
              of reasons.
            </p>
            <div className="flex space-x-4">
              {[FacebookIcon, InstagramIcon, LinkedinIcon].map((Icon, i) => <a key={i} href="#" className="bg-white/5 p-2 rounded-lg hover:bg-[#ffc107] hover:text-[#0a192f] transition-all duration-300 group">
                  <Icon className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </a>)}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center">
              <span className="w-8 h-0.5 bg-[#ffc107] mr-3"></span>
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[{
              name: 'How It Works',
              href: '#how-it-works'
            }, {
              name: 'Why Choose Us',
              href: '#why-choose-us'
            }, {
              name: 'Testimonials',
              href: '#testimonials'
            }, {
              name: 'FAQ',
              href: '#faq'
            }, {
              name: 'Privacy Policy',
              href: '#'
            }, {
              name: 'Terms of Service',
              href: '#'
            }].map(link => <li key={link.name}>
                  <a href={link.href} className="text-gray-400 hover:text-[#ffc107] hover:pl-2 transition-all duration-300 flex items-center text-sm">
                    <ArrowRightIcon className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100" />
                    {link.name}
                  </a>
                </li>)}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center">
              <span className="w-8 h-0.5 bg-[#ffc107] mr-3"></span>
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start group">
                <div className="bg-white/5 p-2 rounded-lg mr-3 group-hover:bg-[#ffc107]/20 transition-colors">
                  <PhoneIcon className="h-5 w-5 text-[#ffc107]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    Call Us Anytime
                  </p>
                  <p className="text-white font-medium">(555) 123-4567</p>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="bg-white/5 p-2 rounded-lg mr-3 group-hover:bg-[#ffc107]/20 transition-colors">
                  <MailIcon className="h-5 w-5 text-[#ffc107]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    Email Us
                  </p>
                  <p className="text-white font-medium">
                    info@marinebuyshouses.com
                  </p>
                </div>
              </li>
              <li className="flex items-start group">
                <div className="bg-white/5 p-2 rounded-lg mr-3 group-hover:bg-[#ffc107]/20 transition-colors">
                  <MapPinIcon className="h-5 w-5 text-[#ffc107]" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase font-semibold">
                    Service Area
                  </p>
                  <p className="text-white font-medium">
                    Tampa Bay Area, Florida
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter / Trust */}
          <div className="bg-white/5 rounded-2xl p-6 border border-white/10">
            <h4 className="text-lg font-bold mb-4">Stay Updated</h4>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest real estate tips and market updates.
            </p>
            <div className="flex mb-6">
              <input type="email" placeholder="Enter email" className="bg-[#0a192f] border border-gray-700 text-white px-4 py-2 rounded-l-lg w-full text-sm focus:outline-none focus:border-[#ffc107]" />
              <button className="bg-[#ffc107] hover:bg-[#e0aa00] text-[#0a192f] px-3 py-2 rounded-r-lg transition-colors">
                <ArrowRightIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="border-t border-white/10 pt-4">
              <p className="text-xs text-gray-500 mb-3 uppercase font-semibold">
                Accredited & Trusted
              </p>
              <div className="flex space-x-3">
                <div className="flex items-center bg-white/10 px-2 py-1 rounded border border-white/10">
                  <ShieldCheckIcon className="h-4 w-4 text-[#ffc107] mr-1.5" />
                  <span className="text-xs font-bold">Veteran Owned</span>
                </div>
                <div className="flex items-center bg-white/10 px-2 py-1 rounded border border-white/10">
                  <StarIcon className="h-4 w-4 text-[#ffc107] mr-1.5 fill-current" />
                  <span className="text-xs font-bold">4.9/5</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Marine Buys Houses. All rights
            reserved.
          </p>
          <div className="flex items-center space-x-6">
            <div className="flex items-center text-gray-500 text-sm">
              <CheckCircleIcon className="h-4 w-4 text-[#ffc107] mr-2" />
              <span>No Commissions</span>
            </div>
            <div className="flex items-center text-gray-500 text-sm">
              <CheckCircleIcon className="h-4 w-4 text-[#ffc107] mr-2" />
              <span>No Repairs</span>
            </div>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;