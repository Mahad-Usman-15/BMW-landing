import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function BmwEngineering() {
  const containerRef = useRef(null);
  
  const specRefs = [
    useRef(null),
    useRef(null),
    useRef(null),
    useRef(null)
  ];

  const specData = [
    { label: 'Max Power', target: 617, unit: ' HP', format: (v) => Math.round(v) },
    { label: '0-100 KM/H', target: 3.2, unit: ' s', format: (v) => v.toFixed(1) },
    { label: 'Top Speed', target: 305, unit: ' KM/H', format: (v) => Math.round(v) },
    { label: 'Max Engine Revs', target: 7200, unit: ' RPM', format: (v) => Math.round(v) }
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      specData.forEach((spec, idx) => {
        const element = specRefs[idx].current;
        const targetValue = spec.target;
        
        // Counter object
        const counter = { val: 0 };

        gsap.to(counter, {
          val: targetValue,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none'
          },
          onUpdate: () => {
            if (element) {
              element.innerText = spec.format(counter.val) + spec.unit;
            }
          }
        });
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="engineering"
      ref={containerRef} 
      style={{ 
        backgroundColor: 'var(--colors-surface-soft)', 
        padding: 'var(--spacing-section) 0',
        borderTop: '1px solid var(--colors-hairline)',
        borderBottom: '1px solid var(--colors-hairline)'
      }}
    >
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        
        {/* Header Title */}
        <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
          <span className="label-uppercase" style={{ color: 'var(--colors-m-red)' }}>Telemetry Specifications</span>
          <h2 className="display-lg" style={{ marginTop: '16px' }}>ENGINEERED TELEMETRY.</h2>
          <p className="body-md" style={{ marginTop: '24px' }}>
            We measure output in physical sensation, backed by uncompromising data. Read the live engine telemetry from our M-series bi-turbo powertrains.
          </p>
        </div>

        {/* Spec cells grid */}
        <div className="spec-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '24px'
        }}>
          {specData.map((spec, idx) => (
            <div 
              key={idx}
              style={{
                backgroundColor: 'var(--colors-surface-card)',
                border: '1px solid var(--colors-hairline)',
                padding: '40px 24px',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: '16px',
                borderRadius: 'var(--rounded-none)'
              }}
            >
              <span className="label-uppercase" style={{ color: 'var(--colors-muted)', fontSize: '12px' }}>
                {spec.label}
              </span>
              
              <h3 
                ref={specRefs[idx]}
                className="display-md" 
                style={{ 
                  color: 'var(--colors-on-dark)', 
                  fontWeight: 700,
                  fontVariantNumeric: 'tabular-nums' 
                }}
              >
                0{spec.unit}
              </h3>

              {/* Tricolor accent dot */}
              <div style={{ 
                height: '2px', 
                width: '32px', 
                margin: '8px auto 0',
                background: 'linear-gradient(to right, var(--colors-m-blue-light), var(--colors-m-blue-dark), var(--colors-m-red))' 
              }} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .spec-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 16px !important;
          }
        }
        @media (max-width: 480px) {
          .spec-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
