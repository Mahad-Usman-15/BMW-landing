import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

// Components
import Header from './components/Header';
import Hero from './components/Hero';
import BrandMarquee from './components/BrandMarquee';
import CeoMessage from './components/CeoMessage';
import VehicleGallery from './components/VehicleGallery';
import Benefits from './components/Benefits';
import BmwEngineering from './components/BmwEngineering';
import Timeline from './components/Timeline';
import ModelsShowcase from './components/ModelsShowcase';
import CTA from './components/CTA';
import Footer from './components/Footer';
import ChatbotConsent from './components/ChatbotConsent';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // 1. Initialize Lenis Smooth Scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    window.lenis = lenis;

    // 2. Synchronize Lenis scrolling ticks with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Clean up on component unmount
    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
      window.lenis = null;
    };
  }, []);

  return (
    <>
      {/* Pinned Top Navigation */}
      <Header />

      {/* Main Experience Layout */}
      <main style={{ width: '100%', overflowX: 'hidden', backgroundColor: '#000000' }}>
        {/* Section 1: Hero Video Zoom */}
        <Hero />

        {/* Section 2: Infinite Brand Marquee */}
        <BrandMarquee />

        {/* Section 3: CEO Message Storytelling */}
        <CeoMessage />

        {/* Section 4: Multi-Layer Parallax Gallery */}
        <VehicleGallery />

        {/* Section 5: Driver Experience / Tech Specs */}
        <Benefits />

        {/* Section 6: Telemetry Counter Specifications */}
        <BmwEngineering />

        {/* Section 7: Snapping Story Timeline */}
        <Timeline />

        {/* Section 8: Models Horizontal Slide Showcase */}
        <ModelsShowcase />

        {/* Section 9: Pre-footer Cinematic Zoom CTA */}
        <CTA />
      </main>

      {/* Footer link lists */}
      <Footer />

      {/* Float Widgets: Cookies & Chatbot AI */}
      <ChatbotConsent />
    </>
  );
}

export default App;
