/** Original, quiet star field. The cloud texture is cached; only stars drift. */
export class SpaceBackdrop {
  constructor(canvas) {
    this.canvas = canvas; this.ctx = canvas.getContext('2d', { alpha: false });
    this.cache = document.createElement('canvas'); this.time = 0; this.active = true; this.frame = null;
    this.motionQuery = matchMedia('(prefers-reduced-motion: reduce)');
    this.refresh = this.refresh.bind(this); this.tick = this.tick.bind(this);
    this.resize = this.resize.bind(this);
    window.addEventListener('resize', this.resize, { passive: true });
    this.motionQuery.addEventListener('change', this.refresh);
    new MutationObserver(this.refresh).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    this.resize();
  }
  get reduced() { return this.motionQuery.matches || document.body.classList.contains('reduce-motion'); }
  random(seed) { let x = seed | 0; return () => { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return (x >>> 0) / 4294967296; }; }
  resize() {
    const scale = Math.min(devicePixelRatio || 1, 1.4);
    this.width = innerWidth; this.height = innerHeight;
    this.canvas.width = Math.round(this.width * scale); this.canvas.height = Math.round(this.height * scale);
    this.ctx.setTransform(scale, 0, 0, scale, 0, 0);
    this.cache.width = Math.round(this.width); this.cache.height = Math.round(this.height);
    const ctx = this.cache.getContext('2d'); ctx.fillStyle = '#050509'; ctx.fillRect(0, 0, this.width, this.height);
    const random = this.random(84191), w = this.width, h = this.height;
    const nebula = ctx.createRadialGradient(w * .92, h * .22, 0, w * .92, h * .22, Math.min(w, h) * .85);
    nebula.addColorStop(0, '#40306135'); nebula.addColorStop(.4, '#211c3b28'); nebula.addColorStop(1, '#05050900');
    ctx.fillStyle = nebula; ctx.fillRect(0, 0, w, h);
    const lowerGlow = ctx.createRadialGradient(w * .03, h * .87, 0, w * .03, h * .87, Math.min(w, h) * .65);
    lowerGlow.addColorStop(0, '#342a4c30'); lowerGlow.addColorStop(.5, '#251e3220'); lowerGlow.addColorStop(1, '#05050900');
    ctx.fillStyle = lowerGlow; ctx.fillRect(0, 0, w, h);
    // Broad charcoal dust, with faint mauve and warm brown at the edges.
    for (let i = 0; i < 95; i++) {
      const u = random(), x = (u * 1.35 - .18) * w, y = (.98 - u * .67 + (random() - .5) * .38) * h;
      const radius = (70 + random() * 170) * Math.max(.7, Math.min(w, h) / 700);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, radius);
      const colors = ['81,70,89', '78,74,89', '93,75,64', '62,67,86'];
      glow.addColorStop(0, `rgba(${colors[i % colors.length]},${.018 + random() * .025})`);
      glow.addColorStop(.48, `rgba(${colors[i % colors.length]},.013)`); glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow; ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    }
    const dustCount = Math.min(2300, Math.round(w * h / 700));
    for (let i = 0; i < dustCount; i++) {
      const x = random() * w, y = random() * h;
      const diagonal = y / h - (1 - x / w * .6);
      const band = Math.exp(-diagonal * diagonal / .05);
      ctx.fillStyle = `rgba(191,185,203,${(.02 + random() * .18) * (.25 + band)})`;
      const size = .3 + random() * .5; ctx.fillRect(x, y, size, size);
    }
    this.stars = Array.from({ length: Math.min(220, Math.max(75, Math.round(w * h / 6500))) }, (_, i) => ({
      x: random() * w, y: random() * h, radius: .38 + random() ** 3 * 1.05,
      alpha: .2 + random() * .5, phase: random() * Math.PI * 2, depth: .3 + random() * .7,
      color: i % 17 === 0 ? '225,158,113' : i % 11 === 0 ? '177,163,211' : i % 7 === 0 ? '187,203,230' : '207,204,217',
    }));
    this.refresh();
  }
  draw() {
    const ctx = this.ctx, w = this.width, h = this.height;
    ctx.globalAlpha = 1; ctx.drawImage(this.cache, 0, 0, w, h);
    for (const star of this.stars) {
      const drift = this.reduced ? 0 : this.time;
      const x = ((star.x - drift * .8 * star.depth + Math.sin(drift * .035 + star.phase) * 8) % (w + 24) + w + 24) % (w + 24) - 12;
      const y = ((star.y + drift * .2 * star.depth + Math.cos(drift * .028 + star.phase) * 6) % (h + 24) + h + 24) % (h + 24) - 12;
      const edgeFade = Math.max(0, Math.min(1, x / 16, (w - x) / 16, y / 16, (h - y) / 16));
      const alpha = star.alpha * edgeFade * (this.reduced ? 1 : .92 + Math.sin(drift * .22 + star.phase) * .08);
      if (star.radius > .95) {
        const halo = ctx.createRadialGradient(x, y, 0, x, y, 8);
        halo.addColorStop(0, `rgba(${star.color},${alpha * .26})`); halo.addColorStop(1, `rgba(${star.color},0)`);
        ctx.fillStyle = halo; ctx.fillRect(x - 8, y - 8, 16, 16);
      }
      ctx.fillStyle = `rgba(${star.color},${alpha})`; ctx.beginPath(); ctx.arc(x, y, star.radius, 0, Math.PI * 2); ctx.fill();
      if (star.radius > 1.2) {
        ctx.strokeStyle = `rgba(${star.color},${alpha * .3})`; ctx.lineWidth = .65;
        ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 4, y); ctx.moveTo(x, y - 4); ctx.lineTo(x, y + 4); ctx.stroke();
      }
    }
    // A soft dark clearing behind the menu keeps the eye on its three controls.
    const vignette = ctx.createRadialGradient(w / 2, h * .43, 0, w / 2, h * .43, Math.max(w, h) * .57);
    vignette.addColorStop(0, '#030308ad'); vignette.addColorStop(.43, '#0303085c'); vignette.addColorStop(1, '#00000008');
    ctx.fillStyle = vignette; ctx.fillRect(0, 0, w, h);
  }
  tick(now) {
    this.frame = null;
    if (!this.active || document.hidden || this.reduced) return;
    this.time += Math.min((now - this.lastPaint) / 1000, .05); this.lastPaint = now; this.draw();
    this.frame = requestAnimationFrame(this.tick);
  }
  refresh() {
    if (this.frame !== null) cancelAnimationFrame(this.frame);
    this.frame = null; this.draw(); this.lastPaint = performance.now();
    if (this.active && !document.hidden && !this.reduced) this.frame = requestAnimationFrame(this.tick);
  }
  setActive(value) { this.active = value; this.refresh(); }
}
