import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import heroVideo from '../assets/hero.mp4';
import heroImg from '../assets/herobmw.jpg';

export default function Hero() {
  const containerRef = useRef(null);
  const stickyRef = useRef(null);
  const videoRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);

  useEffect(() => {
    // Standard initialization of GSAP animation
    const ctx = gsap.context(() => {
      // Pin the section and scale the video/image down
      gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          pin: false // The container is naturally scrolled, we animate items inside stickyRef
        }
      })
      .to(videoRef.current, {
        scale: 1.0,
        ease: 'none'
      }, 0)
      .to(stickyRef.current, {
        clipPath: 'inset(40px 40px 40px 40px)',
        ease: 'none'
      }, 0)
      .to(titleRef.current, {
        y: -100,
        opacity: 0,
        ease: 'none'
      }, 0)
      .to(subtitleRef.current, {
        y: -50,
        opacity: 0,
        ease: 'none'
      }, 0);
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} style={{ position: 'relative', height: '180vh', backgroundColor: '#000000' }}>
      {/* Sticky Window Container */}
      <div 
        ref={stickyRef} 
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          width: '100%',
          overflow: 'hidden',
          clipPath: 'inset(0px 0px 0px 0px)',
          transition: 'clip-path 0.1s ease-out',
          willChange: 'clip-path'
        }}
      >
        {/* Background Video / Image */}
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          src={heroVideo}
          poster={heroImg}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scale(1.25)', // Zoomed in initially
            willChange: 'transform',
            zIndex: 1
          }}
        />

        {/* Shadow Overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.8) 100%)',
          zIndex: 2
        }} />

        {/* Content Overlays */}
        <div style={{
          position: 'absolute',
          bottom: '10%',
          left: '5%',
          right: '5%',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: '16px',
          pointerEvents: 'none'
        }}>
          <div ref={subtitleRef} className="label-uppercase" style={{ color: 'var(--colors-m-red)' }}>
            M Power Elite Series
          </div>
          <h1 
            ref={titleRef} 
            className="display-xl" 
            style={{ 
              color: 'var(--colors-on-dark)', 
              fontWeight: 700, 
              maxWidth: '800px',
              textShadow: '0 4px 24px rgba(0,0,0,0.5)'
            }}
          >
            THE ULTIMATE DEFYING GRAVITY
          </h1>
          <a 
            href="#models" 
            className="btn-primary" 
            style={{ 
              pointerEvents: 'auto',
              marginTop: '16px' 
            }}
          >
            Explore the Fleet
          </a>
        </div>

        {/* M Tricolor line at the very bottom of the viewport initially */}
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          width: '100%',
          height: '4px',
          background: 'linear-gradient(to right, var(--colors-m-blue-light) 33.3%, var(--colors-m-blue-dark) 33.3% 66.6%, var(--colors-m-red) 66.6%)',
          zIndex: 4
        }} />
      </div>
    </section>
  );
}
