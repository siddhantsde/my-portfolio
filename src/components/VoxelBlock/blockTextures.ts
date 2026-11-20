/**
 * Pixel-perfect 16x16 Minecraft Block Texture Generator
 * Generates razor-sharp SVG data URIs for all voxel cube faces.
 */

export type BlockType = 
  | 'grass'
  | 'dirt'
  | 'stone'
  | 'emerald_ore'
  | 'diamond_ore'
  | 'redstone_ore'
  | 'redstone_block'
  | 'gold_block';

export interface BlockTextures {
  top: string;
  side: string;
  bottom: string;
}

// Helper to convert 16x16 color map to encoded SVG Data URI
function createTexture(palette: string[], matrix: string[]): string {
  let rects = '';
  for (let y = 0; y < 16; y++) {
    const row = matrix[y] || '';
    for (let x = 0; x < 16; x++) {
      const char = row[x] || '0';
      const colorIndex = parseInt(char, 16);
      const color = palette[colorIndex] || palette[0];
      rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="${color}"/>`;
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges">${rects}</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

// --- 1. DIRT PALETTE & MATRIX ---
const dirtPalette = [
  '#866043', // 0: base
  '#735137', // 1: mid dark
  '#5D3F28', // 2: deep shadow
  '#966C4C', // 3: light soil fleck
  '#68462C', // 4: shadow pebble
];

const dirtMatrix = [
  '0100301000301002',
  '1210001210000100',
  '0001300001302010',
  '3012003012000001',
  '0100010100011030',
  '0020100020100100',
  '1000031000030012',
  '0310100310102000',
  '0001200001200130',
  '1030001030001000',
  '0100210100210021',
  '2001002001003000',
  '0130000130000110',
  '0002100002102003',
  '1010031010030010',
  '0200100200101200',
];

// --- 2. GRASS PALETTES & MATRICES ---
const grassTopPalette = [
  '#79A342', // 0: primary grass
  '#6DA13F', // 1: mid grass
  '#5E8F32', // 2: dark shade
  '#88C053', // 3: bright grass highlight
  '#527E2C', // 4: deep shadow
];

const grassTopMatrix = [
  '0300103001003010',
  '3012030120030120',
  '0100010001100001',
  '0020100201002010',
  '1000310003100031',
  '0310003100031000',
  '0001200012000120',
  '1030010300103001',
  '0100201002010020',
  '2001020010200102',
  '0130001300013000',
  '0002100021000210',
  '1010010100101001',
  '0200102001020010',
  '3010030100301003',
  '0003100031000310',
];

// Grass side has dirt bottom + jagged Minecraft overhang
const grassSidePalette = [
  '#866043', // 0: dirt base
  '#735137', // 1: dirt mid dark
  '#5D3F28', // 2: dirt deep shadow
  '#966C4C', // 3: dirt highlight
  '#68462C', // 4: dirt shadow
  '#79A342', // 5: grass top
  '#6DA13F', // 6: grass mid
  '#88C053', // 7: grass bright
  '#4E7226', // 8: grass bottom dark fringe
];

const grassSideMatrix = [
  '7556755675567557', // row 0: solid grass
  '5655575556555755', // row 1: solid grass
  '8858888588885888', // row 2: grass shadow edge
  '0180301800308002', // row 3: jagged overhang
  '1200001210000800', // row 4: dirt with drop tips
  '0001300001302000', // row 5: dirt
  '3012003012000001', // row 6: dirt
  '0100010100011030', // row 7: dirt
  '0020100020100100', // row 8: dirt
  '1000031000030012', // row 9: dirt
  '0310100310102000', // row 10: dirt
  '0001200001200130', // row 11: dirt
  '1030001030001000', // row 12: dirt
  '0100210100210021', // row 13: dirt
  '2001002001003000', // row 14: dirt
  '0130000130000110', // row 15: dirt
];

// --- 3. STONE PALETTE & MATRIX ---
const stonePalette = [
  '#777777', // 0: stone base
  '#868686', // 1: highlight fleck
  '#686868', // 2: mid dark
  '#585858', // 3: dark crevice
  '#949494', // 4: specular fleck
  '#4A4A4A', // 5: deep crevice
];

const stoneMatrix = [
  '0100301004100032',
  '1210001510000100',
  '0001400001203010',
  '4013004013000001',
  '0100010100011040',
  '0030100050100100',
  '1000041000030013',
  '0410100410103000',
  '0001300001300140',
  '1040001040001000',
  '0100310100210031',
  '3001003001004000',
  '0140000140000110',
  '0003100005103004',
  '1010041010030010',
  '0300100300101300',
];

// --- 4. DIAMOND ORE PALETTE & MATRIX ---
const diamondOrePalette = [
  ...stonePalette, // 0-5 stone
  '#4AEDD9',       // 6: diamond primary
  '#25C1B2',       // 7: diamond dark edge
  '#7BF7EB',       // 8: diamond light highlight
  '#FFFFFF',       // 9: diamond specular white
  '#168B80',       // A(10): diamond deep shadow
];

const diamondOreMatrix = [
  '0100301004100032',
  '1286001510068900',
  '0896700007686710',
  '407A00401307A001',
  '0100010100011040',
  '0030100050100100',
  '1068901000030013',
  '0768670410103000',
  '007A000001308640',
  '1040001040896700',
  '0100310107686731',
  '30010030007A0000',
  '0140000140000110',
  '0003100005103004',
  '1010041010030010',
  '0300100300101300',
];

// --- 5. EMERALD ORE PALETTE & MATRIX ---
const emeraldOrePalette = [
  ...stonePalette, // 0-5 stone
  '#17DD62',       // 6: emerald primary
  '#0FA847',       // 7: emerald dark edge
  '#52F58F',       // 8: emerald bright highlight
  '#E6FFEF',       // 9: emerald specular glint
  '#064219',       // A(10): emerald shadow rim
];

const emeraldOreMatrix = [
  '0100301004100032',
  '1200001510860000',
  '0001400089673010',
  '4013004076867001',
  '01000101007A0040',
  '0030100050100100',
  '1086001000030013',
  '0896700410103000',
  '7686700001300140',
  '07A0001040860000',
  '0100310189670031',
  '3001003076867000',
  '01400001007A0110',
  '0003100005103004',
  '1010041010030010',
  '0300100300101300',
];

// --- 6. REDSTONE ORE PALETTE & MATRIX ---
const redstoneOrePalette = [
  ...stonePalette, // 0-5 stone
  '#FF2222',       // 6: redstone bright
  '#D80E0E',       // 7: redstone core
  '#FF7373',       // 8: redstone hot highlight
  '#FFA3A3',       // 9: redstone spark
  '#8B0000',       // A(10): redstone deep shadow
];

const redstoneOreMatrix = [
  '0100301004100032',
  '1208601510000100',
  '0089670001203010',
  '4076867013000001',
  '0107A00100011040',
  '0030100050100100',
  '1000041008600013',
  '0410100896703000',
  '0001300768670140',
  '104000007A001000',
  '0100310100210031',
  '3086003001004000',
  '0896700140000110',
  '7686700005103004',
  '07A0041010030010',
  '0300100300101300',
];

// --- 7. REDSTONE BLOCK PALETTE & MATRIX ---
const redstoneBlockPalette = [
  '#C40000', // 0: base crimson
  '#DB1818', // 1: mid bright
  '#940000', // 2: shadow
  '#FF3333', // 3: specular facet
  '#700000', // 4: deep corner
  '#FF6666', // 5: crystalline spark
];

const redstoneBlockMatrix = [
  '0300103001003010',
  '3012030120030120',
  '0100010001100001',
  '0020100201002010',
  '1000510003100031',
  '0310003100031000',
  '0001200012000120',
  '1030010300103001',
  '0100201002010020',
  '2001020010200102',
  '0130001300013000',
  '0002100021000210',
  '1010010100101001',
  '0200102001020010',
  '3010050100301003',
  '0003100031000310',
];

// --- 8. GOLD BLOCK PALETTE & MATRIX ---
const goldBlockPalette = [
  '#F5DA52', // 0: primary gold
  '#E8C838', // 1: mid shade
  '#C7A524', // 2: dark border shade
  '#FFE875', // 3: bright highlight
  '#9E7E14', // 4: deep crevice shadow
  '#FFF3A8', // 5: specular glint
];

const goldBlockMatrix = [
  '2222222222222222',
  '2333333333333332',
  '2300000000000012',
  '2305300000030012',
  '2303000000000012',
  '2300001441000012',
  '2300014224100012',
  '2300042332400012',
  '2300042352400012',
  '2300014224100012',
  '2300001441000012',
  '2300000000000012',
  '2300300000035012',
  '2300000000003012',
  '2311111111111112',
  '2222222222222222',
];

// --- 9. MINECRAFT CRACKING STAGES (0 to 5) ---
const crackMatrices = [
  // Stage 1
  [
    '................',
    '................',
    '................',
    '.......##.......',
    '......#X#.......',
    '.......##.......',
    '.......#........',
    '......#X#.......',
    '.......##.......',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
    '................',
  ],
  // Stage 2
  [
    '................',
    '.....##.........',
    '....#X#.........',
    '.....#..##......',
    '......##X#......',
    '......#X##......',
    '.......##.......',
    '......#X#.......',
    '.....##X#.......',
    '....#X#..##.....',
    '.....##.#X#.....',
    '........##......',
    '................',
    '................',
    '................',
    '................',
  ],
  // Stage 3
  [
    '..##............',
    '.#X#...##.......',
    '..#...#X#.......',
    '..##.#X#...##...',
    '...##X#...#X#...',
    '....#X#..#X#....',
    '....#X##X##.....',
    '.....##X#.......',
    '....##X#..##....',
    '...#X#..##X#....',
    '..#X#..#X##.....',
    '..##..#X#..##...',
    '.....##...#X#...',
    '...........##...',
    '................',
    '................',
  ],
  // Stage 4
  [
    '..##.......##...',
    '.#X#..##..#X#...',
    '..#..#X#...##...',
    '..##..#X#..##...',
    '...##..#X##X#...',
    '....##..#X#.....',
    '..##X##X#X##....',
    '.#X##X#..#X##...',
    '..##..#X#..#X#..',
    '...##..#X#..##..',
    '..#X#...#X##X#..',
    '.#X#..##.#X##...',
    '..##.#X#..##....',
    '....#X#...##....',
    '.....##..#X#....',
    '..........##....',
  ],
  // Stage 5
  [
    '#X#..##....#X#..',
    '##..#X#..##.##..',
    '..##.##.#X#..##.',
    '.#X#..##.##.#X#.',
    '..##..#X#..##...',
    '##.##..#X##X##..',
    '#X##X##X#X##X#..',
    '.##.#X#..#X##...',
    '..##.#X##X#..##.',
    '.#X#..#X#...#X#.',
    '..##...#X##X##..',
    '##..##..#X#..##.',
    '#X##X#...##.#X#.',
    '.##.##.#X#..##..',
    '.....##.##..##..',
    '....#X#....#X#..',
  ],
];

const crackCache: Record<number, string> = {};

export function getCrackOverlay(stage: number): string {
  if (stage <= 0) return '';
  const s = Math.min(5, Math.max(1, stage));
  if (crackCache[s]) return crackCache[s];

  const matrix = crackMatrices[s - 1];
  let rects = '';
  for (let y = 0; y < 16; y++) {
    const row = matrix[y] || '';
    for (let x = 0; x < 16; x++) {
      const char = row[x];
      if (char === '#') {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="rgba(0,0,0,0.82)"/>`;
      } else if (char === 'X') {
        rects += `<rect x="${x}" y="${y}" width="1" height="1" fill="rgba(255,255,255,0.45)"/>`;
      }
    }
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="16" height="16" shape-rendering="crispEdges">${rects}</svg>`;
  const uri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  crackCache[s] = uri;
  return uri;
}

// Cache generated textures
const textureCache: Record<string, BlockTextures> = {};

export function getBlockTextures(type: BlockType): BlockTextures {
  if (textureCache[type]) {
    return textureCache[type];
  }

  let textures: BlockTextures;

  switch (type) {
    case 'grass': {
      const top = createTexture(grassTopPalette, grassTopMatrix);
      const side = createTexture(grassSidePalette, grassSideMatrix);
      const bottom = createTexture(dirtPalette, dirtMatrix);
      textures = { top, side, bottom };
      break;
    }
    case 'dirt': {
      const dirt = createTexture(dirtPalette, dirtMatrix);
      textures = { top: dirt, side: dirt, bottom: dirt };
      break;
    }
    case 'stone': {
      const stone = createTexture(stonePalette, stoneMatrix);
      textures = { top: stone, side: stone, bottom: stone };
      break;
    }
    case 'diamond_ore': {
      const diamond = createTexture(diamondOrePalette, diamondOreMatrix);
      textures = { top: diamond, side: diamond, bottom: diamond };
      break;
    }
    case 'emerald_ore': {
      const emerald = createTexture(emeraldOrePalette, emeraldOreMatrix);
      textures = { top: emerald, side: emerald, bottom: emerald };
      break;
    }
    case 'redstone_ore': {
      const redstone = createTexture(redstoneOrePalette, redstoneOreMatrix);
      textures = { top: redstone, side: redstone, bottom: redstone };
      break;
    }
    case 'redstone_block': {
      const block = createTexture(redstoneBlockPalette, redstoneBlockMatrix);
      textures = { top: block, side: block, bottom: block };
      break;
    }
    case 'gold_block': {
      const gold = createTexture(goldBlockPalette, goldBlockMatrix);
      textures = { top: gold, side: gold, bottom: gold };
      break;
    }
    default: {
      const stone = createTexture(stonePalette, stoneMatrix);
      textures = { top: stone, side: stone, bottom: stone };
      break;
    }
  }

  textureCache[type] = textures;
  return textures;
}

// Particle colors per block
export const BLOCK_PARTICLE_COLORS: Record<BlockType, string[]> = {
  grass: ['#79A342', '#88C053', '#5E8F32', '#866043', '#966C4C'],
  dirt: ['#866043', '#735137', '#5D3F28', '#966C4C', '#68462C'],
  stone: ['#777777', '#868686', '#686868', '#585858', '#949494'],
  emerald_ore: ['#17DD62', '#52F58F', '#0FA847', '#E6FFEF', '#777777'],
  diamond_ore: ['#4AEDD9', '#7BF7EB', '#25C1B2', '#FFFFFF', '#777777'],
  redstone_ore: ['#FF2222', '#FF7373', '#D80E0E', '#FFA3A3', '#777777'],
  redstone_block: ['#FF3333', '#DB1818', '#C40000', '#FF6666', '#940000'],
  gold_block: ['#F5DA52', '#E8C838', '#FFE875', '#C7A524', '#FFF3A8'],
};
