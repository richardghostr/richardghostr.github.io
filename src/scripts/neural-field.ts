/**
 * Terrain d'entraînement du hero : un perceptron multicouche 2 → 12 → 12 → 1
 * (tanh, sortie sigmoïde, entropie croisée), entraîné par descente de gradient
 * en TypeScript pur, sans bibliothèque. Le visiteur ajoute des points au clic.
 */

type Pt = { x: number; y: number; c: 0 | 1 };
type Dataset = 'moons' | 'circles' | 'spiral' | 'empty';

const H1 = 12;
const H2 = 12;

class MLP {
  W1!: number[][]; b1!: number[]; W2!: number[][]; b2!: number[]; W3!: number[]; b3!: number;
  epoch = 0;
  constructor() { this.reset(); }

  reset(): void {
    const r = () => Math.random() * 2 - 1;
    const mat = (rows: number, cols: number, s: number) =>
      Array.from({ length: rows }, () => Array.from({ length: cols }, () => r() * s));
    this.W1 = mat(H1, 2, 1.2);
    this.b1 = new Array(H1).fill(0);
    this.W2 = mat(H2, H1, Math.sqrt(1 / H1) * 1.4);
    this.b2 = new Array(H2).fill(0);
    this.W3 = mat(1, H2, Math.sqrt(1 / H2) * 1.4)[0];
    this.b3 = 0;
    this.epoch = 0;
  }

  forward(x: number, y: number): { h1: number[]; h2: number[]; o: number } {
    const h1 = new Array<number>(H1);
    const h2 = new Array<number>(H2);
    for (let i = 0; i < H1; i++) h1[i] = Math.tanh(this.W1[i][0] * x + this.W1[i][1] * y + this.b1[i]);
    for (let i = 0; i < H2; i++) {
      let s = this.b2[i];
      for (let j = 0; j < H1; j++) s += this.W2[i][j] * h1[j];
      h2[i] = Math.tanh(s);
    }
    let s = this.b3;
    for (let j = 0; j < H2; j++) s += this.W3[j] * h2[j];
    return { h1, h2, o: 1 / (1 + Math.exp(-s)) };
  }

  /** Une époque de descente de gradient sur tous les points. Renvoie la perte moyenne. */
  step(pts: Pt[], lr: number): number {
    const n = pts.length;
    if (!n) return 0;
    const gW1 = this.W1.map((r) => r.map(() => 0));
    const gb1 = new Array(H1).fill(0);
    const gW2 = this.W2.map((r) => r.map(() => 0));
    const gb2 = new Array(H2).fill(0);
    const gW3 = new Array(H2).fill(0);
    let gb3 = 0;
    let loss = 0;
    for (const p of pts) {
      const f = this.forward(p.x, p.y);
      const o = Math.min(Math.max(f.o, 1e-7), 1 - 1e-7);
      loss += -(p.c * Math.log(o) + (1 - p.c) * Math.log(1 - o));
      const d3 = f.o - p.c;
      gb3 += d3;
      const d2 = new Array<number>(H2);
      for (let j = 0; j < H2; j++) {
        gW3[j] += d3 * f.h2[j];
        d2[j] = d3 * this.W3[j] * (1 - f.h2[j] * f.h2[j]);
        gb2[j] += d2[j];
      }
      const d1 = new Array<number>(H1).fill(0);
      for (let j = 0; j < H2; j++)
        for (let i = 0; i < H1; i++) {
          gW2[j][i] += d2[j] * f.h1[i];
          d1[i] += d2[j] * this.W2[j][i];
        }
      for (let i = 0; i < H1; i++) {
        d1[i] *= 1 - f.h1[i] * f.h1[i];
        gb1[i] += d1[i];
        gW1[i][0] += d1[i] * p.x;
        gW1[i][1] += d1[i] * p.y;
      }
    }
    const s = lr / n;
    for (let i = 0; i < H1; i++) {
      this.W1[i][0] -= s * gW1[i][0];
      this.W1[i][1] -= s * gW1[i][1];
      this.b1[i] -= s * gb1[i];
    }
    for (let j = 0; j < H2; j++) {
      for (let i = 0; i < H1; i++) this.W2[j][i] -= s * gW2[j][i];
      this.b2[j] -= s * gb2[j];
      this.W3[j] -= s * gW3[j];
    }
    this.b3 -= s * gb3;
    this.epoch++;
    return loss / n;
  }
}

