/* Gera as fases 51–200 e calibra jogadas/estrelas com o bot.
   uso: node gerar_extra.js A B   (calibra as ilhas A..B-1, de 0 a 15, e grava /tmp/extra_A_B.json) */
const fs = require('fs');
const Core = require('/home/claude/aventura/core.js');
const Fs = require('/home/claude/aventura/levels.js');
const { ILHAS_X } = require('/home/claude/build/roteiro200.js');
const F8 = '11111111';
const CHEIO = [F8, F8, F8, F8, F8, F8, F8, F8];
const CANTOS = ['01111110', F8, F8, F8, F8, F8, F8, '01111110'];
const OVAL = ['00111100', '01111110', F8, F8, F8, F8, '01111110', '00111100'];
const JANELAS = [F8, '10011001', F8, F8, F8, F8, '10011001', F8];
const PONTE = ['11100111', '11100111', F8, F8, F8, F8, '11100111', '11100111'];
const CORACAO = ['01100110', F8, F8, F8, F8, '01111110', '00111100', '00011000'];
const DIAMANTE = ['00011000', '00111100', '01111110', F8, F8, '01111110', '00111100', '00011000'];
const ESCADA = ['11110000', '11111000', '11111100', F8, F8, '00111111', '00011111', '00001111'];
const MASCARAS = [CHEIO, CANTOS, OVAL, JANELAS, PONTE, CORACAO, DIAMANTE, ESCADA];

let seed0 = 12345; const rnd = () => (seed0 = (seed0 * 1664525 + 1013904223) % 4294967296) / 4294967296;
const pick = a => a[Math.floor(rnd() * a.length)];

/* camadas de obstáculos: devolvem matriz 8x8 de caracteres */
const vazio = () => Array.from({ length: 8 }, () => Array(8).fill('.'));
const emTexto = m => m.map(r => r.join(''));
function aplica(m, mask, fn) { for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (mask[r][c] === '1' && fn(r, c)) m[r][c] = fn(r, c); return m; }
const PADROES = {
  moldura: (ch) => (r, c) => (r === 0 || r === 7 || c === 0 || c === 7) ? ch : null,
  listras: (ch) => (r, c) => (r === 2 || r === 5) ? ch : null,
  xadrez: (ch) => (r, c) => ((r + c) % 2 === 0 && r > 1 && r < 7) ? ch : null,
  bloco: (ch) => (r, c) => (r >= 2 && r <= 5 && c >= 2 && c <= 5) ? ch : null,
  cruz: (ch) => (r, c) => (r === 3 || r === 4 || c === 3 || c === 4) ? ch : null,
  topo: (ch) => (r, c) => (r <= 2) ? ch : null,
  laterais: (ch) => (r, c) => (c <= 1 || c >= 6) ? ch : null,
  dupla: (ch) => (r, c) => (r === 3 || r === 4) ? ch : null,
  base: (ch) => (r, c) => (r === 7) ? ch : null,
  duasbase: (ch) => (r, c) => (r >= 6) ? ch : null,
  pontos: (ch) => (r, c) => (r % 2 === 1 && c % 2 === 0 && r > 1 && r < 7) ? ch : null,
  v: (ch) => (r, c) => (Math.abs(c - 3.5) <= (r - 1) * 0.6 && r >= 1 && r <= 5 && (c + r) % 2 === 0) ? ch : null,
  centro: (ch) => (r, c) => (r >= 3 && r <= 4 && c >= 2 && c <= 5) ? ch : null
};
function camada(base, mask, nome, ch) { return aplica(base, mask, PADROES[nome](ch)); }
const contar = (m, ch) => m.flat().filter(x => x === ch).length;

