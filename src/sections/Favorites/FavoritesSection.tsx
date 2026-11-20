import React, { useState, useEffect } from 'react';
import styles from './FavoritesSection.module.css';
import { SectionShell } from '../../components/SectionShell/SectionShell';
import { CollectibleArt, MysteryCategoryArt } from './CollectibleArt';
import { soundEngine } from '../../utils/sound';

export interface FavoriteItem {
  id: string;
  category: string;
  name: string;
  tag: string;
  accentColor: string;
  imageSrc?: string;
}

export const FAVORITES_DATA: FavoriteItem[] = [
  {
    id: 'bob-odenkirk',
    category: 'Favorite Actor',
    name: 'Bob Odenkirk',
    tag: 'ACTOR // CINEMA',
    accentColor: '#D4AF37',
    imageSrc: '/favorites/bob-odenkirk.jpg',
  },
  {
    id: 'interstellar',
    category: 'Favorite Movie',
    name: 'Interstellar',
    tag: 'MOVIE // SCI-FI',
    accentColor: '#4AEDD9',
    imageSrc: '/favorites/interstellar.jpg',
  },
  {
    id: 'stranger-things',
    category: 'Favorite Series',
    name: 'Stranger Things',
    tag: 'SERIES // UPSIDE DOWN',
    accentColor: '#FF3344',
    imageSrc: '/favorites/stranger-things.jpg',
  },
  {
    id: 'scifi',
    category: 'Favorite Genre',
    name: 'Sci-Fi',
    tag: 'GENRE // SPECULATIVE',
    accentColor: '#00E5FF',
    imageSrc: '/favorites/scifi.jpg',
  },
  {
    id: 'let-it-happen',
    category: 'Favorite Song',
    name: 'Let It Happen',
    tag: 'MUSIC // PSYCH ROCK',
    accentColor: '#E040FB',
    imageSrc: '/favorites/let-it-happen.jpg',
  },
  {
    id: 'cities-skylines',
    category: 'Favorite Game',
    name: 'Cities: Skylines',
    tag: 'GAME // SIMULATION',
    accentColor: '#78A94B',
    imageSrc: '/favorites/cities-skylines.jpg',
  },
  {
    id: 'japan',
    category: 'Favorite Country',
    name: 'Japan',
    tag: 'GEOGRAPHY // EAST ASIA',
    accentColor: '#FF5252',
    imageSrc: '/favorites/japan.jpg',
  },
  {
    id: 'new-york-city',
    category: 'Favorite City',
    name: 'New York City',
    tag: 'GEOGRAPHY // METROPOLIS',
    accentColor: '#FFB74D',
    imageSrc: '/favorites/new-york-city.jpg',
  },
  {
    id: 'dosa',
    category: 'Favorite Food',
    name: 'Dosa',
    tag: 'FOOD // SOUTH INDIAN',
    accentColor: '#E6A15C',
    imageSrc: '/favorites/dosa.jpg',
  },
  {
    id: 'cricket',
    category: 'Favorite Sport',
    name: 'Cricket',
    tag: 'SPORT // WILLOW & LEATHER',
    accentColor: '#81C784',
    imageSrc: '/favorites/cricket.jpg',
  },
  {
    id: 'rajasthan-royals',
    category: 'Favorite Team',
    name: 'Rajasthan Royals',
    tag: 'TEAM // IPL CRICKET',
    accentColor: '#FF4081',
    imageSrc: '/favorites/rajasthan-royals.jpg',
  },
  {
    id: 'harry-potter',
    category: 'Favorite Book Series',
    name: 'Harry Potter',
    tag: 'BOOK // FANTASY',
    accentColor: '#FFD54F',
    imageSrc: '/favorites/harry-potter.jpg',
  },
];

