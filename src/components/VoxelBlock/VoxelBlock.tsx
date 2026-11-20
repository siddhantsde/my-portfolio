import React, { useState, useMemo, useCallback } from 'react';
import styles from './VoxelBlock.module.css';
import { BlockType, getBlockTextures, BLOCK_PARTICLE_COLORS, getCrackOverlay } from './blockTextures';
import { soundEngine } from '../../utils/sound';
import { useMouseParallax } from '../../utils/useMouseParallax';

export interface VoxelBlockProps {
  type: BlockType;
  size?: number;
  initialRotation?: { x: number; y: number; z: number };
  floatDuration?: number;
  floatDelay?: number;
  floatDistance?: number;
  depth?: 'foreground' | 'midground' | 'background';
  parallaxFactor?: number;
  mousePos?: { x: number; y: number };
  crackStage?: number;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

interface Particle {
  id: number;
  color: string;
  size: number;
  dx: number;
  dy: number;
}

export const VoxelBlock: React.FC<VoxelBlockProps> = ({
  type,
  size = 48,
  initialRotation = { x: -22, y: 38, z: 0 },
  floatDuration = 5.0,
  floatDelay = 0,
  floatDistance = 8,
  depth = 'foreground',
  parallaxFactor = 12,
  mousePos: explicitMousePos,
  crackStage = 0,
  className = '',
  style = {},
  onClick,
}) => {
  const globalMousePos = useMouseParallax();
  const mousePos = explicitMousePos || globalMousePos;
  const [particles, setParticles] = useState<Particle[]>([]);
  const [isImpulse, setIsImpulse] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Retrieve cached SVG textures for 6 cube faces
  const textures = useMemo(() => getBlockTextures(type), [type]);
  const crackUri = crackStage > 0 && crackStage <= 5 ? getCrackOverlay(crackStage) : '';

  // Ambient sparkles for special ore blocks
  const hasOreGlow = type === 'diamond_ore' || type === 'emerald_ore' || type === 'redstone_ore' || type === 'redstone_block';
  const oreGlowClass = 
    type === 'diamond_ore' ? styles.oreGlowDiamond :
    type === 'emerald_ore' ? styles.oreGlowEmerald :
    type === 'redstone_ore' || type === 'redstone_block' ? styles.oreGlowRedstone : '';

  const depthClass = 
    depth === 'background' ? styles.depthBackground :
    depth === 'midground' ? styles.depthMidground : styles.depthForeground;

  // Trigger burst of square Minecraft pixel particles
  const triggerBurst = useCallback(() => {
    soundEngine.playBlockPlace();
    setIsImpulse(true);
    setTimeout(() => setIsImpulse(false), 380);

    const colors = BLOCK_PARTICLE_COLORS[type];
    const newParticles: Particle[] = [];
    const count = Math.floor(10 + Math.random() * 5); // 10-14 particles

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 20 + Math.random() * 45;
      newParticles.push({
        id: Date.now() + i + Math.random(),
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() > 0.6 ? 5 : 3.5,
        dx: Math.cos(angle) * speed,
        dy: Math.sin(angle) * speed * 0.75 - 15, // bias upward then gravity
      });
    }

    setParticles(newParticles);
    setTimeout(() => {
      setParticles([]);
    }, 780);
  }, [type]);

  const handleMouseEnter = () => {
    setIsHovered(true);
    triggerBurst();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    triggerBurst();
    if (onClick) onClick();
  };

  // Parallax transform calculation based on mouse coordinates (-1 to 1)
  const pFactor = depth === 'background' ? parallaxFactor * 0.4 : depth === 'midground' ? parallaxFactor * 0.75 : parallaxFactor;
  const parallaxX = mousePos.x * pFactor;
  const parallaxY = mousePos.y * pFactor;

  // Rotation angles
  const rotX = initialRotation.x + (isHovered ? -4 : 0);
  const rotY = initialRotation.y + (isHovered ? 16 : 0);
  const rotZ = initialRotation.z;

  const cubeStyle: React.CSSProperties = {
    width: `${size}px`,
    height: `${size}px`,
    transform: `rotateX(${rotX}deg) rotateY(${rotY}deg) rotateZ(${rotZ}deg)`,
    ['--cube-size' as string]: `${size}px`,
  };

