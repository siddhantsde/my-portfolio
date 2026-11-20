# SIDDHANT.K — MINECRAFT-INSPIRED EDITORIAL BRUTALIST PORTFOLIO
### Phase 04: Discovered Player Profile & Visual Interests

A personal portfolio website for **Siddhant Khandelwal**, Aspiring Data Engineer, combining the iconic geometric aesthetics of Minecraft with modern editorial typography, interactive block-breaking physics, a genuine Minecraft-inspired inventory system, a living player profile ledger, and clean developer portfolio readability.

---

## 🧑‍💻 Discovered Player Profile (`AboutSection.tsx`)

A bespoke player profile ledger styled like a discovered artifact inside the Minecraft universe:

### 1. Custom Pixel-Art / Voxel Avatar (`aboutVisuals.tsx`)
- **Authentic Representation**: Custom 32x32 pixel bust representing Siddhant with dark styled cropped hair, warm skin tone, wireframe spectacles, and obsidian hoodie with grass-green zip trim (no generic Steve skins or AI faces).
- **Idle Animation**: Gentle breathing float (`translateY(-2px)` to `translateY(1.5px)` over 3.8s).
- **Interactive Inspection**: Clicking/tapping the avatar plays a tactile click sound and reveals the discovered coordinates card:
  `[SPAWN LOCATION: 26.47°N, 76.72°E // GANGAPUR CITY, RAJASTHAN]`.

### 2. Character Information Panel
- **Name**: `Siddhant Khandelwal` in authentic `Minecraft` font.
- **Status**: `Computer Science Engineering Student`.
- **Career Direction**: `Data Engineering`.
- **Location**: `Gangapur City, Rajasthan, India` with coordinate tag `COORD: 26.47°N, 76.72°E`.
- **Institution**: `B.Tech CSE (AI & Data Science) • Poornima College of Engineering, Jaipur`.

### 3. Preserved Editorial Introduction Statement
Rendered in `var(--font-minecraft)` with comfortable 1.85 line-height and selective grass-green and quartz highlights:
> *"I'm a Computer Science Engineering student interested in Data Engineering, software and building things with data. Outside technology, I enjoy exploring geography, maps, countries and geopolitics."*

### 4. 5 Original Miniature Pixel-Art Interest Scenes
- **Data Systems**: Isometric database matrix with cyan query node and emerald storage tier.
- **Software**: Miniature CRT terminal console with code braces `{ }` and green prompt `>_`.
- **Geography**: Miniature voxel earth biome block with grass, dirt strata, and river inlet.
- **Maps**: Folded cartographer's parchment grid with red waypoint cross `✕` and golden compass rose.
- **Geopolitics**: Miniature international boundary stone / diplomatic globe with meridian arcs and grass-green flag pin.

---

## 🌍 Whole-Website Living Minecraft Environment

### 1. High-Impact Moving Background Textures & Floating Clouds (`LivingEnvironment.tsx`)
- **Prominent Stepped Voxel Clouds**: 9 layered Minecraft cloud formations spanning the entire height of the website at lively, noticeable speeds (38s to 54s) with clear opacity (0.32–0.38), volumetric stone underbellies, and independent vertical sinusoidal bobbing (`cloudBob` over 5–7s).
- **Glowing XP Orbs & Spore Blossom Canvas**: Full-viewport canvas running 72 vibrant Minecraft particles:
  - **Pulsing XP Orbs**: Luminous green-gold experience particles (`#B6FF00`, `#F5DA52`) with rhythmic breathing glow.
  - **Spore Blossom Particles**: Vibrant grass green and bright lime motes drifting upward with organic sinusoidal sway.
  - **Diamond Glints & Quartz Dust**: Luminous cyan crystals (`#4AEDD9`) and white dust motes with specular halos.
- **Vertical Beacon / Sunray Light Shafts**: 3 soft volumetric light columns (`beaconBeam`) drifting and breathing slowly in the background, adding majestic atmospheric depth.
- **Moving Minecraft Blueprint Grid**: Visible 32px repeating voxel coordinate grid shifting continuously in the background (`gridDrift` over 60s) at 0.09 opacity.
- **Clean Gutter Architecture**: Zero sidebar block clutter—the central 900px developer portfolio remains cleanly framed and 100% readable.

