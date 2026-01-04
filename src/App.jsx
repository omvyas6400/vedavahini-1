import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTopButton from './components/ScrollToTop'; // New UI Component

// Pages
import Home from './pages/Home';
import BookPriest from './pages/BookPriest';
import PoojaServices from './pages/PoojaServices';
import Contact from './pages/Contact';
import About from './pages/About';

import BrowsePriests from './pages/BrowsePriests';
import PriestProfile from './pages/PriestProfile';
import HowItWorks from './pages/HowItWorks';
import Pricing from './pages/Pricing';
import Testimonials from './pages/Testimonials';
import FAQ from './pages/FAQ';

// Scroll to top on route change
// Scroll to top on route change logic
const ScrollToTopOnNav = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

import OfflineBanner from './components/ui/OfflineBanner';

function App() {
  return (
    <Router>
      <ScrollToTopOnNav />
      <ScrollToTopButton />
      <OfflineBanner />
      <button
        onClick={() => document.querySelector('main').focus()}
        className="skip-to-content"
      >
        Skip to content
      </button>
      <div className="app">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book-priest" element={<BookPriest />} />
            <Route path="/services" element={<PoojaServices />} />
            <Route path="/priests" element={<BrowsePriests />} />
            <Route path="/priest/:id" element={<PriestProfile />} />
            <Route path="/how-it-works" element={<HowItWorks />} />
            <Route path="/pricing" element={<Pricing />} />
            <Route path="/testimonials" element={<Testimonials />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            {/* Fallback route or 404 can be added here */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