function generate(kind: Dataset): Pt[] {
  const pts: Pt[] = [];
  const n = 110;
  const j = () => (Math.random() * 2 - 1);
  if (kind === 'moons') {
    for (let i = 0; i < n; i++) {
      const t = Math.PI * Math.random();
      const c = (i % 2) as 0 | 1;
      const x = c ? 1 - Math.cos(t) : Math.cos(t);
      const y = c ? 0.5 - Math.sin(t) : Math.sin(t);
      pts.push({ x: (x - 0.5) * 0.62 + j() * 0.07, y: -(y - 0.25) * 0.85 + j() * 0.07, c });
    }
  } else if (kind === 'circles') {
    for (let i = 0; i < n; i++) {
      const c = (i % 2) as 0 | 1;
      const t = Math.random() * Math.PI * 2;
      const r = c ? 0.22 + Math.random() * 0.18 : 0.56 + Math.random() * 0.2;
      pts.push({ x: Math.cos(t) * r * 0.9, y: Math.sin(t) * r, c });
    }
  } else if (kind === 'spiral') {
    for (let i = 0; i < n; i++) {
      const c = (i % 2) as 0 | 1;
      const u = (i >> 1) / (n / 2);
      const t = (u * 3.4 * Math.PI) / 1.2 + (c ? Math.PI : 0);
      const r = 0.08 + u * 0.78;
      pts.push({ x: Math.cos(t) * r * 0.85 + j() * 0.03, y: Math.sin(t) * r + j() * 0.03, c });
    }
  }
  return pts;
}

const A = [94, 200, 242];
const B = [242, 180, 94];
const BG = [11, 19, 29];

