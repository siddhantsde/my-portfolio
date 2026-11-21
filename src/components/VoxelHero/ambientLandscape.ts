/**
 * Ambient Minecraft Voxel Landscape Renderer
 * Procedural interactive canvas displaying a peaceful Minecraft Overworld
 * with day/night celestial cycles, stepped voxel mountains, river reflections,
 * campfire/lantern bloom, animated fireflies, and parallax tracking.
 */

export interface AmbientLandscapeCoords {
  x: number;
  y: number;
  z: number;
}

export class AmbientLandscapeRenderer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  private width: number = 900;
  private height: number = 240;

  // Day/Night Transition
  public isNight: boolean = false;
  private timeOfDay: number = 0; // 0 = day, 1 = night
  private targetTime: number = 0;

  // Parallax & Motion
  private mouseX: number = 0;
  private mouseY: number = 0;
  private targetMouseX: number = 0;
  private targetMouseY: number = 0;
  private cloudOffset: number = 0;

  // Procedural Elements
  private stars: Array<{ x: number; y: number; size: number; alpha: number; twinkleSpeed: number }> = [];
  private particles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number; phase: number }> = [];

  constructor(canvas: HTMLCanvasElement, initialNight: boolean = false) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D canvas context');
    this.ctx = ctx;

    this.isNight = initialNight;
    this.timeOfDay = initialNight ? 1 : 0;
    this.targetTime = initialNight ? 1 : 0;

    this.initStarsAndParticles();
    this.resize();
  }

  private initStarsAndParticles() {
    this.stars = [];
    for (let i = 0; i < 48; i++) {
      this.stars.push({
        x: Math.random(),
        y: Math.random() * 0.65,
        size: Math.random() > 0.8 ? 3 : 2,
        alpha: 0.3 + Math.random() * 0.7,
        twinkleSpeed: 0.02 + Math.random() * 0.04,
      });
    }

    this.particles = [];
    for (let i = 0; i < 18; i++) {
      this.particles.push({
        x: Math.random() * 900,
        y: 100 + Math.random() * 110,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -0.15 - Math.random() * 0.2,
        size: Math.random() > 0.6 ? 2.5 : 1.5,
        alpha: 0.2 + Math.random() * 0.6,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  public resize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.width = rect.width || 900;
    this.height = rect.height || 240;

    this.canvas.width = Math.round(this.width * dpr);
    this.canvas.height = Math.round(this.height * dpr);

    this.ctx.resetTransform();
    this.ctx.scale(dpr, dpr);
    this.ctx.imageSmoothingEnabled = false;
  }

  public setNight(night: boolean) {
    this.isNight = night;
    this.targetTime = night ? 1 : 0;
  }

  public setMouseParallax(relX: number, relY: number) {
    this.targetMouseX = Math.max(-1, Math.min(1, relX));
    this.targetMouseY = Math.max(-1, Math.min(1, relY));
  }

  public getCoords(): AmbientLandscapeCoords {
    return {
      x: Math.round(128 + this.mouseX * 12),
      y: this.isNight ? 12 : 64,
      z: Math.round(-42 + this.mouseY * 8),
    };
  }

  public render(frame: number) {
    const ctx = this.ctx;
    const width = this.width;
    const height = this.height;

    this.cloudOffset = (this.cloudOffset + 0.15) % (width + 300);

    // Parallax damping
    this.mouseX += (this.targetMouseX - this.mouseX) * 0.06;
    this.mouseY += (this.targetMouseY - this.mouseY) * 0.06;

    // Day/Night transition smoothing
    this.timeOfDay += (this.targetTime - this.timeOfDay) * 0.045;
    const t = this.timeOfDay; // 0 = Day, 1 = Night

    const pX = this.mouseX;
    const pY = this.mouseY;

    ctx.clearRect(0, 0, width, height);

    // -------------------------------------------------------------
    // 1. SKY GRADIENT (Day <-> Night)
    // -------------------------------------------------------------
    const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
    const skyTopR = Math.round(58 + t * (10 - 58));
    const skyTopG = Math.round(112 + t * (14 - 112));
    const skyTopB = Math.round(152 + t * (28 - 152));

    const skyMidR = Math.round(110 + t * (18 - 110));
    const skyMidG = Math.round(165 + t * (26 - 165));
    const skyMidB = Math.round(195 + t * (46 - 195));

    const skyBotR = Math.round(168 + t * (28 - 168));
    const skyBotG = Math.round(208 + t * (38 - 208));
    const skyBotB = Math.round(226 + t * (60 - 226));

    skyGrad.addColorStop(0, `rgb(${skyTopR}, ${skyTopG}, ${skyTopB})`);
    skyGrad.addColorStop(0.6, `rgb(${skyMidR}, ${skyMidG}, ${skyMidB})`);
    skyGrad.addColorStop(1, `rgb(${skyBotR}, ${skyBotG}, ${skyBotB})`);

    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, width, height);

    // -------------------------------------------------------------
    // 2. PIXEL STARS (Twinkle in at night)
    // -------------------------------------------------------------
    if (t > 0.05) {
      ctx.save();
      this.stars.forEach((star) => {
        const starAlpha = t * (star.alpha + Math.sin(frame * star.twinkleSpeed) * 0.25);
        if (starAlpha > 0) {
          ctx.fillStyle = `rgba(232, 229, 217, ${Math.max(0, Math.min(1, starAlpha))})`;
          const sx = star.x * width + pX * 4;
          const sy = star.y * height + pY * 2;
          ctx.fillRect(Math.round(sx), Math.round(sy), star.size, star.size);
        }
      });
      ctx.restore();
    }

    // -------------------------------------------------------------
    // 3. SUN / MOON CELESTIAL BODY
    // -------------------------------------------------------------
    const celestialScale = Math.min(width / 900, 1);
    const sunSize = 36 * Math.max(0.75, celestialScale);

    const sunX = width * 0.76 + pX * 6;
    const sunY = height * (0.28 + t * 0.8) + pY * 4;
    const moonX = width * 0.76 + pX * 6;
    const moonY = height * (1.1 - t * 0.82) + pY * 4;

    // Render Sun
    if (t < 0.95) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, 1 - t * 1.2);
      ctx.fillStyle = 'rgba(255, 243, 153, 0.22)';
      ctx.fillRect(sunX - sunSize * 0.6, sunY - sunSize * 0.6, sunSize * 2.2, sunSize * 2.2);

      ctx.fillStyle = '#FFE573';
      ctx.fillRect(sunX - sunSize * 0.2, sunY - sunSize * 0.2, sunSize * 1.4, sunSize * 1.4);

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(sunX, sunY, sunSize, sunSize);
      ctx.restore();
    }

    // Render Moon
    if (t > 0.05) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, (t - 0.05) * 1.1);
      ctx.fillStyle = 'rgba(232, 229, 217, 0.15)';
      ctx.fillRect(moonX - sunSize * 0.4, moonY - sunSize * 0.4, sunSize * 1.8, sunSize * 1.8);

      ctx.fillStyle = '#E8E5D9';
      ctx.fillRect(moonX, moonY, sunSize, sunSize);

      ctx.fillStyle = '#B5B2A6';
      ctx.fillRect(moonX + sunSize * 0.15, moonY + sunSize * 0.2, sunSize * 0.3, sunSize * 0.3);
      ctx.fillRect(moonX + sunSize * 0.55, moonY + sunSize * 0.5, sunSize * 0.25, sunSize * 0.25);
      ctx.fillRect(moonX + sunSize * 0.2, moonY + sunSize * 0.65, sunSize * 0.2, sunSize * 0.2);
      ctx.restore();
    }

    // -------------------------------------------------------------
    // 4. VOXEL CLOUDS (Drifting & Stepped)
    // -------------------------------------------------------------
    ctx.save();
    const cloudColor = t > 0.5 ? 'rgba(70, 85, 110, 0.35)' : 'rgba(255, 255, 255, 0.65)';
    ctx.fillStyle = cloudColor;

    const clouds = [
      { baseOffset: 40, y: height * 0.14, w: 120, h: 16 },
      { baseOffset: 280, y: height * 0.22, w: 160, h: 20 },
      { baseOffset: 620, y: height * 0.12, w: 140, h: 18 },
    ];

    clouds.forEach((cloud) => {
      const cx = (this.cloudOffset + cloud.baseOffset) % (width + 250) - 150 + pX * 8;
      const cy = cloud.y + pY * 3;
      const cw = cloud.w * celestialScale;
      const ch = cloud.h * celestialScale;

      ctx.fillRect(cx, cy, cw, ch);
      ctx.fillRect(cx + cw * 0.2, cy - ch * 0.4, cw * 0.6, ch * 0.4);
      ctx.fillRect(cx + cw * 0.4, cy - ch * 0.7, cw * 0.3, ch * 0.3);
    });
    ctx.restore();

    // -------------------------------------------------------------
    // 5. DISTANT BLOCKY MOUNTAINS (Background layer)
    // -------------------------------------------------------------
    ctx.save();
    const mtnPlxX = pX * 6;
    const mtnPlxY = pY * 2;

    const mtnR = Math.round(110 + t * (25 - 110));
    const mtnG = Math.round(125 + t * (34 - 125));
    const mtnB = Math.round(135 + t * (46 - 135));
    ctx.fillStyle = `rgb(${mtnR}, ${mtnG}, ${mtnB})`;

    const mtnY = height * 0.68 + mtnPlxY;
    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, mtnY - 20);

    const peaks = [
      { x: 0, y: mtnY - 30 },
      { x: width * 0.12, y: mtnY - 60 },
      { x: width * 0.2, y: mtnY - 45 },
      { x: width * 0.35, y: mtnY - 85 },
      { x: width * 0.45, y: mtnY - 50 },
      { x: width * 0.58, y: mtnY - 95 },
      { x: width * 0.68, y: mtnY - 65 },
      { x: width * 0.82, y: mtnY - 110 },
      { x: width * 0.92, y: mtnY - 70 },
      { x: width, y: mtnY - 55 },
    ];

    for (let i = 0; i < peaks.length; i++) {
      const pk = peaks[i];
      const next = peaks[i + 1] || { x: width, y: mtnY - 40 };
      ctx.lineTo(pk.x + mtnPlxX, pk.y);
      ctx.lineTo(next.x + mtnPlxX, pk.y);
    }

    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Mountain snow caps
    const snowAlpha = 0.8 - t * 0.4;
    ctx.fillStyle = `rgba(235, 240, 245, ${snowAlpha})`;
    [peaks[3], peaks[5], peaks[7]].forEach((peak) => {
      const px = peak.x + mtnPlxX;
      const py = peak.y;
      ctx.fillRect(px - 15, py, 30, 8);
      ctx.fillRect(px - 8, py + 8, 16, 6);
    });
    ctx.restore();

    // -------------------------------------------------------------
    // 6. MIDGROUND HILLS & RIVER BODY
    // -------------------------------------------------------------
    ctx.save();
    const midPlxX = pX * 12;
    const midPlxY = pY * 4;

    const midGrassR = Math.round(92 + t * (24 - 92));
    const midGrassG = Math.round(135 + t * (38 - 135));
    const midGrassB = Math.round(58 + t * (26 - 58));

    ctx.fillStyle = `rgb(${midGrassR}, ${midGrassG}, ${midGrassB})`;

    ctx.beginPath();
    ctx.moveTo(0, height);
    ctx.lineTo(0, height * 0.62 + midPlxY);
    ctx.lineTo(width * 0.25 + midPlxX, height * 0.62 + midPlxY);
    ctx.lineTo(width * 0.25 + midPlxX, height * 0.66 + midPlxY);
    ctx.lineTo(width * 0.48 + midPlxX, height * 0.66 + midPlxY);
    ctx.lineTo(width * 0.48 + midPlxX, height * 0.7 + midPlxY);
    ctx.lineTo(width * 0.75 + midPlxX, height * 0.7 + midPlxY);
    ctx.lineTo(width * 0.75 + midPlxX, height * 0.65 + midPlxY);
    ctx.lineTo(width, height * 0.65 + midPlxY);
    ctx.lineTo(width, height);
    ctx.closePath();
    ctx.fill();

    // Small River / Water Body
    const waterR = Math.round(54 + t * (20 - 54));
    const waterG = Math.round(108 + t * (40 - 108));
    const waterB = Math.round(208 + t * (110 - 208));
    ctx.fillStyle = `rgb(${waterR}, ${waterG}, ${waterB})`;

    const riverX = width * 0.52 + midPlxX;
    const riverY = height * 0.7 + midPlxY;
    const riverW = width * 0.16;
    ctx.fillRect(riverX, riverY, riverW, 14);

    // Water reflection shimmer
    const shimmerAlpha = 0.4 + Math.sin(frame * 0.05) * 0.2;
    ctx.fillStyle = `rgba(215, 235, 255, ${shimmerAlpha})`;
    ctx.fillRect(riverX + 12 + Math.sin(frame * 0.03) * 8, riverY + 3, riverW * 0.4, 2);
    ctx.fillRect(riverX + 28, riverY + 8, riverW * 0.25, 2);
    ctx.restore();

    // -------------------------------------------------------------
    // 7. FOREGROUND VOXEL HILL (Grass, Dirt, Stone)
    // -------------------------------------------------------------
    ctx.save();
    const fgPlxX = pX * 18;
    const fgPlxY = pY * 6;

    const fgBaseY = height * 0.64 + fgPlxY;
    const blockSize = Math.max(12, Math.round(18 * celestialScale));

    const fgGrassTop = t > 0.5 ? '#364B25' : '#8FC753';
    const fgGrassSide = t > 0.5 ? '#243519' : '#70A03C';
    const fgGrassDark = t > 0.5 ? '#1A2512' : '#57802D';

    const fgDirtSide = t > 0.5 ? '#32251A' : '#6E5945';
    const fgDirtDark = t > 0.5 ? '#241B13' : '#524131';

    const fgStoneTop = t > 0.5 ? '#3D403A' : '#7F8279';
    const fgStoneSide = t > 0.5 ? '#2D302B' : '#5C5E57';

    const steps = [
      { x: -20, w: width * 0.38 + fgPlxX, y: fgBaseY - 26 },
      { x: width * 0.35 + fgPlxX, w: width * 0.2 + fgPlxX, y: fgBaseY - 8 },
      { x: width * 0.52 + fgPlxX, w: width * 0.22 + fgPlxX, y: fgBaseY + 6 },
      { x: width * 0.72 + fgPlxX, w: width * 0.32 + 40, y: fgBaseY - 14 },
    ];

    // Stone Foundation
    ctx.fillStyle = fgStoneSide;
    ctx.fillRect(0, fgBaseY + 28, width, height - (fgBaseY + 28));

    ctx.fillStyle = fgStoneTop;
    for (let bx = 0; bx < width; bx += blockSize * 2) {
      ctx.fillRect(bx + fgPlxX * 0.5, fgBaseY + 34, blockSize, 4);
    }

    // Dirt Layer
    steps.forEach((step) => {
      const dirtY = step.y + 12;
      const dirtH = fgBaseY + 30 - dirtY;
      ctx.fillStyle = fgDirtSide;
      ctx.fillRect(step.x, dirtY, step.w, dirtH);

      ctx.fillStyle = fgDirtDark;
      const cols = Math.ceil(step.w / blockSize);
      for (let c = 0; c < cols; c++) {
        const px = step.x + c * blockSize;
        ctx.fillRect(px + 4, dirtY + 6, 4, 4);
        ctx.fillRect(px + 10, dirtY + 16, 4, 4);
      }
    });

    // Grass Layer
    steps.forEach((step) => {
      ctx.fillStyle = fgGrassTop;
      ctx.fillRect(step.x, step.y, step.w, 4);

      ctx.fillStyle = fgGrassSide;
      ctx.fillRect(step.x, step.y + 4, step.w, 8);

      ctx.fillStyle = fgGrassDark;
      const fringeCols = Math.ceil(step.w / 12);
      for (let fc = 0; fc < fringeCols; fc++) {
        const fx = step.x + fc * 12;
        const dropHeight = (fc % 3 === 0) ? 7 : (fc % 2 === 0) ? 4 : 2;
        ctx.fillRect(fx + 2, step.y + 12, 6, dropHeight);
      }
    });
    ctx.restore();

    // -------------------------------------------------------------
    // 8. VOXEL TREES
    // -------------------------------------------------------------
    ctx.save();
    const treePlxX = pX * 16;
    const treePlxY = pY * 5;

    // Tree 1: Left bluff
    const t1BaseX = width * 0.18 + treePlxX;
    const t1BaseY = fgBaseY - 26 + treePlxY;
    const trunkW = Math.max(10, Math.round(14 * celestialScale));
    const trunkH = Math.max(34, Math.round(48 * celestialScale));

    ctx.fillStyle = t > 0.5 ? '#2B1E14' : '#573D26';
    ctx.fillRect(t1BaseX, t1BaseY - trunkH, trunkW, trunkH);
    ctx.fillStyle = t > 0.5 ? '#3D2A1C' : '#6F4E30';
    ctx.fillRect(t1BaseX, t1BaseY - trunkH, 3, trunkH);

    const leafColorTop = t > 0.5 ? '#1E331E' : '#4E7E36';
    const leafColorMid = t > 0.5 ? '#152415' : '#3B6029';
    const leafColorDark = t > 0.5 ? '#0D170D' : '#27401B';

    const canopyY = t1BaseY - trunkH - 8;
    const cW = Math.max(42, Math.round(62 * celestialScale));
    const cH = Math.max(32, Math.round(46 * celestialScale));

    ctx.fillStyle = leafColorDark;
    ctx.fillRect(t1BaseX - cW * 0.45, canopyY - cH * 0.35, cW, cH * 0.5);

    ctx.fillStyle = leafColorMid;
    ctx.fillRect(t1BaseX - cW * 0.4, canopyY - cH * 0.75, cW * 0.9, cH * 0.5);

    ctx.fillStyle = leafColorTop;
    ctx.fillRect(t1BaseX - cW * 0.25, canopyY - cH * 1.1, cW * 0.6, cH * 0.45);
    ctx.fillStyle = t > 0.5 ? '#2E4C2E' : '#679F48';
    ctx.fillRect(t1BaseX - cW * 0.15, canopyY - cH * 1.1, cW * 0.3, 4);

    // Tree 2: Right slope
    const t2BaseX = width * 0.82 + treePlxX;
    const t2BaseY = fgBaseY - 14 + treePlxY;
    const t2TrunkW = Math.max(8, Math.round(11 * celestialScale));
    const t2TrunkH = Math.max(26, Math.round(36 * celestialScale));

    ctx.fillStyle = t > 0.5 ? '#2B1E14' : '#573D26';
    ctx.fillRect(t2BaseX, t2BaseY - t2TrunkH, t2TrunkW, t2TrunkH);

    const t2CanopyY = t2BaseY - t2TrunkH - 4;
    const t2W = cW * 0.75;
    const t2H = cH * 0.75;

    ctx.fillStyle = leafColorMid;
    ctx.fillRect(t2BaseX - t2W * 0.45, t2CanopyY - t2H * 0.5, t2W, t2H * 0.6);
    ctx.fillStyle = leafColorTop;
    ctx.fillRect(t2BaseX - t2W * 0.3, t2CanopyY - t2H * 0.95, t2W * 0.7, t2H * 0.5);
    ctx.restore();

    // -------------------------------------------------------------
    // 9. TINY EXPLORER CHARACTER & LANTERN
    // -------------------------------------------------------------
    ctx.save();
    const expPlxX = pX * 20;
    const expPlxY = pY * 6;

    const expX = width * 0.32 + expPlxX;
    const expY = fgBaseY - 26 + expPlxY;
    const s = Math.max(1.8, 2.4 * celestialScale);

    // Torso / Tunic
    ctx.fillStyle = '#2F482F';
    ctx.fillRect(expX, expY - 10 * s, 6 * s, 7 * s);
    ctx.fillStyle = '#5A422D';
    ctx.fillRect(expX, expY - 5 * s, 6 * s, 1.5 * s);

    // Head
    ctx.fillStyle = '#D9A477';
    ctx.fillRect(expX + 0.5 * s, expY - 17 * s, 5 * s, 5 * s);

    // Hair / Cap
    ctx.fillStyle = '#3A3835';
    ctx.fillRect(expX, expY - 18 * s, 6 * s, 2.5 * s);
    ctx.fillRect(expX, expY - 17 * s, 1.5 * s, 3.5 * s);

    // Eye
    ctx.fillStyle = '#1A1815';
    ctx.fillRect(expX + 4 * s, expY - 15 * s, 1 * s, 1.2 * s);

    // Backpack
    ctx.fillStyle = '#7A5A3D';
    ctx.fillRect(expX - 2.5 * s, expY - 10 * s, 2.5 * s, 6 * s);

    // Legs
    ctx.fillStyle = '#1E2530';
    ctx.fillRect(expX + 1.5 * s, expY - 3 * s, 4.5 * s, 3.5 * s);
    ctx.fillRect(expX + 4.5 * s, expY + 0.5 * s, 2 * s, 3 * s);
    ctx.fillStyle = '#4A3B2B';
    ctx.fillRect(expX + 4.5 * s, expY + 3.5 * s, 3 * s, 1.5 * s);

    // Lantern
    const lX = expX + 10 * s;
    const lY = expY - 5 * s;

    ctx.fillStyle = '#262420';
    ctx.fillRect(lX, lY, 3.5 * s, 5 * s);

    const lanternGlow = 0.8 + Math.sin(frame * 0.08) * 0.2;
    ctx.fillStyle = `rgba(255, 178, 54, ${lanternGlow})`;
    ctx.fillRect(lX + 0.8 * s, lY + 1 * s, 2 * s, 3 * s);

    if (t > 0.2) {
      const bloomAlpha = Math.min(0.65, (t - 0.2) * 0.8) * lanternGlow;
      const lanternBloom = ctx.createRadialGradient(
        lX + 1.8 * s,
        lY + 2.5 * s,
        2,
        lX + 1.8 * s,
        lY + 2.5 * s,
        36 * s
      );
      lanternBloom.addColorStop(0, `rgba(255, 190, 80, ${bloomAlpha})`);
      lanternBloom.addColorStop(0.5, `rgba(255, 140, 40, ${bloomAlpha * 0.4})`);
      lanternBloom.addColorStop(1, 'rgba(255, 120, 20, 0)');

      ctx.fillStyle = lanternBloom;
      ctx.beginPath();
      ctx.arc(lX + 1.8 * s, lY + 2.5 * s, 36 * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // -------------------------------------------------------------
    // 10. SUBTLE AMBIENT PARTICLES
    // -------------------------------------------------------------
    ctx.save();
    this.particles.forEach((pt) => {
      pt.x += pt.vx;
      pt.y += pt.vy;
      pt.phase += 0.04;

      if (pt.y < height * 0.4) {
        pt.y = height * 0.88;
        pt.x = Math.random() * width;
      }
      if (pt.x < 0) pt.x = width;
      if (pt.x > width) pt.x = 0;

      const pulse = 0.5 + Math.sin(pt.phase) * 0.5;

      if (t > 0.4) {
        const fireflyAlpha = (t - 0.3) * pulse * pt.alpha;
        ctx.fillStyle = `rgba(200, 255, 100, ${fireflyAlpha})`;
        ctx.fillRect(pt.x + pX * 10, pt.y + pY * 4, pt.size, pt.size);
      } else {
        const sporeAlpha = (1 - t) * pulse * 0.35 * pt.alpha;
        ctx.fillStyle = `rgba(180, 225, 120, ${sporeAlpha})`;
        ctx.fillRect(pt.x + pX * 10, pt.y + pY * 4, pt.size, pt.size);
      }
    });
    ctx.restore();
  }
}