const T = (hp, fraco, qtd, cada) => ({ hp, fraco, qtd, cada });
const torres = (n, hp, mask) => {
  const L = [];
  if (n === 3) { L.push({ c0: 0, c1: 1, hp, fila: 0, tipo: 'torre', quem: 'bia' }, { c0: 3, c1: 4, hp: hp + 2, fila: 0, tipo: 'torre', quem: 'davi' }, { c0: 6, c1: 7, hp, fila: 0, tipo: 'torre', quem: 'davi' }); }
  else if (n === 4) { L.push({ c0: 0, c1: 1, hp, fila: 1, tipo: 'torre', quem: 'bia' }, { c0: 6, c1: 7, hp, fila: 1, tipo: 'torre', quem: 'davi' }, { c0: 2, c1: 3, hp: hp + 1, fila: 0, tipo: 'torre', quem: 'davi' }, { c0: 4, c1: 5, hp: hp + 1, fila: 0, tipo: 'torre', quem: 'bia' }); }
  else if (n === 5) { L.push({ c0: 0, c1: 1, hp, fila: 1, tipo: 'torre', quem: 'bia' }, { c0: 3, c1: 4, hp: hp + 8, fila: 1, tipo: 'castelo', quem: 'davi' }, { c0: 6, c1: 7, hp, fila: 1, tipo: 'torre', quem: 'davi' }, { c0: 1, c1: 2, hp, fila: 0, tipo: 'torre', quem: 'davi' }, { c0: 5, c1: 6, hp, fila: 0, tipo: 'torre', quem: 'bia' }); }
  else { L.push({ c0: 1, c1: 2, hp, fila: 0, tipo: 'torre', quem: 'davi' }, { c0: 5, c1: 6, hp, fila: 0, tipo: 'torre', quem: 'bia' }); }
  return L;
};

