import React from 'react';
import ModernNavbar from './ModernNavbar';
import Footer from './Footer';
import HowItWorksHero from './HowItWorksHero';
import HowItWorksProcess from './HowItWorksProcess';
import HowItWorksCTA from './HowItWorksCTA';
import WhyChooseVeteran from './WhyChooseVeteran';
import { motion } from 'framer-motion';
const HowItWorksPage = () => {
  return <div className="w-full min-h-screen bg-white">
      <ModernNavbar />
      <main>
        <HowItWorksHero />

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }}>
          <WhyChooseVeteran />
        </motion.div>

        <motion.div initial={{
        opacity: 0,
        y: 30
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.6
      }}>
          <HowItWorksProcess />
        </motion.div>

        <HowItWorksCTA />
      </main>
      <Footer />
    </div>;
};
export default HowItWorksPage;