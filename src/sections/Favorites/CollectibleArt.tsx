import React from 'react';
import styles from './FavoritesSection.module.css';

interface ArtProps {
  isHovered: boolean;
}

/* ==========================================================================
   MYSTERY CATEGORY TEASER ARTWORK (Front of the Cards)
   ========================================================================== */

export const MysteryCategoryArt: React.FC<{ id: string; isHovered: boolean }> = ({ id, isHovered }) => {
  switch (id) {
    case 'bob-odenkirk':
      return <MysteryActorArt isHovered={isHovered} />;
    case 'interstellar':
      return <MysteryMovieArt isHovered={isHovered} />;
    case 'stranger-things':
      return <MysterySeriesArt isHovered={isHovered} />;
    case 'jesse-pinkman':
      return <MysteryCharacterArt isHovered={isHovered} />;
    case 'scifi':
      return <MysteryGenreArt isHovered={isHovered} />;
    case 'let-it-happen':
      return <MysterySongArt isHovered={isHovered} />;
    case 'cities-skylines':
      return <MysteryGameArt isHovered={isHovered} />;
    case 'japan':
      return <MysteryCountryArt isHovered={isHovered} />;
    case 'new-york-city':
      return <MysteryCityArt isHovered={isHovered} />;
    case 'dosa':
      return <MysteryFoodArt isHovered={isHovered} />;
    case 'cricket':
      return <MysterySportArt isHovered={isHovered} />;
    case 'rajasthan-royals':
      return <MysteryTeamArt isHovered={isHovered} />;
    case 'harry-potter':
      return <MysteryBookArt isHovered={isHovered} />;
    default:
      return null;
  }
};

/* 1. Mystery Actor: Clapperboard & Stage Spotlight */
const MysteryActorArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="14" width="44" height="36" fill="#141712" stroke="#4A3B18" strokeWidth="1.5" />
    {/* Clapper Stripes */}
    <rect x="10" y="14" width="44" height="10" fill="#20251C" />
    <polygon points="12,14 18,14 14,24 8,24" fill="#D4AF37" />
    <polygon points="26,14 32,14 28,24 22,24" fill="#D4AF37" />
    <polygon points="40,14 46,14 42,24 36,24" fill="#D4AF37" />
    {/* Cinema Camera Silhouette */}
    <rect x="18" y="28" width="18" height="14" fill="#6A5B2E" />
    <circle cx="24" cy="35" r="4" fill="#D4AF37" />
    <polygon points="36,32 46,26 46,44 36,38" fill="#8C773D" />
    {/* Question / Lock Rune */}
    <text x="32" y="58" textAnchor="middle" fill="#D4AF37" fontFamily="monospace" fontSize="9" fontWeight="bold">
      ?
    </text>
  </svg>
);

/* 2. Mystery Movie: Film Reel & Cosmic Starlight */
const MysteryMovieArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="22" fill="#0C1417" stroke="#1D4347" strokeWidth="1.5" />
    <circle cx="32" cy="32" r="16" fill="#142125" stroke="#4AEDD9" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="32" cy="32" r="6" fill="#091012" stroke="#4AEDD9" strokeWidth="1" />
    {/* Film Reel Perforations */}
    <circle cx="32" cy="22" r="2.5" fill="#4AEDD9" />
    <circle cx="32" cy="42" r="2.5" fill="#4AEDD9" />
    <circle cx="22" cy="32" r="2.5" fill="#4AEDD9" />
    <circle cx="42" cy="32" r="2.5" fill="#4AEDD9" />
  </svg>
);

/* 3. Mystery Series: Retro 80s CRT TV */
const MysterySeriesArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    {/* Antenna */}
    <line x1="22" y1="12" x2="30" y2="22" stroke="#FF5252" strokeWidth="1.5" />
    <line x1="42" y1="12" x2="34" y2="22" stroke="#FF5252" strokeWidth="1.5" />
    {/* CRT Cabinet */}
    <rect x="12" y="22" width="40" height="30" fill="#1A0D0E" stroke="#5C1B20" strokeWidth="1.5" rx="2" />
    {/* Screen with mysterious glow */}
    <rect x="16" y="26" width="24" height="22" fill="#3D0F14" />
    <line x1="18" y1="32" x2="38" y2="32" stroke="#FF5252" strokeWidth="1" strokeDasharray="2 1" />
    <line x1="18" y1="37" x2="38" y2="37" stroke="#FF5252" strokeWidth="1" strokeDasharray="1 2" />
    {/* Dials */}
    <circle cx="45" cy="31" r="3" fill="#5C1B20" />
    <circle cx="45" cy="41" r="3" fill="#5C1B20" />
  </svg>
);