/* monta a fase (ilha n 0..14, posição k 0..9) */
function montar(n, k) {
  const d = (n * 10 + k) / 150;                     // 0..1
  const idx = n * 10 + k;
  const mask = pick(k === 4 || k === 9 ? [CHEIO, CHEIO, CANTOS] : MASCARAS);
  const cores = (n < 2 && k < 3) ? 5 : 6;
  const dura = ch => (d > 0.35 ? (ch === 'c' ? 'C' : ch) : ch);
  let obs = vazio(), goals = [], extra = {}, dif = 0, moves = 20, usaCheio = false;
  const cor = (c, q) => ({ t: 'cor', c, n: q });
  const c1 = idx % 6, c2 = (idx + 2) % 6, c3 = (idx + 4) % 6;
  switch (k) {
    case 0: // abertura: cores (+ corrente nas ilhas avançadas)
      goals = [cor(c1, 14 + Math.round(d * 10)), cor(c2, 14 + Math.round(d * 10))]; if (n >= 4) goals.push(cor(c3, 12 + Math.round(d * 8)));
      if (n >= 7) { camada(obs, mask, 'listras', 'k'); goals.push({ t: 'corrente' }); }
      moves = 20 + Math.round(d * 6); break;
    case 1: // caixotes (como nas fases 1–3 do vídeo): campo de caixas
      camada(obs, mask, pick(['moldura', 'listras', 'xadrez', 'bloco', 'cruz', 'laterais', 'topo']), dura('c')); goals = [{ t: 'caixa' }];
      if (n >= 6) goals.push(cor(c1, 12 + Math.round(d * 8)));
      moves = 22 + Math.round(d * 8); break;
    case 2: // gelo (fase 4 do vídeo)
      camada(obs, mask, pick(['base', 'duasbase', 'dupla', 'pontos']), 'g'); goals = [{ t: 'gelo' }];
      if (contar(obs, 'g') > 10) camada(vazio(), mask, 'base', 'g');
      if (n >= 6) goals.push(cor(c2, 12 + Math.round(d * 6)));
      moves = 24 + Math.round(d * 8); break;
    case 3: // celulares + correntes
      camada(obs, mask, pick(['pontos', 'dupla', 'listras']), 'p'); goals = [{ t: 'celular' }];
      if (n >= 1) { const o2 = vazio(); camada(o2, mask, pick(['topo', 'laterais', 'moldura']), 'k'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (obs[r][c] === '.' && o2[r][c] === 'k') obs[r][c] = 'k'; goals.push({ t: 'corrente' }); }
      moves = 24 + Math.round(d * 8); break;
    case 4: { // BATALHA: torres (fase 5 do vídeo)
      const nt = n < 3 ? 3 : n < 8 ? 4 : 5;
      goals = [{ t: 'torre' }]; extra.torres = torres(nt, 9 + Math.round(d * 6)); moves = 18 + nt * 3 + Math.round(d * 8); break; }
    case 5: // viral + caixa/celular/carta (fase 6 do vídeo: caixas + gelo)
      if (n % 2 === 0) { camada(obs, mask, pick(['dupla', 'listras', 'pontos']), 'c'); goals = [{ t: 'viral' }, { t: 'caixa' }]; extra.viral = { cols: n < 5 ? [2, 5] : [1, 4, 6] }; }
      else { camada(obs, mask, 'pontos', 'p'); goals = [{ t: 'carta' }, { t: 'celular' }]; extra.cartas = 3 + (n > 8 ? 1 : 0); }
      moves = 26 + Math.round(d * 10); break;
    case 6: { // mistura: caixa + gelo (+ cor)
      camada(obs, mask, 'moldura', dura('c')); const o2 = vazio(); camada(o2, mask, pick(['base', 'dupla']), 'g');
      for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (obs[r][c] === '.' && o2[r][c] === 'g') obs[r][c] = 'g';
      goals = [{ t: 'caixa' }, { t: 'gelo' }]; if (n >= 8) goals.push(cor(c3, 12));
      moves = 28 + Math.round(d * 12); break; }
    case 7: { // gigante
      if (n >= 4) camada(obs, CHEIO, 'centro', 'p');
      const blocos = [[1 + Math.floor(rnd() * 2), 1 + Math.floor(rnd() * 5)]]; if (n >= 7) blocos.push([5, blocos[0][1] <= 3 ? 5 : 1]);
      for (const [rr, cc] of blocos) { for (const [r, c] of [[rr, cc], [rr, cc + 1], [rr + 1, cc], [rr + 1, cc + 1]]) obs[r][c] = '.'; obs[rr][cc] = 'G'; }
      goals = n >= 4 ? [{ t: 'gigante' }, { t: 'celular' }] : [{ t: 'gigante' }]; moves = 28 + Math.round(d * 8); usaCheio = true; break; }
    case 8: { // desafio difícil
      camada(obs, mask, 'moldura', dura('c')); const o2 = vazio(); camada(o2, mask, 'dupla', 'k'); for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (obs[r][c] === '.' && o2[r][c] === 'k') obs[r][c] = 'k';
      goals = [{ t: 'caixa' }, { t: 'corrente' }]; dif = d > 0.6 ? 2 : 1; moves = 30 + Math.round(d * 10); break; }
    case 9: { // CHEFE: Troll
      camada(obs, mask, pick(['pontos', 'dupla']), pick(['p', 'k'])); goals = [{ t: 'troll' }];
      if (contar(obs, 'p')) goals.push({ t: 'celular' }); else goals.push({ t: 'corrente' });
      extra.troll = T(220 + Math.round(d * 170), (idx % 5) + 1, 2 + (n > 6 ? 1 : 0), 4 - (n > 4 ? 1 : 0)); dif = 1; moves = 30 + Math.round(d * 10); break; }
  }
  const o = { cores, moves, mask: usaCheio ? CHEIO : mask, obs: emTexto(obs), goals, dif };
  Object.assign(o, extra);
  if (!contar(obs, 'c') + contar(obs, 'C') && !goals.some(g => g.t === 'caixa')) { /* ok */ }
  return o;
}


function facilitar(F, e) {
  const obs = F.obs.map(r => r.split(''));
  const cont = ch => obs.flat().filter(x => x === ch).length;
  for (const ch of ['C']) for (const r of obs) for (let c = 0; c < 8; c++) if (r[c] === ch && e === 0) r[c] = 'c';
  for (const ch of ['c', 'g', 'p', 'k']) {
    const n = cont(ch); if (n <= 3) continue;
    let tirar = Math.floor(n * 0.25), guard = 0;
    while (tirar > 0 && guard++ < 200 && cont(ch) > 3) { const r = Math.floor(rnd() * 8), c = Math.floor(rnd() * 8); if (obs[r][c] === ch) { obs[r][c] = '.'; tirar--; } }
  }
  if (F.goals.some(g => g.t === 'gigante')) {
    const gs = []; for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) if (obs[r][c] === 'G') gs.push([r, c]);
    if (gs.length > 1) { const [r, c] = gs[gs.length - 1]; obs[r][c] = '.'; }
    else if (e >= 1) { F.goals = F.goals.filter(g => g.t !== 'celular'); for (const r of obs) for (let c = 0; c < 8; c++) if (r[c] === 'p') r[c] = '.'; }
  }
  F.obs = obs.map(r => r.join(''));
  if (F.troll) F.troll.hp = Math.round(F.troll.hp * 0.85);
  if (F.torres) F.torres.forEach(t => { t.hp = Math.max(6, t.hp - 1); });
  if (F.viral && F.viral.cols.length > 2) F.viral.cols = F.viral.cols.slice(0, F.viral.cols.length - 1);
  // se um objetivo de obstáculo ficou sem obstáculos, remove o objetivo
  const tem = { caixa: ['c', 'C'], celular: ['p'], gelo: ['g'], corrente: ['k'] };
  F.goals = F.goals.filter(g => !tem[g.t] || tem[g.t].some(ch => cont(ch) > 0));
  if (!F.goals.length) F.goals = [{ t: 'cor', c: 0, n: 16 }];
}

