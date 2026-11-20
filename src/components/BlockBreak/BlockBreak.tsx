import React, { useState, useRef, useEffect, useCallback } from 'react';
import styles from './BlockBreak.module.css';
import { getCrackOverlay } from '../VoxelBlock/blockTextures';
import { soundEngine } from '../../utils/sound';

export interface BlockBreakProps {
  children: React.ReactNode | ((state: { crackStage: number; isBroken: boolean }) => React.ReactNode);
  maxStages?: number;
  respawnDelay?: number;
  particleColors?: string[];
  particleCount?: number;
  onBreak?: () => void;
  showHint?: boolean;
  className?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
}

interface Debris {
  id: number;
  color: string;
  size: number;
  vx: number;
  vy: number;
  rot: number;
}

export const BlockBreak: React.FC<BlockBreakProps> = ({
  children,
  maxStages = 4,
  respawnDelay = 2800,
  particleColors = ['#78A94B', '#8A7259', '#999B92', '#527A32'],
  particleCount = 16,
  onBreak,
  showHint = false,
  className = '',
  style = {},
  disabled = false,
}) => {
  const [crackStage, setCrackStage] = useState(0);
  const [isBroken, setIsBroken] = useState(false);
  const [isRespawning, setIsRespawning] = useState(false);
  const [isWobble, setIsWobble] = useState(false);
  const [debris, setDebris] = useState<Debris[]>([]);

  const healTimerRef = useRef<number | null>(null);
  const respawnTimerRef = useRef<number | null>(null);

  // Auto-heal cracks if untouched for 3.2s
  const resetHealTimer = useCallback(() => {
    if (healTimerRef.current) clearTimeout(healTimerRef.current);
    healTimerRef.current = window.setTimeout(() => {
      setCrackStage(0);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (healTimerRef.current) clearTimeout(healTimerRef.current);
      if (respawnTimerRef.current) clearTimeout(respawnTimerRef.current);
    };
  }, []);

  const handleClick = (e: React.MouseEvent) => {
    if (disabled || isBroken) return;
    e.stopPropagation();

    const nextStage = crackStage + 1;

    // Trigger hit wobble
    setIsWobble(true);
    setTimeout(() => setIsWobble(false), 120);

    if (nextStage >= maxStages) {
      // BLOCK BREAK EVENT!
      soundEngine.playBlockBreak();
      setCrackStage(maxStages);
      setIsBroken(true);
      if (onBreak) onBreak();

      // Spawn Debris Explosion Particles
      const newDebris: Debris[] = [];
      for (let i = 0; i < particleCount; i++) {
        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.5;
        const speed = 25 + Math.random() * 55;
        newDebris.push({
          id: Date.now() + i,
          color: particleColors[Math.floor(Math.random() * particleColors.length)],
          size: Math.random() > 0.6 ? 6 : 4,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.7 - 20, // Initial upward burst
          rot: Math.floor((Math.random() - 0.5) * 360),
        });
      }
      setDebris(newDebris);

      setTimeout(() => {
        setDebris([]);
      }, 900);

      // Respawn block after delay
      respawnTimerRef.current = window.setTimeout(() => {
        setIsBroken(false);
        setCrackStage(0);
        setIsRespawning(true);
        setTimeout(() => setIsRespawning(false), 450);
      }, respawnDelay);
    } else {
      // Regular Hit: Advance crack stage
      soundEngine.playBlockHit(nextStage);
      setCrackStage(nextStage);
      resetHealTimer();
    }
  };

  const crackUri = crackStage > 0 && crackStage <= 5 ? getCrackOverlay(crackStage) : '';

  return (
    <div
      className={`${styles.breakWrapper} ${className}`}
      style={style}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Interactive breakable Minecraft block"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick(e as unknown as React.MouseEvent);
        }
      }}
    >
      <div
        className={`${styles.breakableTarget} ${isBroken ? styles.brokenHidden : ''} ${isRespawning ? styles.respawning : ''} ${isWobble ? styles.hitWobble : ''}`}
      >
        {typeof children === 'function' ? children({ crackStage, isBroken }) : children}

        {/* 2D Crack Overlay for flat elements */}
        {crackUri && !isBroken && typeof children !== 'function' && (
          <div
            className={styles.crackOverlay}
            style={{ backgroundImage: `url("${crackUri}")` }}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Debris particles upon breaking */}
      {debris.length > 0 && (
        <div className={styles.particlesContainer} aria-hidden="true">
          {debris.map((d) => (
            <div
              key={d.id}
              className={styles.debrisParticle}
              style={{
                ['--d-color' as string]: d.color,
                ['--d-size' as string]: `${d.size}px`,
                ['--vx' as string]: `${d.vx}px`,
                ['--vy' as string]: `${d.vy}px`,
                ['--rot' as string]: `${d.rot}deg`,
              }}
            />
          ))}
        </div>
      )}

      {showHint && !isBroken && (
        <div className={styles.mineHint}>
          {crackStage > 0 ? `Mining [${crackStage}/${maxStages}]` : 'Click to Mine'}
        </div>
      )}
    </div>
  );
};