/* 4. Mystery Character: Masked Silhouette & Chem Flask */
const MysteryCharacterArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <rect x="12" y="12" width="40" height="40" fill="#14170E" stroke="#484E1C" strokeWidth="1.5" />
    {/* Hazmat Hood Silhouette */}
    <path d="M22 46 C22 26, 42 26, 42 46 Z" fill="#F5DA52" opacity="0.6" />
    {/* Gas Mask Visor */}
    <rect x="26" y="32" width="12" height="6" fill="#14170E" />
    <text x="32" y="58" textAnchor="middle" fill="#F5DA52" fontFamily="monospace" fontSize="8" fontWeight="bold">
      [ACTOR / ICON]
    </text>
  </svg>
);

/* 5. Mystery Genre: Holographic Sci-Fi Laser Grid */
const MysteryGenreArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <polygon points="32,14 50,24 50,44 32,54 14,44 14,24" stroke="#00E5FF" strokeWidth="1.5" fill="#061217" />
    <polygon points="32,22 42,28 42,40 32,46 22,40 22,28" stroke="rgba(0, 229, 255, 0.4)" strokeWidth="1" fill="none" />
    <circle cx="32" cy="34" r="3" fill="#00E5FF" />
  </svg>
);

/* 6. Mystery Song: Audio Cassette Tape & Soundwaves */
const MysterySongArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="18" width="44" height="28" fill="#180D1D" stroke="#7A2292" strokeWidth="1.5" rx="1" />
    {/* Cassette Spools */}
    <rect x="16" y="24" width="32" height="12" fill="#2D1137" />
    <circle cx="24" cy="30" r="3.5" fill="#180D1D" stroke="#E040FB" strokeWidth="1" />
    <circle cx="40" cy="30" r="3.5" fill="#180D1D" stroke="#E040FB" strokeWidth="1" />
    {/* Mini Waveform */}
    <path d="M16 52 L22 48 L28 54 L34 46 L40 52 L48 48" stroke="#E040FB" strokeWidth="1.5" fill="none" />
  </svg>
);

/* 7. Mystery Game: Arcade D-Pad & Controller */
const MysteryGameArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="20" width="44" height="26" fill="#131B10" stroke="#3D5A2E" strokeWidth="1.5" rx="3" />
    {/* D-Pad Cross */}
    <rect x="18" y="26" width="12" height="4" fill="#78A94B" />
    <rect x="22" y="22" width="4" height="12" fill="#78A94B" />
    {/* Action Buttons */}
    <circle cx="40" cy="31" r="2.5" fill="#93CE5E" />
    <circle cx="46" cy="27" r="2.5" fill="#F5DA52" />
  </svg>
);

/* 8. Mystery Country: Globe & Compass Lat/Long */
const MysteryCountryArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="20" fill="#1A1012" stroke="#68242A" strokeWidth="1.5" />
    {/* Meridian & Parallel Arcs */}
    <ellipse cx="32" cy="32" rx="10" ry="20" stroke="#FF5252" strokeWidth="1" fill="none" opacity="0.6" />
    <line x1="12" y1="32" x2="52" y2="32" stroke="#FF5252" strokeWidth="1" opacity="0.6" />
    <circle cx="32" cy="32" r="3" fill="#FF5252" />
  </svg>
);

