/**
 * Minecraft Endless Runner - Pixel Art Sprite Renderer
 * High-contrast, pixel-sharp Canvas drawing routines for Adventurer, Obstacles, and Environment.
 * Designed to be 100% visually identical to the Hero Banner explorer and Overworld aesthetic.
 */

export type AdventurerPose = 'run' | 'jump' | 'duck' | 'hit';

// Unified Color Palette (Identical to Hero Banner Explorer)
export const RUNNER_PALETTE = {
  // Outline & Deep Shadows
  outlineDark: '#080B07',
  outlinePhantom: '#060A14',

  // Hero Explorer Character (Identical to Hero Banner)
  skin: '#D9A477',
  skinShadow: '#BA8255',
  cap: '#3A3835', // Stone / Obsidian Adventurer Cap
  capBrim: '#262420',
  eye: '#1A1815',
  tunic: '#2F482F', // Forest / Olive Green Hero Tunic
  tunicShadow: '#1E331E',
  tunicTrim: '#3E5C3E',
  belt: '#5A422D', // Leather Belt
  buckle: '#F5DA52', // Golden Belt Buckle
  backpack: '#7A5A3D', // Rugged Explorer Backpack
  backpackStrap: '#4E3622',
  pants: '#1E2530', // Dark Adventurer Trousers
  boots: '#4A3B2B', // Leather Field Boots
  bootsTrim: '#2E1E12',

  // Cactus Obstacle (Vibrant chartreuse ridges & deep emerald with dark outlines)
  cactusDarkBorder: '#060E04',
  cactusGreen: '#337A18',
  cactusLight: '#7CEB38',
  cactusHighlight: '#BAF866',
  cactusShade: '#1E4C0D',
  cactusThorn: '#FFFFFF',

  // Magma Boulder (Incandescent glowing lava with dark basalt crust)
  magmaBorder: '#0A0605',
  magmaCrust: '#271612',
  magmaGlowRed: '#FF2A00',
  magmaGlowOrange: '#FF6D00',
  magmaGlowYellow: '#FFD600',
  magmaGlowCore: '#FFFFFF',

  // Stone Formation (High-brightness cobblestone with crisp dark mortar)
  stoneBorder: '#12160F',
  stoneHighlight: '#F1F4EB',
  stoneLight: '#D2D8CA',
  stoneMid: '#A8B09E',
  stoneDark: '#5E6655',
  stoneMortar: '#23291D',

  // Phantom (Electric neon wings, glowing lime eyes, dark sleek body)
  phantomBorder: '#050914',
  phantomBody: '#1D253A',
  phantomWingBase: '#2C3B5E',
  phantomWingNeon: '#00E5FF',
  phantomWingCyan: '#40C4FF',
  phantomEye: '#00FF44',

  // Environment (Identical to Hero Banner)
  grassTopDay: '#8FC753',
  grassSideDay: '#70A03C',
  grassDarkDay: '#57802D',
  dirtSideDay: '#8A7259',
  dirtDarkDay: '#524131',
  stoneSideDay: '#5C5E57',
  stoneTopDay: '#7F8279',

  grassTopNight: '#364B25',
  grassSideNight: '#243519',
  grassDarkNight: '#1A2512',
  dirtSideNight: '#433424',
  dirtDarkNight: '#241B13',
  stoneSideNight: '#2D302B',
  stoneTopNight: '#3D403A',
};

/**
 * Draw Adventurer Character (Identical to Hero Banner explorer)
 * With stone cap, olive green tunic, leather belt, golden buckle, and explorer backpack.
 * Base dimensions: width 26px (including backpack), height 38px
 */