/* bot aleatório que só joga trocas válidas */
async function jogar(F, semente) {
  let s = semente; const rng = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const r = {}; const h = new Proxy({}, { get: (t, k) => k === 'end' ? x => { r.fim = x; } : k === 'then' ? undefined : () => Promise.resolve() });
  const G = Core.makeGame(F, h, rng); let guard = 0;
  while (!r.fim && G.state === 'play' && guard++ < 140) {
    const cells = G.cells.flat().filter(c => c.on), pares = [];
    for (const x of cells) for (const [dr, dc] of [[0, 1], [1, 0]]) { const y = G.at(x.r + dr, x.c + dc); if (y && y.on) pares.push([x, y]); }
    for (let i = pares.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [pares[i], pares[j]] = [pares[j], pares[i]]; }
    let ok = false; for (const [a, b] of pares) { if (await G.swap(a, b)) { ok = true; break; } }
    if (!ok) { const t = cells.find(c => c.p && c.p.sp); if (t) await G.tap(t); else break; }
    await new Promise(r => setImmediate(r));
  }
  return { won: G.state === 'won', pts: G.pontos, sobra: G.moves, ptsTodos: G.pontos };
}
async function taxa(F, N, base) { let w = 0; const pts = [], todos = []; for (let k = 0; k < N; k++) { const r = await jogar(F, base + k * 77); todos.push(r.ptsTodos); if (r.won) { w++; pts.push(r.pts + r.sobra * 60); } } pts.sort((a, b) => a - b); todos.sort((a, b) => a - b); return { w: w / N, pts, todos }; }

(async () => {
  const A = +process.argv[2] || 0, B = +process.argv[3] || 15, saida = {};
  for (let n = A; n < B; n++) {
    seed0 = 1000 + n * 97;
    for (let k = 0; k < 10; k++) {
      const F = montar(n, k); const [nome, txt, dica] = ILHAS_X[n].fases[k];
      Object.assign(F, { nome, txt, dica });
      // calibragem: busca o número de jogadas que deixa o bot ganhando de 25% a 55%
      let best = null;
      for (let it = 0; it < 5; it++) {
        const t = await taxa(F, 14, 5000 + it * 13);
        best = t;
        if (t.w < 0.25 && F.moves < 42) F.moves = Math.min(42, Math.round(F.moves * 1.14) + 1);
        else if (t.w > 0.6 && F.moves > (k === 0 ? 18 : 15)) F.moves = Math.max(k === 0 ? 18 : 15, Math.round(F.moves * 0.88));
        else break;
      }
      // se nem com o máximo de jogadas o bot chega a 10%, alivia a fase aos poucos
      for (let e = 0; e < 6 && best.w < 0.1; e++) {
        facilitar(F, e);
        for (let it = 0; it < 2; it++) { best = await taxa(F, 14, 7000 + e * 31 + it); if (best.w >= 0.1) break; }
      }
      const fin = await taxa(F, 26, 9000);
      const q = p => fin.pts.length ? fin.pts[Math.min(fin.pts.length - 1, Math.floor(p * fin.pts.length))] : 0;
      F.estrelas = fin.pts.length >= 4 ? [Math.round(q(.5) / 50) * 50, Math.round(q(.85) / 50) * 50] : [Math.round(fin.todos[Math.floor(fin.todos.length * .6)] * 1.15 / 50) * 50, Math.round(fin.todos[Math.floor(fin.todos.length * .92)] * 1.3 / 50) * 50];
      if (F.estrelas[1] <= F.estrelas[0]) F.estrelas[1] = F.estrelas[0] + 400;
      F.taxaBot = +fin.w.toFixed(2);
      saida[n * 10 + k] = F;
      console.log(n, k, nome, 'jogadas', F.moves, 'vit', F.taxaBot, F.estrelas.join('/'));
    }
  }
  fs.writeFileSync(`/tmp/extra_${A}_${B}.json`, JSON.stringify(saida));
})();
