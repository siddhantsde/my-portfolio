/**
 * Minecraft Endless Runner - Core Game Engine
 * Unifies the visual Overworld, procedural terrain, explorer character,
 * and Chrome Dino game mechanics so the game flows seamlessly from the Hero Banner.
 */

import {
  drawAdventurer,
  drawCactus,
  drawMagmaBlock,
  drawStoneFormation,
  drawPhantom,
  drawCampLantern,
  AdventurerPose,
  RUNNER_PALETTE,
} from './runnerSprites';
import { soundEngine } from '../../utils/sound';

export type GameState = 'idle' | 'playing' | 'gameOver';

export interface Obstacle {
  id: number;
  type: 'cactus_small' | 'cactus_tall' | 'cactus_cluster' | 'magma' | 'stone' | 'phantom_low' | 'phantom_high';
  x: number;
  y: number;
  width: number;
  height: number;
  hitboxInset: { x: number; y: number; w: number; h: number };
}

export class RunnerEngine {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  public state: GameState = 'idle';
  public score: number = 0;
  public highScore: number = 0;
  public isNight: boolean = false;

  // Day/Night transition lerp (0 = day, 1 = night)
  private timeOfDay: number = 0;
  private targetTime: number = 0;

  // Dimensions & Ground Coordinates
  private width: number = 900;
  private height: number = 240;
  private groundY: number = 192; // Align with hero foreground bluff

  // Player Character Physics (Chrome Dino calibrated)
  public playerX: number = 72;
  public playerY: number = 0;
  private velocityY: number = 0;
  public isGrounded: boolean = true;
  private isDucking: boolean = false;
  private isJumpKeyHeld: boolean = false;
  private jumpHoldTimer: number = 0;
  private animFrameCount: number = 0;
  private pose: AdventurerPose = 'run';

  // Constants calibrated to Google Chrome Dino physics
  private readonly GRAVITY = 2050; // px/sec²
  private readonly JUMP_INITIAL_VELOCITY = -560; // px/sec
  private readonly JUMP_HOLD_ACCEL = -640; // px/sec²
  private readonly MAX_JUMP_HOLD_TIME = 0.17; // sec
  private readonly TERMINAL_VELOCITY = 800; // px/sec

  // Speed Progression
  private readonly BASE_SPEED = 330; // px/sec
  private readonly MAX_SPEED = 750; // px/sec
  public currentSpeed: number = 330;
  public scrollX: number = 0;

  // Obstacle Management
  private obstacles: Obstacle[] = [];
  private nextObstacleDistance: number = 380;
  private obstacleIdCounter: number = 0;

  // Parallax Scenery (Identical to Hero Banner)
  private cloudOffset: number = 0;
  private stars: Array<{ x: number; y: number; size: number; alpha: number; twinkleSpeed: number }> = [];
  private ambientParticles: Array<{ x: number; y: number; vx: number; vy: number; size: number; alpha: number; phase: number }> = [];
  private treePositions: number[] = [220, 560, 890];

  // Action Particle Effects (Jump dust & Hit debris)
  private particles: Array<{ x: number; y: number; vx: number; vy: number; color: string; life: number; maxLife: number }> = [];

  // Timing
  private lastTime: number = 0;
  private lastMilestoneScore: number = 0;

  // Callbacks
  public onStateChange?: (state: GameState, score: number, highScore: number) => void;
  public onTimeToggleRequest?: (isNight: boolean) => void;

