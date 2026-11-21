import React, { useRef, useEffect, useState, useCallback } from 'react';
import styles from './VoxelHero.module.css';
import { AmbientLandscapeRenderer, AmbientLandscapeCoords } from './ambientLandscape';
import { RunnerEngine, GameState } from './runnerEngine';
import { soundEngine } from '../../utils/sound';

interface VoxelHeroProps {
  onTimeChange?: (isNight: boolean) => void;
}

export const VoxelHero: React.FC<VoxelHeroProps> = ({ onTimeChange }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Mode: 'ambient' (welcome landscape) vs 'game' (live runner)
  const [heroMode, setHeroMode] = useState<'ambient' | 'game'>('ambient');
  const [isNight, setIsNight] = useState(false);
  const [coords, setCoords] = useState<AmbientLandscapeCoords>({ x: 128, y: 64, z: -42 });

  // Game state
  const [gameState, setGameState] = useState<GameState>('idle');
  const [currentScore, setCurrentScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  // Engine references
  const ambientRendererRef = useRef<AmbientLandscapeRenderer | null>(null);
  const runnerEngineRef = useRef<RunnerEngine | null>(null);
  const animFrameRef = useRef<number | null>(null);

  // Detect mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0 || window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Parallax tracking for ambient mode
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (heroMode !== 'ambient') return;
      const rect = container.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      const relY = (e.clientY - rect.top) / rect.height;
      ambientRendererRef.current?.setMouseParallax((relX - 0.5) * 2, (relY - 0.5) * 2);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (heroMode !== 'ambient') return;
      if (e.touches.length > 0) {
        const touch = e.touches[0];
        const rect = container.getBoundingClientRect();
        const relX = (touch.clientX - rect.left) / rect.width;
        const relY = (touch.clientY - rect.top) / rect.height;
        ambientRendererRef.current?.setMouseParallax((relX - 0.5) * 1.5, (relY - 0.5) * 1.5);
      }
    };

    const handleMouseLeave = () => {
      if (heroMode === 'ambient') {
        ambientRendererRef.current?.setMouseParallax(0, 0);
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('touchmove', handleTouchMove, { passive: true });

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('touchmove', handleTouchMove);
    };
  }, [heroMode]);

  // Unified Canvas Loop (Seamless flow between Ambient and Runner)
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let frame = 0;

    if (heroMode === 'ambient') {
      const ambient = new AmbientLandscapeRenderer(canvas, isNight);
      ambientRendererRef.current = ambient;

      const loop = () => {
        frame++;
        ambient.render(frame);
        if (frame % 15 === 0) {
          setCoords(ambient.getCoords());
        }
        animFrameRef.current = requestAnimationFrame(loop);
      };
      animFrameRef.current = requestAnimationFrame(loop);
    } else {
      const runner = new RunnerEngine(canvas, isNight);
      runnerEngineRef.current = runner;

      runner.onStateChange = (state, score, hi) => {
        setGameState(state);
        setCurrentScore(score);
        setHighScore(hi);
      };

      runner.onTimeToggleRequest = (night) => {
        setIsNight(night);
        if (onTimeChange) onTimeChange(night);
      };

      // Launch run seamlessly
      runner.start();

      const loop = (time: number) => {
        runner.update(time);
        animFrameRef.current = requestAnimationFrame(loop);
      };
      animFrameRef.current = requestAnimationFrame(loop);
    }

    const handleResize = () => {
      if (heroMode === 'ambient') {
        ambientRendererRef.current?.resize();
      } else {
        runnerEngineRef.current?.resize();
      }
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [heroMode]);

  // Update Dynamic Coordinates During Run
  useEffect(() => {
    if (heroMode === 'game') {
      const runner = runnerEngineRef.current;
      const jumpDelta = runner && !runner.isGrounded ? Math.round((192 - runner.playerY - 38) * 0.25) : 0;
      setCoords({
        x: 128 + Math.floor(currentScore * 4),
        y: isNight ? 12 + jumpDelta : 64 + jumpDelta,
        z: -42,
      });
    }
  }, [currentScore, heroMode, isNight]);

  // Day/Night Toggle Handler
  const toggleDayNight = useCallback(() => {
    setIsNight((prev) => {
      const next = !prev;
      soundEngine.playDayNight(next);
      if (heroMode === 'ambient') {
        ambientRendererRef.current?.setNight(next);
      } else {
        runnerEngineRef.current?.setNight(next);
      }
      if (onTimeChange) onTimeChange(next);
      return next;
    });
  }, [heroMode, onTimeChange]);

  // Mode Switch Handlers
  const handleMakeItLive = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playVaultOpen();
    setHeroMode('game');
  };

  const handleExitGame = (e: React.MouseEvent) => {
    e.stopPropagation();
    soundEngine.playVaultClose();
    if (runnerEngineRef.current) {
      runnerEngineRef.current.stop();
    }
    setHeroMode('ambient');
    setGameState('idle');
  };

  // Keyboard Controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (heroMode !== 'game') return;
      const runner = runnerEngineRef.current;
      if (!runner) return;

      if (e.code === 'Space' || e.key === 'ArrowUp') {
        e.preventDefault();
        runner.handleJumpPress();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        runner.handleDuckPress();
      } else if (e.key === 'Enter') {
        if (runner.state === 'gameOver' || runner.state === 'idle') {
          e.preventDefault();
          runner.handleJumpPress();
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (heroMode !== 'game') return;
      const runner = runnerEngineRef.current;
      if (!runner) return;

      if (e.code === 'Space' || e.key === 'ArrowUp') {
        runner.handleJumpRelease();
      } else if (e.key === 'ArrowDown') {
        runner.handleDuckRelease();
      }
    };

    window.addEventListener('keydown', handleKeyDown, { passive: false });
    window.addEventListener('keyup', handleKeyUp, { passive: true });

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [heroMode]);

  // Container Click Handler
  const handleContainerClick = () => {
    if (heroMode === 'ambient') {
      toggleDayNight();
    } else {
      const runner = runnerEngineRef.current;
      if (!runner) return;
      if (runner.state === 'playing') {
        runner.handleJumpPress();
        setTimeout(() => runner.handleJumpRelease(), 120);
      } else if (runner.state === 'gameOver') {
        runner.restart();
      }
    }
  };

  const handleRestart = (e: React.MouseEvent) => {
    e.stopPropagation();
    runnerEngineRef.current?.restart();
  };

  return (
    <section id="spawn" className={styles.heroWrapper} aria-label="Minecraft Voxel Hero & Endless Runner">
      <div
        ref={containerRef}
        className={styles.canvasContainer}
        onClick={handleContainerClick}
        tabIndex={0}
        role="region"
        aria-label={
          heroMode === 'ambient'
            ? 'Minecraft Interactive Voxel Landscape. Click to toggle Day/Night, or click Make It Live at bottom right.'
            : 'Minecraft Endless Runner Game. Space or Up Arrow to jump, Down Arrow to duck.'
        }
      >
        <canvas ref={canvasRef} className={styles.canvas} />

        {/* ===================================================================
            UNIFIED TACTICAL UI OVERLAYS (Identical layout in both modes)
            =================================================================== */}
        <div className={styles.heroOverlay}>
          {/* TOP ROW: Biome / Score (Left) + Celestial Cycle Toggle (Right) */}
          <div className={styles.topRow}>
            {heroMode === 'ambient' ? (
              <div className={styles.biomeTag}>
                <span className={styles.biomeDot} />
                <span>SPAWN POINT // BIOME: OVERWORLD</span>
              </div>
            ) : (
              <div className={styles.gameTopLeftCluster}>
                <div className={styles.liveBiomeTag}>
                  <span className={styles.liveDot} />
                  <span>LIVE RUN</span>
                </div>

                {/* MINECRAFT BRUTALIST SCORE BADGE */}
                <div className={styles.gameBrutalistHud} aria-label="Game Scores">
                  <div className={styles.hudBlock}>
                    <span className={styles.hudLabel}>SCORE</span>
                    <span className={styles.hudScoreVal}>{String(currentScore).padStart(5, '0')}</span>
                  </div>
                  <span className={styles.hudDivider}>/</span>
                  <div className={styles.hudBlock}>
                    <span className={styles.hudLabel}>HI</span>
                    <span className={styles.hudHiVal}>{String(highScore).padStart(5, '0')}</span>
                  </div>
                </div>
              </div>
            )}

            {/* CELESTIAL SWITCH (Exact same position in both modes) */}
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
              <span className={styles.celestialLabel}>
                {isNight ? 'CYCLE: NIGHT (22:00)' : 'CYCLE: DAY (10:00)'}
              </span>
            </button>
          </div>

          {/* BOTTOM ROW: Coords (Left) + Hint (Center) + Mode Action Button (Right) */}
          <div className={styles.bottomRow}>
            <div className={styles.coordsTag}>
              XYZ: {coords.x} / {coords.y} / {coords.z}
            </div>

            <div className={styles.ambientHint}>
              {heroMode === 'ambient'
                ? '[CLICK CANVAS TO TOGGLE SUN / MOON]'
                : '[SPACE / ↑ TO JUMP • ↓ TO DUCK]'}
            </div>

            {/* MODE ACTION BUTTON (Exact same position at bottom right) */}
            {heroMode === 'ambient' ? (
              <button
                type="button"
                className={styles.makeLiveBtn}
                onClick={handleMakeItLive}
                aria-label="Start Minecraft Endless Runner Game"
              >
                <span className={styles.makeLivePulse} />
                <span className={styles.makeLiveIcon}>🕹️</span>
                <span className={styles.makeLiveText}>MAKE IT LIVE</span>
              </button>
            ) : (
              <button
                type="button"
                className={styles.exitGameBtn}
                onClick={handleExitGame}
                aria-label="Exit Game and return to welcome landscape"
              >
                <span className={styles.exitIcon}>✕</span>
                <span className={styles.exitText}>EXIT GAME</span>
              </button>
            )}
          </div>
        </div>

        {/* ===================================================================
            GAME OVER OVERLAY
            =================================================================== */}
        {heroMode === 'game' && gameState === 'gameOver' && (
          <div className={styles.gameOverOverlay}>
            <h3 className={styles.gameOverTitle}>
              <span>⚔️</span>
              <span>GAME OVER</span>
            </h3>

            <div className={styles.scoreRecapRow}>
              <span>SCORE: <strong className={styles.recapScore}>{String(currentScore).padStart(5, '0')}</strong></span>
              <span>•</span>
              <span>HI: <strong className={styles.recapHi}>{String(highScore).padStart(5, '0')}</strong></span>
            </div>

            <button
              type="button"
              className={styles.restartBtn}
              onClick={handleRestart}
            >
              <span>↺ PLAY AGAIN</span>
            </button>

            <span className={styles.restartHint}>[Press Space or Enter to restart]</span>
          </div>
        )}

        {/* ===================================================================
            MOBILE ON-SCREEN CONTROLS
            =================================================================== */}
        {heroMode === 'game' && isMobile && gameState === 'playing' && (
          <div className={styles.mobileControlsBar}>
            <button
              type="button"
              className={styles.touchDuckBtn}
              onTouchStart={(e) => {
                e.stopPropagation();
                runnerEngineRef.current?.handleDuckPress();
              }}
              onTouchEnd={(e) => {
                e.stopPropagation();
                runnerEngineRef.current?.handleDuckRelease();
              }}
            >
              <span>🠗 DUCK</span>
            </button>

            <button
              type="button"
              className={styles.touchJumpBtn}
              onTouchStart={(e) => {
                e.stopPropagation();
                runnerEngineRef.current?.handleJumpPress();
              }}
              onTouchEnd={(e) => {
                e.stopPropagation();
                runnerEngineRef.current?.handleJumpRelease();
              }}
            >
              <span>🠕 JUMP</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
