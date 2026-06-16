import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Play, Pause, Video, Volume2 } from 'lucide-react';

interface Section4VideoWorksProps {
  active: boolean;
}

export default function Section4VideoWorks({ active }: Section4VideoWorksProps) {
  const titleRef = useRef<HTMLDivElement>(null);
  const videoFrameRef = useRef<HTMLDivElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(30);

  useEffect(() => {
    if (active) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, x: 20 },
        { opacity: 1, x: 0, duration: 0.9, ease: 'power2.out', overwrite: 'auto' }
      );
      gsap.fromTo(
        videoFrameRef.current,
        { scaleX: 0.9, scaleY: 0.9, opacity: 0, y: 0 },
        {
          scaleX: 1,
          scaleY: 1,
          opacity: 1,
          y: 0,
          duration: 1.3,
          ease: 'power4.out',
          delay: 0.1,
          overwrite: 'auto'
        }
      );
      gsap.fromTo(
        infoRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.3, overwrite: 'auto' }
      );
    } else {
      setIsPlaying(false);
      gsap.to([titleRef.current, videoFrameRef.current, infoRef.current], {
        opacity: 0,
        y: 20,
        duration: 0.5,
        overwrite: 'auto'
      });
    }
  }, [active]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => (prev >= 100 ? 0 : prev + 1));
      }, 300);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  return (
    <section 
      className="section video-section animate-trail-element"
      id="sectionVideo"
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
          <Video size={22} style={{ color: '#ffffff' }} /> VIDEO WORKS
        </h2>
        <p style={{ fontSize: '12px', color: '#52525b', marginTop: '4px', letterSpacing: '0.5px' }}>
          Cinematography & Motion (Frame Expansion)
        </p>
      </div>

      {/* 가로 배열 와이드 레이아웃 */}
      <div 
        className="video-layout" 
        style={{ 
          display: 'grid', 
          gridTemplateColumns: '1fr 1fr', 
          gap: '32px', 
          alignItems: 'stretch', 
          marginTop: '24px' 
        }}
      >
        {/* 플레이어 */}
        <div 
          ref={videoFrameRef}
          className="video-frame-container"
          style={{
            width: '100%',
            height: '280px',
            background: '#18181b',
            border: '1px solid #27272a',
            borderRadius: '12px',
            position: 'relative',
            overflow: 'hidden',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <button 
            onClick={togglePlay}
            style={{
              width: '52px',
              height: '52px',
              borderRadius: '50%',
              border: '1px solid #3f3f46',
              background: 'rgba(24, 24, 27, 0.8)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              cursor: 'pointer',
              zIndex: 10,
              transition: 'all 0.3s ease',
              outline: 'none',
            }}
            className="play-btn hover:scale-105 hover:bg-white hover:border-white hover:text-black text-white"
          >
            {isPlaying ? (
              <Pause size={20} fill="currentColor" stroke="none" />
            ) : (
              <Play size={20} fill="currentColor" stroke="none" style={{ marginLeft: '2px' }} />
            )}
          </button>

          {/* 비디오 타임라인바 (모노 화이트) */}
          <div 
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              padding: '20px',
              background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0) 100%)',
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              zIndex: 5
            }}
          >
            <div style={{ height: '2px', background: 'rgba(255,255,255,0.15)', width: '100%', borderRadius: '1px', position: 'relative' }}>
              <div 
                style={{ 
                  height: '100%', 
                  background: '#ffffff', 
                  width: `${progress}%`, 
                  borderRadius: '1px', 
                  transition: 'width 0.1s linear' 
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '9px', color: '#71717a' }}>
              <span>00:{progress < 10 ? `0${Math.floor(progress / 10)}` : Math.floor(progress / 2)}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <Volume2 size={12} />
                <span>1080P</span>
              </div>
            </div>
          </div>
        </div>

        {/* 정보 박스 */}
        <div 
          ref={infoRef}
          className="video-info-box"
          style={{
            background: '#18181b',
            border: '1px solid #27272a',
            borderRadius: '12px',
            padding: '32px',
            height: '280px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center'
          }}
        >
          <h3 style={{ fontSize: '16px', color: '#ffffff', fontWeight: 600, marginBottom: '10px' }}>
            추후 공모전 영상 업로드 예정
          </h3>
          <p style={{ fontSize: '13px', color: '#71717a', lineHeight: 1.6, wordBreak: 'keep-all' }}>
            현재 준비 중인 새로운 공모전 영상 및 모션 그래픽 작품이 순차적으로 이곳에 공개될 예정입니다.
          </p>
        </div>
      </div>
    </section>
  );
}