  const floaterStyle: React.CSSProperties = {
    ['--float-duration' as string]: `${floatDuration}s`,
    ['--float-delay' as string]: `${floatDelay}s`,
    ['--float-dist' as string]: `${floatDistance}px`,
  };

  const wrapperStyle: React.CSSProperties = {
    transform: `translate3d(${parallaxX}px, ${parallaxY}px, 0)`,
  };

  // Idle ambient sparkles for ores
  const ambientSparkles = useMemo(() => {
    if (!hasOreGlow) return null;
    const sparkleColor = 
      type === 'diamond_ore' ? '#4AEDD9' :
      type === 'emerald_ore' ? '#52F58F' : '#FF4848';

    return [
      { id: 1, sx: `${-size * 0.25}px`, sy: `${size * 0.15}px`, delay: '0s' },
      { id: 2, sx: `${size * 0.35}px`, sy: `${-size * 0.2}px`, delay: '0.8s' },
      { id: 3, sx: `${0}px`, sy: `${size * 0.35}px`, delay: '1.5s' },
    ].map((s) => (
      <div
        key={s.id}
        className={styles.ambientSparkle}
        style={{
          ['--sparkle-color' as string]: sparkleColor,
          ['--sx' as string]: s.sx,
          ['--sy' as string]: s.sy,
          animationDelay: s.delay,
        }}
      />
    ));
  }, [hasOreGlow, type, size]);

  return (
    <div
      className={`${styles.scene} ${depthClass} ${className}`}
      style={{
        width: `${size}px`,
        height: `${size}px`,
        ...style,
      }}
      aria-label={`${type.replace('_', ' ')} voxel block`}
    >
      <div className={styles.wrapper} style={wrapperStyle}>
        <div className={styles.floater} style={floaterStyle}>
          <div
            className={`${styles.cube} ${oreGlowClass} ${isImpulse ? styles.cubeActivePulse : ''}`}
            style={cubeStyle}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleClick(e as unknown as React.MouseEvent);
              }
            }}
          >
            {/* Top Face (Brightly lit) */}
            <div
              className={`${styles.face} ${styles.faceTop}`}
              style={{ backgroundImage: `url("${textures.top}")` }}
            >
              {crackUri && (
                <div
                  className={styles.faceCrack}
                  style={{ backgroundImage: `url("${crackUri}")` }}
                />
              )}
            </div>
            {/* Front Face (Mid-tone) */}
            <div
              className={`${styles.face} ${styles.faceFront}`}
              style={{ backgroundImage: `url("${textures.side}")` }}
            >
              {crackUri && (
                <div
                  className={styles.faceCrack}
                  style={{ backgroundImage: `url("${crackUri}")` }}
                />
              )}
            </div>
            {/* Right Face (Shadow tone) */}
            <div
              className={`${styles.face} ${styles.faceRight}`}
              style={{ backgroundImage: `url("${textures.side}")` }}
            >
              {crackUri && (
                <div
                  className={styles.faceCrack}
                  style={{ backgroundImage: `url("${crackUri}")` }}
                />
              )}
            </div>
            {/* Back Face */}
            <div
              className={`${styles.face} ${styles.faceBack}`}
              style={{ backgroundImage: `url("${textures.side}")` }}
            />
            {/* Left Face */}
            <div
              className={`${styles.face} ${styles.faceLeft}`}
              style={{ backgroundImage: `url("${textures.side}")` }}
            />
            {/* Bottom Face (Under shadow) */}
            <div
              className={`${styles.face} ${styles.faceBottom}`}
              style={{ backgroundImage: `url("${textures.bottom}")` }}
            />
          </div>

          {/* Idle Ambient Sparkles for Ores */}
          {ambientSparkles && (
            <div className={styles.particlesOverlay}>{ambientSparkles}</div>
          )}

          {/* Dynamic Interactive Particle Burst */}
          {particles.length > 0 && (
            <div className={styles.particlesOverlay}>
              {particles.map((p) => (
                <div
                  key={p.id}
                  className={styles.pixelParticle}
                  style={{
                    ['--p-color' as string]: p.color,
                    ['--p-size' as string]: `${p.size}px`,
                    ['--dx' as string]: `${p.dx}px`,
                    ['--dy' as string]: `${p.dy}px`,
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
