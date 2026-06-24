import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerColumns = [
    {
      title: 'BMW M Models',
      links: ['M3 Sedan', 'M4 Coupe', 'M5 Sedan', 'M8 Gran Coupe', 'i4 M50']
    },
    {
      title: 'Motorsport & Tech',
      links: ['M xDrive', 'Chassis Dynamics', 'Racing Homologation', 'Safety Fleet']
    },
    {
      title: 'Owner Services',
      links: ['Track Days', 'Custom Parts', 'Elite Clubs', 'Performance Training']
    },
    {
      title: 'Company Info',
      links: ['About BMW M', 'Career Opportunities', 'Press Releases', 'Sustainability']
    }
  ];

  return (
    <footer style={{
      backgroundColor: '#000000',
      borderTop: '1px solid var(--colors-hairline)',
      padding: 'var(--spacing-xxl) 0 40px',
      color: 'var(--colors-muted)',
      width: '100%'
    }}>
      <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
        
        {/* Columns Grid */}
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '32px'
        }}>
          {footerColumns.map((col, idx) => (
            <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h4 className="label-uppercase" style={{ color: '#ffffff', fontSize: '12px' }}>
                {col.title}
              </h4>
              <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {col.links.map((link) => (
                  <li key={link}>
                    <a 
                      href="#" 
                      className="body-sm"
                      style={{ 
                        color: 'var(--colors-muted)', 
                        textDecoration: 'none',
                        transition: 'color 0.2s'
                      }}
                      onMouseEnter={(e) => e.target.style.color = '#ffffff'}
                      onMouseLeave={(e) => e.target.style.color = 'var(--colors-muted)'}
                      onClick={(e) => e.preventDefault()}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Hairline spacer */}
        <div className="hairline-divider" />

        {/* Bottom row: disclaimer and copyright */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }} className="footer-bottom">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* SVG M stripes representation */}
            <div style={{ display: 'flex', gap: '3px' }}>
              <div style={{ width: '4px', height: '12px', backgroundColor: 'var(--colors-m-blue-light)' }} />
              <div style={{ width: '4px', height: '12px', backgroundColor: 'var(--colors-m-blue-dark)' }} />
              <div style={{ width: '4px', height: '12px', backgroundColor: 'var(--colors-m-red)' }} />
            </div>
            <span className="caption">© {currentYear} BMW M GmbH, Munich, Germany.</span>
          </div>

          <div style={{ display: 'flex', gap: '24px' }}>
            <a href="#" className="caption" style={{ textDecoration: 'none', color: 'var(--colors-muted)' }} onClick={(e) => e.preventDefault()}>Legal Notice</a>
            <a href="#" className="caption" style={{ textDecoration: 'none', color: 'var(--colors-muted)' }} onClick={(e) => e.preventDefault()}>Privacy Policy</a>
            <a href="#" className="caption" style={{ textDecoration: 'none', color: 'var(--colors-muted)' }} onClick={(e) => e.preventDefault()}>Cookie Settings</a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 24px !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
          .footer-bottom {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
        }
      `}</style>
    </footer>
  );
}