### 2. Interactive Block-Breaking Effect (`BlockBreak.tsx`)
- **Minecraft-Inspired Cracking Stages**: Progressively displays 5 stages of authentic jagged pixel fractures across the block faces on successive clicks/taps.
- **Hit Feedback**: Visual hit impulse shake and procedurally synthesized block-tap sound via Web Audio API (`soundEngine.playBlockHit(stage)`).
- **Shatter & Debris**: Upon reaching final mining stage, the block shatters with `soundEngine.playBlockBreak()` into 14–18 square pixel debris particles with realistic outward velocity and gravity drop.
- **Auto-Respawn & Healing**: Block automatically respawns with a smooth pop-in animation after 2.8s; idle damaged blocks auto-heal after 3.2s.
- **Integration**: Applied to selected floating environment blocks (Hero Grass Block, Profile Diamond Ore, Inventory Gold Block, Project Redstone Ore) and project showcase voxel illustrations!

### 3. Fully Interactive Minecraft Inventory (`InventorySection.tsx`)
- **Authentic Inventory Architecture**:
  - **Equipped Hotbar (9 slots)**: Houses primary core languages and tools (SQL, Python, C, Linux, Git, AWS, Snowflake, Spark, ETL).
  - **Curriculum Chest Storage (15 slots)**: Holds the complete Data Engineering specialization curriculum technologies.
  - **Slot Beveling**: Recessed 3D borders, slot stack counters, and glowing active selection indicator.
  - **18 Original Pixel-Art Icons**: Database tablets, dual-tone Python symbols, iron C ingots, terminal consoles, frost crystals, cloud conduits, and stream logs.
  - **Floating Minecraft Tooltips**: On-hover item name, category, and proficiency.
  - **Dedicated Item Inspection Area**: Displays large item preview, proficiency badge (SQL: Advanced, Python/C: Intermediate, curriculum tools: Training/Learning), lore properties, and test-mine action.
  - **Mobile Touch Behavior**: Tap to inspect, responsive wrap, zero dependence on hover.

### 4. Living Hero Environment (`VoxelHero.tsx`)
- **Multi-Layered Voxel Clouds**: 4 stepped Minecraft cloud formations drifting across different depth planes with natural wraparound and shaded underbellies.
- **Animated River Water Ripples**: Flowing cyan-blue specular water ripple bands cycling continuously along the river surface.
- **Day / Night Transitions**: Smooth lerping between warm sunlight / green terrain and dark blue-black starry sky with moon craters.
- **Ambient Particles**: Floating spore pixels by day and glowing fireflies by night.
- **Layered Parallax**: Multi-depth mouse-responsive translation across sky, mountains, hills, trees, and cliff.

---

## 🔤 Art-Directed Typography Hierarchy

The typography system avoids the pitfall of rendering every text element in a single pixel font. Instead, it balances three purposeful typefaces:

### 1. Primary Display & Editorial Accent — `Minecraft` (`Minecraft.ttf`)
- **Source**: Installed local font at `public/fonts/Minecraft.ttf`, registered via `@font-face` as `font-family: 'Minecraft'`.
- **Role**: Authentic Minecraft pixel aesthetic for key visual anchors, display headings, and the primary personal introduction statement.
- **Applied to**:
  - Main hero name: `Siddhant Khandelwal`
  - Major section headings: `[02] PLAYER PROFILE`, `[03] BUILT BLOCKS`, `[04] PROGRESSION`, `[05] INVENTORY`, `[06] ACHIEVEMENT LOG`, `[07] EXIT PORTAL`
  - Contact callout prompt: `Found what you were looking for?`
  - **Special Editorial Introduction**: The core biographical statement:
    > *"I'm a Computer Science Engineering student interested in Data Engineering, software and building things with data. Outside technology, I enjoy exploring geography, maps, countries and geopolitics."*
    Rendered with comfortable line-height (1.85), responsive sizing, staggered viewport entrance animation, and selective grass-green highlights.

### 2. Primary Reading Font — `Inter`
- **Role**: Maximum readability for all long-form prose, project titles, skill names, and biographies.
- **Characteristics**: Clean, neutral, high-legibility geometric sans-serif (weights 400, 500, 600, 700).
- **Applied to**:
  - Hero subtitle & location: `Aspiring Data Engineer • Gangapur City, Rajasthan`
  - Project titles: `Retail Sales Analytics & Forecasting Dashboard`, `Virtual Herbal Garden`, `Codorium` (with 700 weight)
  - Project descriptions & contextual narratives
  - Skill names in Hotbar & Chest: `SQL`, `Python`, `C`, `Linux`, `Snowflake`, etc.
  - Academic terrain annotations: `"Academic peak."`, `"Unexpected plot twist."`, `"Still progressing."`
  - Exit portal text: `"Let's build something interesting."`

