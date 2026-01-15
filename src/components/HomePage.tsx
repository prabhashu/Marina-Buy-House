import React from 'react';
import ModernNavbar from './ModernNavbar';
import EnhancedHero from './EnhancedHero';
import HowItWorks from './HowItWorks';
import WhyChooseUs from './WhyChooseUs';
import Testimonials from './Testimonials';
import FAQ from './FAQ';
import CTASection from './CTASection';
import Footer from './Footer';
import { motion } from 'framer-motion';
const HomePage = () => {
  return <div className="w-full min-h-screen bg-white">
      <ModernNavbar />
      <main>
        <EnhancedHero />

        {/* Animated Sections */}
        <motion.div initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: '-100px'
      }} transition={{
        duration: 0.6
      }}>
          <HowItWorks />
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: '-100px'
      }} transition={{
        duration: 0.6
      }}>
          <WhyChooseUs />
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: '-100px'
      }} transition={{
        duration: 0.6
      }}>
          <Testimonials />
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 50
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true,
        margin: '-100px'
      }} transition={{
        duration: 0.6
      }}>
          <FAQ />
        </motion.div>

        <CTASection />
      </main>
      <Footer />
    </div>;
};
export default HomePage;