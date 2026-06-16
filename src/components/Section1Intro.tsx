import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Section1IntroProps {
  active: boolean;
  onNavigate: (index: number) => void;
}

export default function Section1Intro({ active, onNavigate }: Section1IntroProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) {
      // Animate intro text lines
      gsap.fromTo(
        containerRef.current ? containerRef.current.querySelectorAll('.intro-line') : [],
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'power3.out',
          overwrite: 'auto'
        }
      );
    } else {
      // Reset or animate out
      gsap.to(
        containerRef.current ? containerRef.current.querySelectorAll('.intro-line') : [],
        {
          opacity: 0,
          y: -20,
          duration: 0.6,
          ease: 'power3.in',
          overwrite: 'auto'
        }
      );
    }
  }, [active]);

  return (
    <section 
      className="section intro-section"
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 10%',
        position: 'relative'
      }}
    >
      <div 
        ref={containerRef}
        className="typography-container" 
        style={{ fontFamily: "'Outfit', sans-serif" }}
      >
        <div style={{ overflow: 'hidden', marginBottom: '20px' }}>
          <p className="intro-line" style={{ fontSize: '12px', color: '#a1a1aa', fontWeight: 600, letterSpacing: '5px', textTransform: 'uppercase' }}>
            Creative Experience
          </p>
        </div>
        <div style={{ overflow: 'hidden', marginBottom: '36px' }}>
          <h1 className="intro-line text-5xl md:text-7xl" style={{ fontWeight: 800, lineHeight: 1.1, color: '#ffffff', letterSpacing: '-3px' }}>
            <span 
              onClick={() => onNavigate(3)}
              className="hover:text-zinc-400 transition-colors duration-300 cursor-pointer inline-block select-none"
            >
              Art
            </span>
            ,{' '}
            <span 
              onClick={() => onNavigate(4)}
              className="hover:text-zinc-400 transition-colors duration-300 cursor-pointer inline-block select-none"
            >
              Film
            </span>
            ,<br />
            <span 
              onClick={() => onNavigate(5)}
              className="hover:text-zinc-400 transition-colors duration-300 cursor-pointer inline-block select-none"
            >
              Music
            </span>
            ,{' '}
            <span 
              onClick={() => onNavigate(2)}
              className="hover:text-zinc-400 transition-colors duration-300 cursor-pointer inline-block select-none"
            >
              Code
            </span>
            .
          </h1>
        </div>
        <div style={{ overflow: 'hidden' }}>
          <p className="intro-line" style={{ fontSize: '15px', lineHeight: 1.7, color: '#71717a', fontWeight: 300, wordBreak: 'keep-all', maxWidth: '500px' }}>
            미술, 영상, 음악 그리고 기술을 연결해<br />
            새로운 디지털 경험을 만드는<br />
            아티스트이자 개발자입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
