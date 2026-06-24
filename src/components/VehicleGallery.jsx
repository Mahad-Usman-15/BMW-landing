import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import img1 from '../assets/bmw1.jpg';
import img2 from '../assets/bmw2.jpg';
import img3 from '../assets/bmw3.jpg';

export default function VehicleGallery() {
  const containerRef = useRef(null);
  const leftColRef = useRef(null);
  const centerColRef = useRef(null);
  const rightColRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left card moves slower
      gsap.to(leftColRef.current, {
        y: '-80px',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });

      // Right card moves faster in opposite direction
      gsap.to(rightColRef.current, {
        y: '80px',
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
      
      // Center card remains relatively stable but zooms image inside
      gsap.to(centerColRef.current.querySelector('img'), {
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="gallery"
      ref={containerRef} 
      style={{ 
        position: 'relative', 
        backgroundColor: '#000000', 
        padding: 'var(--spacing-section) 0',
        overflow: 'hidden'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        
        {/* Editorial Title */}
        <div style={{ maxWidth: '600px' }}>
          <span className="label-uppercase" style={{ color: 'var(--colors-m-red)' }}>Aesthetics of Speed</span>
          <h2 className="display-lg" style={{ marginTop: '16px' }}>CHISELED BY THE WIND.</h2>
          <p className="body-md" style={{ marginTop: '16px' }}>
            Form follows function, refined on the Nürburgring Nordschleife. Every line, intake, and carbon-fiber panel is aerodynamically optimized to create downforce where you need it most.
          </p>
        </div>

        {/* 3-Column Parallax Grid */}
        <div className="gallery-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '32px',
          alignItems: 'center',
          position: 'relative',
          minHeight: '600px',
          marginTop: '40px'
        }}>
          {/* Column 1 - Slower shift */}
          <div 
            ref={leftColRef}
            className="gallery-card"
            style={{
              position: 'relative',
              height: '450px',
              backgroundColor: 'var(--colors-surface-card)',
              overflow: 'hidden',
              borderRadius: 'var(--rounded-none)'
            }}
          >
            <img 
              src={img1} 
              alt="BMW M detail front" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div className="card-overlay" style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              padding: '24px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
            }}>
              <span className="label-uppercase" style={{ fontSize: '11px', color: 'var(--colors-m-blue-light)' }}>01 / DESIGN</span>
              <h3 className="title-lg" style={{ marginTop: '8px' }}>CARBON AIR INTAKES</h3>
            </div>
          </div>

          {/* Column 2 - Standard shift + Zoom */}
          <div 
            ref={centerColRef}
            className="gallery-card center-card"
            style={{
              position: 'relative',
              height: '520px',
              backgroundColor: 'var(--colors-surface-card)',
              overflow: 'hidden',
              borderRadius: 'var(--rounded-none)'
            }}
          >
            <img 
              src={img2} 
              alt="BMW M profile" 
              style={{ width: '100%', height: '100%', objectFit: 'cover', transform: 'scale(1.0)' }}
            />
            <div className="card-overlay" style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              padding: '24px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
            }}>
              <span className="label-uppercase" style={{ fontSize: '11px', color: 'var(--colors-m-blue-dark)' }}>02 / CONTROL</span>
              <h3 className="title-lg" style={{ marginTop: '8px' }}>ACTIVE M DIFFERENTIAL</h3>
            </div>
          </div>

          {/* Column 3 - Faster shift */}
          <div 
            ref={rightColRef}
            className="gallery-card"
            style={{
              position: 'relative',
              height: '450px',
              backgroundColor: 'var(--colors-surface-card)',
              overflow: 'hidden',
              borderRadius: 'var(--rounded-none)'
            }}
          >
            <img 
              src={img3} 
              alt="BMW M cockpit wheel" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            <div className="card-overlay" style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              padding: '24px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)'
            }}>
              <span className="label-uppercase" style={{ fontSize: '11px', color: 'var(--colors-m-red)' }}>03 / DYNAMICS</span>
              <h3 className="title-lg" style={{ marginTop: '8px' }}>TRACK TELEMETRY COCKPIT</h3>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
          }
          .gallery-card {
            height: 350px !important;
            transform: none !important;
          }
          .center-card {
            height: 350px !important;
          }
        }
      `}</style>
    </section>
  );
}
