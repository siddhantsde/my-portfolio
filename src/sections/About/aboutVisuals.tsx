import React from 'react';

/**
 * Bespoke 32x32 Pixel-Art Avatar representing Siddhant Khandelwal
 * Crisp voxel proportions, dark hair, wireframe glasses, obsidian hoodie with grass-green trim.
 */
export const SiddhantAvatarSvg: React.FC<{ isBlinking?: boolean }> = () => (
  <svg
    width="100%"
    height="100%"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    shapeRendering="crispEdges"
  >
    {/* Background Voxel Shadow */}
    <rect x="6" y="4" width="20" height="24" fill="#0E110C" opacity="0.3" />

    {/* --- HAIR LAYER --- */}
    {/* Main Hair Volume */}
    <rect x="8" y="3" width="16" height="6" fill="#24211D" />
    <rect x="7" y="4" width="18" height="5" fill="#24211D" />
    <rect x="6" y="6" width="3" height="8" fill="#24211D" />
    <rect x="23" y="6" width="3" height="8" fill="#24211D" />
    {/* Hair Highlights & Texture */}
    <rect x="9" y="3" width="6" height="2" fill="#3B352E" />
    <rect x="16" y="4" width="7" height="2" fill="#3B352E" />
    <rect x="7" y="5" width="2" height="3" fill="#3B352E" />
    {/* Hair Fringe / Side Parting */}
    <rect x="9" y="8" width="4" height="2" fill="#24211D" />
    <rect x="14" y="8" width="8" height="1" fill="#24211D" />

    {/* --- FACE & SKIN LAYER --- */}
    <rect x="9" y="8" width="14" height="12" fill="#D49B6A" />
    {/* Skin Shading (jawline, cheeks) */}
    <rect x="9" y="18" width="14" height="2" fill="#BF8555" />
    <rect x="8" y="11" width="1" height="5" fill="#BF8555" />
    <rect x="23" y="11" width="1" height="5" fill="#BF8555" />
    <rect x="14" y="15" width="4" height="1" fill="#BF8555" /> {/* Nose shadow */}
    <rect x="13" y="18" width="6" height="1" fill="#9C6840" /> {/* Subtle mouth */}

    {/* --- WIREFRAME SPECTACLES & EYES --- */}
    {/* Spectacle Frames (Black/Dark Titanium) */}
    <rect x="10" y="11" width="5" height="4" fill="none" stroke="#161814" strokeWidth="1" />
    <rect x="17" y="11" width="5" height="4" fill="none" stroke="#161814" strokeWidth="1" />
    <rect x="15" y="12" width="2" height="1" fill="#161814" /> {/* Bridge */}
    <rect x="9" y="12" width="1" height="1" fill="#161814" />  {/* Left temple */}
    <rect x="22" y="12" width="1" height="1" fill="#161814" /> {/* Right temple */}

    {/* Eyes inside glasses */}
    <rect x="11" y="12" width="3" height="2" fill="#1E1915" />
    <rect x="18" y="12" width="3" height="2" fill="#1E1915" />
    {/* Eye Specular Glint */}
    <rect x="11" y="12" width="1" height="1" fill="#FFFFFF" />
    <rect x="18" y="12" width="1" height="1" fill="#FFFFFF" />
    {/* Lens Reflection Accent */}
    <rect x="13" y="14" width="1" height="1" fill="rgba(255,255,255,0.7)" />
    <rect x="20" y="14" width="1" height="1" fill="rgba(255,255,255,0.7)" />

    {/* --- NECK & COLLAR --- */}
    <rect x="13" y="20" width="6" height="3" fill="#C48B5C" />

    {/* --- HOODIE / ATTIRE (Obsidian with Grass-Green Trim) --- */}
    {/* Shoulder & Chest Base */}
    <rect x="5" y="23" width="22" height="9" fill="#171C14" />
    <rect x="4" y="25" width="24" height="7" fill="#171C14" />
    {/* Dark Forest Green Shading */}
    <rect x="7" y="23" width="18" height="4" fill="#253521" />
    {/* Grass-Green Collar / Zip Accent */}
    <rect x="15" y="22" width="2" height="10" fill="#78A94B" />
    <rect x="13" y="22" width="6" height="2" fill="#78A94B" />
    <rect x="14" y="24" width="4" height="1" fill="#93CE5E" />
    {/* Subtle Chest Seams */}
    <rect x="9" y="25" width="1" height="7" fill="#11140E" />
    <rect x="22" y="25" width="1" height="7" fill="#11140E" />
  </svg>
);