export const FavoritesSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isOpeningChest, setIsOpeningChest] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Keyboard shortcut: Escape to close modal with animation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isModalOpen && !isClosing) {
        handleCloseModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, isClosing]);

  // Lock body scroll while modal is active
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isModalOpen]);

  const handleOpenChest = () => {
    if (isModalOpen || isOpeningChest) return;
    soundEngine.playVaultOpen();
    setIsOpeningChest(true);

    setTimeout(() => {
      setIsModalOpen(true);
      setIsOpeningChest(false);
    }, 360);
  };

  const handleCloseModal = () => {
    if (isClosing) return;
    soundEngine.playVaultClose();
    setIsClosing(true);

    setTimeout(() => {
      setIsModalOpen(false);
      setIsClosing(false);
    }, 240);
  };

  const handleCardClick = (id: string) => {
    soundEngine.playCardFlip();
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleRevealAll = () => {
    soundEngine.playChime();
    setRevealedIds(new Set(FAVORITES_DATA.map((item) => item.id)));
  };

  const handleResetAll = () => {
    soundEngine.playBlockPlace();
    setRevealedIds(new Set());
  };

  const handleCardMouseEnter = (id: string) => {
    if (hoveredCardId !== id) {
      soundEngine.playItemHover();
      setHoveredCardId(id);
    }
  };

  const handleCardMouseLeave = () => {
    setHoveredCardId(null);
  };

  const revealedCount = revealedIds.size;
  const totalCount = FAVORITES_DATA.length;

  return (
    <SectionShell
      id="favorites"
      index="05"
      title="MY FAVORITES"
      tag="SECRET VAULT // ARTIFACTS"
    >
      <div className={styles.vaultContainer}>
        {/* ==========================================================
           1. PERMANENT ON-PAGE 3D VOXEL VAULT CHEST
           ========================================================== */}
        <div
          className={styles.sealedVaultBox}
          onClick={handleOpenChest}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleOpenChest();
            }
          }}
          tabIndex={0}
          role="button"
          aria-label="Open My Favorites Collection Vault"
          aria-expanded={isModalOpen}
        >
          {/* Corner Iron Reinforcement Brackets */}
          <div className={styles.cornerBracketTL} />
          <div className={styles.cornerBracketTR} />
          <div className={styles.cornerBracketBL} />
          <div className={styles.cornerBracketBR} />

          {/* Header text on page */}
          <div className={styles.closedHeaderGroup}>
            <div className={styles.vaultBadge}>
              <span className={styles.vaultPulseDot} />
              [SEALED COLLECTION VAULT]
            </div>
            <h3 className={styles.vaultMainTitle}>MY FAVORITES</h3>
            <p className={styles.vaultSubtitle}>A few things that make me, me.</p>
          </div>

          {/* 3D Voxel Chest Stage */}
          <div className={styles.chestStage}>
            <div className={styles.chestFloater}>
              <svg
                className={`${styles.chestSvg} ${isOpeningChest ? styles.chestLidOpening : ''}`}
                width="120"
                height="96"
                viewBox="0 0 120 96"
                fill="none"
              >
                {/* Top Lid Face */}
                <polygon
                  points="60,6 104,26 60,46 16,26"
                  fill="#36281B"
                  stroke="#523F2C"
                  strokeWidth="1.5"
                />
                <polygon points="60,6 70,11 60,16 50,11" fill="#E5B842" />
                <polygon points="104,26 94,21 84,26 94,31" fill="#C29B2D" />
                <polygon points="16,26 26,21 36,26 26,31" fill="#C29B2D" />

                {/* Front Face (Obsidian & Deep Oak) */}
                <polygon
                  points="16,26 60,46 60,86 16,66"
                  fill="#241B12"
                  stroke="#17120C"
                  strokeWidth="1.5"
                />
                <polygon points="26,31 32,34 32,74 26,71" fill="#5E6957" />
                <polygon points="44,39 50,42 50,82 44,79" fill="#5E6957" />

                {/* Right Face (Shaded Voxel Side) */}
                <polygon
                  points="60,46 104,26 104,66 60,86"
                  fill="#18120C"
                  stroke="#0E0B07"
                  strokeWidth="1.5"
                />
                <polygon points="70,41 76,38 76,78 70,81" fill="#444C3F" />
                <polygon points="88,33 94,30 94,70 88,73" fill="#444C3F" />

                {/* Central Enchanted Lock */}
                <polygon points="56,43 64,43 64,55 56,55" fill="#C29B2D" stroke="#E5B842" strokeWidth="1" />
                <rect x="58" y="46" width="4" height="6" fill="#78A94B" />
                <rect x="59" y="48" width="2" height="2" fill="#B6FF00" />
              </svg>

              {/* Particle Burst during Opening Animation */}
              {isOpeningChest && (
                <div className={styles.burstParticles}>
                  {[...Array(14)].map((_, i) => {
                    const angle = (i / 14) * Math.PI * 2;
                    const dist = 54 + Math.random() * 24;
                    const dx = `${Math.cos(angle) * dist}px`;
                    const dy = `${Math.sin(angle) * dist}px`;
                    return (
                      <div
                        key={i}
                        className={styles.burstParticle}
                        style={
                          {
                            '--dx': dx,
                            '--dy': dy,
                            backgroundColor: i % 2 === 0 ? '#78A94B' : '#F5DA52',
                          } as React.CSSProperties
                        }
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Button cue */}
          <div className={styles.openPromptBtn}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <rect x="2" y="2" width="10" height="10" fill="#78A94B" />
              <rect x="5" y="5" width="4" height="4" fill="#11140E" />
            </svg>
            <span>OPEN COLLECTION VAULT</span>
          </div>

          <span className={styles.keyHint}>[Click to launch interactive vault popup]</span>
        </div>

        {/* ==========================================================
           2. ANIMATED POPUP MODAL DIALOG OVERLAY (WITH SMOOTH CLOSING)
           ========================================================== */}
        {isModalOpen && (
          <div
            className={`${styles.modalBackdrop} ${isClosing ? styles.modalBackdropClosing : ''}`}
            onClick={(e) => {
              if (e.target === e.currentTarget && !isClosing) {
                handleCloseModal();
              }
            }}
            role="dialog"
            aria-modal="true"
            aria-label="My Favorites Collection Vault Modal"
          >
            <div className={`${styles.modalWindow} ${isClosing ? styles.modalWindowClosing : ''}`}>
              {/* Modal Header Bar */}
              <div className={styles.modalHeaderBar}>
                <div className={styles.modalTitleCol}>
                  <div className={styles.modalTitleRow}>
                    <h3 className={styles.modalHeading}>✦ THE COLLECTION VAULT ✦</h3>
                    <span className={styles.discoveryPill}>
                      <span className={styles.vaultPulseDot} />
                      [ {revealedCount} / {totalCount} REVEALED ]
                    </span>
                  </div>
                  <p className={styles.modalSubtitle}>
                    Click any card to flip and reveal the secret favorite.
                  </p>
                </div>

                <div className={styles.modalActionsGroup}>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={handleRevealAll}
                    title="Flip and reveal all cards"
                  >
                    <span>[✦ REVEAL ALL]</span>
                  </button>
                  <button
                    type="button"
                    className={styles.actionBtn}
                    onClick={handleResetAll}
                    title="Reset all cards to mystery state"
                  >
                    <span>[↺ RESET]</span>
                  </button>
                  <button
                    type="button"
                    className={styles.closeModalBtn}
                    onClick={handleCloseModal}
                    title="Close Vault (Esc)"
                  >
                    <span>[✕ CLOSE]</span>
                  </button>
                </div>
              </div>

              {/* Modal Scrollable Body with 1:1 Square 3D Flip Cards Grid */}
              <div className={styles.modalScrollBody}>
                <div className={styles.flipCardsGrid}>
                  {FAVORITES_DATA.map((item) => {
                    const isFlipped = revealedIds.has(item.id);
                    const isHovered = hoveredCardId === item.id;

                    return (
                      <div
                        key={item.id}
                        className={styles.cardFlipWrapper}
                        onMouseEnter={() => handleCardMouseEnter(item.id)}
                        onMouseLeave={handleCardMouseLeave}
                      >
                        <div
                          className={`${styles.cardFlipper} ${isFlipped ? styles.isFlipped : ''}`}
                          onClick={() => handleCardClick(item.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleCardClick(item.id);
                            }
                          }}
                          tabIndex={0}
                          role="button"
                          aria-label={
                            isFlipped
                              ? `${item.category}: ${item.name} (Revealed)`
                              : `${item.category}: Unrevealed (Click to reveal)`
                          }
                        >
                          {/* ---------------- FRONT FACE: UNREVEALED MYSTERY ---------------- */}
                          <div className={`${styles.cardFace} ${styles.cardFaceFront}`}>
                            <div className={styles.cardTopRow}>
                              <h4 className={styles.categoryTitlePixelify}>{item.category}</h4>
                              <span className={styles.lockedPill}>[SECRET]</span>
                            </div>

                            {/* Center: Large Mystery Graphic Box */}
                            <div className={styles.mysteryPedestalStage}>
                              <MysteryCategoryArt id={item.id} isHovered={isHovered} />
                            </div>

                            {/* Bottom: Small subtle grey text taking minimal space */}
                            <p className={styles.simpleRevealText}>
                              <span>[✦ Click to reveal]</span>
                            </p>
                          </div>

                          {/* ---------------- BACK FACE: REVEALED EXACT FAVORITE ---------------- */}
                          <div
                            className={`${styles.cardFace} ${styles.cardFaceBack}`}
                            style={{ ['--item-accent' as string]: item.accentColor }}
                          >
                            <div className={styles.cardTopRow}>
                              <h4
                                className={styles.categoryTitlePixelify}
                                style={{ color: item.accentColor }}
                              >
                                {item.category}
                              </h4>
                              <span className={styles.revealedPill}>[UNLOCKED ✦]</span>
                            </div>

                            {/* Center: Large Image Stage (Real Photo with Vector Art Fallback) */}
                            <div className={styles.revealedPedestalStage}>
                              {item.imageSrc ? (
                                <img
                                  src={item.imageSrc}
                                  alt={item.name}
                                  className={styles.realPhoto}
                                  onError={(e) => {
                                    // If image hasn't been uploaded yet, show bespoke CollectibleArt fallback
                                    (e.currentTarget as HTMLElement).style.display = 'none';
                                    const fallback = (e.currentTarget.parentElement?.querySelector(
                                      `.${styles.artFallback}`
                                    ) as HTMLElement) || null;
                                    if (fallback) fallback.style.display = 'flex';
                                  }}
                                />
                              ) : null}
                              <div
                                className={styles.artFallback}
                                style={{ display: item.imageSrc ? 'none' : 'flex' }}
                              >
                                <CollectibleArt id={item.id} isHovered={isHovered} />
                              </div>
                            </div>

                            {/* Bottom: Exact Name & Metadata */}
                            <div className={styles.revealedInfoFooter}>
                              <h4 className={styles.revealedName}>{item.name}</h4>
                              <div className={styles.revealedMetaRow}>
                                <span className={styles.revealedTag}>{item.tag}</span>
                                <span className={styles.flipBackHint}>[Flip back ↺]</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Modal Bottom Footer Hint */}
              <div className={styles.modalFooterHint}>
                <span>
                  [TIP: Click any card to reveal or hide • Use <span className={styles.footerKeyHint}>[✦ REVEAL ALL]</span> to inspect the entire vault]
                </span>
                <span>[Press ESC to close]</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionShell>
  );
};