### 3. Technical Monospace Font — `JetBrains Mono`
- **Role**: Terminal, game-interface, and technical metadata aesthetic.
- **Characteristics**: Sharp monospace typeface with clear code legibility and tabular figures.
- **Applied to**:
  - Navigation links: `work`, `about`, `experience`, `inventory`, `contact`
  - Section numeric index indicators: `[01]`, `[02]`, `[03]`, etc.
  - Sound toggle: `[SFX: OFF]` / `[SFX: ON]`
  - Celestial day/night toggle: `[☀️ DAY / 🌙 NIGHT]`
  - Interactive buttons: `EXPLORE BUILDS ↗`, `GITHUB ↗`, `VIEW BUILD ↗`, `COPY EMAIL`, `[RETURN TO SPAWN ▲]`
  - Skill status indicators: `[Advanced]`, `[Intermediate]`, `[LEARNING]`
  - Academic scores & dates: `95%`, `67%`, `7.7 CGPA`, `Batch: 2023–2027`
  - Technology tags & metadata labels

---

## 🌍 Living Minecraft Environment

A hardware-accelerated environmental layer that turns the dark brutalist portfolio into a living, miniature Minecraft world:

### 1. Floating 3D Minecraft Blocks (`VoxelBlock.tsx`)
- **Block Types**:
  - **Grass Block**: Vibrant emerald top, dirt base with authentic jagged grass overhang.
  - **Dirt Block**: 16x16 rich earthy loam texture matrix.
  - **Stone Block**: Classic textured grey bedrock with crevices and highlights.
  - **Emerald Ore Block**: Stone block with faceted lime/emerald crystal deposits.
  - **Diamond Ore Block**: Stone block with luminous cyan/aqua diamond clusters and specular glints.
  - **Redstone Block / Ore**: Intense crimson redstone crystalline matrix with active motes.
- **3D Geometry & Real Lighting**:
  - Rendered with CSS 3D transforms (`transform-style: preserve-3d; perspective: 800px`).
  - Top face: direct ambient sunlight (`brightness: 1.16`).
  - Front face: mid-tone illumination (`brightness: 0.92`).
  - Side face: deep shadow tone (`brightness: 0.74`).
  - Bottom face: under-shadow (`brightness: 0.42`).
  - Crisp 90-degree square edges and true voxel proportions (zero generic rounded cubes).

### 2. Interactive Dynamics & Particle Bursts
- **Desynchronized Floating**: Continuous sinusoidal bobbing and gentle rotation wobble with staggered periods (4.6s to 6.1s).
- **Mouse Parallax**: Smooth cursor tracking across foreground, midground, and background depth planes.
- **On-Hover / Click Reaction**:
  - Instant tactile bounce impulse.
  - Burst of 10–14 square pixel particles matching each block's material palette, arcing outward with gravity decay.
  - Procedural sound synthesis via Web Audio API (`soundEngine.playBlockPlace()`).
- **Idle Ambient Sparkles**: Continuous tiny floating sparkles drifting upward from Diamond, Emerald, and Redstone ore blocks.

### 3. Atmospheric Minecraft Elements
- **Drifting Pixel Clouds**: Stepped voxel clouds drifting horizontally across the upper atmosphere with shaded underbellies.
- **Distant Voxel Islands (`VoxelIsland.tsx`)**: Miniature floating meadow islands (with grass, dirt stalactite, and tiny poppy flower) and ore outcrops drifting in deep background gutters.
- **Ambient Spore Particles**: Fixed viewport Canvas rendering ~32 slow-moving atmospheric pixel motes drifting gently through the obsidian void.
- **Accessibility & Performance**: `pointer-events: none` on ambient overlays, non-obstructive gutter placement, media queries for mobile, and complete `prefers-reduced-motion` compliance.

---

## 🎨 Visual Identity & Palette

- **Obsidian (`#111310`)**: Deep dark brutalist background.
- **Quartz (`#E8E5D9`)**: Primary readable text.
- **Grass Green (`#78A94B`)**: Primary accent and active highlights.
- **Stone Grey (`#999B92`)**: Technical borders, metadata, and substrate.
- **Dirt Brown (`#8A7259`)**: Layered earth tones inside voxel illustrations.

---

## 🛠️ Tech Stack

- **React 18** + **TypeScript**
- **Vite 6**
- **Fonts**: `Minecraft.ttf` (local `@font-face`), `Inter`, `JetBrains Mono` (Google Fonts with `display=swap`)
- **Framer Motion** (Staggered viewport reveal for the Minecraft introduction statement)
- **CSS Modules & Design Tokens**
- **HTML5 Canvas & Isometric SVGs** (Voxel Diorama & Builds)
- **Web Audio API** (Procedural Micro-interactions; off by default)

---

## 🚀 Running the Application

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
