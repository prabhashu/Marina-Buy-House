import React from 'react';
import AboutHero from './AboutHero';
import AboutContent from './AboutContent';
import AboutWhyChoose from './AboutWhyChoose';
import AboutFounder from './AboutFounder';
import AboutPromise from './AboutPromise';
import AboutCTA from './AboutCTA';
import ModernNavbar from './ModernNavbar';
import Footer from './Footer';
import { motion } from 'framer-motion';
const AboutUsPage = () => {
  return <div className="w-full min-h-screen bg-white">
      <ModernNavbar />
      <main>
        <AboutHero />
        <motion.div initial={{
        opacity: 0
      }} whileInView={{
        opacity: 1
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.8
      }}>
          <AboutContent />
        </motion.div>

        <AboutWhyChoose />
        <AboutFounder />
        <AboutPromise />
        <AboutCTA />
      </main>
      <Footer />
    </div>;
};
export default AboutUsPage;