export function drawAdventurer(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  pose: AdventurerPose,
  frame: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const p = RUNNER_PALETTE;

  if (pose === 'duck') {
    // ---------------- DUCKING / SLIDING POSE ----------------
    // Height: 22px, Width: 40px
    // Dark silhouette backing
    ctx.fillStyle = p.outlineDark;
    ctx.fillRect(0, 2, 42, 20);

    // Explorer Backpack trailing on back
    ctx.fillStyle = p.backpack;
    ctx.fillRect(2, 6, 8, 8);
    ctx.fillStyle = p.backpackStrap;
    ctx.fillRect(8, 7, 2, 6);

    // Legs trailing behind
    ctx.fillStyle = p.pants;
    ctx.fillRect(8, 12, 12, 6);
    ctx.fillStyle = p.boots;
    ctx.fillRect(1, 14, 7, 6);

    // Torso horizontal (Hero olive tunic)
    ctx.fillStyle = p.tunic;
    ctx.fillRect(16, 7, 16, 11);
    ctx.fillStyle = p.tunicShadow;
    ctx.fillRect(16, 14, 16, 4);

    // Leather belt & buckle
    ctx.fillStyle = p.belt;
    ctx.fillRect(16, 11, 4, 7);
    ctx.fillStyle = p.buckle;
    ctx.fillRect(17, 13, 2, 3);

    // Head ducked low
    ctx.fillStyle = p.skin;
    ctx.fillRect(30, 3, 10, 11);

    // Stone Cap
    ctx.fillStyle = p.cap;
    ctx.fillRect(28, 2, 13, 4);
    ctx.fillRect(28, 4, 3, 6);
    ctx.fillStyle = p.capBrim;
    ctx.fillRect(37, 5, 4, 2);

    // Eye looking forward
    ctx.fillStyle = p.eye;
    ctx.fillRect(37, 7, 2, 2);

    // Arm forward bracing
    ctx.fillStyle = p.skin;
    ctx.fillRect(32, 14, 7, 5);
  } else if (pose === 'jump') {
    // ---------------- JUMPING POSE ----------------
    // Dark outline backing
    ctx.fillStyle = p.outlineDark;
    ctx.fillRect(0, 0, 26, 38);

    // Explorer Backpack on back
    ctx.fillStyle = p.backpack;
    ctx.fillRect(2, 12, 6, 12);
    ctx.fillStyle = p.backpackStrap;
    ctx.fillRect(6, 14, 2, 8);

    // Head
    ctx.fillStyle = p.skin;
    ctx.fillRect(9, 2, 10, 10);

    // Stone Cap
    ctx.fillStyle = p.cap;
    ctx.fillRect(7, 0, 14, 5);
    ctx.fillRect(7, 3, 3, 6);
    ctx.fillStyle = p.capBrim;
    ctx.fillRect(17, 3, 4, 2);

    // Eye
    ctx.fillStyle = p.eye;
    ctx.fillRect(16, 6, 2, 2);

    // Torso (Hero olive green tunic)
    ctx.fillStyle = p.tunic;
    ctx.fillRect(8, 12, 12, 13);
    ctx.fillStyle = p.tunicShadow;
    ctx.fillRect(8, 21, 12, 4);

    // Leather Belt & Golden Buckle
    ctx.fillStyle = p.belt;
    ctx.fillRect(8, 20, 12, 3);
    ctx.fillStyle = p.buckle;
    ctx.fillRect(13, 20, 3, 3);

    // Arm angled backwards
    ctx.fillStyle = p.skin;
    ctx.fillRect(3, 13, 5, 8);

    // Legs tucked up in air
    ctx.fillStyle = p.pants;
    ctx.fillRect(8, 25, 6, 7);
    ctx.fillRect(14, 24, 6, 8);
    ctx.fillStyle = p.boots;
    ctx.fillRect(6, 31, 8, 6);
    ctx.fillRect(15, 30, 8, 6);
  } else if (pose === 'hit') {
    // ---------------- HIT / GAME OVER POSE ----------------
    ctx.translate(2, -2);
    ctx.fillStyle = p.outlineDark;
    ctx.fillRect(0, 0, 26, 38);

    // Backpack
    ctx.fillStyle = p.backpack;
    ctx.fillRect(0, 14, 6, 12);

    // Head with damage flash
    ctx.fillStyle = '#FF8A80';
    ctx.fillRect(8, 2, 10, 10);
    ctx.fillStyle = p.cap;
    ctx.fillRect(6, 1, 14, 4);

    // Crossed Eyes
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(13, 5, 4, 4);
    ctx.fillStyle = '#000000';
    ctx.fillRect(14, 6, 2, 2);

    // Red damage flash torso
    ctx.fillStyle = '#D32F2F';
    ctx.fillRect(7, 12, 12, 14);

    // Limbs sprawled
    ctx.fillStyle = p.pants;
    ctx.fillRect(4, 26, 6, 10);
    ctx.fillRect(14, 25, 7, 10);
    ctx.fillStyle = p.boots;
    ctx.fillRect(3, 34, 7, 4);
    ctx.fillRect(16, 33, 7, 4);
  } else {
    // ---------------- RUNNING CYCLE (4 FRAMES) ----------------
    const cycle = Math.floor(frame) % 4;
    const backpackBounce = cycle === 0 || cycle === 2 ? 0 : -1;

    // Dark silhouette backing
    ctx.fillStyle = p.outlineDark;
    ctx.fillRect(1, 0, 25, 38);

    // Explorer Backpack mounted on back (bounces rhythmically with footsteps)
    ctx.fillStyle = p.backpack;
    ctx.fillRect(2, 12 + backpackBounce, 6, 12);
    ctx.fillStyle = p.backpackStrap;
    ctx.fillRect(6, 14 + backpackBounce, 2, 8);

    // Head
    ctx.fillStyle = p.skin;
    ctx.fillRect(9, 2, 10, 10);

    // Stone Cap (Identical to Hero Banner Explorer)
    ctx.fillStyle = p.cap;
    ctx.fillRect(7, 0, 14, 5);
    ctx.fillRect(7, 3, 3, 6);
    ctx.fillStyle = p.capBrim;
    ctx.fillRect(17, 3, 4, 2);

    // Eye looking forward
    ctx.fillStyle = p.eye;
    ctx.fillRect(16, 6, 2, 2);

    // Torso (Hero olive green tunic #2F482F)
    ctx.fillStyle = p.tunic;
    ctx.fillRect(8, 12, 12, 13);
    ctx.fillStyle = p.tunicShadow;
    ctx.fillRect(8, 21, 12, 4);

    // Leather Belt & Golden Buckle
    ctx.fillStyle = p.belt;
    ctx.fillRect(8, 20, 12, 3);
    ctx.fillStyle = p.buckle;
    ctx.fillRect(13, 20, 3, 3);

    // Arms swing
    ctx.fillStyle = p.skin;
    if (cycle === 0) {
      ctx.fillRect(4, 14, 4, 7);
      ctx.fillRect(18, 15, 4, 6);
    } else if (cycle === 1) {
      ctx.fillRect(6, 14, 4, 7);
      ctx.fillRect(16, 14, 4, 7);
    } else if (cycle === 2) {
      ctx.fillRect(18, 13, 4, 8);
      ctx.fillRect(4, 15, 4, 6);
    } else {
      ctx.fillRect(6, 14, 4, 7);
      ctx.fillRect(16, 14, 4, 7);
    }

    // Legs alternate
    ctx.fillStyle = p.pants;
    if (cycle === 0) {
      ctx.fillRect(14, 24, 6, 8);
      ctx.fillRect(6, 24, 6, 8);
      ctx.fillStyle = p.boots;
      ctx.fillRect(15, 32, 7, 6);
      ctx.fillRect(4, 30, 6, 5);
    } else if (cycle === 1) {
      ctx.fillRect(9, 24, 5, 8);
      ctx.fillRect(14, 24, 5, 8);
      ctx.fillStyle = p.boots;
      ctx.fillRect(8, 32, 6, 6);
      ctx.fillRect(14, 32, 6, 6);
    } else if (cycle === 2) {
      ctx.fillRect(6, 24, 6, 8);
      ctx.fillRect(14, 24, 6, 8);
      ctx.fillStyle = p.boots;
      ctx.fillRect(5, 32, 7, 6);
      ctx.fillRect(16, 30, 6, 5);
    } else {
      ctx.fillRect(10, 24, 5, 8);
      ctx.fillRect(13, 24, 5, 8);
      ctx.fillStyle = p.boots;
      ctx.fillRect(9, 32, 6, 6);
      ctx.fillRect(13, 32, 6, 6);
    }
  }

  ctx.restore();
}

