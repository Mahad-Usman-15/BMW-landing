import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import m3Img from '../assets/bmw1.jpg';
import m4Img from '../assets/bmw2.jpg';
import m8Img from '../assets/bmw3.jpg';
import electricImg from '../assets/herobmw.jpg';

export default function ModelsShowcase() {
  const containerRef = useRef(null);
  const trackRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const totalScrollWidth = track.scrollWidth - window.innerWidth;

      gsap.to(track, {
        x: -totalScrollWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=200%',
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const models = [
    {
      name: 'BMW M3 COMPETITION',
      specs: '503 HP · 3.4s 0-100 · xDrive',
      img: m3Img,
      tag: 'COMPETITION SEDAN'
    },
    {
      name: 'BMW M4 COUPE',
      specs: '503 HP · 3.4s 0-100 · Manual Option',
      img: m4Img,
      tag: 'SPORTS COUPE'
    },
    {
      name: 'BMW M8 GRAN COUPE',
      specs: '617 HP · 3.0s 0-100 · TwinPower V8',
      img: m8Img,
      tag: 'LUXURY MOTORSPORT'
    },
    {
      name: 'BMW i4 M50',
      specs: '536 HP · 3.7s 0-100 · Pure Electric',
      img: electricImg,
      tag: 'ELECTRIFIED PERFORMANCE'
    }
  ];

  return (
    <section 
      id="models"
      ref={containerRef} 
      style={{ position: 'relative', height: '100vh', backgroundColor: '#000000', overflow: 'hidden' }}
    >
      {/* Sticky base */}
      <div style={{
        position: 'relative',
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        overflow: 'hidden'
      }}>
        {/* Title Block */}
        <div style={{ padding: '0 8%', marginBottom: '40px' }}>
          <span className="label-uppercase" style={{ color: 'var(--colors-m-red)' }}>BMW M Fleet</span>
          <h2 className="display-md" style={{ marginTop: '12px' }}>CHOOSE YOUR WEAPON.</h2>
        </div>

        {/* Horizontal scroll track */}
        <div 
          ref={trackRef}
          style={{
            display: 'flex',
            gap: '40px',
            padding: '0 8%',
            width: 'max-content',
            willChange: 'transform'
          }}
        >
          {models.map((model, idx) => (
            <div 
              key={idx}
              style={{
                width: '400px',
                flexShrink: 0,
                backgroundColor: 'var(--colors-surface-card)',
                border: '1px solid var(--colors-hairline)',
                display: 'flex',
                flexDirection: 'column',
                borderRadius: 'var(--rounded-none)'
              }}
            >
              {/* Photo */}
              <div style={{ width: '100%', height: '250px', overflow: 'hidden' }}>
                <img 
                  src={model.img} 
                  alt={model.name} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                  onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={(e) => e.target.style.transform = 'scale(1.0)'}
                />
              </div>

              {/* Description */}
              <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <span className="label-uppercase" style={{ color: 'var(--colors-m-blue-light)', fontSize: '11px' }}>
                  {model.tag}
                </span>
                
                <h3 className="title-lg" style={{ color: 'var(--colors-on-dark)' }}>
                  {model.name}
                </h3>

                <p className="body-sm" style={{ color: 'var(--colors-body)' }}>
                  {model.specs}
                </p>

                <div style={{ 
                  height: '2px', 
                  width: '100%', 
                  background: 'linear-gradient(to right, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)' 
                }} />

                <a 
                  href="#cta" 
                  className="btn-primary-outline" 
                  style={{ marginTop: '8px', width: '100%', height: '40px', padding: 0 }}
                >
                  Configure
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
