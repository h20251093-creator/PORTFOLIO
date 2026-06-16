import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { User, Award, Brain, Mail } from 'lucide-react';

interface Section2AboutMeProps {
  active: boolean;
}

export default function Section2AboutMe({ active }: Section2AboutMeProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (active) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 1, ease: 'power3.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power4.out',
          overwrite: 'auto',
          delay: 0.1
        }
      );
    } else {
      gsap.to([titleRef.current, contentRef.current], {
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
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    minHeight: '220px'
  };

  return (
    <section 
      className="section about-section"
      style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: '0 10%',
        position: 'relative'
      }}
    >
      <div ref={titleRef} style={{ marginBottom: '36px' }}>
        <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '24px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <User size={22} style={{ color: '#ffffff' }} /> ABOUT ME
        </h2>
        <p style={{ fontSize: '12px', color: '#52525b', marginTop: '4px', letterSpacing: '0.5px' }}>
          Profile & Philosophy
        </p>
      </div>

      <div 
        ref={contentRef}
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.2fr 1.8fr', 
          gap: '32px', 
          marginTop: '24px' 
        }}
      >
        {/* Profile Card */}
        <div style={cardStyle} className="transition-colors duration-300 hover:border-[#3f3f46]">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#27272a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <User size={20} className="text-white" />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '16px', fontWeight: 700, color: '#ffffff' }}>CREATOR PROFILE</h3>
              <p style={{ fontSize: '11px', color: '#71717a' }}>Interactive Developer & Artist</p>
            </div>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '13px', color: '#a1a1aa', marginTop: '8px' }}>
            <p style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#52525b' }}>Name</span>
              <span>Ji Hyeonseo (지현서)</span>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ color: '#52525b' }}>Affiliation</span>
              <span>한림대학교 디지털인문예술전공</span>
            </p>
            <p style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ color: '#52525b' }}>Contact</span>
              <a href="mailto:jhsscarlet@naver.com" style={{ color: '#ffffff', textDecoration: 'underline', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Mail size={12} /> jhsscarlet@naver.com
              </a>
            </p>
          </div>
        </div>

        {/* Philosophy Card */}
        <div style={cardStyle} className="transition-colors duration-300 hover:border-[#3f3f46]">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: '#27272a', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
              <Brain size={20} className="text-white" />
            </div>
            <div>
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '16px', fontWeight: 700, color: '#ffffff' }}>CREATIVE PHILOSOPHY</h3>
              <p style={{ fontSize: '11px', color: '#71717a' }}>Connecting Technology with Sensibility</p>
            </div>
          </div>

          <p style={{ fontSize: '13px', lineHeight: '1.7', color: '#a1a1aa', wordBreak: 'keep-all', marginTop: '8px' }}>
            이미지와 움직임, 소리를 하나의 언어로 연결합니다. 미술, 영상, 음악의 경계를 넘나들며 디지털 매체를 통해 새로운 표현과 경험을 만들어가는 디자이너를 꿈꿉니다.
          </p>
        </div>
      </div>
    </section>
  );
}
