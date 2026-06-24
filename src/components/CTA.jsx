import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ctaImg from '../assets/bmw4.jpg';

export default function CTA() {
  const sectionRef = useRef(null);
  const bgRef = useRef(null);
  const boxRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cinematic Zoom Out: scales down to focus attention as you scroll into CTA
      gsap.fromTo(bgRef.current, 
        { scale: 1.25 },
        {
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );

      // Fade-in box elements
      gsap.fromTo(boxRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none none'
          }
        }
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="cta"
      ref={sectionRef} 
      style={{
        position: 'relative',
        height: '80vh',
        backgroundColor: '#000000',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      {/* Background Zoom Image */}
      <div 
        ref={bgRef}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${ctaImg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          willChange: 'transform',
          zIndex: 1
        }}
      />

      {/* Dark overlay */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0.65)',
        zIndex: 2
      }} />

      {/* Content box */}
      <div 
        ref={boxRef}
        style={{
          position: 'relative',
          zIndex: 3,
          textAlign: 'center',
          padding: '0 var(--spacing-lg)',
          maxWidth: '800px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '24px'
        }}
      >
        <span className="label-uppercase" style={{ color: 'var(--colors-m-red)' }}>
          Enter the Fastlane
        </span>
        
        <h2 className="display-lg" style={{ color: '#ffffff', fontWeight: 700 }}>
          ARE YOU READY FOR MORE?
        </h2>
        
        <p className="body-md" style={{ color: 'var(--colors-body-strong)', maxOverflow: '600px' }}>
          Schedule a track experience, configure your custom M package, or find an elite dealership near you. The ultimate driving machine is waiting.
        </p>

        {/* Buttons Stack */}
        <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }} className="cta-buttons">
          <a href="#models" className="btn-primary">
            Configure Package
          </a>
          <a href="#" className="btn-primary-outline" onClick={(e) => { e.preventDefault(); alert('Locating centers...'); }}>
            Find Dealer
          </a>
        </div>
      </div>

      {/* M tricolor ribbon divider at the top of the CTA */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '4px',
        background: 'linear-gradient(to right, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)',
        zIndex: 4
      }} />

      <style>{`
        @media (max-width: 600px) {
          .cta-buttons {
            flex-direction: column !important;
            width: 100%;
            gap: 12px !important;
          }
          .cta-buttons a {
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
