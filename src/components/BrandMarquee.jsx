import React from 'react';

export default function BrandMarquee() {
  const marqueeItems = [
    'BMW M POWER',
    'ENGINEERED IN MUNICH',
    'xDRIVE INTELLIGENCE',
    'MOTORSPORT DNA',
    'THE POWER OF M',
    'FASTLANE PERFORMANCE'
  ];

  // Repeat items to fill layout width and loop seamlessly
  const repeatedItems = [...marqueeItems, ...marqueeItems, ...marqueeItems];

  return (
    <section style={{
      overflow: 'hidden',
      backgroundColor: '#000000',
      borderTop: '1px solid var(--colors-hairline)',
      borderBottom: '1px solid var(--colors-hairline)',
      padding: '24px 0',
      whiteSpace: 'nowrap',
      width: '100%'
    }}>
      <div 
        className="marquee-track" 
        style={{
          display: 'inline-flex',
          gap: '40px',
          animation: 'marquee 25s linear infinite',
          willChange: 'transform'
        }}
      >
        {repeatedItems.map((item, idx) => (
          <div 
            key={idx} 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px'
            }}
          >
            <span 
              className="display-sm" 
              style={{ 
                fontWeight: 700, 
                color: '#ffffff',
                letterSpacing: '1px'
              }}
            >
              {item}
            </span>
            {/* Small Tricolor accent between words */}
            <span style={{ 
              display: 'inline-flex', 
              width: '12px', 
              height: '12px', 
              borderRadius: '50%',
              background: 'linear-gradient(to right, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)'
            }} />
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(calc(-33.33% - 13.3px), 0, 0);
          }
        }
      `}</style>
    </section>
  );
}
