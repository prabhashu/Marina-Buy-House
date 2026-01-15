import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import HomePage from './components/HomePage';
import AboutUsPage from './components/AboutUsPage';
import HowItWorksPage from './components/HowItWorksPage';
import WhyChooseUsPage from './components/WhyChooseUsPage';
import FAQPage from './components/FAQPage';
import TestimonialsPage from './components/TestimonialsPage';
// Wrapper to handle scroll to top on route change
const ScrollToTop = () => {
  const {
    pathname
  } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};
export function App() {
  return <BrowserRouter>
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutUsPage />} />
          <Route path="/how-it-works" element={<HowItWorksPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/testimonials" element={<TestimonialsPage />} />
        </Routes>
      </AnimatePresence>
    </BrowserRouter>;
}