/**
 * Draw Minecraft Cactus Obstacle
 */
export function drawCactus(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  variant: 'small' | 'tall' | 'cluster'
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const p = RUNNER_PALETTE;

  if (variant === 'small') {
    // ---------------- SMALL CACTUS (width: 20px, height: 36px) ----------------
    ctx.fillStyle = p.cactusDarkBorder;
    ctx.fillRect(0, 0, 20, 36);

    ctx.fillStyle = p.cactusGreen;
    ctx.fillRect(2, 2, 16, 32);

    ctx.fillStyle = p.cactusShade;
    ctx.fillRect(2, 2, 3, 32);
    ctx.fillRect(15, 2, 3, 32);

    ctx.fillStyle = p.cactusLight;
    ctx.fillRect(6, 2, 3, 32);
    ctx.fillRect(11, 2, 3, 32);

    ctx.fillStyle = p.cactusHighlight;
    ctx.fillRect(7, 3, 1, 30);
    ctx.fillRect(12, 3, 1, 30);

    ctx.fillStyle = p.cactusThorn;
    ctx.fillRect(0, 6, 2, 3);
    ctx.fillRect(18, 14, 2, 3);
    ctx.fillRect(0, 22, 2, 3);
    ctx.fillRect(18, 26, 2, 3);
  } else if (variant === 'tall') {
    // ---------------- TALL CACTUS (width: 24px, height: 48px) ----------------
    ctx.fillStyle = p.cactusDarkBorder;
    ctx.fillRect(2, 0, 20, 48);
    ctx.fillRect(0, 12, 7, 14);
    ctx.fillRect(17, 22, 7, 14);

    ctx.fillStyle = p.cactusGreen;
    ctx.fillRect(4, 2, 16, 44);

    ctx.fillRect(2, 14, 5, 10);
    ctx.fillRect(2, 10, 4, 5);

    ctx.fillRect(17, 24, 5, 10);
    ctx.fillRect(18, 20, 4, 5);

    ctx.fillStyle = p.cactusShade;
    ctx.fillRect(4, 2, 3, 44);
    ctx.fillRect(17, 2, 3, 44);

    ctx.fillStyle = p.cactusLight;
    ctx.fillRect(8, 2, 3, 44);
    ctx.fillRect(13, 2, 3, 44);

    ctx.fillStyle = p.cactusHighlight;
    ctx.fillRect(9, 3, 1, 42);
    ctx.fillRect(14, 3, 1, 42);

    ctx.fillStyle = p.cactusThorn;
    ctx.fillRect(1, 9, 2, 2);
    ctx.fillRect(21, 19, 2, 2);
    ctx.fillRect(4, 34, 2, 2);
    ctx.fillRect(18, 40, 2, 2);
  } else {
    // ---------------- CACTUS CLUSTER (width: 46px, height: 44px) ----------------
    ctx.fillStyle = p.cactusDarkBorder;
    ctx.fillRect(0, 12, 15, 32);
    ctx.fillRect(15, 0, 16, 44);
    ctx.fillRect(31, 8, 15, 36);

    ctx.fillStyle = p.cactusGreen;
    ctx.fillRect(17, 2, 12, 40);
    ctx.fillStyle = p.cactusLight;
    ctx.fillRect(19, 2, 3, 40);
    ctx.fillRect(24, 2, 3, 40);
    ctx.fillStyle = p.cactusHighlight;
    ctx.fillRect(20, 3, 1, 38);

    ctx.fillStyle = p.cactusGreen;
    ctx.fillRect(2, 14, 11, 28);
    ctx.fillStyle = p.cactusLight;
    ctx.fillRect(4, 14, 3, 28);
    ctx.fillRect(8, 14, 3, 28);

    ctx.fillStyle = p.cactusGreen;
    ctx.fillRect(33, 10, 11, 32);
    ctx.fillStyle = p.cactusLight;
    ctx.fillRect(35, 10, 3, 32);
    ctx.fillRect(39, 10, 3, 32);

    ctx.fillStyle = p.cactusThorn;
    ctx.fillRect(0, 18, 2, 3);
    ctx.fillRect(13, 6, 2, 3);
    ctx.fillRect(29, 4, 2, 3);
    ctx.fillRect(44, 14, 2, 3);
  }

  ctx.restore();
}

