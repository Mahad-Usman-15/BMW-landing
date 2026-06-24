import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import group3Img from '../assets/group3.jpg';

export default function Timeline() {
  const containerRef = useRef(null);
  
  const stepRefs = [
    useRef(null),
    useRef(null),
    useRef(null)
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create snapping / crossfade timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=250%',
          scrub: true,
          pin: true,
          anticipatePin: 1
        }
      });

      // Chapter 1 is active initially. Fade in Chapter 2, fade out Chapter 1.
      tl.to(stepRefs[0].current, { opacity: 0, y: -30, duration: 1 })
        .to(stepRefs[1].current, { opacity: 1, y: 0, duration: 1 }, '<')
        
      // Fade in Chapter 3, fade out Chapter 2.
        .to(stepRefs[1].current, { opacity: 0, y: -30, duration: 1 })
        .to(stepRefs[2].current, { opacity: 1, y: 0, duration: 1 }, '<');

      // Hold Chapter 3 briefly
      tl.to({}, { duration: 0.5 });
    });

    return () => ctx.revert();
  }, []);

  const chapters = [
    {
      year: '1972',
      title: 'THE GENESIS OF M',
      desc: 'Born on the racetrack. BMW Motorsport GmbH was founded with 35 employees to fuel the company\'s racing ambitions. The legendary 3.0 CSL became its first racing masterpiece.'
    },
    {
      year: '1986',
      title: 'THE ICONIC E30 M3',
      desc: 'Built as a homologation special for touring car racing. The E30 M3 went on to dominate race tracks worldwide, becoming the most successful touring vehicle in history and establishing the M badge.'
    },
    {
      year: 'FUTURE',
      title: 'ELECTRIFIED PERFORMANCE',
      desc: 'The next chapter has already started. BMW M leverages high-performance electric powertrains, active vectoring systems, and motorsport-spec energy conversion, delivering maximum power with zero emissions.'
    }
  ];

  return (
    <section 
      id="timeline"
      ref={containerRef} 
      style={{ position: 'relative', height: '100vh', backgroundColor: '#000000' }}
    >
      {/* Sticky base */}
      <div style={{
        position: 'relative',
        height: '100%',
        width: '100%',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        {/* Pinned background image */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          backgroundImage: `url(${group3Img})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'brightness(0.2) contrast(1.15)',
          zIndex: 1
        }} />

        {/* M Stripes on side border */}
        <div style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '4px',
          height: '100%',
          background: 'linear-gradient(to bottom, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)',
          zIndex: 2
        }} />

        {/* Carousel / Chapters Container */}
        <div className="container" style={{
          position: 'relative',
          zIndex: 3,
          width: '100%',
          maxWidth: '800px',
          height: '400px',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          {chapters.map((chapter, idx) => (
            <div 
              key={idx}
              ref={stepRefs[idx]}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                textAlign: 'center',
                gap: '24px',
                opacity: idx === 0 ? 1 : 0, // Only first card visible initially
                transform: idx === 0 ? 'translateY(0px)' : 'translateY(30px)',
                willChange: 'transform, opacity'
              }}
            >
              <span className="display-sm" style={{ color: 'var(--colors-m-red)', fontWeight: 700 }}>
                {chapter.year}
              </span>
              
              <h2 className="display-md" style={{ color: 'var(--colors-on-dark)', fontWeight: 700 }}>
                {chapter.title}
              </h2>

              <p className="body-md" style={{ maxWidth: '600px', margin: '0 auto', color: 'var(--colors-body-strong)' }}>
                {chapter.desc}
              </p>

              {/* Tricolor divider under each paragraph */}
              <div style={{ 
                height: '3px', 
                width: '64px', 
                margin: '16px auto 0',
                background: 'linear-gradient(to right, var(--colors-m-blue-light), var(--colors-m-blue-dark), var(--colors-m-red))' 
              }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
