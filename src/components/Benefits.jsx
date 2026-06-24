import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import group2Img from '../assets/group2.jpg';

export default function Benefits() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const card1Ref = useRef(null);
  const card2Ref = useRef(null);
  const card3Ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Pinning timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });

      // Slide in Card 2
      tl.to(card2Ref.current, {
        y: '0%',
        opacity: 1,
        duration: 1
      })
      // Slide in Card 3
      .to(card3Ref.current, {
        y: '0%',
        opacity: 1,
        duration: 1
      });

      // Keep it pinned for a moment
      tl.to({}, { duration: 0.5 });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ position: 'relative', height: '100vh', backgroundColor: '#000000' }}>
      <div 
        ref={stickyRef} 
        style={{
          position: 'relative',
          height: '100%',
          width: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        {/* Pinned Background Image */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${group2Img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.3) saturate(0.8)',
          zIndex: 1
        }} />

        {/* Content Overlay Grid */}
        <div className="container" style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '64px',
          width: '100%',
          alignItems: 'center'
        }}>
          {/* Left Column: Fixed Message */}
          <div style={{ maxWidth: '500px' }}>
            <span className="label-uppercase" style={{ color: 'var(--colors-m-blue-light)' }}>
              Driver Engineering
            </span>
            <h2 className="display-lg" style={{ marginTop: '16px', lineHeight: 1.1 }}>
              THE MACHINE RESPONDS.
            </h2>
            <p className="body-md" style={{ marginTop: '24px' }}>
              Every millisecond, sensors monitor the chassis, engine load, and steering angle. The vehicle adapts instantly to your driving behavior, giving you unparalleled track confidence.
            </p>
            <div style={{ marginTop: '40px' }} className="m-stripe-divider" />
          </div>

          {/* Right Column: Sliding Cards Stack */}
          <div style={{
            position: 'relative',
            height: '420px',
            width: '100%'
          }}>
            {/* Card 1: Static / Initially Visible */}
            <div 
              ref={card1Ref}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(26, 26, 26, 0.95)',
                border: '1px solid var(--colors-hairline)',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                zIndex: 3
              }}
            >
              <span className="label-uppercase" style={{ color: 'var(--colors-m-blue-light)', fontSize: '12px' }}>AWD PERFORMANCE</span>
              <h3 className="title-lg" style={{ marginTop: '12px', marginBottom: '16px' }}>M xDRIVE ALL-WHEEL DRIVE</h3>
              <p className="body-md">
                Uncompromising traction. The intelligent system distributes power continuously between front and rear axles, combining standard rear-wheel-drive agility with maximum stability.
              </p>
            </div>

            {/* Card 2: Slides up over Card 1 */}
            <div 
              ref={card2Ref}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(26, 26, 26, 0.95)',
                border: '1px solid var(--colors-hairline)',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transform: 'translateY(100%)',
                opacity: 0,
                willChange: 'transform, opacity',
                zIndex: 4
              }}
            >
              <span className="label-uppercase" style={{ color: 'var(--colors-m-blue-dark)', fontSize: '12px' }}>CHASSIS TECH</span>
              <h3 className="title-lg" style={{ marginTop: '12px', marginBottom: '16px' }}>ADAPTIVE M SUSPENSION</h3>
              <p className="body-md">
                Electronically controlled dampers adjust to road surface conditions and vehicle speed in milliseconds. Toggle modes between Road comfort, Sport stiffness, and Track performance.
              </p>
            </div>

            {/* Card 3: Slides up over Card 2 */}
            <div 
              ref={card3Ref}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundColor: 'rgba(26, 26, 26, 0.95)',
                border: '1px solid var(--colors-hairline)',
                padding: '40px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                transform: 'translateY(100%)',
                opacity: 0,
                willChange: 'transform, opacity',
                zIndex: 5
              }}
            >
              <span className="label-uppercase" style={{ color: 'var(--colors-m-red)', fontSize: '12px' }}>DECELERATION</span>
              <h3 className="title-lg" style={{ marginTop: '12px', marginBottom: '16px' }}>M COMPOUND BRAKES</h3>
              <p className="body-md">
                Engineered for heavy thermal loads. Custom carbon-ceramic calipers deliver maximum stopping force, zero fade under track pressure, and an extremely responsive brake-pedal feel.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        @media (max-width: 900px) {
          .container {
            grid-template-columns: 1fr !important;
            gap: 32px !important;
          }
        }
      `}</style>
    </section>
  );
}