/**
 * Draw Minecraft Magma Boulder Obstacle (width: 32px, height: 26px)
 */
export function drawMagmaBlock(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const p = RUNNER_PALETTE;

  ctx.fillStyle = p.magmaBorder;
  ctx.fillRect(0, 4, 32, 22);
  ctx.fillRect(2, 1, 28, 25);

  ctx.fillStyle = p.magmaCrust;
  ctx.fillRect(2, 3, 28, 21);

  const pulse = Math.sin(frame * 0.12) * 0.2 + 0.8;
  ctx.fillStyle = p.magmaGlowRed;
  ctx.fillRect(5, 5, 10, 5);
  ctx.fillRect(17, 7, 11, 5);
  ctx.fillRect(4, 13, 14, 5);
  ctx.fillRect(19, 14, 10, 7);

  ctx.fillStyle = p.magmaGlowYellow;
  ctx.fillRect(7, 6, 6, 3);
  ctx.fillRect(19, 8, 7, 3);
  ctx.fillRect(6, 14, 9, 3);
  ctx.fillRect(21, 16, 6, 4);

  ctx.fillStyle = p.magmaGlowCore;
  ctx.globalAlpha = pulse;
  ctx.fillRect(8, 7, 3, 2);
  ctx.fillRect(21, 9, 3, 2);
  ctx.fillRect(8, 15, 4, 2);
  ctx.fillRect(22, 17, 3, 2);
  ctx.globalAlpha = 1;

  ctx.restore();
}

