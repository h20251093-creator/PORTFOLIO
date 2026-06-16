import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Image as ImageIcon, ArrowUpRight, ExternalLink } from 'lucide-react';

interface Section3ArtworksProps {
  active: boolean;
}

export default function Section3Artworks({ active }: Section3ArtworksProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const artworkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        artworkRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power4.out',
          overwrite: 'auto'
        }
      );
    } else {
      gsap.to([titleRef.current, artworkRef.current], {
        opacity: 0,
        y: 40,
        duration: 0.6,
        overwrite: 'auto'
      });
    }
  }, [active]);

  const cardStyle: React.CSSProperties = {
    background: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '12px',
    padding: '32px',
    position: 'relative',
    cursor: 'pointer',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '260px'
  };

  const tagStyle: React.CSSProperties = {
    border: '1px solid #3f3f46',
    color: '#a1a1aa',
    fontSize: '10px',
    fontWeight: 500,
    padding: '3px 8px',
    borderRadius: '4px',
    letterSpacing: '0.5px'
  };

  const handleArtworkClick = () => {
    window.open('https://26-1-dah-exhibition.vercel.app/projects/050', '_blank', 'noopener,noreferrer');
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateY = ((x - centerX) / centerX) * 10; // Max tilt Y: 10 degrees
    const rotateX = -((y - centerY) / centerY) * 10; // Max tilt X: 10 degrees

    const moveX = ((x - centerX) / centerX) * 8; // Slide slightly in horizontal plane
    const moveY = ((y - centerY) / centerY) * 8; // Slide slightly in vertical plane

    gsap.to(card, {
      rotateX: rotateX,
      rotateY: rotateY,
      x: moveX,
      y: moveY,
      scale: 1.03,
      transformPerspective: 1000,
      ease: 'power2.out',
      duration: 0.3,
      overwrite: 'auto'
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    gsap.to(card, {
      rotateX: 0,
      rotateY: 0,
      x: 0,
      y: 0,
      scale: 1,
      ease: 'power3.out',
      duration: 0.5,
      overwrite: 'auto'
    });
  };

  return (
    <section 
      className="section artworks-section animate-trail-element"
      id="sectionArtworks"
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 10%',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div ref={titleRef} style={{ marginBottom: '36px', zIndex: 10 }}>
        <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '24px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ImageIcon size={22} style={{ color: '#ffffff' }} /> ARTWORKS
        </h2>
        <p style={{ fontSize: '12px', color: '#52525b', marginTop: '4px', letterSpacing: '0.5px' }}>
          Visual Art
        </p>
      </div>

      <div 
        className="artworks-grid" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '32px', 
          marginTop: '24px' 
        }}
      >
        {/* Artwork 050 */}
        <div 
          ref={artworkRef}
          id="artWork050"
          className="project-card transition-colors duration-300 hover:bg-[#202024] hover:border-[#71717a]"
          style={cardStyle}
          onClick={handleArtworkClick}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px', position: 'relative', zIndex: 1 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <span style={{ fontSize: '9px', color: '#52525b', letterSpacing: '0.5px', lineHeight: 1.4 }}>
                  한림대학교 제18회<br />디지털인문예술전공 프로젝트 전시회
                </span>
              </div>
              <ArrowUpRight size={18} style={{ color: '#a1a1aa', flexShrink: 0 }} />
            </div>
            <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '20px', fontWeight: 800, color: '#ffffff', marginBottom: '10px', position: 'relative', zIndex: 1 }}>
              EXHIBITION PROJECT 050
            </h3>
            <p style={{ fontSize: '13px', lineHeight: 1.6, color: '#71717a', marginBottom: '24px', position: 'relative', zIndex: 1, wordBreak: 'keep-all' }}>
              한림대학교 디지털인문예술전공 제18회 졸업·프로젝트 전시회 출품 시각예술 작품. 전시회 주제 <em className="not-italic" style={{ color: '#a1a1aa' }}>Against the Flow</em> 아래 창작된 작품입니다.
            </p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', color: '#52525b', fontWeight: 500, position: 'relative', zIndex: 1 }}>
            <ExternalLink size={12} />
            <span>26-1-dah-exhibition.vercel.app</span>
          </div>
        </div>
      </div>
    </section>
  );
}