  constructor(canvas: HTMLCanvasElement, isNightInitial: boolean = false) {
    this.canvas = canvas;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Could not get 2D canvas context');
    this.ctx = ctx;

    this.isNight = isNightInitial;
    this.timeOfDay = isNightInitial ? 1 : 0;
    this.targetTime = isNightInitial ? 1 : 0;

    // Load High Score
    try {
      const savedHi = localStorage.getItem('siddhant_runner_hi');
      this.highScore = savedHi ? parseInt(savedHi, 10) || 0 : 0;
    } catch {
      this.highScore = 0;
    }

    this.initStarsAndParticles();
    this.resize();
    this.reset();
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

    this.ambientParticles = [];
    for (let i = 0; i < 18; i++) {
      this.ambientParticles.push({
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

    // Ground positioned to align with the foreground stepped bluff
    this.groundY = Math.round(this.height * 0.72);
    if (this.isGrounded) {
      this.playerY = this.isDucking ? this.groundY - 22 : this.groundY - 38;
    }
  }

  public setNight(night: boolean) {
    this.isNight = night;
    this.targetTime = night ? 1 : 0;
  }

  public reset() {
    this.score = 0;
    this.lastMilestoneScore = 0;
    this.currentSpeed = this.BASE_SPEED;
    this.scrollX = 0;
    this.obstacles = [];
    this.particles = [];
    this.nextObstacleDistance = 380;

    this.isGrounded = true;
    this.isDucking = false;
    this.isJumpKeyHeld = false;
    this.jumpHoldTimer = 0;
    this.velocityY = 0;
    this.playerY = this.groundY - 38;
    this.pose = 'run';

    if (this.onStateChange) {
      this.onStateChange(this.state, Math.floor(this.score), this.highScore);
    }
  }

  public start() {
    this.reset();
    this.state = 'playing';
    this.lastTime = performance.now();
    soundEngine.playRunnerJump();
    this.spawnJumpDust();

    if (this.onStateChange) {
      this.onStateChange('playing', 0, this.highScore);
    }
  }

  public restart() {
    this.start();
  }

  public stop() {
    this.state = 'idle';
    this.reset();
  }

  // -------------------------------------------------------------
  // CONTROLS & INPUT HANDLING
  // -------------------------------------------------------------

  public handleJumpPress() {
    if (this.state === 'idle' || this.state === 'gameOver') {
      this.start();
      return;
    }

    if (this.state === 'playing') {
      if (this.isGrounded) {
        this.velocityY = this.JUMP_INITIAL_VELOCITY;
        this.isGrounded = false;
        this.isJumpKeyHeld = true;
        this.jumpHoldTimer = 0;
        this.pose = 'jump';
        soundEngine.playRunnerJump();
        this.spawnJumpDust();
      }
    }
  }

  public handleJumpRelease() {
    this.isJumpKeyHeld = false;
  }

  public handleDuckPress() {
    if (this.state !== 'playing') return;

    if (!this.isGrounded) {
      this.velocityY += 520;
    } else {
      if (!this.isDucking) {
        this.isDucking = true;
        this.playerY = this.groundY - 22;
        soundEngine.playRunnerDuck();
      }
    }
  }

  public handleDuckRelease() {
    if (this.isDucking) {
      this.isDucking = false;
      if (this.isGrounded) {
        this.playerY = this.groundY - 38;
      }
    }
  }

  // -------------------------------------------------------------
  // UNPREDICTABLE OBSTACLE GENERATOR
  // -------------------------------------------------------------

  private spawnObstacle() {
    this.obstacleIdCounter++;

    const scoreVal = Math.floor(this.score);
    const availableTypes: Obstacle['type'][] = ['cactus_small'];

    if (scoreVal > 30) availableTypes.push('cactus_tall', 'stone');
    if (scoreVal > 70) availableTypes.push('cactus_cluster', 'magma');
    if (scoreVal > 110) availableTypes.push('phantom_low');
    if (scoreVal > 170) availableTypes.push('phantom_high');

    const chosenType = availableTypes[Math.floor(Math.random() * availableTypes.length)];

    let width = 20;
    let height = 36;
    let y = this.groundY - height;
    let inset = { x: 3, y: 2, w: 6, h: 4 };

    switch (chosenType) {
      case 'cactus_small':
        width = 20;
        height = 36;
        y = this.groundY - height;
        inset = { x: 2, y: 2, w: 4, h: 3 };
        break;
      case 'cactus_tall':
        width = 24;
        height = 48;
        y = this.groundY - height;
        inset = { x: 3, y: 2, w: 6, h: 4 };
        break;
      case 'cactus_cluster':
        width = 46;
        height = 44;
        y = this.groundY - height;
        inset = { x: 4, y: 3, w: 8, h: 4 };
        break;
      case 'magma':
        width = 32;
        height = 26;
        y = this.groundY - height;
        inset = { x: 3, y: 2, w: 6, h: 3 };
        break;
      case 'stone':
        width = 26;
        height = 32;
        y = this.groundY - height;
        inset = { x: 3, y: 2, w: 6, h: 4 };
        break;
      case 'phantom_low':
        width = 40;
        height = 24;
        y = this.groundY - 58;
        inset = { x: 4, y: 4, w: 8, h: 6 };
        break;
      case 'phantom_high':
        width = 40;
        height = 24;
        y = this.groundY - 34; // Head-height: must duck!
        inset = { x: 4, y: 4, w: 8, h: 6 };
        break;
    }

    this.obstacles.push({
      id: this.obstacleIdCounter,
      type: chosenType,
      x: this.width + 20,
      y,
      width,
      height,
      hitboxInset: inset,
    });

    const minSpacing = 270 + this.currentSpeed * 0.42;
    const randomSpacing = Math.random() * (160 + this.currentSpeed * 0.38);
    this.nextObstacleDistance = minSpacing + randomSpacing;
  }

  // -------------------------------------------------------------
  // ACTION PARTICLES
  // -------------------------------------------------------------

  private spawnJumpDust() {
    for (let i = 0; i < 6; i++) {
      this.particles.push({
        x: this.playerX + 6 + Math.random() * 12,
        y: this.groundY - 2,
        vx: (Math.random() - 0.7) * 45,
        vy: -20 - Math.random() * 30,
        color: Math.random() > 0.5 ? '#8FC753' : '#8A7259',
        life: 0.25 + Math.random() * 0.2,
        maxLife: 0.45,
      });
    }
  }

  private spawnHitDebris() {
    const colors = ['#FF3D00', '#FFD600', '#D9A477', '#2F482F', '#8A7259'];
    for (let i = 0; i < 22; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 70 + Math.random() * 150;
      this.particles.push({
        x: this.playerX + 12,
        y: this.playerY + 16,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 50,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 0.4 + Math.random() * 0.4,
        maxLife: 0.8,
      });
    }
  }

  // -------------------------------------------------------------
  // MAIN UPDATE LOOP
  // -------------------------------------------------------------

  public update(time: number) {
    if (!this.lastTime) this.lastTime = time;
    const dt = Math.min((time - this.lastTime) / 1000, 0.05);
    this.lastTime = time;

    this.animFrameCount += dt * 14;

    // Day/Night transition lerp
    this.timeOfDay += (this.targetTime - this.timeOfDay) * 0.045;

    if (this.state === 'playing') {
      // 1. Difficulty & Speed Progression (Chrome Dino curve)
      this.score += dt * (this.currentSpeed / 36);
      this.currentSpeed = Math.min(this.BASE_SPEED + Math.pow(this.score, 0.72) * 5, this.MAX_SPEED);
      this.scrollX += this.currentSpeed * dt;
      this.cloudOffset = (this.cloudOffset + 0.15 + this.currentSpeed * 0.04 * dt) % (this.width + 300);

      // Milestone Sound every 100 points
      const currentMilestone = Math.floor(this.score / 100);
      if (currentMilestone > this.lastMilestoneScore) {
        this.lastMilestoneScore = currentMilestone;
        soundEngine.playRunnerMilestone();

        if (currentMilestone % 2 === 0 && this.onTimeToggleRequest) {
          this.isNight = !this.isNight;
          this.targetTime = this.isNight ? 1 : 0;
          this.onTimeToggleRequest(this.isNight);
        }
      }

      if (this.onStateChange) {
        this.onStateChange('playing', Math.floor(this.score), this.highScore);
      }

      // 2. Variable-Height Jump & Gravity Physics
      if (!this.isGrounded) {
        if (this.isJumpKeyHeld && this.jumpHoldTimer < this.MAX_JUMP_HOLD_TIME) {
          this.jumpHoldTimer += dt;
          this.velocityY += this.JUMP_HOLD_ACCEL * dt;
        }

        this.velocityY += this.GRAVITY * dt;
        if (this.velocityY > this.TERMINAL_VELOCITY) {
          this.velocityY = this.TERMINAL_VELOCITY;
        }

        this.playerY += this.velocityY * dt;

        const targetGroundY = this.isDucking ? this.groundY - 22 : this.groundY - 38;
        if (this.playerY >= targetGroundY) {
          this.playerY = targetGroundY;
          this.velocityY = 0;
          this.isGrounded = true;
          this.pose = this.isDucking ? 'duck' : 'run';
          this.spawnJumpDust();
        } else {
          this.pose = this.isDucking ? 'duck' : 'jump';
        }
      } else {
        this.pose = this.isDucking ? 'duck' : 'run';
      }

      // 3. Obstacle Movement & Purge
      for (let i = this.obstacles.length - 1; i >= 0; i--) {
        const obs = this.obstacles[i];
        obs.x -= this.currentSpeed * dt;

        if (obs.x + obs.width < -30) {
          this.obstacles.splice(i, 1);
        }
      }

      // Spawn new obstacles
      this.nextObstacleDistance -= this.currentSpeed * dt;
      if (this.nextObstacleDistance <= 0) {
        this.spawnObstacle();
      }

      // 4. Collision Detection (AABB)
      const pW = this.isDucking ? 34 : 20;
      const pH = this.isDucking ? 20 : 34;
      const pX = this.playerX + 2;
      const pY = this.playerY + 2;

      for (const obs of this.obstacles) {
        const oX = obs.x + obs.hitboxInset.x;
        const oY = obs.y + obs.hitboxInset.y;
        const oW = obs.width - obs.hitboxInset.w;
        const oH = obs.height - obs.hitboxInset.h;

        if (pX < oX + oW && pX + pW > oX && pY < oY + oH && pY + pH > oY) {
          this.triggerGameOver();
          break;
        }
      }
    }

    // 5. Update Action Particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 320 * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // 6. Draw Frame (Exact Overworld Landscape + Runner Entities)
    this.render();
  }

  private triggerGameOver() {
    this.state = 'gameOver';
    this.pose = 'hit';
    soundEngine.playRunnerHit();
    this.spawnHitDebris();

    const finalScore = Math.floor(this.score);
    if (finalScore > this.highScore) {
      this.highScore = finalScore;
      try {
        localStorage.setItem('siddhant_runner_hi', String(this.highScore));
      } catch {
        // ignore
      }
    }

    if (this.onStateChange) {
      this.onStateChange('gameOver', finalScore, this.highScore);
    }
  }

  // -------------------------------------------------------------
  // RENDERING (IDENTICAL TO HERO BANNER LANDSCAPE)
  // -------------------------------------------------------------

  public render() {
    const ctx = this.ctx;
    const width = this.width;
    const height = this.height;
    const t = this.timeOfDay;
    const frame = this.animFrameCount;

    ctx.clearRect(0, 0, width, height);

    // -------------------------------------------------------------
    // 1. SKY GRADIENT (Identical to Hero Banner)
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
          const sx = star.x * width;
          const sy = star.y * height;
          ctx.fillRect(Math.round(sx), Math.round(sy), star.size, star.size);
        }
      });
      ctx.restore();
    }