/* 9. Mystery City: Skyscraper Grid Blueprint */
const MysteryCityArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <rect x="10" y="12" width="44" height="40" fill="#0C1420" stroke="#233E61" strokeWidth="1.5" />
    {/* City Silhouette */}
    <rect x="16" y="28" width="8" height="22" fill="#3A587F" />
    <rect x="26" y="18" width="12" height="32" fill="#4B6E9E" />
    <rect x="40" y="32" width="8" height="18" fill="#3A587F" />
    {/* Location Pin */}
    <circle cx="32" cy="24" r="2.5" fill="#FFB74D" />
  </svg>
);

/* 10. Mystery Food: Steaming Banquet Cloche */
const MysteryFoodArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    {/* Platter Base */}
    <rect x="10" y="44" width="44" height="4" fill="#6E441B" stroke="#A86F37" strokeWidth="1" />
    {/* Cloche Dome */}
    <path d="M16 44 C16 26, 48 26, 48 44 Z" fill="#2E1B0E" stroke="#E6A15C" strokeWidth="1.5" />
    <circle cx="32" cy="24" r="3" fill="#E6A15C" />
    {/* Steam wisps */}
    <path d="M28 18 Q 26 14 30 10" stroke="#E8E5D9" strokeWidth="1.5" fill="none" opacity="0.6" />
    <path d="M36 18 Q 38 14 34 10" stroke="#E8E5D9" strokeWidth="1.5" fill="none" opacity="0.6" />
  </svg>
);

/* 11. Mystery Sport: Athletic Stadium Floodlights */
const MysterySportArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <circle cx="32" cy="32" r="20" fill="#101D11" stroke="#2B542E" strokeWidth="1.5" />
    {/* Crossed Sports Equipment Silhouette */}
    <line x1="20" y1="20" x2="44" y2="44" stroke="#81C784" strokeWidth="2.5" />
    <line x1="44" y1="20" x2="20" y2="44" stroke="#81C784" strokeWidth="2.5" />
    <circle cx="32" cy="32" r="5" fill="#E8E5D9" stroke="#388E3C" strokeWidth="1" />
  </svg>
);

/* 12. Mystery Team: Championship Banner Shield */
const MysteryTeamArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <polygon points="32,14 48,20 44,44 32,54 20,44 16,20" fill="#140E1B" stroke="#66225B" strokeWidth="1.5" />
    <polygon points="32,22 40,26 38,40 32,46 26,40 24,26" fill="#3D1236" />
    <circle cx="32" cy="32" r="3" fill="#FF4081" />
  </svg>
);

