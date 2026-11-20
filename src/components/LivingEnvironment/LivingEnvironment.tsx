import React, { useRef, useEffect, useState } from 'react';
import styles from './LivingEnvironment.module.css';

interface AmbientParticle {
  x: number;
  y: number;
  size: number;
  color: string;
  glowColor: string;
  type: 'spore' | 'xp' | 'diamond' | 'dust';
  speedY: number;
  swaySpeed: number;
  swayDistance: number;
  alpha: number;
  pulsePhase: number;
  seed: number;
}

export const LivingEnvironment: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [, setMousePos] = useState({ x: 0, y: 0 });
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const particlesRef = useRef<AmbientParticle[]>([]);

  // 1. Mouse Tracking for Ambient Parallax Interaction
  useEffect(() => {
    let animId: number;

    const handleMouseMove = (e: MouseEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseTargetRef.current = { x: normX, y: normY };
    };

    const updateMouse = () => {
      setMousePos((prev) => {
        const dx = mouseTargetRef.current.x - prev.x;
        const dy = mouseTargetRef.current.y - prev.y;
        if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return prev;
        return {
          x: prev.x + dx * 0.06,
          y: prev.y + dy * 0.06,
        };
      });
      animId = requestAnimationFrame(updateMouse);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    animId = requestAnimationFrame(updateMouse);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animId);
    };
  }, []);

  // 2. Full-Page Ambient Moving Minecraft Spores, XP Motes & Dust Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Generate 72 noticeable floating Minecraft pixel motes
    const particleTypes: Array<{
      type: AmbientParticle['type'];
      color: string;
      glow: string;
    }> = [
      { type: 'spore', color: '#78A94B', glow: 'rgba(120, 169, 75, 0.45)' },
      { type: 'spore', color: '#93CE5E', glow: 'rgba(147, 206, 94, 0.5)' },
      { type: 'xp', color: '#B6FF00', glow: 'rgba(182, 255, 0, 0.6)' },
      { type: 'xp', color: '#F5DA52', glow: 'rgba(245, 218, 82, 0.55)' },
      { type: 'diamond', color: '#4AEDD9', glow: 'rgba(74, 237, 217, 0.55)' },
      { type: 'dust', color: '#E8E5D9', glow: 'rgba(232, 229, 217, 0.4)' },
    ];

    const particles: AmbientParticle[] = [];
    for (let i = 0; i < 72; i++) {
      const template = particleTypes[Math.floor(Math.random() * particleTypes.length)];
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() > 0.65 ? 4.5 : Math.random() > 0.3 ? 3.5 : 2.5,
        color: template.color,
        glowColor: template.glow,
        type: template.type,
        speedY: 0.22 + Math.random() * 0.48,
        swaySpeed: 0.01 + Math.random() * 0.022,
        swayDistance: 16 + Math.random() * 32,
        alpha: 0.35 + Math.random() * 0.45,
        pulsePhase: Math.random() * Math.PI * 2,
        seed: Math.random() * 100,
      });
    }
    particlesRef.current = particles;

    let frame = 0;
    let animFrame: number;

    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      frame++;
      ctx.clearRect(0, 0, width, height);

      const mX = mouseTargetRef.current.x * 14;
      const mY = mouseTargetRef.current.y * 14;

      particlesRef.current.forEach((p) => {
        p.y -= p.speedY;
        if (p.y < -25) {
          p.y = height + 25;
          p.x = Math.random() * width;
        }

        const sway = Math.sin(frame * p.swaySpeed + p.seed) * p.swayDistance;
        const posX = p.x + sway + mX;
        const posY = p.y + mY;

        // Rhythmic pulsing for XP & Diamond particles
        let currentAlpha = p.alpha;
        if (p.type === 'xp' || p.type === 'diamond') {
          const pulse = (Math.sin(frame * 0.06 + p.pulsePhase) + 1) * 0.5;
          currentAlpha = 0.3 + pulse * 0.55;
        }

        // Draw pixel glow halo for notable particles
        if (p.size >= 3.5) {
          ctx.fillStyle = p.glowColor;
          ctx.globalAlpha = currentAlpha * 0.45;
          ctx.fillRect(Math.round(posX - 1.5), Math.round(posY - 1.5), p.size + 3, p.size + 3);
        }

        // Crisp square pixel core
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.min(1, currentAlpha);
        ctx.fillRect(Math.round(posX), Math.round(posY), p.size, p.size);
      });

      ctx.globalAlpha = 1;
      animFrame = requestAnimationFrame(render);
    };

    animFrame = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animFrame);
    };
  }, []);

  // Configuration for 18 frequent Minecraft stepped voxel clouds across the whole page height
  const clouds = [
    {
      id: 'cloud-sky-1',
      top: '25px',
      duration: '32s',
      delay: '0s',
      bobDuration: '5.2s',
      bobDelay: '0s',
      opacity: 0.42,
      width: 290,
      height: 48,
    },
    {
      id: 'cloud-sky-2',
      top: '160px',
      duration: '42s',
      delay: '-18s',
      bobDuration: '6.5s',
      bobDelay: '1.2s',
      opacity: 0.38,
      width: 360,
      height: 56,
    },
    {
      id: 'cloud-sky-3',
      top: '320px',
      duration: '36s',
      delay: '-8s',
      bobDuration: '5.8s',
      bobDelay: '2.0s',
      opacity: 0.36,
      width: 280,
      height: 46,
    },
    {
      id: 'cloud-profile-4',
      top: '490px',
      duration: '45s',
      delay: '-25s',
      bobDuration: '6.2s',
      bobDelay: '0.6s',
      opacity: 0.39,
      width: 340,
      height: 54,
    },
    {
      id: 'cloud-profile-5',
      top: '660px',
      duration: '34s',
      delay: '-12s',
      bobDuration: '5.4s',
      bobDelay: '3.1s',
      opacity: 0.35,
      width: 300,
      height: 48,
    },
    {
      id: 'cloud-bridge-6',
      top: '840px',
      duration: '48s',
      delay: '-30s',
      bobDuration: '7.0s',
      bobDelay: '1.4s',
      opacity: 0.37,
      width: 390,
      height: 60,
    },
    {
      id: 'cloud-bridge-7',
      top: '1020px',
      duration: '38s',
      delay: '-16s',
      bobDuration: '5.6s',
      bobDelay: '2.4s',
      opacity: 0.36,
      width: 310,
      height: 50,
    },
    {
      id: 'cloud-projects-8',
      top: '1210px',
      duration: '44s',
      delay: '-28s',
      bobDuration: '6.4s',
      bobDelay: '0.9s',
      opacity: 0.40,
      width: 350,
      height: 54,
    },
    {
      id: 'cloud-projects-9',
      top: '1390px',
      duration: '35s',
      delay: '-7s',
      bobDuration: '5.3s',
      bobDelay: '2.7s',
      opacity: 0.35,
      width: 290,
      height: 46,
    },
    {
      id: 'cloud-timeline-10',
      top: '1570px',
      duration: '46s',
      delay: '-22s',
      bobDuration: '6.6s',
      bobDelay: '1.8s',
      opacity: 0.38,
      width: 380,
      height: 58,
    },
    {
      id: 'cloud-timeline-11',
      top: '1740px',
      duration: '33s',
      delay: '-14s',
      bobDuration: '5.5s',
      bobDelay: '0.4s',
      opacity: 0.36,
      width: 300,
      height: 48,
    },
    {
      id: 'cloud-inventory-12',
      top: '1940px',
      duration: '49s',
      delay: '-35s',
      bobDuration: '6.8s',
      bobDelay: '2.2s',
      opacity: 0.37,
      width: 360,
      height: 56,
    },
    {
      id: 'cloud-inventory-13',
      top: '2120px',
      duration: '37s',
      delay: '-19s',
      bobDuration: '5.7s',
      bobDelay: '1.1s',
      opacity: 0.35,
      width: 320,
      height: 50,
    },
    {
      id: 'cloud-curriculum-14',
      top: '2320px',
      duration: '43s',
      delay: '-26s',
      bobDuration: '6.3s',
      bobDelay: '2.9s',
      opacity: 0.39,
      width: 350,
      height: 54,
    },
    {
      id: 'cloud-curriculum-15',
      top: '2500px',
      duration: '36s',
      delay: '-10s',
      bobDuration: '5.4s',
      bobDelay: '0.7s',
      opacity: 0.34,
      width: 290,
      height: 46,
    },
    {
      id: 'cloud-portal-16',
      top: '2680px',
      duration: '47s',
      delay: '-31s',
      bobDuration: '6.7s',
      bobDelay: '1.5s',
      opacity: 0.38,
      width: 370,
      height: 58,
    },
    {
      id: 'cloud-portal-17',
      top: '2860px',
      duration: '38s',
      delay: '-15s',
      bobDuration: '5.9s',
      bobDelay: '2.3s',
      opacity: 0.40,
      width: 330,
      height: 52,
    },
    {
      id: 'cloud-portal-18',
      top: '2980px',
      duration: '44s',
      delay: '-24s',
      bobDuration: '6.1s',
      bobDelay: '0.3s',
      opacity: 0.36,
      width: 310,
      height: 50,
    },
    {
      id: 'cloud-bottom-19',
      top: '3160px',
      duration: '39s',
      delay: '-12s',
      bobDuration: '5.8s',
      bobDelay: '1.8s',
      opacity: 0.38,
      width: 340,
      height: 54,
    },
    {
      id: 'cloud-bottom-20',
      top: '3340px',
      duration: '46s',
      delay: '-28s',
      bobDuration: '6.5s',
      bobDelay: '0.5s',
      opacity: 0.35,
      width: 300,
      height: 48,
    },
    {
      id: 'cloud-bottom-21',
      top: '3520px',
      duration: '34s',
      delay: '-8s',
      bobDuration: '5.4s',
      bobDelay: '2.2s',
      opacity: 0.37,
      width: 380,
      height: 58,
    },
    {
      id: 'cloud-bottom-22',
      top: '3700px',
      duration: '48s',
      delay: '-34s',
      bobDuration: '6.9s',
      bobDelay: '1.1s',
      opacity: 0.39,
      width: 320,
      height: 50,
    },
    {
      id: 'cloud-bottom-23',
      top: '3880px',
      duration: '36s',
      delay: '-19s',
      bobDuration: '5.6s',
      bobDelay: '2.6s',
      opacity: 0.36,
      width: 360,
      height: 56,
    },
    {
      id: 'cloud-bottom-24',
      top: '4060px',
      duration: '43s',
      delay: '-25s',
      bobDuration: '6.3s',
      bobDelay: '0.8s',
      opacity: 0.38,
      width: 290,
      height: 46,
    },
    {
      id: 'cloud-bottom-25',
      top: '4240px',
      duration: '37s',
      delay: '-14s',
      bobDuration: '5.7s',
      bobDelay: '2.0s',
      opacity: 0.35,
      width: 340,
      height: 54,
    },
    {
      id: 'cloud-bottom-26',
      top: '4420px',
      duration: '45s',
      delay: '-30s',
      bobDuration: '6.6s',
      bobDelay: '1.4s',
      opacity: 0.39,
      width: 370,
      height: 58,
    },
    {
      id: 'cloud-bottom-27',
      top: '4600px',
      duration: '35s',
      delay: '-9s',
      bobDuration: '5.3s',
      bobDelay: '2.7s',
      opacity: 0.36,
      width: 310,
      height: 50,
    },
    {
      id: 'cloud-bottom-28',
      top: '4780px',
      duration: '44s',
      delay: '-22s',
      bobDuration: '6.2s',
      bobDelay: '0.4s',
      opacity: 0.38,
      width: 330,
      height: 52,
    },
  ];

  return (
    <div className={styles.environmentWrapper} aria-hidden="true">
      {/* 1. Light-Colored Minecraft Voxel Grid Pattern */}
      <div className={styles.lightGridLayer} />

      {/* 2. Full-Page Ambient Moving Spores & Glowing XP Canvas */}
      <canvas ref={canvasRef} className={styles.ambientCanvas} />

      {/* 2. Full-Page Drifting & Floating Minecraft Pixel Clouds (Frequent & Continuous) */}
      <div className={styles.cloudsLayer}>
        {clouds.map((c) => (
          <div
            key={c.id}
            className={styles.cloudItem}
            style={{
              top: c.top,
              animationDuration: c.duration,
              animationDelay: c.delay,
              opacity: c.opacity,
            }}
          >
            <div
              className={styles.cloudFloater}
              style={{
                ['--bob-duration' as string]: c.bobDuration,
                ['--bob-delay' as string]: c.bobDelay,
              }}
            >
              <svg
                className={styles.cloudSvg}
                width={c.width}
                height={c.height}
                viewBox={`0 0 ${c.width} ${c.height}`}
                fill="none"
              >
                {/* Upper Stepped Highlights */}
                <rect
                  x={c.width * 0.16}
                  y={0}
                  width={c.width * 0.68}
                  height={c.height * 0.45}
                  fill="#FFFFFF"
                />
                <rect
                  x={c.width * 0.35}
                  y={0}
                  width={c.width * 0.32}
                  height={c.height * 0.28}
                  fill="#FFFFFF"
                />
                {/* Main Middle Cloud Slab (Quartz Cream) */}
                <rect
                  x={0}
                  y={c.height * 0.22}
                  width={c.width}
                  height={c.height * 0.52}
                  fill="#E8E5D9"
                />
                {/* Volumetric Shaded Underbelly (Minecraft Cloud Thickness) */}
                <rect
                  x={0}
                  y={c.height * 0.65}
                  width={c.width}
                  height={c.height * 0.35}
                  fill="#999B92"
                />
                <rect
                  x={c.width * 0.15}
                  y={c.height * 0.78}
                  width={c.width * 0.7}
                  height={c.height * 0.22}
                  fill="#6E7368"
                />
                {/* Stepped Pixel Border Fringe */}
                <rect
                  x={c.width * 0.32}
                  y={c.height * 0.9}
                  width={c.width * 0.38}
                  height={c.height * 0.1}
                  fill="#4D5248"
                />
              </svg>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