/**
 * 1. DATA INTEREST: Miniature Isometric Database Matrix / Ingestion Core
 */
export const InterestDataIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges">
    {/* Top Slab: Obsidian with Cyan Ingestion Pulse */}
    <polygon points="12,3 20,7 12,11 4,7" fill="#243348" stroke="#3B5377" strokeWidth="1" />
    <polygon points="12,5 17,7.5 12,10 7,7.5" fill="#4AEDD9" />
    <rect x="11" y="6.5" width="2" height="2" fill="#FFFFFF" />

    {/* Middle Slab: Relational Tier */}
    <polygon points="4,7 12,11 12,14 4,10" fill="#182333" />
    <polygon points="12,11 20,7 20,10 12,14" fill="#0F1722" />
    <line x1="12" y1="11" x2="12" y2="14" stroke="#4AEDD9" strokeWidth="1" />

    {/* Lower Slab: Emerald Storage Block */}
    <polygon points="4,11 12,15 12,18 4,14" fill="#1D2A1C" />
    <polygon points="12,15 20,11 20,14 12,18" fill="#131B12" />
    <rect x="7" y="13" width="2" height="2" fill="#78A94B" />
    <rect x="15" y="13" width="2" height="2" fill="#93CE5E" />

    {/* Base Substrate */}
    <polygon points="4,15 12,19 12,22 4,18" fill="#10150F" />
    <polygon points="12,19 20,15 20,18 12,22" fill="#0A0D09" />
  </svg>
);

/**
 * 2. SOFTWARE INTEREST: Miniature Voxel Terminal / Code Compiler Block
 */
export const InterestSoftwareIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges">
    {/* Terminal Bezel */}
    <rect x="3" y="3" width="18" height="15" fill="#171A14" stroke="#2B3525" strokeWidth="1" />
    {/* Screen Screen */}
    <rect x="5" y="5" width="14" height="11" fill="#0C0F0A" />
    {/* Titlebar Dots */}
    <rect x="5" y="4" width="2" height="1" fill="#E86C60" />
    <rect x="8" y="4" width="2" height="1" fill="#F0C050" />
    <rect x="11" y="4" width="2" height="1" fill="#78A94B" />
    {/* Code Braces { } & Prompt >_ */}
    {/* Left brace { */}
    <rect x="7" y="7" width="2" height="1" fill="#E8E5D9" />
    <rect x="6" y="8" width="1" height="3" fill="#E8E5D9" />
    <rect x="7" y="9" width="1" height="1" fill="#E8E5D9" />
    <rect x="7" y="11" width="2" height="1" fill="#E8E5D9" />
    {/* Green prompt >_ */}
    <rect x="11" y="8" width="1" height="1" fill="#78A94B" />
    <rect x="12" y="9" width="1" height="1" fill="#78A94B" />
    <rect x="11" y="10" width="1" height="1" fill="#78A94B" />
    <rect x="14" y="10" width="3" height="1" fill="#93CE5E" />
    {/* Terminal Stand */}
    <rect x="9" y="18" width="6" height="3" fill="#2B3525" />
    <rect x="6" y="21" width="12" height="1.5" fill="#1C2218" />
  </svg>
);

/**
 * 3. GEOGRAPHY INTEREST: Miniature Voxel Biome Block (Grass, Strata, Lake)
 */
export const InterestGeographyIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges">
    {/* Top Face: Lush Grass Surface with Miniature River/Lake */}
    <polygon points="12,3 21,7.5 12,12 3,7.5" fill="#78A94B" stroke="#5E8A37" strokeWidth="1" />
    {/* River inlet */}
    <polygon points="10,5 15,7.5 12,9 7,6.5" fill="#38BDF8" />
    <rect x="11" y="6.5" width="2" height="1" fill="#E0F2FE" />

    {/* Left Front Face: Dirt Stratum & Jagged Overhang */}
    <polygon points="3,7.5 12,12 12,17 3,12.5" fill="#8A7259" />
    <polygon points="3,7.5 12,12 12,13.5 3,9" fill="#527A2A" /> {/* Side grass fringe */}
    <rect x="5" y="11" width="2" height="2" fill="#5D4B39" />
    <rect x="8" y="13" width="2" height="2" fill="#A88B6F" />

    {/* Right Front Face: Shaded Dirt */}
    <polygon points="12,12 21,7.5 21,12.5 12,17" fill="#695440" />
    <polygon points="12,12 21,7.5 21,9 12,13.5" fill="#3C5C1E" />
    <rect x="15" y="12" width="2" height="2" fill="#4B3B2C" />

    {/* Stone Bedrock Base Underneath */}
    <polygon points="3,12.5 12,17 12,21 3,16.5" fill="#777B73" />
    <polygon points="12,17 21,12.5 21,16.5 12,21" fill="#585B55" />
    <rect x="7" y="17.5" width="2" height="1.5" fill="#999E94" />
  </svg>
);