export function initNeuralField(root: HTMLElement): void {
  const canvas = root.querySelector<HTMLCanvasElement>('canvas')!;
  const ctx = canvas.getContext('2d')!;
  const off = document.createElement('canvas');
  const octx = off.getContext('2d')!;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const net = new MLP();
  let pts: Pt[] = generate('moons');
  let ds: Dataset = 'moons';
  let cls: 0 | 1 = 0;
  let running = !reduce;
  let converged = false;
  let visible = true;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const $ = (sel: string) => root.querySelector<HTMLElement>(sel)!;
  const sEp = $('[data-stat="epoch"]');
  const sLoss = $('[data-stat="loss"]');
  const sAcc = $('[data-stat="acc"]');
  const play = root.querySelector<HTMLButtonElement>('[data-action="play"]')!;

  function geom() {
    const w = canvas.width;
    const h = canvas.height;
    const wide = w > 980 * dpr;
    return {
      cx: wide ? w * 0.7 : w * 0.5,
      cy: h * 0.5,
      s: wide ? Math.min(w * 0.2, h * 0.36) : Math.min(w * 0.4, h * 0.4),
    };
  }
  const toWorld = (px: number, py: number) => {
    const g = geom();
    return { x: (px - g.cx) / g.s, y: -(py - g.cy) / g.s };
  };
  const toPx = (x: number, y: number) => {
    const g = geom();
    return { x: g.cx + x * g.s, y: g.cy - y * g.s };
  };

  /** Probabilités sur une grille basse résolution, réutilisées pour la frontière. */
  let probs = new Float32Array(0);

  function draw(): void {
    const w = off.width;
    const h = off.height;
    if (probs.length !== w * h) probs = new Float32Array(w * h);
    const img = octx.createImageData(w, h);
    const d = img.data;
    const sx = canvas.width / w;
    const sy = canvas.height / h;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const p = toWorld((i + 0.5) * sx, (j + 0.5) * sy);
        const o = net.forward(p.x, p.y).o;
        probs[j * w + i] = o;
        const m = Math.abs(o - 0.5) * 2;
        const C = o > 0.5 ? B : A;
        const a = 0.1 + 0.3 * m;
        const k = (j * w + i) * 4;
        d[k] = BG[0] + (C[0] - BG[0]) * a;
        d[k + 1] = BG[1] + (C[1] - BG[1]) * a;
        d[k + 2] = BG[2] + (C[2] - BG[2]) * a;
        d[k + 3] = 255;
      }
    octx.putImageData(img, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.drawImage(off, 0, 0, canvas.width, canvas.height);

    // Frontière de décision : là où la probabilité franchit 0,5 entre deux cellules voisines.
    ctx.fillStyle = 'rgba(241,245,248,.6)';
    const r = 1.6 * dpr;
    for (let j = 0; j < h - 1; j++)
      for (let i = 0; i < w - 1; i++) {
        const k = j * w + i;
        const a0 = probs[k] - 0.5;
        if (a0 * (probs[k + 1] - 0.5) < 0 || a0 * (probs[k + w] - 0.5) < 0) {
          ctx.fillRect((i + 1) * sx - r / 2, (j + 1) * sy - r / 2, r, r);
        }
      }

    for (const p of pts) {
      const q = toPx(p.x, p.y);
      ctx.beginPath();
      ctx.arc(q.x, q.y, 5 * dpr, 0, Math.PI * 2);
      ctx.fillStyle = p.c ? '#f2b45e' : '#5ec8f2';
      ctx.fill();
      ctx.lineWidth = 1.5 * dpr;
      ctx.strokeStyle = '#0b131d';
      ctx.stroke();
    }
  }

  function stats(loss: number): void {
    let ok = 0;
    for (const p of pts) if ((net.forward(p.x, p.y).o > 0.5 ? 1 : 0) === p.c) ok++;
    sEp.textContent = String(net.epoch);
    sLoss.textContent = pts.length ? loss.toFixed(3) : '–';
    sAcc.textContent = pts.length ? `${Math.round((100 * ok) / pts.length)} %` : '–';
    sEp.title = converged ? 'Entraînement stabilisé : ajoutez un point pour le relancer.' : '';
  }

  function resize(): void {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = canvas.getBoundingClientRect();
    canvas.width = Math.round(r.width * dpr);
    canvas.height = Math.round(r.height * dpr);
    off.width = Math.max(1, Math.ceil(r.width / 10));
    off.height = Math.max(1, Math.ceil(r.height / 10));
    draw();
  }

  function syncPlay(): void {
    play.setAttribute('aria-pressed', String(running));
    play.textContent = running ? 'Pause' : 'Lancer l’entraînement';
  }

  let last = 0;
  let lastLoss = 0;
  function loop(t: number): void {
    if (running && visible && !converged) {
      for (let i = 0; i < 6; i++) lastLoss = net.step(pts, ds === 'spiral' ? 0.35 : 0.25);
      if (t - last > 60) {
        draw();
        stats(lastLoss);
        last = t;
        // Économie d'énergie : pause automatique une fois la perte stabilisée.
        if (pts.length && lastLoss < 0.012) converged = true;
      }
    }
    requestAnimationFrame(loop);
  }

  canvas.addEventListener('click', (e) => {
    const r = canvas.getBoundingClientRect();
    const w = toWorld((e.clientX - r.left) * dpr, (e.clientY - r.top) * dpr);
    pts.push({ x: w.x, y: w.y, c: cls });
    converged = false;
    draw();
    stats(lastLoss);
  });

  root.querySelectorAll<HTMLButtonElement>('[data-cls]').forEach((b) =>
    b.addEventListener('click', () => {
      cls = Number(b.dataset.cls) as 0 | 1;
      root.querySelectorAll('[data-cls]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    }),
  );
  root.querySelectorAll<HTMLButtonElement>('[data-ds]').forEach((b) =>
    b.addEventListener('click', () => {
      ds = b.dataset.ds as Dataset;
      root.querySelectorAll('[data-ds]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      pts = generate(ds);
      net.reset();
      converged = false;
      draw();
      stats(0);
    }),
  );
  play.addEventListener('click', () => {
    running = !running;
    syncPlay();
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(canvas);
  }
  let rt = 0;
  window.addEventListener('resize', () => { clearTimeout(rt); rt = window.setTimeout(resize, 120); });

  resize();
  syncPlay();
  if (reduce) {
    // Mouvement réduit : on pré-entraîne en silence pour afficher directement un état abouti.
    for (let i = 0; i < 600; i++) lastLoss = net.step(pts, 0.25);
    draw();
    stats(lastLoss);
  }
  requestAnimationFrame(loop);
}
