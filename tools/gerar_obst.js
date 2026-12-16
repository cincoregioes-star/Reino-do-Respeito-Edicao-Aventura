/* Distribui os obstáculos do catálogo pelas 200 fases (progressão do texto) e calibra as jogadas com o bot.
   uso: node tools/gerar_obst.js A B   -> /tmp/obst_A_B.json (fases A..B-1, de 0 a 199) */
const fs = require('fs');
const Core = require('../core.js');
const Fs = require('../levels.js');
const INTRO = [['vaso', 2], ['grama', 4], ['coluna', 12], ['muro', 15], ['lanterna', 18], ['pergaminho', 21], ['metal', 26], ['cofre', 36], ['bomba', 42], ['relogio', 46], ['canhao', 52], ['orbe', 58], ['geleia', 62], ['tartaruga', 70], ['coruja', 76], ['gnomo', 82], ['boneco', 88], ['cavaleiro', 96], ['flores', 104], ['polvo', 112], ['fantasma', 120], ['calice', 128], ['dragao', 136], ['vampiro', 148], ['guaxinim', 160]];
const CHAR = { coluna: 'u', muro: 'w', metal: 'M', vaso: 'v', coruja: 'o', calice: 'e', dragao: 'd', flores: 'f', tartaruga: 't', lanterna: 'l', orbe: 'b', cofre: 'x', relogio: 'r', canhao: 'n', bomba: 'z', pergaminho: 'q', boneco: 'N', cavaleiro: 'a', gnomo: 'y', polvo: 'O', fantasma: 'F', vampiro: 'V', guaxinim: 'R', grama: 'm', geleia: 'j' };
const QTD = { vaso: 3, grama: 6, coluna: 2, muro: 2, lanterna: 3, pergaminho: 2, metal: 2, cofre: 1, bomba: 1, relogio: 1, canhao: 1, orbe: 1, geleia: 6, tartaruga: 2, coruja: 2, gnomo: 2, boneco: 1, cavaleiro: 1, flores: 2, polvo: 1, fantasma: 2, calice: 2, dragao: 1, vampiro: 1, guaxinim: 1 };
const HP = { coluna: 3, muro: 2, metal: 2, vaso: 1, coruja: 2, calice: 2, dragao: 3, tartaruga: 2, lanterna: 1, cofre: 3, canhao: 2, bomba: 1, pergaminho: 1, boneco: 2, cavaleiro: 3, gnomo: 2, polvo: 2, fantasma: 1, vampiro: 3, guaxinim: 1 };
const AJUDA = new Set(['flores', 'relogio', 'orbe']);
let sd = 777; const rnd = () => (sd = (sd * 1664525 + 1013904223) % 4294967296) / 4294967296;

async function jogar(F, semente) {
  let s = semente; const rng = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const r = {}; const h = new Proxy({}, { get: (t, k) => k === 'end' ? x => { r.fim = x; } : k === 'then' ? undefined : () => Promise.resolve() });
  const G = Core.makeGame(F, h, rng); let guard = 0;
  while (!r.fim && G.state === 'play' && guard++ < 160) {
    const cells = G.cells.flat().filter(c => c.on), pares = [];
    for (const x of cells) for (const [dr, dc] of [[0, 1], [1, 0]]) { const y = G.at(x.r + dr, x.c + dc); if (y && y.on) pares.push([x, y]); }
    for (let i = pares.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pares[i], pares[j]] = [pares[j], pares[i]]; }
    let ok = false; for (const [a, b] of pares) { if (await G.swap(a, b)) { ok = true; break; } }
    if (!ok) { const t = cells.find(c => c.p && c.p.sp); if (t) await G.tap(t); else break; }
    await new Promise(r => setImmediate(r));
  }
  return G.state === 'won';
}
async function taxa(F, N) { let w = 0; for (let k = 0; k < N; k++) if (await jogar(F, 5000 + k * 131)) w++; return w / N; }

