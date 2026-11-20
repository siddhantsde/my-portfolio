import React from 'react';
import styles from './VoxelIsland.module.css';
import { useMouseParallax } from '../../utils/useMouseParallax';

export interface VoxelIslandProps {
  variant?: 'meadow' | 'ore_outcrop';
  scale?: number;
  duration?: number;
  delay?: number;
  parallaxFactor?: number;
  mousePos?: { x: number; y: number };
  className?: string;
  style?: React.CSSProperties;
}

export const VoxelIsland: React.FC<VoxelIslandProps> = ({
  variant = 'meadow',
  scale = 1,
  duration = 7.5,
  delay = 0,
  parallaxFactor = 8,
  mousePos: explicitMousePos,
  className = '',
  style = {},
}) => {
  const globalMousePos = useMouseParallax();
  const mousePos = explicitMousePos || globalMousePos;
  const pX = mousePos.x * parallaxFactor;
  const pY = mousePos.y * parallaxFactor;

  return (
    <div
      className={`${styles.islandContainer} ${className}`}
      style={{
        transform: `translate3d(${pX}px, ${pY}px, 0) scale(${scale})`,
        ...style,
      }}
      aria-hidden="true"
    >
      <div
        className={styles.islandFloater}
        style={{
          ['--island-duration' as string]: `${duration}s`,
          ['--island-delay' as string]: `${delay}s`,
        }}
      >
        {variant === 'meadow' ? (
          /* Isometric Miniature Floating Meadow Island */
          <svg
            className={styles.islandSvg}
            width="120"
            height="90"
            viewBox="0 0 120 90"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Top Grass Isometric Diamond Slabs */}
            {/* Block 1 (Left): Top face */}
            <polygon points="40,24 60,14 80,24 60,34" fill="#78A94B" />
            <polygon points="20,34 40,24 60,34 40,44" fill="#6DA13F" />
            <polygon points="60,34 80,24 100,34 80,44" fill="#88C053" />
            <polygon points="40,44 60,34 80,44 60,54" fill="#78A94B" />

            {/* Front & Side Grass Hanging Fringes */}
            {/* Front Faces */}
            <polygon points="20,34 40,44 40,49 20,39" fill="#5E8F32" />
            <polygon points="40,44 60,54 60,59 40,49" fill="#5E8F32" />
            {/* Right Faces */}
            <polygon points="60,54 80,44 80,49 60,59" fill="#4E7829" />
            <polygon points="80,44 100,34 100,39 80,49" fill="#4E7829" />

            {/* Middle Stratum: Dirt Layer */}
            <polygon points="20,39 40,49 40,58 20,48" fill="#866043" />
            <polygon points="40,49 60,59 60,68 40,58" fill="#735137" />
            <polygon points="60,59 80,49 80,58 60,68" fill="#5D3F28" />
            <polygon points="80,49 100,39 100,48 80,58" fill="#5D3F28" />

            {/* Bottom Stratum: Tapering Stone Stalactite */}
            <polygon points="30,53 50,63 50,72 30,62" fill="#777777" />
            <polygon points="50,63 70,53 70,62 50,72" fill="#585858" />
            {/* Deep Under-tip */}
            <polygon points="45,69 55,74 55,82 45,77" fill="#686868" />
            <polygon points="55,74 65,69 65,77 55,82" fill="#4A4A4A" />

            {/* Tiny Voxel Flower (Poppy) on Top */}
            <rect x="58" y="24" width="2" height="6" fill="#4E7829" />
            <rect x="56" y="20" width="6" height="4" fill="#E52828" />
            <rect x="58" y="21" width="2" height="2" fill="#FF7373" />
          </svg>
        ) : (
          /* Isometric Mini Ore Outcrop Island */
          <svg
            className={styles.islandSvg}
            width="100"
            height="80"
            viewBox="0 0 100 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Top Stone Slabs */}
            <polygon points="30,22 50,12 70,22 50,32" fill="#888888" />
            <polygon points="50,32 70,22 85,30 65,40" fill="#777777" />
            <polygon points="15,30 30,22 50,32 35,40" fill="#686868" />

            {/* Exposed Diamond Veins */}
            <polygon points="44,22 50,19 54,23 48,26" fill="#4AEDD9" />
            <rect x="47" y="21" width="2" height="2" fill="#FFFFFF" />

            {/* Front & Side Shaded Stone Faces */}
            <polygon points="15,30 35,40 35,52 15,42" fill="#686868" />
            <polygon points="35,40 65,40 65,56 35,52" fill="#585858" />
            <polygon points="65,40 85,30 85,42 65,56" fill="#484848" />

            {/* Under-stalactite */}
            <polygon points="35,52 50,60 50,72 35,62" fill="#585858" />
            <polygon points="50,60 65,56 65,66 50,72" fill="#3E3E3E" />
          </svg>
        )}
      </div>
    </div>
  );
};
