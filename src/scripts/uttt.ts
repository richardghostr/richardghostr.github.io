/**
 * Ultimate Tic-Tac-Toe jouable contre une IA Minimax avec élagage alpha-bêta
 * et approfondissement itératif sous contrainte de temps.
 * Portage web de démonstration, écrit pour ce site, inspiré du moteur Python du projet.
 */

const LINES = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const HUMAN = 1;
const AI = 2;
const DRAW = 3;

interface State { cells: number[]; subs: number[]; active: number; turn: number; winner: number }

function lineWinner(g: number[]): number {
  for (const [a, b, c] of LINES) if (g[a] && g[a] !== DRAW && g[a] === g[b] && g[a] === g[c]) return g[a];
  return 0;
}
function subGrid(cells: number[], s: number): number[] { return cells.slice(s * 9, s * 9 + 9); }

function legal(st: State): number[] {
  if (st.winner) return [];
  const out: number[] = [];
  const subsToPlay = st.active >= 0 && !st.subs[st.active] ? [st.active] : [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((s) => !st.subs[s]);
  for (const s of subsToPlay) for (let i = 0; i < 9; i++) if (!st.cells[s * 9 + i]) out.push(s * 9 + i);
  return out;
}

function play(st: State, idx: number): State {
  const cells = st.cells.slice();
  const subs = st.subs.slice();
  cells[idx] = st.turn;
  const s = Math.floor(idx / 9);
  const g = subGrid(cells, s);
  const w = lineWinner(g);
  if (w) subs[s] = w;
  else if (g.every(Boolean)) subs[s] = DRAW;
  const target = idx % 9;
  const winner = lineWinner(subs) || (subs.every(Boolean) ? DRAW : 0);
  return { cells, subs, active: subs[target] ? -1 : target, turn: st.turn === HUMAN ? AI : HUMAN, winner };
}

const W_POS = [3, 2, 3, 2, 4, 2, 3, 2, 3];
function scoreLines(g: number[], me: number, op: number, unit: number): number {
  let sc = 0;
  for (const [a, b, c] of LINES) {
    const v = [g[a], g[b], g[c]];
    const m = v.filter((x) => x === me).length;
    const o = v.filter((x) => x === op).length;
    const blocked = v.some((x) => x === DRAW);
    if (blocked) continue;
    if (m && !o) sc += m === 2 ? unit * 4 : unit;
    if (o && !m) sc -= o === 2 ? unit * 4 : unit;
  }
  return sc;
}

/** Heuristique : sous-grilles gagnées, positions stratégiques, alignements potentiels. */
function evaluate(st: State): number {
  if (st.winner === AI) return 100000;
  if (st.winner === HUMAN) return -100000;
  if (st.winner === DRAW) return 0;
  let sc = 0;
  for (let s = 0; s < 9; s++) {
    if (st.subs[s] === AI) sc += 120 * W_POS[s];
    else if (st.subs[s] === HUMAN) sc -= 120 * W_POS[s];
    else if (!st.subs[s]) {
      const g = subGrid(st.cells, s);
      sc += scoreLines(g, AI, HUMAN, 3) * (W_POS[s] / 3);
      for (let i = 0; i < 9; i++) {
        if (g[i] === AI) sc += W_POS[i];
        else if (g[i] === HUMAN) sc -= W_POS[i];
      }
    }
  }
  sc += scoreLines(st.subs, AI, HUMAN, 90);
  return sc;
}

class Timeout extends Error {}

function alphabeta(st: State, depth: number, a: number, b: number, deadline: number): number {
  if (performance.now() > deadline) throw new Timeout();
  if (depth === 0 || st.winner) return evaluate(st) + (st.winner ? depth : 0);
  const moves = legal(st);
  if (!moves.length) return evaluate(st);
  if (st.turn === AI) {
    let v = -Infinity;
    for (const m of moves) {
      v = Math.max(v, alphabeta(play(st, m), depth - 1, a, b, deadline));
      a = Math.max(a, v);
      if (a >= b) break;
    }
    return v;
  }
  let v = Infinity;
  for (const m of moves) {
    v = Math.min(v, alphabeta(play(st, m), depth - 1, a, b, deadline));
    b = Math.min(b, v);
    if (a >= b) break;
  }
  return v;
}

/** Approfondissement itératif : garde le meilleur coup de la dernière profondeur complète. */
function bestMove(st: State, maxDepth: number, budgetMs: number): { move: number; depth: number; nodes: number } {
  const moves = legal(st);
  let best = moves[Math.floor(Math.random() * moves.length)];
  let reached = 0;
  const deadline = performance.now() + budgetMs;
  for (let d = 1; d <= maxDepth; d++) {
    try {
      let bv = -Infinity;
      let bm = best;
      const ordered = [best, ...moves.filter((m) => m !== best)];
      for (const m of ordered) {
        const v = alphabeta(play(st, m), d - 1, bv, Infinity, deadline);
        if (v > bv) { bv = v; bm = m; }
      }
      best = bm;
      reached = d;
    } catch (e) {
      if (e instanceof Timeout) break;
      throw e;
    }
  }
  return { move: best, depth: reached, nodes: moves.length };
}

export function initUTTT(root: HTMLElement): void {
  const board = root.querySelector<HTMLElement>('[data-board]')!;
  const status = root.querySelector<HTMLElement>('[data-status]')!;
  const info = root.querySelector<HTMLElement>('[data-info]')!;
  const levelSel = root.querySelector<HTMLSelectElement>('[data-level]')!;
  let st: State;
  let thinking = false;

  // Construction de la grille 9×9
  board.innerHTML = '';
  for (let s = 0; s < 9; s++) {
    const sub = document.createElement('div');
    sub.className = 'uttt__sub';
    sub.dataset.sub = String(s);
    sub.setAttribute('role', 'group');
    sub.setAttribute('aria-label', `Sous-grille ${s + 1}`);
    for (let i = 0; i < 9; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'uttt__cell';
      btn.dataset.idx = String(s * 9 + i);
      btn.setAttribute('aria-label', `Sous-grille ${s + 1}, case ${i + 1}`);
      sub.appendChild(btn);
    }
    const mark = document.createElement('span');
    mark.className = 'uttt__mark';
    mark.setAttribute('aria-hidden', 'true');
    sub.appendChild(mark);
    board.appendChild(sub);
  }

  function render(): void {
    const moves = new Set(legal(st));
    board.querySelectorAll<HTMLButtonElement>('.uttt__cell').forEach((b) => {
      const i = Number(b.dataset.idx);
      const v = st.cells[i];
      b.textContent = v === HUMAN ? '×' : v === AI ? '○' : '';
      b.dataset.v = String(v);
      b.disabled = thinking || st.turn !== HUMAN || !moves.has(i);
    });
    board.querySelectorAll<HTMLElement>('.uttt__sub').forEach((el) => {
      const s = Number(el.dataset.sub);
      el.dataset.won = String(st.subs[s]);
      el.classList.toggle('is-active', !st.winner && st.turn === HUMAN && [...moves].some((m) => Math.floor(m / 9) === s));
      el.querySelector('.uttt__mark')!.textContent = st.subs[s] === HUMAN ? '×' : st.subs[s] === AI ? '○' : '';
    });
    if (st.winner === HUMAN) status.textContent = 'Vous avez gagné. L’IA demande une revanche.';
    else if (st.winner === AI) status.textContent = 'L’IA a gagné cette partie.';
    else if (st.winner === DRAW) status.textContent = 'Match nul.';
    else if (thinking) status.textContent = 'L’IA réfléchit…';
    else status.textContent = st.active >= 0 && !st.subs[st.active]
      ? `À vous : jouez dans la sous-grille ${st.active + 1} (en surbrillance).`
      : 'À vous : jouez dans n’importe quelle sous-grille ouverte.';
  }

  function aiTurn(): void {
    thinking = true;
    render();
    window.setTimeout(() => {
      const depth = Number(levelSel.value);
      const r = bestMove(st, depth, 450);
      st = play(st, r.move);
      thinking = false;
      info.textContent = `Dernier coup de l’IA : profondeur ${r.depth} atteinte parmi ${r.nodes} coups possibles.`;
      render();
    }, 30);
  }

  board.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLButtonElement>('.uttt__cell');
    if (!b || b.disabled) return;
    st = play(st, Number(b.dataset.idx));
    render();
    if (!st.winner) aiTurn();
  });

  function reset(): void {
    st = { cells: new Array(81).fill(0), subs: new Array(9).fill(0), active: -1, turn: HUMAN, winner: 0 };
    thinking = false;
    info.textContent = 'Vous jouez les ×. Votre coup décide de la sous-grille où l’adversaire devra jouer.';
    render();
  }
  root.querySelector('[data-reset]')!.addEventListener('click', reset);
  reset();
}