function aplicar(F, tipos) {
  const obs = F.obs.map(r => r.split('')); const goals = F.goals.map(g => Object.assign({}, g));
  let extra = 0; const usados = [];
  for (const t of tipos) {
    if (!AJUDA.has(t) && goals.length >= 4) { const i = goals.map(g => g.t).lastIndexOf('cor'); if (i >= 0) goals.splice(i, 1); else continue; }
    const livres = []; for (let r = 1; r < 7; r++) for (let c = 0; c < 8; c++) if (F.mask[r][c] === '1' && obs[r][c] === '.') livres.push([r, c]);
    const n = Math.min(QTD[t], livres.length); if (n < 1) continue;
    let ancora = null;
    for (let i = 0; i < n; i++) {
      let p;
      if (t === 'grama' || t === 'geleia' || t === 'muro' || t === 'metal' || t === 'lanterna') { // em grupo
        if (ancora) { const viz = livres.filter(([r, c]) => Math.abs(r - ancora[0]) + Math.abs(c - ancora[1]) <= 2); p = viz.length ? viz[Math.floor(rnd() * viz.length)] : livres[Math.floor(rnd() * livres.length)]; }
        else p = livres[Math.floor(rnd() * livres.length)];
        if (!ancora) ancora = p;
      } else p = livres[Math.floor(rnd() * livres.length)];
      livres.splice(livres.findIndex(q => q[0] === p[0] && q[1] === p[1]), 1);
      obs[p[0]][p[1]] = CHAR[t];
    }
    if (!AJUDA.has(t)) goals.push({ t });
    extra += (HP[t] || 0.5) * n * (t === 'grama' || t === 'geleia' ? 0.35 : 0.9) + (t === 'bomba' ? 3 : 0);
    usados.push(t);
  }
  return { obs: obs.map(r => r.join('')), goals, extra: Math.ceil(extra), usados };
}
(async () => {
  const A = +process.argv[2] || 0, B = +process.argv[3] || 200, out = {};
  const ok = Fs.FASES;
  for (let L = A; L < B; L++) {
    const F0 = ok[L]; sd = 777 + L * 31;
    const boss = F0.troll || F0.torres || F0.agua || F0.cartas || (F0.goals || []).some(g => g.t === 'gigante' || g.t === 'carta');
    const disp = INTRO.filter(([t, n]) => n - 1 <= L);
    if (!disp.length || (boss && L < 45)) continue;
    const introAqui = disp.filter(([t, n]) => n - 1 === L).map(x => x[0]);
    let tipos = [];
    if (introAqui.length) tipos = introAqui;
    else {
      if (L % 4 === 0 && L > 8) continue; // respiro: fase sem novo obstáculo
      const rec = disp.slice(-5).map(x => x[0]), todos = disp.map(x => x[0]);
      const pick = () => (() => { const A = rnd() < .45 ? rec : todos; return A[Math.floor(rnd() * A.length)]; })() || todos[0];
      const q = L >= 130 ? 3 : L >= 60 ? (rnd() < .5 ? 2 : 1) : 1;
      while (tipos.length < q) { const t = pick(); if (t && !tipos.includes(t)) tipos.push(t); if (tipos.length >= todos.length) break; }
    }
    if (boss) tipos = tipos.slice(0, 1);
    let res = aplicar(F0, tipos); if (!res.usados.length) continue;
    let moves = F0.moves + res.extra; let win = 0;
    for (let it = 0; it < 6; it++) {
      const F = Object.assign({}, F0, { obs: res.obs, goals: res.goals, moves });
      win = await taxa(F, 10);
      if (win >= 0.2 || F0.troll) break;
      moves += 3;
    }
    if (win < 0.1 && res.usados.length > 1) { // difícil demais: fica só com o primeiro tipo
      res = aplicar(F0, [res.usados[0]]); moves = F0.moves + res.extra;
    }
    out[L] = { obs: res.obs, goals: res.goals, moves, usados: res.usados, win };
    console.log(L + 1, res.usados.join('+'), 'jogadas', F0.moves, '->', moves, 'vit', win);
  }
  fs.writeFileSync(`/tmp/obst_${A}_${B}.json`, JSON.stringify(out));
})();
