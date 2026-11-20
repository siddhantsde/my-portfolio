import React from 'react';

/**
 * 01. Retail Analytics Voxel Build:
 * Isometric voxel pedestal with stepped data crystal columns (Emerald, Gold, Diamond)
 */
export const AnalyticsVoxelBuild: React.FC = () => (
  <svg width="100%" height="110" viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Base Obsidian Pedestal (Isometric Block) */}
    <g transform="translate(100, 32)">
      {/* Top Face */}
      <polygon points="0,-16 60,14 0,44 -60,14" fill="#20251C" stroke="#2D3528" strokeWidth="1" />
      {/* Left Face */}
      <polygon points="-60,14 0,44 0,62 -60,32" fill="#151812" />
      {/* Right Face */}
      <polygon points="0,44 60,14 60,32 0,62" fill="#0C0E0A" />

      {/* Grid line accents on pedestal */}
      <line x1="-30" y1="-1" x2="30" y2="29" stroke="#2D3528" strokeWidth="1" />
      <line x1="30" y1="-1" x2="-30" y2="29" stroke="#2D3528" strokeWidth="1" />

      {/* Column 1: Lower Amber/Dirt Bar (Left) */}
      <g transform="translate(-24, 0)">
        {/* Top */}
        <polygon points="0,-8 14,-1 0,6 -14,-1" fill="#D49942" />
        {/* Left */}
        <polygon points="-14,-1 0,6 0,22 -14,15" fill="#A87328" />
        {/* Right */}
        <polygon points="0,6 14,-1 14,15 0,22" fill="#7A5217" />
      </g>

      {/* Column 2: Emerald Green Hero Bar (Center, Tall) */}
      <g transform="translate(0, -18)">
        {/* Top */}
        <polygon points="0,-10 16, -2 0,6 -16,-2" fill="#9CD85E" />
        {/* Left */}
        <polygon points="-16,-2 0,6 0,38 -16,30" fill="#78A94B" />
        {/* Right */}
        <polygon points="0,6 16,-2 16,30 0,38" fill="#4B6E2C" />
        {/* Highlight pixel on peak */}
        <rect x="-3" y="-8" width="6" height="3" fill="#C2F090" />
      </g>

      {/* Column 3: Cyan Diamond Bar (Right, Medium) */}
      <g transform="translate(24, -4)">
        {/* Top */}
        <polygon points="0,-8 14,-1 0,6 -14,-1" fill="#69D2C8" />
        {/* Left */}
        <polygon points="-14,-1 0,6 0,28 -14,21" fill="#42A89E" />
        {/* Right */}
        <polygon points="0,6 14,-1 14,21 0,28" fill="#287069" />
      </g>

      {/* Floating forecast trend vector line */}
      <polyline points="-24, -8 0, -28 24, -14" fill="none" stroke="#E8E5D9" strokeWidth="2" strokeDasharray="3 3" />
      <rect x="-2" y="-30" width="4" height="4" fill="#E8E5D9" />
    </g>
  </svg>
);

/**
 * 02. Virtual Herbal Garden Voxel Build:
 * Isometric botanical terrarium block with rich dirt strata, herbal sprout, and glass corners
 */
export const HerbalGardenVoxelBuild: React.FC = () => (
  <svg width="100%" height="110" viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(100, 32)">
      {/* Planter Pot Base Block */}
      {/* Top Soil Face */}
      <polygon points="0,-16 54,11 0,38 -54,11" fill="#5A4532" stroke="#433324" strokeWidth="1" />
      {/* Soil specks */}
      <polygon points="-12,4 -6,7 -12,10 -18,7" fill="#3D2E20" />
      <polygon points="12,16 18,19 12,22 6,19" fill="#3D2E20" />
      <polygon points="10,-2 16,1 10,4 4,1" fill="#755B43" />

      {/* Left Face of Planter (Clay / Dark Terracotta) */}
      <polygon points="-54,11 0,38 0,56 -54,29" fill="#7A4E39" />
      {/* Right Face of Planter */}
      <polygon points="0,38 54,11 54,29 0,56" fill="#543525" />

      {/* Wooden planter trim edge */}
      <polyline points="-54,11 0,38 54,11" stroke="#8C5C44" strokeWidth="2" fill="none" />

      {/* Glass Terrarium Corner Struts */}
      <line x1="-54" y1="11" x2="-54" y2="-12" stroke="rgba(180, 220, 240, 0.5)" strokeWidth="2" />
      <line x1="54" y1="11" x2="54" y2="-12" stroke="rgba(180, 220, 240, 0.4)" strokeWidth="2" />
      <line x1="0" y1="38" x2="0" y2="15" stroke="rgba(180, 220, 240, 0.6)" strokeWidth="2" />

      {/* Sprouting Medicinal Herbal Plant (Center) */}
      {/* Main Stem */}
      <rect x="-2" y="-12" width="4" height="24" fill="#3E6B28" />

      {/* Left Leaf Layer */}
      <g transform="translate(-16, -6)">
        <polygon points="0,-6 14,-1 0,4 -14,-1" fill="#88C44E" />
        <polygon points="-14,-1 0,4 0,8 -14,3" fill="#659635" />
        <polygon points="0,4 14,-1 14,3 0,8" fill="#4B7224" />
      </g>

      {/* Right Leaf Layer */}
      <g transform="translate(16, -14)">
        <polygon points="0,-6 14,-1 0,4 -14,-1" fill="#9CD85E" />
        <polygon points="-14,-1 0,4 0,8 -14,3" fill="#78A94B" />
        <polygon points="0,4 14,-1 14,3 0,8" fill="#588034" />
      </g>

      {/* Crown Sprout & Herbal Bud */}
      <g transform="translate(0, -22)">
        <polygon points="0,-6 10,-1 0,4 -10,-1" fill="#B3EB6E" />
        {/* Tiny medicinal blossom */}
        <rect x="-3" y="-12" width="6" height="6" fill="#F4D35E" />
        <rect x="-1" y="-10" width="2" height="2" fill="#E8E5D9" />
      </g>

      {/* SIH Hackathon Ribbon Badge Accent */}
      <g transform="translate(32, 22)">
        <polygon points="0,-4 10,1 0,6 -10,1" fill="#E76F51" />
        <polygon points="-10,1 0,6 0,10 -10,5" fill="#C44B2D" />
        <polygon points="0,6 10,1 10,5 0,10" fill="#9B341B" />
      </g>
    </g>
  </svg>
);

