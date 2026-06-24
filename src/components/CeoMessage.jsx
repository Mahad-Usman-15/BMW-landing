import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import group1Img from '../assets/group1.jpeg';

export default function CeoMessage() {
  const containerRef = useRef(null);
  const triggerRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    // Target each word or line for a fade highlight
    const words = textRef.current.querySelectorAll('.reveal-line');
    
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerRef.current,
          start: 'top top',
          end: '+=150%',
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });

      words.forEach((word, idx) => {
        tl.to(word, {
          opacity: 1,
          color: '#ffffff',
          duration: 1,
          ease: 'power1.out'
        }, idx * 1.5);
      });
      
      // Keep pinned state for a moment at the end
      tl.to({}, { duration: 1 });
    });

    return () => ctx.revert();
  }, []);

  const messageLines = [
    "WE DO NOT BUILD VEHICLES MERELY FOR TRANSPORTATION.",
    "BMW M IS THE PHYSICAL MANIFESTATION OF MOTORSPORT APPLIED TO THE STREET.",
    "EVERY COMPONENT, EVERY WELD, EVERY BEARING IS DESIGNED",
    "TO BRING RACETRACK TELMETRY INTO THE DRIVER'S HANDS.",
    "WE COMBINE SPEED WITH LUXURY, AND PERFORMANCE WITH PRECISION."
  ];

  return (
    <section ref={triggerRef} style={{ position: 'relative', height: '100vh', backgroundColor: '#000000' }}>
      {/* Sticky Inner */}
      <div style={{
        position: 'relative',
        height: '100%',
        width: '100%',
        overflow: 'hidden'
      }}>
        {/* Background Image with Dark Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${group1Img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.25) contrast(1.1)',
          zIndex: 1
        }} />

        {/* M Stripes on side border */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '4px',
          height: '100%',
          background: 'linear-gradient(to bottom, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)',
          zIndex: 2
        }} />

        {/* Content Overlay */}
        <div style={{
          position: 'relative',
          zIndex: 3,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          padding: '0 8%',
          maxWidth: '1200px'
        }}>
          <span 
            className="label-uppercase" 
            style={{ 
              color: 'var(--colors-m-blue-dark)', 
              marginBottom: '24px', 
              fontSize: '13px', 
              display: 'block' 
            }}
          >
            A Message from Munich
          </span>

          <div ref={textRef} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {messageLines.map((line, idx) => (
              <h2
                key={idx}
                className="reveal-line display-sm"
                style={{
                  color: '#2a2a2a', // Grey initially
                  opacity: 0.15,
                  fontWeight: 700,
                  lineHeight: '1.2',
                  textAlign: 'left',
                  transition: 'color 0.2s',
                  wordBreak: 'break-word'
                }}
              >
                {line}
              </h2>
            ))}
          </div>

          <div style={{ marginTop: '48px', opacity: 0.8 }} className="caption">
            — Frank van Meel, CEO, BMW M GmbH
          </div>
        </div>
      </div>
    </section>
  );
}
