import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Disc, Music, Play, Pause, SkipForward, SkipBack } from 'lucide-react';

interface Section5MusicWorksProps {
  active: boolean;
}

export default function Section5MusicWorks({ active }: Section5MusicWorksProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);
  const waveformRef = useRef<HTMLDivElement>(null);
  const synthKnobsRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [cutoff, setCutoff] = useState(70);
  const [resonance, setResonance] = useState(45);

  useEffect(() => {
    if (active) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        playerRef.current,
        { x: -100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: 'power4.out', delay: 0.1, overwrite: 'auto' }
      );

      const waveBars = waveformRef.current ? waveformRef.current.children : [];
      gsap.fromTo(
        waveBars,
        { scaleY: 0.1, opacity: 0 },
        {
          scaleY: 1,
          opacity: 1,
          duration: 0.8,
          stagger: 0.02,
          ease: 'power3.out',
          delay: 0.3,
          overwrite: 'auto'
        }
      );

      const knobs = synthKnobsRef.current ? synthKnobsRef.current.children : [];
      gsap.fromTo(
        knobs,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.4,
          overwrite: 'auto'
        }
      );
    } else {
      setIsPlaying(false);
      gsap.to([titleRef.current, playerRef.current], {
        opacity: 0,
        y: 20,
        duration: 0.5,
        overwrite: 'auto'
      });
    }
  }, [active]);

  const btnMiniStyle: React.CSSProperties = {
    background: 'transparent',
    border: 'none',
    color: '#52525b',
    cursor: 'pointer',
    outline: 'none',
  };

  const knobContainerStyle: React.CSSProperties = {
    background: '#18181b',
    border: '1px solid #27272a',
    borderRadius: '12px',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px'
  };

  const knobLabelStyle: React.CSSProperties = {
    fontSize: '9px',
    color: '#71717a',
    fontWeight: 700,
    letterSpacing: '1px'
  };

  const knobValueStyle: React.CSSProperties = {
    fontSize: '11px',
    color: '#a1a1aa',
    fontWeight: 600
  };

  const sliderStyle: React.CSSProperties = {
    width: '90%',
    accentColor: '#ffffff',
    cursor: 'pointer'
  };

  return (
    <section 
      className="section music-section animate-trail-element"
      id="sectionAudio"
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
      <div ref={titleRef} style={{ marginBottom: '36px' }}>
        <h2 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '24px', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.5px', display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Music size={22} style={{ color: '#ffffff' }} /> AUDIO WORKS
        </h2>
        <p style={{ fontSize: '12px', color: '#52525b', marginTop: '4px', letterSpacing: '0.5px' }}>
          Sound Design & Interactive Synthesizer
        </p>
      </div>

      {/* 가로 배열 와이드 레이아웃 */}
      <div 
        className="music-layout" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '32px', 
          alignItems: 'stretch', 
          marginTop: '24px' 
        }}
      >
        {/* 오디오 플레이어 */}
        <div 
          ref={playerRef}
          id="musicPlayer"
          style={{
            background: '#18181b',
            border: '1px solid #27272a',
            borderRadius: '12px',
            padding: '32px',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '24px',
            position: 'relative',
            height: '280px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div 
              style={{ 
                width: '56px', 
                height: '56px', 
                borderRadius: '50%', 
                background: '#09090b', 
                border: '1px solid #27272a',
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center',
                animation: isPlaying ? 'spinVinyl 3s linear infinite' : 'none',
              }}
            >
              <Disc size={26} style={{ color: '#71717a' }} />
            </div>
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff', letterSpacing: '0.5px' }}>SYNTHETIC DUST</h3>
              <p style={{ fontSize: '11px', color: '#71717a', marginTop: '2px' }}>Ambient Electronic - Track 02</p>
            </div>
          </div>

          {/* 파형 시각화 (모노톤) */}
          <div 
            ref={waveformRef}
            style={{
              height: '48px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '4px',
              padding: '4px 0',
              overflow: 'hidden'
            }}
          >
            {Array.from({ length: 45 }).map((_, i) => {
              const defaultHeight = Math.max(15, Math.sin(i * 0.25) * 35 + 15);
              return (
                <div 
                  key={i}
                  className={`wave-bar ${isPlaying ? 'playing' : ''}`}
                  style={{
                    width: '4px',
                    height: `${defaultHeight}%`,
                    backgroundColor: isPlaying ? '#ffffff' : '#27272a',
                    borderRadius: '2px',
                    transition: 'background-color 0.3s ease',
                    animationDelay: `${i * 0.02}s`
                  }}
                />
              );
            })}
          </div>

          {/* 컨트롤 패널 */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '24px', margin: '0 auto' }}>
            <button style={btnMiniStyle} className="hover:text-white transition-colors duration-200">
              <SkipBack size={16} />
            </button>
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              style={{
                width: '44px',
                height: '44px',
                borderRadius: '50%',
                border: '1px solid #3f3f46',
                background: 'transparent',
                color: '#ffffff',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                cursor: 'pointer',
                outline: 'none',
                transition: 'all 0.3s'
              }}
              className="hover:bg-white hover:border-white hover:text-black"
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} fill="currentColor" style={{ marginLeft: '2px' }} />}
            </button>
            <button style={btnMiniStyle} className="hover:text-white transition-colors duration-200">
              <SkipForward size={16} />
            </button>
          </div>
        </div>

        {/* 신시사이저 필터 노브 (모노톤) */}
        <div 
          ref={synthKnobsRef}
          id="synthKnobs"
          style={{
            display: 'grid',
            gridTemplateRows: '1fr 1fr',
            gap: '16px',
            height: '280px'
          }}
        >
          <div style={knobContainerStyle} className="transition-colors duration-300 hover:border-[#3f3f46]">
            <span style={knobLabelStyle}>CUTOFF</span>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={cutoff}
              onChange={(e) => setCutoff(Number(e.target.value))}
              style={sliderStyle} 
            />
            <span style={knobValueStyle}>{cutoff * 50} Hz</span>
          </div>
          <div style={knobContainerStyle} className="transition-colors duration-300 hover:border-[#3f3f46]">
            <span style={knobLabelStyle}>RESONANCE</span>
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={resonance}
              onChange={(e) => setResonance(Number(e.target.value))}
              style={sliderStyle} 
            />
            <span style={knobValueStyle}>{resonance}%</span>
          </div>
        </div>
      </div>

      <div 
        style={{ 
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', 
          justifyContent: 'center', 
          zIndex: 1
        }}
      >
        <span 
          style={{ 
            fontSize: '11px', 
            color: '#52525b', 
            letterSpacing: '1.5px',
            borderBottom: '1px solid #1f1f23',
            paddingBottom: '6px'
          }}
        >
          * 추후 음악 작품 업로드 예정
        </span>
      </div>

      <style>{`
        @keyframes spinVinyl {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes pulseWave {
          0%, 100% { transform: scaleY(0.7); }
          50% { transform: scaleY(1.4); }
        }
        .wave-bar.playing {
          animation: pulseWave 0.7s ease-in-out infinite alternate;
        }
      `}</style>
    </section>
  );
}
