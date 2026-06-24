import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ChatbotConsent() {
  const [showConsent, setShowConsent] = useState(true);
  const [showChat, setShowChat] = useState(false);

  return (
    <>
      {/* Cookie Consent Card */}
      <AnimatePresence>
        {showConsent && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ ease: 'easeOut', duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: '24px',
              left: '24px',
              width: '320px',
              backgroundColor: 'var(--colors-canvas)',
              border: '1px solid var(--colors-hairline)',
              padding: '24px',
              borderRadius: 'var(--rounded-none)',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              gap: '16px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.8)'
            }}
          >
            <h4 className="label-uppercase" style={{ fontSize: '12px', color: '#ffffff' }}>
              Cookie Consent
            </h4>
            <p className="body-sm" style={{ fontSize: '13px', lineHeight: '1.4' }}>
              We use cookies to optimize your website experience, analyze performance, and serve customized motorsport marketing.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button 
                onClick={() => setShowConsent(false)} 
                className="btn-primary" 
                style={{ width: '100%', height: '36px', padding: 0, fontSize: '11px' }}
              >
                Accept All
              </button>
              <button 
                onClick={() => setShowConsent(false)} 
                className="btn-primary-outline" 
                style={{ width: '100%', height: '36px', padding: 0, fontSize: '11px', borderWidth: '1px' }}
              >
                Decline
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chatbot Launcher Button */}
      <div 
        onClick={() => setShowChat(true)}
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          backgroundColor: 'var(--colors-surface-card)',
          border: '1px solid var(--colors-hairline)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 9998,
          boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          transition: 'border-color 0.3s'
        }}
        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--colors-m-red)'}
        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--colors-hairline)'}
      >
        {/* SVG Chat Bubble Icon with Tricolor Accents */}
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      {/* Chatbot Panel Modal */}
      <AnimatePresence>
        {showChat && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ ease: 'easeOut', duration: 0.3 }}
            style={{
              position: 'fixed',
              bottom: '90px',
              right: '24px',
              width: '360px',
              height: '450px',
              backgroundColor: 'var(--colors-surface-card)',
              border: '1px solid var(--colors-hairline)',
              borderRadius: 'var(--rounded-none)',
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden',
              zIndex: 9999,
              boxShadow: '0 12px 40px rgba(0,0,0,0.9)'
            }}
          >
            {/* Header */}
            <div style={{
              padding: '16px 20px',
              borderBottom: '1px solid var(--colors-hairline)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              backgroundColor: '#000000'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ display: 'flex', gap: '2px' }}>
                  <div style={{ width: '3px', height: '10px', backgroundColor: 'var(--colors-m-blue-light)' }} />
                  <div style={{ width: '3px', height: '10px', backgroundColor: 'var(--colors-m-blue-dark)' }} />
                  <div style={{ width: '3px', height: '10px', backgroundColor: 'var(--colors-m-red)' }} />
                </div>
                <span className="label-uppercase" style={{ fontSize: '11px', color: '#ffffff' }}>M Digital Assistant</span>
              </div>
              <button 
                onClick={() => setShowChat(false)}
                style={{ background: 'none', border: 'none', color: '#ffffff', cursor: 'pointer', fontSize: '16px' }}
              >
                ✕
              </button>
            </div>

            {/* Chat Body */}
            <div style={{ flexGrow: 1, padding: '20px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ alignSelf: 'flex-start', backgroundColor: '#000', border: '1px solid var(--colors-hairline)', padding: '12px 16px', maxWidth: '85%' }}>
                <p className="body-sm" style={{ color: '#ffffff' }}>
                  Welcome to BMW M. How can I assist you with telemetry data, specifications, or dealership locations today?
                </p>
              </div>
            </div>

            {/* Chat Input */}
            <div style={{ padding: '12px', borderTop: '1px solid var(--colors-hairline)', display: 'flex', gap: '8px', backgroundColor: '#000000' }}>
              <input 
                type="text" 
                placeholder="Ask about M specs..."
                style={{
                  flexGrow: 1,
                  backgroundColor: 'var(--colors-surface-card)',
                  border: '1px solid var(--colors-hairline)',
                  padding: '8px 12px',
                  color: '#ffffff',
                  fontSize: '14px',
                  fontFamily: 'var(--font-family)',
                  outline: 'none'
                }}
                onFocus={(e) => e.target.style.borderColor = '#ffffff'}
                onBlur={(e) => e.target.style.borderColor = 'var(--colors-hairline)'}
              />
              <button className="btn-primary" style={{ height: '36px', padding: '0 16px', fontSize: '10px' }}>
                Send
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
