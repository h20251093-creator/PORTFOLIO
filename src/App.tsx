import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import Section1Intro from './components/Section1Intro';
import Section2AboutMe from './components/Section2AboutMe';
import Section2Projects from './components/Section2Projects';
import Section3Artworks from './components/Section3Artworks';
import Section4VideoWorks from './components/Section4VideoWorks';
import Section5MusicWorks from './components/Section5MusicWorks';

export default function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const isScrollingRef = useRef(false);
  const touchStartYRef = useRef(0);
  const trailStopTimerRef = useRef<NodeJS.Timeout | null>(null);

  const cursorDotRef = useRef<HTMLDivElement | null>(null);
  const [showCursor, setShowCursor] = useState(false);

  const totalSections = 6;
  const sectionNames = ["INTRO", "ABOUT ME", "PROJECTS", "ARTWORKS", "VIDEO", "AUDIO"];

  const changeSection = (index: number) => {
    isScrollingRef.current = true;
    setCurrentSection(index);

    setTimeout(() => {
      isScrollingRef.current = false;
    }, 1200);
  };

  // Afterimage / Trail effect system
  const applyTrail = (deltaY: number) => {
    const intensity = Math.min(Math.abs(deltaY) / 100, 1); // Clamp between 0 and 1
    const dir = Math.sign(deltaY);
    const blurPx = intensity * 14;
    const offsetY = dir * intensity * 35;

    // A. Clean waterdrop dot indicator stretching (Active for all sections)
    const dotScaleY = 1 + intensity * 4.0;
    const dotScaleX = Math.max(0.25, 1 - intensity * 0.7);
    gsap.to('.dot-btn', {
      scaleY: dotScaleY,
      scaleX: dotScaleX,
      duration: 0.1,
      ease: 'none',
      overwrite: 'auto'
    });

    // B. Selective blur effect - ONLY applied to artworks, video, audio sections (indexes 3, 4, 5).
    // Omitted on 1st (Intro, idx 0), 2nd (About Me, idx 1), and 3rd (Projects, idx 2).
    // "첫번째와 두번째에는 블러효과를 없애줘"
    if (currentSection >= 3) {
      if (currentSection === 3) {
        // Section 4 (Artworks) - smoky ink-like bleed
        gsap.to('#artWork050', {
          filter: `blur(${blurPx.toFixed(1)}px) saturate(${(1 + intensity * 2.5).toFixed(2)}) brightness(${(1 + intensity * 0.3).toFixed(2)})`,
          y: offsetY,
          duration: 0.08,
          ease: 'none',
          overwrite: 'auto'
        });
      } else if (currentSection === 4) {
        // Section 5 (Video Works) - modern trailing lag
        gsap.to('.video-layout', {
          filter: `blur(${blurPx.toFixed(1)}px)`,
          y: offsetY,
          duration: 0.08,
          ease: 'none',
          overwrite: 'auto'
        });
      } else if (currentSection === 5) {
        // Section 6 (Music Works) - wave-bars stretching frequency and player lag
        gsap.to('#musicPlayer', {
          filter: `blur(${blurPx.toFixed(1)}px)`,
          y: offsetY,
          duration: 0.08,
          ease: 'none',
          overwrite: 'auto'
        });
        gsap.to('#synthKnobs', {
          filter: `blur(${blurPx.toFixed(1)}px)`,
          y: offsetY,
          duration: 0.08,
          ease: 'none',
          overwrite: 'auto'
        });
        gsap.to('.wave-bar', {
          scaleY: 1 + intensity * 3.0,
          transformOrigin: 'center bottom',
          duration: 0.08,
          ease: 'none',
          overwrite: 'auto',
          stagger: { each: 0.005, from: 'center' }
        });
      }
    } else {
      // INTRO (idx 0), ABOUT ME (idx 1), PROJECTS (idx 2) - move slightly but stay sharp (0 blur).
      let targetSelector = '';
      if (currentSection === 0) targetSelector = '.typography-container';
      else if (currentSection === 1) targetSelector = '.about-section > div:last-child';
      else if (currentSection === 2) targetSelector = '.projects-grid';

      if (targetSelector) {
        gsap.to(targetSelector, {
          y: offsetY * 0.6,
          filter: 'blur(0px)',
          duration: 0.08,
          ease: 'none',
          overwrite: 'auto'
        });
      }
    }

    // Reset stop timer
    if (trailStopTimerRef.current) {
      clearTimeout(trailStopTimerRef.current);
    }
    trailStopTimerRef.current = setTimeout(clearTrail, 110);
  };

  const clearTrail = () => {
    // 1. Return dot indicators back to perfect spheres
    gsap.to('.dot-btn', {
      scaleY: 1,
      scaleX: 1,
      duration: 1.0,
      ease: 'elastic.out(1.4, 0.45)',
      overwrite: 'auto',
      stagger: 0.025
    });

    // 2. Converge focus back to crystal clear on active elements
    if (currentSection === 3) {
      gsap.to('#artWork050', {
        filter: 'blur(0px) saturate(1) brightness(1)',
        y: 0,
        duration: 2.2,
        ease: 'power4.out',
        overwrite: 'auto'
      });
    } else if (currentSection === 4) {
      gsap.to('.video-layout', {
        filter: 'blur(0px)',
        y: 0,
        duration: 1.8,
        ease: 'power4.out',
        overwrite: 'auto'
      });
    } else if (currentSection === 5) {
      gsap.to('#musicPlayer', {
        filter: 'blur(0px)',
        y: 0,
        duration: 1.8,
        ease: 'power4.out',
        overwrite: 'auto'
      });
      gsap.to('#synthKnobs', {
        filter: 'blur(0px)',
        y: 0,
        duration: 1.8,
        ease: 'power4.out',
        overwrite: 'auto'
      });
      gsap.to('.wave-bar', {
        scaleY: 1,
        transformOrigin: 'center bottom',
        duration: 1.4,
        ease: 'elastic.out(1, 0.55)',
        overwrite: 'auto',
        stagger: { each: 0.01, from: 'center' }
      });
    } else {
      let targetSelector = '';
      if (currentSection === 0) targetSelector = '.typography-container';
      else if (currentSection === 1) targetSelector = '.about-section > div:last-child';
      else if (currentSection === 2) targetSelector = '.projects-grid';

      if (targetSelector) {
        gsap.to(targetSelector, {
          y: 0,
          filter: 'blur(0px)',
          duration: 1.8,
          ease: 'power4.out',
          overwrite: 'auto'
        });
      }
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isScrollingRef.current) return;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        if (currentSection < totalSections - 1) {
          changeSection(currentSection + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        if (currentSection > 0) {
          changeSection(currentSection - 1);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection]);

  // Custom Cursor System
  useEffect(() => {
    const dot = cursorDotRef.current;
    if (!dot) return;

    // Detect touch device to disable custom cursor on touch
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    let targetX = 0;
    let targetY = 0;
    let currentDotX = 0;
    let currentDotY = 0;
    let prevDotX = 0;
    let prevDotY = 0;
    let currentScale = 0.25;
    let hasMoved = false;
    let isHovered = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!showCursor) {
        setShowCursor(true);
      }
      targetX = e.clientX;
      targetY = e.clientY;
      if (!hasMoved) {
        currentDotX = targetX;
        currentDotY = targetY;
        prevDotX = targetX;
        prevDotY = targetY;
        hasMoved = true;
      }
    };

    const updateCursor = () => {
      if (hasMoved) {
        // Smooth interpolation (lerp) for inertia - higher factor means lighter, snappier movement
        currentDotX += (targetX - currentDotX) * 0.72;
        currentDotY += (targetY - currentDotY) * 0.72;

        // Calculate travel speed / velocity (distance traveled in this frame)
        const dx = currentDotX - prevDotX;
        const dy = currentDotY - prevDotY;
        const speed = Math.sqrt(dx * dx + dy * dy);

        prevDotX = currentDotX;
        prevDotY = currentDotY;

        // Base scale represents the visual size divided by the container size of 32px
        // Normal = 8px (scale 0.25), Hovered = 20px (scale 0.625)
        const baseScale = isHovered ? 0.625 : 0.25;

        // Swelling / thickening scale proportional to speed (max additional scale of 0.95 = 30.4px)
        const targetScale = baseScale + Math.min(speed * 0.03, 0.95);

        // Smoothly interpolate the scale factor so changes are fluid and organic
        currentScale += (targetScale - currentScale) * 0.15;

        // Set position & scaling via GSAP GPU-optimized properties
        gsap.set(dot, { 
          x: currentDotX, 
          y: currentDotY,
          scale: currentScale
        });
      }

      requestAnimationFrame(updateCursor);
    };

    const animationId = requestAnimationFrame(updateCursor);

    const onMouseEnter = () => setShowCursor(true);
    const onMouseLeave = () => setShowCursor(false);

    window.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);

    const handleHoverStart = () => {
      isHovered = true;
    };

    const handleHoverEnd = () => {
      isHovered = false;
    };

    const handleBodyOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const isClickable = target.closest('a, button, [role="button"], .logo, .dot-btn-container, iframe, video, .clickable, [style*="cursor: pointer"], [style*="cursor:pointer"], .video-frame-container, .wave-bar, .vinyl-plate, input, select, textarea');
      if (isClickable) {
        handleHoverStart();
      } else {
        handleHoverEnd();
      }
    };
    window.addEventListener('mouseover', handleBodyOver);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('mouseover', handleBodyOver);
    };
  }, [showCursor]);

  // Touch navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (isScrollingRef.current) return;
    const touchEndY = e.touches[0].clientY;
    const diff = touchStartYRef.current - touchEndY;

    if (Math.abs(diff) > 50) {
      applyTrail(diff * 1.5);
      if (diff > 50) {
        if (currentSection < totalSections - 1) {
          changeSection(currentSection + 1);
        }
      } else if (diff < -50) {
        if (currentSection > 0) {
          changeSection(currentSection - 1);
        }
      }
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    applyTrail(e.deltaY);
    if (isScrollingRef.current) return;

    if (e.deltaY > 15) {
      if (currentSection < totalSections - 1) {
        changeSection(currentSection + 1);
      }
    } else if (e.deltaY < -15) {
      if (currentSection > 0) {
        changeSection(currentSection - 1);
      }
    }
  };

  return (
    <div 
      className={`portfolio-container ${showCursor ? 'custom-cursor-active' : ''}`}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      style={{
        width: '100%',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
        background: '#09090b',
        color: '#f4f4f5'
      }}
    >
      {/* Custom Cursor System */}
      <div 
        ref={cursorDotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          backgroundColor: '#ffffff',
          pointerEvents: 'none',
          zIndex: 9999,
          transform: 'translate(-50%, -50%)',
          opacity: showCursor ? 1 : 0,
          transition: 'opacity 0.2s ease',
          willChange: 'transform',
          mixBlendMode: 'difference'
        }}
      />

      {/* Abstract Design Background Elements */}
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          overflow: 'hidden',
          zIndex: 1
        }}
      >
        {/* Soft elegant glowing gradient circles */}
        <div 
          className="bg-glow-animate-1"
          style={{
            position: 'absolute',
            top: '-15%',
            right: '-10%',
            width: '80vw',
            maxWidth: '1000px',
            height: '80vw',
            maxHeight: '1000px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.08) 0%, rgba(255, 255, 255, 0.02) 40%, rgba(0,0,0,0) 70%)',
            filter: 'blur(80px)',
          }}
        />
        <div 
          className="bg-glow-animate-2"
          style={{
            position: 'absolute',
            bottom: '-20%',
            left: '-10%',
            width: '85vw',
            maxWidth: '1100px',
            height: '85vw',
            maxHeight: '1100px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 45%, rgba(0,0,0,0) 75%)',
            filter: 'blur(90px)',
          }}
        />
        <div 
          style={{
            position: 'absolute',
            top: '40%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '60vw',
            maxWidth: '800px',
            height: '60vw',
            maxHeight: '800px',
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(255, 255, 255, 0.03) 0%, rgba(0,0,0,0) 65%)',
            filter: 'blur(100px)',
          }}
        />

        {/* Dynamic decorative circular elements */}
        <div 
          style={{
            position: 'absolute',
            top: '12vh',
            right: '8vw',
            width: 'min(500px, 48vw)',
            height: 'min(500px, 48vw)',
            borderRadius: '50%',
            border: '2px dashed rgba(255, 255, 255, 0.08)',
            animation: 'spinSlow 120s linear infinite',
            transformOrigin: 'center center'
          }}
        />
        <div 
          style={{
            position: 'absolute',
            top: 'calc(12vh + 50px)',
            right: 'calc(8vw + 50px)',
            width: 'min(400px, 38vw)',
            height: 'min(400px, 38vw)',
            borderRadius: '50%',
            border: '1px solid rgba(255, 255, 255, 0.04)',
            animation: 'spinReverseSlow 80s linear infinite',
            transformOrigin: 'center center'
          }}
        />

        {/* Small detail dots along a circle */}
        <div 
          style={{
            position: 'absolute',
            bottom: '10vh',
            left: '5vw',
            width: 'min(550px, 52vw)',
            height: 'min(550px, 52vw)',
            borderRadius: '50%',
            border: '2px dashed rgba(255, 255, 255, 0.07)',
            animation: 'spinSlow 180s linear infinite',
            transformOrigin: 'center center'
          }}
        >
          {/* Accent dot 1 */}
          <div 
            style={{
              position: 'absolute',
              top: '12%',
              left: '12%',
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.45)',
              boxShadow: '0 0 10px rgba(255,255,255,0.4)'
            }}
          />
          {/* Accent dot 2 */}
          <div 
            style={{
              position: 'absolute',
              bottom: '20%',
              right: '15%',
              width: '6px',
              height: '6px',
              borderRadius: '50%',
              backgroundColor: 'rgba(255, 255, 255, 0.35)',
              boxShadow: '0 0 8px rgba(255,255,255,0.2)'
            }}
          />
        </div>

        <div 
          style={{
            position: 'absolute',
            bottom: 'calc(10vh + 65px)',
            left: 'calc(5vw + 65px)',
            width: 'min(420px, 40vw)',
            height: 'min(420px, 40vw)',
            borderRadius: '50%',
            border: '1.5px dotted rgba(255, 255, 255, 0.05)',
            radialGradient: 'circle',
            animation: 'spinReverseSlow 110s linear infinite',
            transformOrigin: 'center center'
          }}
        />

        {/* Elegant modern crossbars/frames for design balance */}
        <div 
          style={{
            position: 'absolute',
            top: '80px',
            left: '80px',
            width: '24px',
            height: '24px',
            borderLeft: '1px solid rgba(255,255,255,0.2)',
            borderTop: '1px solid rgba(255,255,255,0.2)',
          }}
        />
        <div 
          style={{
            position: 'absolute',
            top: '80px',
            right: '80px',
            width: '24px',
            height: '24px',
            borderRight: '1px solid rgba(255,255,255,0.2)',
            borderTop: '1px solid rgba(255,255,255,0.2)',
          }}
        />
        <div 
          style={{
            position: 'absolute',
            bottom: '80px',
            left: '80px',
            width: '24px',
            height: '24px',
            borderLeft: '1px solid rgba(255,255,255,0.2)',
            borderBottom: '1px solid rgba(255,255,255,0.2)',
          }}
        />
        <div 
          style={{
            position: 'absolute',
            bottom: '80px',
            right: '80px',
            width: '24px',
            height: '24px',
            borderRight: '1px solid rgba(255,255,255,0.2)',
            borderBottom: '1px solid rgba(255,255,255,0.2)',
          }}
        />

        {/* Thin technical axis lines matching modern layouts */}
        <div 
          style={{
            position: 'absolute',
            left: '10%',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0) 100%)',
          }}
        />
        <div 
          style={{
            position: 'absolute',
            right: '10%',
            top: 0,
            bottom: 0,
            width: '1px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.04) 50%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>
      {/* Header */}
      <header className="portfolio-header">
        <span 
          className="logo" 
          onClick={() => changeSection(0)}
          style={{ cursor: 'pointer' }}
        >
          PORTFOLIO
        </span>
        <span className="section-number">0{currentSection + 1} / 06</span>
      </header>

      {/* Pages Frame Layout */}
      <div 
        className="sections-wrapper"
        style={{
          transform: `translateY(-${currentSection * 100}vh)`,
          transition: 'transform 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
          height: '100%'
        }}
      >
        <Section1Intro active={currentSection === 0} onNavigate={changeSection} />
        <Section2AboutMe active={currentSection === 1} />
        <Section2Projects active={currentSection === 2} />
        <Section3Artworks active={currentSection === 3} />
        <Section4VideoWorks active={currentSection === 4} />
        <Section5MusicWorks active={currentSection === 5} />
      </div>

      {/* Dot Indicators Panel (with waterdrop look & hover state) */}
      <nav className="right-indicator">
        {Array.from({ length: totalSections }).map((_, idx) => (
          <div 
            key={idx} 
            className={`dot-btn-container ${currentSection === idx ? 'active' : ''}`}
            onClick={() => changeSection(idx)}
          >
            <span className="dot-label">{sectionNames[idx]}</span>
            <button className="dot-btn" aria-label={`Go to Section ${idx + 1}`} />
          </div>
        ))}
      </nav>

      <style>{`
        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes spinReverseSlow {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes floatSlow1 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-30px, 30px) scale(1.05); }
        }
        @keyframes floatSlow2 {
          0%, 100% { transform: translate(0, 0) scale(1.02); }
          50% { transform: translate(40px, -20px) scale(0.98); }
        }
        .bg-glow-animate-1 {
          animation: floatSlow1 25s ease-in-out infinite;
        }
        .bg-glow-animate-2 {
          animation: floatSlow2 30s ease-in-out infinite;
        }
        @media (pointer: fine) {
          .custom-cursor-active,
          .custom-cursor-active * {
            cursor: none !important;
          }
        }
        .portfolio-header {
          position: absolute;
          top: 40px;
          left: 60px;
          right: 60px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          z-index: 1000;
          font-family: 'Outfit', sans-serif;
          font-weight: 600;
          letter-spacing: 3px;
          font-size: 13px;
          color: #71717a;
        }
        .logo {
          transition: color 0.3s ease;
        }
        .logo:hover {
          color: #ffffff;
        }
        .section-number {
          font-weight: 400;
          font-size: 12px;
          color: #52525b;
        }
        .right-indicator {
          position: absolute;
          right: 40px;
          top: 50%;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 20px;
          z-index: 100;
          align-items: flex-end;
        }
        .dot-btn-container {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          cursor: pointer;
        }
        .dot-btn {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          border: none;
          background: rgba(255, 255, 255, 0.15);
          outline: none;
          padding: 0;
          pointer-events: none;
          transform-origin: center center;
          will-change: transform, border-radius;
          transition: background 0.5s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .dot-btn-container:hover .dot-btn,
        .dot-btn-container.active .dot-btn {
          background: #ffffff;
          transform: scale(1.8);
        }
        .dot-label {
          font-family: 'Outfit', sans-serif;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 2px;
          color: #71717a;
          margin-right: 16px;
          opacity: 0;
          transform: translateX(10px);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
          pointer-events: none;
        }
        .dot-btn-container:hover .dot-label {
          opacity: 1;
          transform: translateX(0);
          color: #ffffff;
        }
        .section {
          height: 100vh;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          justify-content: center;
          padding: 0 10%;
          position: relative;
        }
      `}</style>
    </div>
  );
}