/**
 * Draw Minecraft Stone / Cobblestone Formation (width: 26px, height: 32px)
 */
export function drawStoneFormation(ctx: CanvasRenderingContext2D, x: number, y: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const p = RUNNER_PALETTE;

  ctx.fillStyle = p.stoneBorder;
  ctx.fillRect(0, 0, 26, 32);

  ctx.fillStyle = p.stoneLight;
  ctx.fillRect(2, 2, 22, 28);

  ctx.fillStyle = p.stoneHighlight;
  ctx.fillRect(2, 2, 22, 3);
  ctx.fillRect(2, 12, 10, 2);
  ctx.fillRect(14, 21, 10, 2);

  ctx.fillStyle = p.stoneMortar;
  ctx.fillRect(2, 10, 22, 2);
  ctx.fillRect(2, 19, 22, 2);
  ctx.fillRect(12, 2, 2, 9);
  ctx.fillRect(8, 11, 2, 9);
  ctx.fillRect(16, 20, 2, 10);

  ctx.fillStyle = p.stoneDark;
  ctx.fillRect(5, 6, 2, 2);
  ctx.fillRect(17, 5, 3, 2);
  ctx.fillRect(18, 15, 2, 2);
  ctx.fillRect(6, 24, 3, 2);

  ctx.restore();
}

/**
 * Draw Minecraft Phantom / Bat Air Obstacle (width: 40px, height: 24px)
 */
export function drawPhantom(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  frame: number
) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const p = RUNNER_PALETTE;
  const flapCycle = Math.floor(frame / 6) % 2 === 0;

  ctx.fillStyle = p.phantomBorder;
  ctx.fillRect(13, 6, 14, 12);
  if (flapCycle) {
    ctx.fillRect(0, 0, 16, 12);
    ctx.fillRect(24, 0, 16, 12);
  } else {
    ctx.fillRect(0, 10, 16, 13);
    ctx.fillRect(24, 10, 16, 13);
  }

  ctx.fillStyle = p.phantomBody;
  ctx.fillRect(15, 8, 10, 8);

  if (flapCycle) {
    ctx.fillStyle = p.phantomWingBase;
    ctx.fillRect(3, 3, 12, 7);
    ctx.fillRect(25, 3, 12, 7);

    ctx.fillStyle = p.phantomWingNeon;
    ctx.fillRect(1, 1, 6, 5);
    ctx.fillRect(33, 1, 6, 5);
    ctx.fillStyle = p.phantomWingCyan;
    ctx.fillRect(3, 4, 10, 2);
    ctx.fillRect(27, 4, 10, 2);
  } else {
    ctx.fillStyle = p.phantomWingBase;
    ctx.fillRect(3, 12, 12, 7);
    ctx.fillRect(25, 12, 7, 7);

    ctx.fillStyle = p.phantomWingNeon;
    ctx.fillRect(1, 15, 6, 6);
    ctx.fillRect(33, 15, 6, 6);
    ctx.fillStyle = p.phantomWingCyan;
    ctx.fillRect(3, 13, 10, 2);
    ctx.fillRect(27, 13, 10, 2);
  }

  ctx.fillStyle = p.phantomBody;
  ctx.fillRect(18, 16, 4, 6);

  ctx.fillStyle = p.phantomEye;
  ctx.fillRect(16, 9, 3, 3);
  ctx.fillRect(21, 9, 3, 3);
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(17, 10, 1, 1);
  ctx.fillRect(22, 10, 1, 1);

  ctx.restore();
}

/**
 * Draw Minecraft Campsite Lantern (Seen at the start of the run)
 */
export function drawCampLantern(ctx: CanvasRenderingContext2D, x: number, y: number, frame: number) {
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));

  const s = 2.4;
  // Lantern casing
  ctx.fillStyle = '#262420';
  ctx.fillRect(0, 0, 3.5 * s, 5 * s);

  // Lantern glass & flame
  const lanternGlow = 0.8 + Math.sin(frame * 0.08) * 0.2;
  ctx.fillStyle = `rgba(255, 178, 54, ${lanternGlow})`;
  ctx.fillRect(0.8 * s, 1 * s, 2 * s, 3 * s);

  ctx.restore();
}