/**
 * 03. Codorium Voxel Build:
 * Isometric coder workstation / glowing monitor block displaying syntax on stone desk
 */
export const CodoriumVoxelBuild: React.FC = () => (
  <svg width="100%" height="110" viewBox="0 0 200 110" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g transform="translate(100, 32)">
      {/* Stone Desk Surface */}
      {/* Top */}
      <polygon points="0,-16 56,12 0,40 -56,12" fill="#3D4238" stroke="#4C5446" strokeWidth="1" />
      {/* Left Face */}
      <polygon points="-56,12 0,40 0,58 -56,30" fill="#282D24" />
      {/* Right Face */}
      <polygon points="0,40 56,12 56,30 0,58" fill="#1C201A" />

      {/* Keyboard Matrix Block on Desk */}
      <g transform="translate(-14, 18)">
        <polygon points="0,-5 18,4 0,13 -18,4" fill="#1E221B" stroke="#2F362A" strokeWidth="1" />
        {/* Pixel Keys */}
        <rect x="-10" y="2" width="4" height="2" fill="#585A54" />
        <rect x="-4" y="5" width="8" height="2" fill="#78A94B" />
        <rect x="6" y="2" width="4" height="2" fill="#585A54" />
      </g>

      {/* Monitor Stand Base */}
      <polygon points="0,-2 10,3 0,8 -10,3" fill="#20241E" />
      <rect x="-2" y="-12" width="4" height="10" fill="#3A4035" />

      {/* Upright Monitor Block (Isometric Screen Facing Front-Left) */}
      <g transform="translate(0, -18)">
        {/* Screen Casing (Angled Slab) */}
        {/* Top of Monitor */}
        <polygon points="0,-18 36,0 0,18 -36,0" fill="#2D3328" />
        {/* Left Face (Main Screen Display) */}
        <polygon points="-36,0 0,18 0,38 -36,20" fill="#121511" stroke="#3D4537" strokeWidth="1" />
        {/* Right Face (Side of monitor) */}
        <polygon points="0,18 36,0 36,20 0,38" fill="#1D221A" />

        {/* Glowing Syntax Code Lines on Screen */}
        <line x1="-30" y1="8" x2="-14" y2="16" stroke="#78A94B" strokeWidth="2" />
        <line x1="-30" y1="14" x2="-8" y2="25" stroke="#93CE5E" strokeWidth="2" />
        <line x1="-22" y1="20" x2="-12" y2="25" stroke="#E8E5D9" strokeWidth="2" />
        <line x1="-30" y1="26" x2="-18" y2="32" stroke="#4AB3A9" strokeWidth="2" />
      </g>

      {/* Redstone Indicator Lamp on the Desk */}
      <g transform="translate(30, 8)">
        <polygon points="0,-4 7,0 0,4 -7,0" fill="#E63946" />
        <polygon points="-7,0 0,4 0,8 -7,4" fill="#B51726" />
        <polygon points="0,4 7,0 7,4 0,8" fill="#7D0C17" />
        {/* Glow halo */}
        <circle cx="0" cy="2" r="6" fill="rgba(230, 57, 70, 0.25)" />
      </g>
    </g>
  </svg>
);
