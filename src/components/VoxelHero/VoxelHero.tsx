import React, { useRef, useEffect, useState, useCallback } from 'react';
import styles from './VoxelHero.module.css';
import { soundEngine } from '../../utils/sound';

interface VoxelHeroProps {
  onTimeChange?: (isNight: boolean) => void;
}

export const VoxelHero: React.FC<VoxelHeroProps> = ({ onTimeChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isNight, setIsNight] = useState(false);

  // Parallax & animation states
  const mouseRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const timeRef = useRef(0); // 0 = day, 1 = night
  const targetTimeRef = useRef(0);
  const cloudOffsetRef = useRef(0);
  const animFrameRef = useRef<number | null>(null);
  const starsRef = useRef<Array<{ x: number; y: number; size: number; alpha: number; twinkleSpeed: number }>>([]);
  const firefliesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; phase: number }>>([]);

  // Generate static stars and fireflies once
  useEffect(() => {
    const stars = [];
    for (let i = 0; i < 40; i++) {
      stars.push({
        x: Math.random(),
        y: Math.random() * 0.55,
        size: Math.random() > 0.75 ? 3 : 2,
        alpha: 0.35 + Math.random() * 0.65,
        twinkleSpeed: 0.03 + Math.random() * 0.04,
      });
    }
    starsRef.current = stars;

    const fireflies = [];
    for (let i = 0; i < 14; i++) {
      fireflies.push({
        x: 100 + Math.random() * 700,
        y: 110 + Math.random() * 90,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.1 - Math.random() * 0.2,
        phase: Math.random() * Math.PI * 2,
      });
    }
    firefliesRef.current = fireflies;
  }, []);

  const toggleDayNight = useCallback(() => {
    setIsNight((prev) => {
      const next = !prev;
      targetTimeRef.current = next ? 1 : 0;
      soundEngine.playDayNight(next);
      if (onTimeChange) {
        onTimeChange(next);
      }
      return next;
    });
  }, [onTimeChange]);

  // Handle Parallax
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      mouseRef.current.targetX = (relX - 0.5) * 2;
      mouseRef.current.targetY = (relY - 0.5) * 2;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        const relX = (touch.clientX - rect.left) / rect.width;
        const relY = (touch.clientY - rect.top) / rect.height;
        mouseRef.current.targetX = (relX - 0.5) * 1.5;
        mouseRef.current.targetY = (relY - 0.5) * 1.5;
      }
    };

    const handleMouseLeave = () => {
      mouseRef.current.targetX = 0;
      mouseRef.current.targetY = 0;
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('touchmove', handleTouchMove);
    };
  }, []);

  // Main Canvas Rendering Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let width = (canvas.width = container.clientWidth);
    let height = (canvas.height = container.clientHeight);

    const handleResize = () => {
      if (!container || !canvas) return;
      const rect = container.getBoundingClientRect();
      width = canvas.width = Math.round(rect.width);
      height = canvas.height = Math.round(rect.height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frame = 0;

    const render = () => {
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      frame++;
      cloudOffsetRef.current = (cloudOffsetRef.current + 0.16) % (width + 300);

      // Lerp mouse parallax
      mouseRef.current.x += (mouseRef.current.targetX - mouseRef.current.x) * 0.05;
      mouseRef.current.y += (mouseRef.current.targetY - mouseRef.current.y) * 0.05;

      // Lerp day/night
      timeRef.current += (targetTimeRef.current - timeRef.current) * 0.045;
      const t = timeRef.current; // 0 = day, 1 = night

      const pX = mouseRef.current.x;
      const pY = mouseRef.current.y;

      ctx.clearRect(0, 0, width, height);

      // -------------------------------------------------------------
      // 1. ATMOSPHERIC SKY GRADIENT (Day <-> Night)
      // -------------------------------------------------------------
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      const topR = Math.round(52 + t * (9 - 52));
      const topG = Math.round(105 + t * (12 - 105));
      const topB = Math.round(148 + t * (24 - 148));

      const midR = Math.round(105 + t * (16 - 105));
      const midG = Math.round(160 + t * (24 - 160));
      const midB = Math.round(195 + t * (42 - 195));

      const botR = Math.round(162 + t * (26 - 162));
      const botG = Math.round(204 + t * (34 - 204));
      const botB = Math.round(224 + t * (54 - 224));

      skyGrad.addColorStop(0, `rgb(${topR}, ${topG}, ${topB})`);
      skyGrad.addColorStop(0.65, `rgb(${midR}, ${midG}, ${midB})`);
      skyGrad.addColorStop(1, `rgb(${botR}, ${botG}, ${botB})`);

      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // -------------------------------------------------------------
      // 2. PIXEL STARS (Twinkle in at night)
      // -------------------------------------------------------------
      if (t > 0.05) {
        ctx.save();
        starsRef.current.forEach((star) => {
          const starAlpha = t * (star.alpha + Math.sin(frame * star.twinkleSpeed) * 0.25);
          if (starAlpha > 0) {
            ctx.fillStyle = `rgba(232, 229, 217, ${Math.max(0, Math.min(1, starAlpha))})`;
            const sx = star.x * width + pX * 4;
            const sy = star.y * height + pY * 2;
            ctx.fillRect(Math.round(sx), Math.round(sy), star.size, star.size);
          }
        });
        ctx.restore();
      }

      // -------------------------------------------------------------
      // 3. CELESTIAL SUN & MOON (Integrated & Smooth)
      // -------------------------------------------------------------
      const celestialScale = Math.min(width / 900, 1);
      const sunSize = 36 * Math.max(0.75, celestialScale);
      const sunX = width * 0.8 + pX * 6;
      const sunY = height * (0.28 + t * 0.85) + pY * 4;
      const moonX = width * 0.8 + pX * 6;
      const moonY = height * (1.12 - t * 0.84) + pY * 4;

      // Sun (Day)
      if (t < 0.95) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, 1 - t * 1.25);
        ctx.fillStyle = 'rgba(255, 240, 140, 0.22)';
        ctx.fillRect(sunX - sunSize * 0.5, sunY - sunSize * 0.5, sunSize * 2, sunSize * 2);
        ctx.fillStyle = '#FFE573';
        ctx.fillRect(sunX - sunSize * 0.15, sunY - sunSize * 0.15, sunSize * 1.3, sunSize * 1.3);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(sunX, sunY, sunSize, sunSize);
        ctx.restore();
      }

      // Moon (Night)
      if (t > 0.05) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, (t - 0.05) * 1.15);
        ctx.fillStyle = 'rgba(232, 229, 217, 0.14)';
        ctx.fillRect(moonX - sunSize * 0.4, moonY - sunSize * 0.4, sunSize * 1.8, sunSize * 1.8);
        ctx.fillStyle = '#E8E5D9';
        ctx.fillRect(moonX, moonY, sunSize, sunSize);
        // Craters
        ctx.fillStyle = '#B8B5A8';
        ctx.fillRect(moonX + sunSize * 0.18, moonY + sunSize * 0.2, sunSize * 0.28, sunSize * 0.28);
        ctx.fillRect(moonX + sunSize * 0.55, moonY + sunSize * 0.5, sunSize * 0.22, sunSize * 0.22);
        ctx.fillRect(moonX + sunSize * 0.25, moonY + sunSize * 0.65, sunSize * 0.18, sunSize * 0.18);
        ctx.restore();
      }

      // -------------------------------------------------------------
      // 4. MULTI-LAYERED VOXEL CLOUDS (Natural Looping & Depths)
      // -------------------------------------------------------------
      ctx.save();
      const cloudFarColor = t > 0.5 ? 'rgba(45, 58, 80, 0.28)' : 'rgba(255, 255, 255, 0.45)';
      const cloudNearColor = t > 0.5 ? 'rgba(68, 85, 115, 0.38)' : 'rgba(255, 255, 255, 0.72)';
      const cloudUnderColor = t > 0.5 ? 'rgba(30, 40, 58, 0.45)' : 'rgba(195, 205, 215, 0.55)';

      const cloudLayers = [
        { offset: 20, y: height * 0.08, w: 110, h: 14, speed: 0.7, color: cloudFarColor },
        { offset: 280, y: height * 0.16, w: 160, h: 18, speed: 1.0, color: cloudNearColor },
        { offset: 560, y: height * 0.11, w: 130, h: 15, speed: 0.85, color: cloudFarColor },
        { offset: 840, y: height * 0.22, w: 180, h: 22, speed: 1.25, color: cloudNearColor },
      ];

      cloudLayers.forEach((c) => {
        const wrapW = width + 340;
        const cx = ((cloudOffsetRef.current * c.speed + c.offset) % wrapW) - 170 + pX * (5 * c.speed);
        const cy = c.y + pY * (2 * c.speed);
        const cw = c.w * celestialScale;
        const ch = c.h * celestialScale;

        // Cloud base
        ctx.fillStyle = c.color;
        ctx.fillRect(cx, cy, cw, ch);
        // Stepped upper tiers
        ctx.fillRect(cx + cw * 0.2, cy - ch * 0.45, cw * 0.6, ch * 0.45);
        ctx.fillRect(cx + cw * 0.4, cy - ch * 0.8, cw * 0.3, ch * 0.35);

        // Shaded underbelly (Minecraft cloud thickness)
        ctx.fillStyle = cloudUnderColor;
        ctx.fillRect(cx, cy + ch - 3, cw, 3);
        ctx.fillRect(cx + cw * 0.15, cy + ch, cw * 0.7, 2);
      });
      ctx.restore();

      // -------------------------------------------------------------
      // 5. DISTANT STEPPED MOUNTAIN RIDGES (Atmospheric Depth)
      // -------------------------------------------------------------
      ctx.save();
      const mtnPlxX = pX * 6;
      const mtnPlxY = pY * 2;

      // Tier 1: Far mountains
      const farMtnR = Math.round(102 + t * (20 - 102));
      const farMtnG = Math.round(124 + t * (28 - 124));
      const farMtnB = Math.round(142 + t * (42 - 142));
      ctx.fillStyle = `rgb(${farMtnR}, ${farMtnG}, ${farMtnB})`;

      const farBaseY = height * 0.66 + mtnPlxY;
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, farBaseY - 30);
      const farSteps = [
        { x: width * 0.14, y: farBaseY - 65 },
        { x: width * 0.25, y: farBaseY - 45 },
        { x: width * 0.4, y: farBaseY - 90 },
        { x: width * 0.52, y: farBaseY - 55 },
        { x: width * 0.68, y: farBaseY - 105 },
        { x: width * 0.82, y: farBaseY - 60 },
        { x: width, y: farBaseY - 45 },
      ];
      for (let i = 0; i < farSteps.length; i++) {
        const curr = farSteps[i];
        ctx.lineTo(curr.x + mtnPlxX, curr.y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Snow peaks on far mountains
      ctx.fillStyle = `rgba(230, 238, 246, ${0.75 - t * 0.35})`;
      [farSteps[2], farSteps[4]].forEach((pk) => {
        const px = pk.x + mtnPlxX;
        ctx.fillRect(px - 14, pk.y, 28, 8);
        ctx.fillRect(px - 8, pk.y + 8, 16, 6);
      });
      ctx.restore();

      // -------------------------------------------------------------
      // 6. MIDGROUND VOXEL HILLS & ANIMATED RIPPLE RIVER
      // -------------------------------------------------------------
      ctx.save();
      const midPlxX = pX * 12;
      const midPlxY = pY * 4;

      const hillR = Math.round(84 + t * (20 - 84));
      const hillG = Math.round(128 + t * (34 - 128));
      const hillB = Math.round(52 + t * (22 - 52));
      ctx.fillStyle = `rgb(${hillR}, ${hillG}, ${hillB})`;

      // Stepped midground terraces
      ctx.beginPath();
      ctx.moveTo(0, height);
      ctx.lineTo(0, height * 0.64 + midPlxY);
      ctx.lineTo(width * 0.3 + midPlxX, height * 0.64 + midPlxY);
      ctx.lineTo(width * 0.3 + midPlxX, height * 0.68 + midPlxY);
      ctx.lineTo(width * 0.5 + midPlxX, height * 0.68 + midPlxY);
      ctx.lineTo(width * 0.5 + midPlxX, height * 0.72 + midPlxY);
      ctx.lineTo(width * 0.78 + midPlxX, height * 0.72 + midPlxY);
      ctx.lineTo(width * 0.78 + midPlxX, height * 0.67 + midPlxY);
      ctx.lineTo(width, height * 0.67 + midPlxY);
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fill();

      // Winding River Canal
      const waterR = Math.round(48 + t * (16 - 48));
      const waterG = Math.round(102 + t * (34 - 102));
      const waterB = Math.round(198 + t * (90 - 198));
      ctx.fillStyle = `rgb(${waterR}, ${waterG}, ${waterB})`;

      const riverX = width * 0.52 + midPlxX;
      const riverY = height * 0.71 + midPlxY;
      const riverW = width * 0.18;
      ctx.fillRect(riverX, riverY, riverW, 14);

      // Animated Water Pixel Ripples (Minecraft water cycle)
      const rippleTime = frame * 0.06;
      for (let r = 0; r < 4; r++) {
        const rx = riverX + 8 + ((r * 28 + frame * 0.4) % (riverW - 20));
        const ry = riverY + 3 + (r % 2) * 5;
        const rAlpha = (0.35 + Math.sin(rippleTime + r) * 0.25) * (1 - t * 0.3);

        ctx.fillStyle = `rgba(180, 225, 255, ${Math.max(0, rAlpha)})`;
        ctx.fillRect(rx, ry, 12, 2);
        ctx.fillStyle = `rgba(235, 248, 255, ${Math.max(0, rAlpha * 0.8)})`;
        ctx.fillRect(rx + 2, ry, 5, 1);
      }
      ctx.restore();

      // -------------------------------------------------------------
      // 7. FOREGROUND VOXEL CLIFF (Volumetric Blocks & Strata)
      // -------------------------------------------------------------
      ctx.save();
      const fgPlxX = pX * 18;
      const fgPlxY = pY * 6;
      const fgBaseY = height * 0.65 + fgPlxY;

      // Color palette for volumetric blocks
      const grassTop = t > 0.5 ? '#364D24' : '#8FC753';
      const grassSide = t > 0.5 ? '#263819' : '#70A03C';
      const grassDark = t > 0.5 ? '#1B2612' : '#527A2A';

      const dirtSide = t > 0.5 ? '#32251A' : '#725C47';
      const dirtDark = t > 0.5 ? '#221912' : '#544232';

      const stoneSide = t > 0.5 ? '#2C3029' : '#60645C';
      const stoneDark = t > 0.5 ? '#1E211C' : '#454842';

      // 1. Bedrock substrate base
      ctx.fillStyle = stoneSide;
      ctx.fillRect(0, fgBaseY + 30, width, height - (fgBaseY + 30));
      ctx.fillStyle = stoneDark;
      for (let bx = 0; bx < width; bx += 28) {
        ctx.fillRect(bx + fgPlxX * 0.5, fgBaseY + 36, 14, 4);
      }

      // 2. Stepped bluff contours: [startX, width, topY]
      const bluffSteps = [
        { x: -30, w: width * 0.4 + fgPlxX, y: fgBaseY - 26 },
        { x: width * 0.36 + fgPlxX, w: width * 0.2 + fgPlxX, y: fgBaseY - 8 },
        { x: width * 0.54 + fgPlxX, w: width * 0.22 + fgPlxX, y: fgBaseY + 4 },
        { x: width * 0.74 + fgPlxX, w: width * 0.3 + 40, y: fgBaseY - 16 },
      ];

      // Draw Dirt Strata
      bluffSteps.forEach((step) => {
        const dirtY = step.y + 12;
        const dirtH = fgBaseY + 32 - dirtY;
        ctx.fillStyle = dirtSide;
        ctx.fillRect(step.x, dirtY, step.w, dirtH);

        // Dark loam speckles
        ctx.fillStyle = dirtDark;
        const cols = Math.ceil(step.w / 18);
        for (let c = 0; c < cols; c++) {
          const px = step.x + c * 18;
          ctx.fillRect(px + 4, dirtY + 6, 4, 4);
          ctx.fillRect(px + 10, dirtY + 16, 4, 4);
        }
      });

      // Draw Top Grass Layer
      bluffSteps.forEach((step) => {
        // Top surface
        ctx.fillStyle = grassTop;
        ctx.fillRect(step.x, step.y, step.w, 4);

        // Front edge
        ctx.fillStyle = grassSide;
        ctx.fillRect(step.x, step.y + 4, step.w, 8);

        // Grass fringe drops
        ctx.fillStyle = grassDark;
        const fringeCols = Math.ceil(step.w / 12);
        for (let fc = 0; fc < fringeCols; fc++) {
          const fx = step.x + fc * 12;
          const dropHeight = (fc % 3 === 0) ? 6 : (fc % 2 === 0) ? 4 : 2;
          ctx.fillRect(fx + 2, step.y + 12, 6, dropHeight);
        }
      });

      // -------------------------------------------------------------
      // 8. REALISTIC VOXEL TREES (Volumetric Foliage & Trunk)
      // -------------------------------------------------------------
      const treePlxX = pX * 16;
      const treePlxY = pY * 5;

      // Tree 1: Primary Oak on left bluff
      const t1X = width * 0.18 + treePlxX;
      const t1Y = fgBaseY - 26 + treePlxY;
      const trunkW = Math.max(10, Math.round(14 * celestialScale));
      const trunkH = Math.max(36, Math.round(50 * celestialScale));

      // Trunk
      ctx.fillStyle = t > 0.5 ? '#24180E' : '#4A331E';
      ctx.fillRect(t1X, t1Y - trunkH, trunkW, trunkH);
      ctx.fillStyle = t > 0.5 ? '#362416' : '#63452B';
      ctx.fillRect(t1X, t1Y - trunkH, 3, trunkH);

      // Cubic Foliage Canopy Layers
      const canopyY = t1Y - trunkH - 6;
      const cW = Math.max(46, Math.round(66 * celestialScale));
      const cH = Math.max(34, Math.round(48 * celestialScale));

      const leafDark = t > 0.5 ? '#0E1A0E' : '#233E17';
      const leafMid = t > 0.5 ? '#182C18' : '#385E25';
      const leafTop = t > 0.5 ? '#244024' : '#548738';
      const leafHigh = t > 0.5 ? '#305230' : '#6CA846';

      // Tier 1 (bottom canopy)
      ctx.fillStyle = leafDark;
      ctx.fillRect(t1X - cW * 0.45, canopyY - cH * 0.35, cW, cH * 0.48);

      // Tier 2 (mid canopy)
      ctx.fillStyle = leafMid;
      ctx.fillRect(t1X - cW * 0.4, canopyY - cH * 0.75, cW * 0.9, cH * 0.48);

      // Tier 3 (top canopy)
      ctx.fillStyle = leafTop;
      ctx.fillRect(t1X - cW * 0.28, canopyY - cH * 1.1, cW * 0.65, cH * 0.42);

      // Highlight cubes on canopy top
      ctx.fillStyle = leafHigh;
      ctx.fillRect(t1X - cW * 0.18, canopyY - cH * 1.1, cW * 0.35, 4);

      // Tree 2: Secondary Oak on right slope
      const t2X = width * 0.84 + treePlxX;
      const t2Y = fgBaseY - 16 + treePlxY;
      const t2W = cW * 0.75;
      const t2H = cH * 0.75;
      const t2TrunkH = Math.max(26, Math.round(36 * celestialScale));

      ctx.fillStyle = t > 0.5 ? '#24180E' : '#4A331E';
      ctx.fillRect(t2X, t2Y - t2TrunkH, 9, t2TrunkH);

      ctx.fillStyle = leafMid;
      ctx.fillRect(t2X - t2W * 0.45, t2Y - t2TrunkH - t2H * 0.5, t2W, t2H * 0.55);
      ctx.fillStyle = leafTop;
      ctx.fillRect(t2X - t2W * 0.3, t2Y - t2TrunkH - t2H * 0.95, t2W * 0.7, t2H * 0.48);

      // -------------------------------------------------------------
      // 9. SUBTLE EXPLORER CHARACTER & LANTERN
      // -------------------------------------------------------------
      const expPlxX = pX * 20;
      const expPlxY = pY * 6;
      const expX = width * 0.33 + expPlxX;
      const expY = fgBaseY - 26 + expPlxY;
      const s = Math.max(1.8, 2.3 * celestialScale);

      // Torso
      ctx.fillStyle = '#263B26';
      ctx.fillRect(expX, expY - 10 * s, 6 * s, 7 * s);
      // Belt
      ctx.fillStyle = '#4A3522';
      ctx.fillRect(expX, expY - 5 * s, 6 * s, 1.5 * s);
      // Head
      ctx.fillStyle = '#D9A477';
      ctx.fillRect(expX + 0.5 * s, expY - 17 * s, 5 * s, 5 * s);
      // Hair/Cap
      ctx.fillStyle = '#32302D';
      ctx.fillRect(expX, expY - 18 * s, 6 * s, 2.5 * s);
      ctx.fillRect(expX, expY - 17 * s, 1.5 * s, 3.5 * s);
      // Eye pixel
      ctx.fillStyle = '#1A1815';
      ctx.fillRect(expX + 4 * s, expY - 15 * s, 1 * s, 1.2 * s);
      // Legs dangling
      ctx.fillStyle = '#181E28';
      ctx.fillRect(expX + 1.5 * s, expY - 3 * s, 4.5 * s, 3.5 * s);
      ctx.fillStyle = '#3D2F22';
      ctx.fillRect(expX + 4.5 * s, expY + 0.5 * s, 2.5 * s, 3 * s);

      // Lantern placed beside explorer
      const lX = expX + 10 * s;
      const lY = expY - 5 * s;
      ctx.fillStyle = '#22201C';
      ctx.fillRect(lX, lY, 3.5 * s, 5 * s);

      // Lantern glow
      const lanternGlow = 0.8 + Math.sin(frame * 0.08) * 0.2;
      ctx.fillStyle = `rgba(255, 175, 45, ${lanternGlow})`;
      ctx.fillRect(lX + 0.8 * s, lY + 1 * s, 2 * s, 3 * s);

      // Night radial lantern bloom
      if (t > 0.15) {
        const bloomAlpha = Math.min(0.65, (t - 0.15) * 0.8) * lanternGlow;
        const bloom = ctx.createRadialGradient(
          lX + 1.8 * s,
          lY + 2.5 * s,
          2,
          lX + 1.8 * s,
          lY + 2.5 * s,
          36 * s
        );
        bloom.addColorStop(0, `rgba(255, 190, 80, ${bloomAlpha})`);
        bloom.addColorStop(0.5, `rgba(255, 130, 30, ${bloomAlpha * 0.35})`);
        bloom.addColorStop(1, 'rgba(255, 100, 10, 0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(lX + 1.8 * s, lY + 2.5 * s, 36 * s, 0, Math.PI * 2);
        ctx.fill();
      }

      // -------------------------------------------------------------
      // 10. NIGHT FIREFLIES / DAY SPORES
      // -------------------------------------------------------------
      if (t > 0.25) {
        firefliesRef.current.forEach((ff) => {
          ff.x += ff.vx;
          ff.y += ff.vy;
          ff.phase += 0.04;
          if (ff.y < height * 0.45) {
            ff.y = height * 0.88;
            ff.x = Math.random() * width;
          }
          const pulse = (0.5 + Math.sin(ff.phase) * 0.5) * t;
          ctx.fillStyle = `rgba(180, 245, 90, ${pulse * 0.75})`;
          ctx.fillRect(ff.x + pX * 10, ff.y + pY * 4, 2, 2);
        });
      }

      ctx.restore();

      animFrameRef.current = requestAnimationFrame(render);
    };

    animFrameRef.current = requestAnimationFrame(render);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <section id="spawn" className={styles.heroWrapper} aria-label="Minecraft Voxel Hero Landscape">
      <div
        ref={containerRef}
        className={styles.canvasContainer}
        onClick={toggleDayNight}
        title="Click landscape to toggle Day / Night"
      >
        <canvas ref={canvasRef} className={styles.canvas} />

        {/* Integrated Celestial Switch */}
        <button
          type="button"
          className={styles.celestialSwitch}
          onClick={(e) => {
            e.stopPropagation();
            toggleDayNight();
          }}
          aria-label={`Toggle Day / Night. Currently ${isNight ? 'Night' : 'Day'}`}
        >
          <span className={styles.celestialIcon}>{isNight ? '🌙' : '☀️'}</span>
          <span className={styles.celestialLabel}>{isNight ? 'NIGHT' : 'DAY'}</span>
        </button>
      </div>
    </section>
  );
};