/**
 * 4. MAPS INTEREST: Miniature Cartographer's Parchment Map & Compass Rose
 */
export const InterestMapsIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges">
    {/* Folded Parchment Base */}
    <rect x="3" y="4" width="18" height="16" fill="#D9C29E" stroke="#A88B63" strokeWidth="1" />
    <rect x="3" y="4" width="18" height="2" fill="#E8D5B7" />
    {/* Map Grid / Contour Meridians */}
    <line x1="3" y1="9" x2="21" y2="9" stroke="#BFA37E" strokeWidth="1" strokeDasharray="2 1" />
    <line x1="3" y1="14" x2="21" y2="14" stroke="#BFA37E" strokeWidth="1" strokeDasharray="2 1" />
    <line x1="9" y1="4" x2="9" y2="20" stroke="#BFA37E" strokeWidth="1" strokeDasharray="2 1" />
    <line x1="15" y1="4" x2="15" y2="20" stroke="#BFA37E" strokeWidth="1" strokeDasharray="2 1" />

    {/* Mountain Ridgeline symbol on map */}
    <polygon points="6,12 8,9 10,12" fill="#8A7259" />
    <polygon points="9,13 11,10 13,13" fill="#8A7259" />

    {/* Red Waypoint Cross ✕ (Location / Spawn Marker) */}
    <rect x="16" y="11" width="3" height="1" fill="#E52828" />
    <rect x="17" y="10" width="1" height="3" fill="#E52828" />
    <rect x="17" y="11" width="1" height="1" fill="#FFFFFF" />

    {/* Golden Compass Rose in Corner */}
    <circle cx="7" cy="16" r="2.5" fill="#F5DA52" stroke="#B89400" strokeWidth="0.5" />
    <polygon points="7,14.5 7.7,16 7,17.5 6.3,16" fill="#C40000" />
    <rect x="7" y="15.8" width="0.5" height="0.5" fill="#FFFFFF" />
  </svg>
);

/**
 * 5. GEOPOLITICS INTEREST: Miniature Boundary Sphere / Sovereign Flag Beacon
 */
export const InterestGeopoliticsIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" shapeRendering="crispEdges">
    {/* Dark Stone Pedestal */}
    <rect x="4" y="18" width="16" height="4" fill="#20251C" stroke="#333D2D" strokeWidth="1" />
    <rect x="2" y="21" width="20" height="2" fill="#141812" />

    {/* Globe / Sphere with Landmasses */}
    <rect x="6" y="4" width="12" height="12" rx="3" fill="#1E2A38" stroke="#374B61" strokeWidth="1" />
    {/* Continents & Territorial Boundaries (Green Land, Gold Borders) */}
    <rect x="7" y="6" width="4" height="4" fill="#78A94B" />
    <rect x="9" y="9" width="5" height="4" fill="#78A94B" />
    <rect x="13" y="6" width="3" height="3" fill="#78A94B" />
    {/* Boundary Meridian Lines */}
    <line x1="6" y1="10" x2="18" y2="10" stroke="#F5DA52" strokeWidth="1" />
    <line x1="12" y1="4" x2="12" y2="16" stroke="#F5DA52" strokeWidth="1" strokeDasharray="1 1" />

    {/* Diplomatic Green Flag Pin on top */}
    <line x1="16" y1="2" x2="16" y2="8" stroke="#E8E5D9" strokeWidth="1" />
    <polygon points="16,2 21,3.5 16,5" fill="#78A94B" />
    <rect x="15" y="1" width="2" height="1" fill="#F5DA52" />
  </svg>
);