/* 13. Mystery Book: Stack of Tomes & Ribbon */
const MysteryBookArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.mysterySvg} ${isHovered ? styles.mysteryHovered : ''}`} viewBox="0 0 64 64" fill="none">
    <rect x="14" y="38" width="36" height="8" fill="#3E1A14" stroke="#8A3E31" strokeWidth="1" />
    <rect x="16" y="28" width="32" height="8" fill="#4E231B" stroke="#A84C3D" strokeWidth="1" />
    <rect x="20" y="18" width="24" height="8" fill="#662E24" stroke="#D16350" strokeWidth="1" />
    {/* Bookmark Ribbon */}
    <polygon points="32,18 36,18 34,32 32,30 30,32" fill="#FFD54F" />
  </svg>
);

/* ==========================================================================
   REVEALED COLLECTIBLE ARTWORK (Back of the Cards)
   ========================================================================== */

export const CollectibleArt: React.FC<{ id: string; isHovered: boolean }> = ({ id, isHovered }) => {
  switch (id) {
    case 'bob-odenkirk':
      return <BobOdenkirkArt isHovered={isHovered} />;
    case 'interstellar':
      return <InterstellarArt isHovered={isHovered} />;
    case 'stranger-things':
      return <StrangerThingsArt isHovered={isHovered} />;
    case 'jesse-pinkman':
      return <JessePinkmanArt isHovered={isHovered} />;
    case 'scifi':
      return <SciFiArt isHovered={isHovered} />;
    case 'let-it-happen':
      return <LetItHappenArt isHovered={isHovered} />;
    case 'cities-skylines':
      return <CitiesSkylinesArt isHovered={isHovered} />;
    case 'japan':
      return <JapanArt isHovered={isHovered} />;
    case 'new-york-city':
      return <NewYorkCityArt isHovered={isHovered} />;
    case 'dosa':
      return <DosaArt isHovered={isHovered} />;
    case 'cricket':
      return <CricketArt isHovered={isHovered} />;
    case 'rajasthan-royals':
      return <RajasthanRoyalsArt isHovered={isHovered} />;
    case 'harry-potter':
      return <HarryPotterArt isHovered={isHovered} />;
    default:
      return null;
  }
};

/* 1. Bob Odenkirk: Miniature Framed Cinema Portrait */
const BobOdenkirkArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="12" y="8" width="56" height="64" fill="#1C180A" stroke="#C29B2D" strokeWidth="2" />
    <rect x="14" y="10" width="52" height="60" fill="#0E100D" />
    <rect x="12" y="8" width="4" height="4" fill="#F5DA52" />
    <rect x="64" y="8" width="4" height="4" fill="#F5DA52" />
    <rect x="12" y="68" width="4" height="4" fill="#F5DA52" />
    <rect x="64" y="68" width="4" height="4" fill="#F5DA52" />
    <polygon
      points="20,10 60,10 68,70 12,70"
      fill="rgba(245, 218, 82, 0.08)"
      className={isHovered ? styles.spotlightActive : ''}
    />
    <rect x="18" y="14" width="44" height="8" fill="#1B1E19" />
    <rect x="22" y="14" width="6" height="8" fill="#E8E5D9" />
    <rect x="34" y="14" width="6" height="8" fill="#E8E5D9" />
    <rect x="46" y="14" width="6" height="8" fill="#E8E5D9" />
    <rect x="34" y="26" width="12" height="12" fill="#E8E5D9" />
    <rect x="32" y="24" width="16" height="4" fill="#6B5B45" />
    <rect x="32" y="28" width="4" height="4" fill="#6B5B45" />
    <polygon points="24,48 56,48 52,38 28,38" fill="#2E3748" />
    <polygon points="37,38 43,38 40,44" fill="#FFFFFF" />
    <polygon points="39,43 41,43 42,56 38,56" fill="#E53935" />
    <polygon points="40,60 42,65 47,65 43,68 45,73 40,70 35,73 37,68 33,65 38,65" fill="#F5DA52" />
  </svg>
);

/* 2. Interstellar: Gargantua Black Hole & Gravitational Lensing */
const InterstellarArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#06070B" />
    <rect x="14" y="18" width="1.5" height="1.5" fill="#FFFFFF" opacity="0.8" />
    <rect x="66" y="22" width="1" height="1" fill="#4AEDD9" opacity="0.9" />
    <rect x="20" y="60" width="1.5" height="1.5" fill="#FFFFFF" opacity="0.7" />
    <rect x="62" y="58" width="1" height="1" fill="#FFB74D" opacity="0.8" />
    <ellipse
      cx="40"
      cy="40"
      rx="28"
      ry="12"
      stroke="#FFB74D"
      strokeWidth="2.5"
      fill="none"
      opacity="0.95"
      className={isHovered ? styles.orbitSpin : ''}
    />
    <ellipse
      cx="40"
      cy="40"
      rx="24"
      ry="8"
      stroke="#FFE082"
      strokeWidth="1.5"
      fill="none"
      opacity="0.8"
    />
    <line x1="8" y1="40" x2="72" y2="40" stroke="#FFA726" strokeWidth="3" opacity="0.9" />
    <line x1="16" y1="40" x2="64" y2="40" stroke="#FFF8E1" strokeWidth="1.5" />
    <circle cx="40" cy="40" r="14" fill="#000000" stroke="#FFCC80" strokeWidth="1.5" />
    <g className={isHovered ? styles.shipOrbit : ''}>
      <circle cx="28" cy="30" r="2" fill="#E8E5D9" />
      <rect x="26" y="29" width="4" height="2" fill="#999B92" />
    </g>
  </svg>
);

/* 3. Stranger Things: The Upside Down Red Rift */
const StrangerThingsArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#0D0608" stroke="#381016" strokeWidth="2" />
    <rect x="10" y="10" width="60" height="60" fill="rgba(255, 34, 68, 0.12)" />
    <path
      d="M16 72 Q 26 50 34 40 T 42 22 T 40 8"
      stroke="#4A1018"
      strokeWidth="3.5"
      fill="none"
    />
    <path
      d="M64 72 Q 54 48 46 38 T 38 18 T 40 8"
      stroke="#380A10"
      strokeWidth="3"
      fill="none"
    />
    <polygon
      points="40,12 45,34 52,48 42,66 38,66 28,48 35,34"
      fill="#FF1744"
      opacity="0.85"
      className={isHovered ? styles.riftGlow : ''}
    />
    <polygon points="40,20 43,36 47,48 41,60 39,60 33,48 37,36" fill="#FFE082" />
    <circle cx="22" cy="24" r="1.5" fill="#FF5252" className={isHovered ? styles.floatingSpore : ''} />
    <circle cx="58" cy="30" r="1" fill="#FF8A80" />
    <circle cx="28" cy="56" r="1.2" fill="#FF5252" />
    <circle cx="52" cy="62" r="1.5" fill="#FF1744" />
  </svg>
);

/* 4. Jesse Pinkman: Hazmat Suit & Lab Beaker */
const JessePinkmanArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#11160C" stroke="#2B3618" strokeWidth="2" />
    <rect x="26" y="14" width="28" height="24" fill="#F5DA52" />
    <rect x="30" y="18" width="20" height="12" fill="#1C2118" />
    <rect x="34" y="28" width="12" height="8" fill="#4B5640" />
    <circle cx="36" cy="32" r="2" fill="#A8B898" />
    <circle cx="44" cy="32" r="2" fill="#A8B898" />
    <path
      d="M38 42 L38 48 L28 66 L52 66 L42 48 L42 42 Z"
      fill="rgba(74, 237, 217, 0.25)"
      stroke="#4AEDD9"
      strokeWidth="2"
    />
    <polygon points="30,64 50,64 45,54 35,54" fill="#00E5FF" opacity="0.85" />
    <polygon points="56,66 62,56 65,66" fill="#40C4FF" />
    <polygon points="63,66 66,60 69,66" fill="#80D8FF" />
    <polygon points="15,66 19,58 22,66" fill="#00B0FF" />
    <circle
      cx="40"
      cy="56"
      r="1.5"
      fill="#FFFFFF"
      className={isHovered ? styles.bubbleRise : ''}
    />
  </svg>
);

/* 5. Sci-Fi: Holographic Cyber Tesseract Core */
const SciFiArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#050C13" stroke="#00B0FF" strokeWidth="2" />
    <line x1="12" y1="40" x2="68" y2="40" stroke="rgba(0, 229, 255, 0.2)" strokeDasharray="2 2" />
    <line x1="40" y1="12" x2="40" y2="68" stroke="rgba(0, 229, 255, 0.2)" strokeDasharray="2 2" />
    <polygon points="40,16 62,28 62,52 40,64 18,52 18,28" stroke="#00E5FF" strokeWidth="2" fill="none" />
    <polygon
      points="40,26 52,33 52,47 40,54 28,47 28,33"
      fill="rgba(0, 229, 255, 0.3)"
      stroke="#80D8FF"
      strokeWidth="1.5"
      className={isHovered ? styles.corePulse : ''}
    />
    <line x1="18" y1="28" x2="28" y2="33" stroke="#00E5FF" strokeWidth="1.5" />
    <line x1="62" y1="28" x2="52" y2="33" stroke="#00E5FF" strokeWidth="1.5" />
    <line x1="62" y1="52" x2="52" y2="47" stroke="#00E5FF" strokeWidth="1.5" />
    <line x1="18" y1="52" x2="28" y2="47" stroke="#00E5FF" strokeWidth="1.5" />
    <line x1="40" y1="16" x2="40" y2="26" stroke="#00E5FF" strokeWidth="1.5" />
    <line x1="40" y1="64" x2="40" y2="54" stroke="#00E5FF" strokeWidth="1.5" />
    <circle cx="40" cy="40" r="4" fill="#FFFFFF" />
  </svg>
);

/* 6. Let It Happen: Spinning Vinyl Record & Equalizer */
const LetItHappenArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#140D18" stroke="#7B1FA2" strokeWidth="2" />
    <g className={isHovered ? styles.vinylSpinFast : styles.vinylSpinSlow}>
      <circle cx="40" cy="38" r="24" fill="#111111" stroke="#333333" strokeWidth="1" />
      <circle cx="40" cy="38" r="20" stroke="#222222" strokeWidth="1" fill="none" />
      <circle cx="40" cy="38" r="16" stroke="#2a2a2a" strokeWidth="1" fill="none" />
      <circle cx="40" cy="38" r="10" fill="#E040FB" />
      <circle cx="40" cy="38" r="6" fill="#00E5FF" />
      <circle cx="40" cy="38" r="2.5" fill="#FFD54F" />
      <circle cx="40" cy="38" r="1" fill="#111111" />
    </g>
    <g className={styles.equalizerRow}>
      <rect x="14" y={isHovered ? '62' : '65'} width="4" height={isHovered ? '9' : '6'} fill="#E040FB" />
      <rect x="22" y={isHovered ? '58' : '63'} width="4" height={isHovered ? '13' : '8'} fill="#7C4DFF" />
      <rect x="30" y={isHovered ? '54' : '61'} width="4" height={isHovered ? '17' : '10'} fill="#00E5FF" />
      <rect x="38" y={isHovered ? '52' : '59'} width="4" height={isHovered ? '19' : '12'} fill="#69F0AE" />
      <rect x="46" y={isHovered ? '55' : '62'} width="4" height={isHovered ? '16' : '9'} fill="#FFD54F" />
      <rect x="54" y={isHovered ? '60' : '64'} width="4" height={isHovered ? '11' : '7'} fill="#FF5252" />
      <rect x="62" y={isHovered ? '63' : '66'} width="4" height={isHovered ? '8' : '5'} fill="#E040FB" />
    </g>
  </svg>
);

/* 7. Cities: Skylines: Miniature Isometric Voxel City */
const CitiesSkylinesArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#121815" stroke="#364936" strokeWidth="2" />
    <rect x="12" y="52" width="18" height="14" fill="#2E4A28" />
    <rect x="50" y="52" width="18" height="14" fill="#1A3B54" />
    <rect x="30" y="12" width="20" height="58" fill="#2B3029" />
    <line x1="40" y1="14" x2="40" y2="68" stroke="#F5DA52" strokeWidth="1.5" strokeDasharray="3 3" />
    <rect
      x="38"
      y="48"
      width="4"
      height="6"
      fill="#FF5252"
      className={isHovered ? styles.carDrive : ''}
    />
    <polygon points="26,44 38,36 38,18 26,24" fill="#78A94B" />
    <polygon points="38,36 54,44 54,24 38,18" fill="#5E833B" />
    <rect x="42" y="26" width="3" height="3" fill="#FFE082" />
    <rect x="48" y="32" width="3" height="3" fill="#FFE082" />
    <rect x="30" y="28" width="3" height="3" fill="#FFFFFF" />
    <polygon points="60,48 64,16 66,16 70,48" fill="#999B92" />
    <line x1="65" y1="20" x2="52" y2="48" stroke="#C2C4BC" strokeWidth="1" />
  </svg>
);

/* 8. Japan: Miniature Mount Fuji & Torii Gate */
const JapanArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#140F11" stroke="#4A181C" strokeWidth="2" />
    <circle cx="40" cy="30" r="14" fill="#D32F2F" />
    <polygon points="12,62 40,24 68,62" fill="#283344" />
    <polygon points="33,33 40,24 47,33 44,37 40,34 36,38" fill="#FFFFFF" />
    <rect x="22" y="44" width="36" height="4" fill="#E53935" />
    <rect x="26" y="48" width="28" height="2" fill="#E53935" />
    <rect x="28" y="48" width="4" height="20" fill="#C62828" />
    <rect x="48" y="48" width="4" height="20" fill="#C62828" />
    <rect
      x="18"
      y="22"
      width="2.5"
      height="2.5"
      fill="#F48FB1"
      className={isHovered ? styles.sakuraDrift : ''}
    />
    <rect x="62" y="38" width="2" height="2" fill="#F8BBD0" />
    <rect x="26" y="38" width="2" height="2" fill="#F48FB1" />
  </svg>
);

/* 9. New York City: Art Deco Skyscraper Skyline */
const NewYorkCityArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#0A0E17" stroke="#25354D" strokeWidth="2" />
    <circle cx="18" cy="18" r="1" fill="#FFFFFF" opacity="0.6" />
    <circle cx="62" cy="16" r="1" fill="#FFFFFF" opacity="0.8" />
    <rect x="39" y="12" width="2" height="12" fill="#E8E5D9" />
    <circle
      cx="40"
      cy="12"
      r="2"
      fill="#FFD54F"
      className={isHovered ? styles.beaconPulse : ''}
    />
    <polygon points="36,24 44,24 46,36 34,36" fill="#4B607E" />
    <rect x="32" y="36" width="16" height="18" fill="#364966" />
    <rect x="28" y="54" width="24" height="16" fill="#24344D" />
    <rect x="14" y="42" width="12" height="28" fill="#1C283B" />
    <rect x="54" y="38" width="14" height="32" fill="#182335" />
    <rect x="35" y="40" width="2" height="3" fill="#FFE082" />
    <rect x="43" y="40" width="2" height="3" fill="#FFE082" />
    <rect x="35" y="46" width="2" height="3" fill="#FFE082" />
    <rect x="43" y="46" width="2" height="3" fill="#FFFFFF" />
    <rect x="32" y="58" width="3" height="4" fill="#FFE082" />
    <rect x="45" y="58" width="3" height="4" fill="#FFE082" />
    <rect x="18" y="68" width="5" height="2" fill="#F5DA52" />
    <rect x="52" y="68" width="5" height="2" fill="#F5DA52" />
  </svg>
);

/* 10. Dosa: Crisp Rolled Masala Dosa on Banana Leaf */
const DosaArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#17120C" stroke="#4A341C" strokeWidth="2" />
    <polygon points="12,50 68,36 66,66 16,68" fill="#3B692B" stroke="#528E3C" strokeWidth="1" />
    <line x1="14" y1="58" x2="66" y2="52" stroke="#2D5220" strokeWidth="1.5" />
    <polygon points="16,42 62,32 64,48 18,58" fill="#E6A15C" />
    <polygon points="28,40 50,35 52,43 30,48" fill="#C7772D" />
    <rect x="36" y="38" width="10" height="4" fill="#8C4914" />
    <circle cx="28" cy="62" r="5" fill="#E8E5D9" stroke="#7D7F77" strokeWidth="1" />
    <circle cx="28" cy="62" r="2" fill="#528E3C" />
    <circle cx="44" cy="61" r="5" fill="#BF360C" stroke="#7D7F77" strokeWidth="1" />
    <circle cx="44" cy="61" r="2" fill="#F5DA52" />
    <path
      d="M32 28 Q 30 22 34 16"
      stroke="rgba(232, 229, 217, 0.6)"
      strokeWidth="1.5"
      fill="none"
      className={isHovered ? styles.steamRise : ''}
    />
    <path
      d="M44 26 Q 46 20 42 14"
      stroke="rgba(232, 229, 217, 0.5)"
      strokeWidth="1.5"
      fill="none"
      className={isHovered ? styles.steamRise : ''}
    />
  </svg>
);

/* 11. Cricket: Willow Bat & Red Leather Seam Ball */
const CricketArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#0F1810" stroke="#254228" strokeWidth="2" />
    <rect x="48" y="24" width="2" height="32" fill="#C29B62" />
    <rect x="54" y="24" width="2" height="32" fill="#C29B62" />
    <rect x="60" y="24" width="2" height="32" fill="#C29B62" />
    <rect x="46" y="22" width="18" height="2" fill="#E5C38C" />
    <g className={isHovered ? styles.batTilt : ''}>
      <rect x="18" y="14" width="5" height="18" fill="#ECEFF1" stroke="#90A4AE" strokeWidth="0.5" />
      <rect x="18" y="14" width="5" height="6" fill="#78A94B" />
      <polygon points="15,32 26,32 30,68 18,68" fill="#E0BC82" stroke="#AA824B" strokeWidth="1" />
      <line x1="22" y1="32" x2="24" y2="68" stroke="#CAA167" strokeWidth="1.5" />
    </g>
    <circle cx="40" cy="56" r="10" fill="#B71C1C" stroke="#7F0000" strokeWidth="1" />
    <path
      d="M32 50 Q 40 56 48 62"
      stroke="#FFFFFF"
      strokeWidth="1.5"
      strokeDasharray="2 1"
      fill="none"
    />
    <circle
      cx="36"
      cy="52"
      r="2"
      fill="#FF8A80"
      opacity="0.9"
      className={isHovered ? styles.ballGlint : ''}
    />
  </svg>
);

/* 12. Rajasthan Royals: Royal Pink & Blue Crest Emblem */
const RajasthanRoyalsArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#0E121E" stroke="#1D2A47" strokeWidth="2" />
    <polygon points="40,24 64,28 60,56 40,70 20,56 16,28" fill="#0D47A1" stroke="#1565C0" strokeWidth="1.5" />
    <polygon points="16,34 40,48 40,58 18,48" fill="#E91E63" />
    <polygon points="64,34 40,48 40,58 62,48" fill="#E91E63" />
    <polygon
      points="28,24 32,14 40,20 48,14 52,24"
      fill="#FFD54F"
      stroke="#FFA000"
      strokeWidth="1"
      className={isHovered ? styles.crownGlint : ''}
    />
    <circle cx="32" cy="14" r="1.5" fill="#E91E63" />
    <circle cx="40" cy="20" r="1.5" fill="#00E5FF" />
    <circle cx="48" cy="14" r="1.5" fill="#E91E63" />
    <text
      x="40"
      y="44"
      textAnchor="middle"
      fill="#FFD54F"
      fontFamily="monospace"
      fontSize="12"
      fontWeight="bold"
      letterSpacing="1"
    >
      RR
    </text>
    <line x1="22" y1="18" x2="58" y2="34" stroke="#FFE082" strokeWidth="1.5" opacity="0.6" />
    <line x1="58" y1="18" x2="22" y2="34" stroke="#FFE082" strokeWidth="1.5" opacity="0.6" />
  </svg>
);

/* 13. Harry Potter: Magical Spellbook & Lightning Scar */
const HarryPotterArt: React.FC<ArtProps> = ({ isHovered }) => (
  <svg className={`${styles.artSvg} ${isHovered ? styles.artHovered : ''}`} viewBox="0 0 80 80" fill="none">
    <rect x="8" y="8" width="64" height="64" fill="#130D0C" stroke="#3D201A" strokeWidth="2" />
    <g className={isHovered ? styles.bookFloat : ''}>
      <rect x="20" y="16" width="40" height="50" rx="1" fill="#4A1512" stroke="#8D2721" strokeWidth="1.5" />
      <rect x="17" y="16" width="6" height="50" fill="#2E0C0A" />
      <rect x="17" y="24" width="6" height="2" fill="#FFD54F" />
      <rect x="17" y="40" width="6" height="2" fill="#FFD54F" />
      <rect x="17" y="56" width="6" height="2" fill="#FFD54F" />
      <polygon points="20,16 28,16 20,24" fill="#FFD54F" />
      <polygon points="60,16 52,16 60,24" fill="#FFD54F" />
      <polygon points="20,66 28,66 20,58" fill="#FFD54F" />
      <polygon points="60,66 52,66 60,58" fill="#FFD54F" />
      <polygon
        points="42,26 34,40 40,40 36,54 46,38 40,38"
        fill="#FFD54F"
        className={isHovered ? styles.scarGlow : ''}
      />
    </g>
    <circle
      cx="24"
      cy="24"
      r="1.5"
      fill="#FFE082"
      className={isHovered ? styles.magicSparkle : ''}
    />
    <circle cx="58" cy="28" r="1.5" fill="#FFE082" />
    <circle cx="54" cy="58" r="1.5" fill="#FFD54F" />
  </svg>
);