    // -------------------------------------------------------------
    // 3. SUN / MOON CELESTIAL BODY (Identical to Hero Banner)
    // -------------------------------------------------------------
    const celestialScale = Math.min(width / 900, 1);
    const sunSize = 36 * Math.max(0.75, celestialScale);

    const sunX = width * 0.76;
    const sunY = height * (0.28 + t * 0.8);
    const moonX = width * 0.76;
    const moonY = height * (1.1 - t * 0.82);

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
      const cx = (this.cloudOffset + cloud.baseOffset) % (width + 250) - 150;
      const cy = cloud.y;
      const cw = cloud.w * celestialScale;
      const ch = cloud.h * celestialScale;

      ctx.fillRect(cx, cy, cw, ch);
      ctx.fillRect(cx + cw * 0.2, cy - ch * 0.4, cw * 0.6, ch * 0.4);
      ctx.fillRect(cx + cw * 0.4, cy - ch * 0.7, cw * 0.3, ch * 0.3);
    });
    ctx.restore();

    // -------------------------------------------------------------
    // 5. DISTANT BLOCKY MOUNTAINS WITH SNOW CAPS (Scrolling Parallax)
    // -------------------------------------------------------------
    ctx.save();
    const mtnPlxX = -(this.scrollX * 0.08) % width;

    const mtnR = Math.round(110 + t * (25 - 110));
    const mtnG = Math.round(125 + t * (34 - 125));
    const mtnB = Math.round(135 + t * (46 - 135));
    ctx.fillStyle = `rgb(${mtnR}, ${mtnG}, ${mtnB})`;

    const mtnY = height * 0.66;
    const basePeaks = [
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

    // Draw seamless 2-pass mountain backdrop
    for (let pass = 0; pass < 2; pass++) {
      const passOffset = mtnPlxX + pass * width;
      ctx.beginPath();
      ctx.moveTo(passOffset, height);
      ctx.lineTo(passOffset, mtnY - 30);

      for (let i = 0; i < basePeaks.length; i++) {
        const pk = basePeaks[i];
        const next = basePeaks[i + 1] || { x: width, y: mtnY - 40 };
        ctx.lineTo(pk.x + passOffset, pk.y);
        ctx.lineTo(next.x + passOffset, pk.y);
      }

      ctx.lineTo(passOffset + width, height);
      ctx.closePath();
      ctx.fill();

      // Mountain snow caps
      const snowAlpha = 0.8 - t * 0.4;
      ctx.fillStyle = `rgba(235, 240, 245, ${snowAlpha})`;
      [basePeaks[3], basePeaks[5], basePeaks[7]].forEach((peak) => {
        const px = peak.x + passOffset;
        const py = peak.y;
        ctx.fillRect(px - 15, py, 30, 8);
        ctx.fillRect(px - 8, py + 8, 16, 6);
      });
      ctx.fillStyle = `rgb(${mtnR}, ${mtnG}, ${mtnB})`;
    }
    ctx.restore();

    // -------------------------------------------------------------
    // 6. MIDGROUND HILLS & RIVER BODY (Scrolling Parallax)
    // -------------------------------------------------------------
    ctx.save();
    const midPlxX = -(this.scrollX * 0.22) % (width + 100);

    const midGrassR = Math.round(92 + t * (24 - 92));
    const midGrassG = Math.round(135 + t * (38 - 135));
    const midGrassB = Math.round(58 + t * (26 - 58));
    ctx.fillStyle = `rgb(${midGrassR}, ${midGrassG}, ${midGrassB})`;

    for (let pass = 0; pass < 2; pass++) {
      const passOffset = midPlxX + pass * (width + 100);
      ctx.beginPath();
      ctx.moveTo(passOffset, height);
      ctx.lineTo(passOffset, height * 0.62);
      ctx.lineTo(width * 0.25 + passOffset, height * 0.62);
      ctx.lineTo(width * 0.25 + passOffset, height * 0.66);
      ctx.lineTo(width * 0.48 + passOffset, height * 0.66);
      ctx.lineTo(width * 0.48 + passOffset, height * 0.7);
      ctx.lineTo(width * 0.75 + passOffset, height * 0.7);
      ctx.lineTo(width * 0.75 + passOffset, height * 0.65);
      ctx.lineTo(width + passOffset, height * 0.65);
      ctx.lineTo(width + passOffset, height);
      ctx.closePath();
      ctx.fill();

      // River canal
      const waterR = Math.round(54 + t * (20 - 54));
      const waterG = Math.round(108 + t * (40 - 108));
      const waterB = Math.round(208 + t * (110 - 208));
      ctx.fillStyle = `rgb(${waterR}, ${waterG}, ${waterB})`;

      const riverX = width * 0.52 + passOffset;
      const riverY = height * 0.7;
      const riverW = width * 0.16;
      ctx.fillRect(riverX, riverY, riverW, 14);

      // Water shimmer
      const shimmerAlpha = 0.4 + Math.sin(frame * 0.05) * 0.2;
      ctx.fillStyle = `rgba(215, 235, 255, ${shimmerAlpha})`;
      ctx.fillRect(riverX + 12 + Math.sin(frame * 0.03) * 8, riverY + 3, riverW * 0.4, 2);
      ctx.fillRect(riverX + 28, riverY + 8, riverW * 0.25, 2);
      ctx.fillStyle = `rgb(${midGrassR}, ${midGrassG}, ${midGrassB})`;
    }
    ctx.restore();

    // -------------------------------------------------------------
    // 7. VOXEL TREES (Identical Oak Canopies Scrolling)
    // -------------------------------------------------------------
    ctx.save();
    const treeLoopWidth = width + 200;
    const trunkW = Math.max(10, Math.round(14 * celestialScale));
    const trunkH = Math.max(34, Math.round(44 * celestialScale));
    const cW = Math.max(42, Math.round(62 * celestialScale));
    const cH = Math.max(32, Math.round(46 * celestialScale));

    const leafColorTop = t > 0.5 ? '#1E331E' : '#4E7E36';
    const leafColorMid = t > 0.5 ? '#152415' : '#3B6029';
    const leafColorDark = t > 0.5 ? '#0D170D' : '#27401B';

    this.treePositions.forEach((initialX) => {
      const treeX = Math.round((initialX - this.scrollX * 0.38) % treeLoopWidth);
      const renderX = treeX < -60 ? treeX + treeLoopWidth : treeX;
      const treeY = this.groundY;

      // Trunk
      ctx.fillStyle = t > 0.5 ? '#2B1E14' : '#573D26';
      ctx.fillRect(renderX, treeY - trunkH, trunkW, trunkH);
      ctx.fillStyle = t > 0.5 ? '#3D2A1C' : '#6F4E30';
      ctx.fillRect(renderX, treeY - trunkH, 3, trunkH);

      // Canopy
      const canopyY = treeY - trunkH - 6;
      ctx.fillStyle = leafColorDark;
      ctx.fillRect(renderX - cW * 0.45, canopyY - cH * 0.35, cW, cH * 0.5);
      ctx.fillStyle = leafColorMid;
      ctx.fillRect(renderX - cW * 0.4, canopyY - cH * 0.75, cW * 0.9, cH * 0.5);
      ctx.fillStyle = leafColorTop;
      ctx.fillRect(renderX - cW * 0.25, canopyY - cH * 1.1, cW * 0.6, cH * 0.45);
      ctx.fillStyle = t > 0.5 ? '#2E4C2E' : '#679F48';
      ctx.fillRect(renderX - cW * 0.15, canopyY - cH * 1.1, cW * 0.3, 4);
    });
    ctx.restore();

    // -------------------------------------------------------------
    // 8. FOREGROUND STEPPED TERRAIN (Layered Grass, Dirt, Stone Foundation)
    // -------------------------------------------------------------
    ctx.save();
    const p = RUNNER_PALETTE;
    const fgGrassTop = t > 0.5 ? p.grassTopNight : p.grassTopDay;
    const fgGrassSide = t > 0.5 ? p.grassSideNight : p.grassSideDay;
    const fgGrassDark = t > 0.5 ? p.grassDarkNight : p.grassDarkDay;

    const fgDirtSide = t > 0.5 ? p.dirtSideNight : p.dirtSideDay;
    const fgDirtDark = t > 0.5 ? p.dirtDarkNight : p.dirtDarkDay;

    const fgStoneSide = t > 0.5 ? p.stoneSideNight : p.stoneSideDay;
    const fgStoneTop = t > 0.5 ? p.stoneTopNight : p.stoneTopDay;

    const dirtY = this.groundY + 12;
    const stoneY = this.groundY + 32;

    // Stone Foundation
    ctx.fillStyle = fgStoneSide;
    ctx.fillRect(0, stoneY, width, height - stoneY);

    // Stone block lines
    ctx.fillStyle = fgStoneTop;
    const stoneBlockSize = 28;
    const stoneOffset = Math.floor((this.scrollX * 0.8) % stoneBlockSize);
    for (let sx = -stoneOffset; sx < width + stoneBlockSize; sx += stoneBlockSize) {
      ctx.fillRect(sx, stoneY + 6, stoneBlockSize - 4, 3);
    }

    // Dirt Layer
    ctx.fillStyle = fgDirtSide;
    ctx.fillRect(0, dirtY, width, stoneY - dirtY);

    // Darker dirt pixel speckles scrolling with run
    ctx.fillStyle = fgDirtDark;
    const speckSize = 16;
    const dirtOffset = Math.floor(this.scrollX % speckSize);
    for (let dx = -dirtOffset; dx < width + speckSize; dx += speckSize) {
      ctx.fillRect(dx + 3, dirtY + 4, 3, 3);
      ctx.fillRect(dx + 9, dirtY + 11, 4, 3);
    }

    // Top Grass Front Side
    ctx.fillStyle = fgGrassSide;
    ctx.fillRect(0, this.groundY + 4, width, 8);

    // Hanging grass fringe drops
    ctx.fillStyle = fgGrassDark;
    const fringeCols = Math.ceil(width / 12) + 2;
    const fringeOffset = Math.floor(this.scrollX % 12);
    for (let fc = -1; fc < fringeCols; fc++) {
      const fx = fc * 12 - fringeOffset;
      const dropHeight = ((fc + 100) % 3 === 0) ? 7 : ((fc + 100) % 2 === 0) ? 4 : 2;
      ctx.fillRect(fx + 2, this.groundY + 12, 6, dropHeight);
    }

    // Top Grass Surface (Where the explorer runs)
    ctx.fillStyle = fgGrassTop;
    ctx.fillRect(0, this.groundY, width, 4);
    ctx.restore();

    // -------------------------------------------------------------
    // 9. CAMPSITE LANTERN (Scrolls away at start of run)
    // -------------------------------------------------------------
    const startLanternX = 54 - this.scrollX;
    if (startLanternX > -40) {
      drawCampLantern(ctx, startLanternX, this.groundY - 14, frame);
    }

    // -------------------------------------------------------------
    // 10. OBSTACLES (Vivid high contrast on Overworld terrain)
    // -------------------------------------------------------------
    this.obstacles.forEach((obs) => {
      switch (obs.type) {
        case 'cactus_small':
          drawCactus(ctx, obs.x, obs.y, 'small');
          break;
        case 'cactus_tall':
          drawCactus(ctx, obs.x, obs.y, 'tall');
          break;
        case 'cactus_cluster':
          drawCactus(ctx, obs.x, obs.y, 'cluster');
          break;
        case 'magma':
          drawMagmaBlock(ctx, obs.x, obs.y, frame);
          break;
        case 'stone':
          drawStoneFormation(ctx, obs.x, obs.y);
          break;
        case 'phantom_low':
        case 'phantom_high':
          drawPhantom(ctx, obs.x, obs.y, frame);
          break;
      }
    });

    // -------------------------------------------------------------
    // 11. HERO EXPLORER CHARACTER (Stone Cap, Olive Green Tunic, Backpack)
    // -------------------------------------------------------------
    drawAdventurer(ctx, this.playerX, this.playerY, this.pose, frame);

    // -------------------------------------------------------------
    // 12. PARTICLES (Ambient fireflies/spores + Action debris)
    // -------------------------------------------------------------
    ctx.save();
    // Ambient floating spores / fireflies (Identical to Hero Banner)
    this.ambientParticles.forEach((pt) => {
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
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      } else {
        const sporeAlpha = (1 - t) * pulse * 0.35 * pt.alpha;
        ctx.fillStyle = `rgba(180, 225, 120, ${sporeAlpha})`;
        ctx.fillRect(pt.x, pt.y, pt.size, pt.size);
      }
    });

    // Jump dust & hit debris
    this.particles.forEach((p) => {
      ctx.fillStyle = p.color;
      ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
      ctx.fillRect(Math.round(p.x), Math.round(p.y), 3, 3);
    });
    ctx.restore();
  }
}
