const fs = require('fs');
const { ILHAS_X } = require('./roteiro200.js');
const base = require('/home/claude/aventura/levels.js');
const a = JSON.parse(fs.readFileSync('/tmp/extra_0_8.json')), b = JSON.parse(fs.readFileSync('/tmp/extra_8_15.json'));
const todas = Object.assign({}, a, b);
const r5 = x => Math.round(x / 5) * 5;
const ILHAS = ILHAS_X.map((X, n) => {
  const art = base.ILHAS[X.art];
  const cons = JSON.parse(JSON.stringify(art.cons));
  let p = 0;
  cons.forEach(c => {
    if (c[3] === 'predio' && p < 3) c[0] = X.predios[p++];
    if (c[3] === 'ponte') c[0] = X.ponte ? 'Ponte para ' + X.ponte : c[0];
    c[2] = r5(c[2] * (1 + 0.09 * (n + 1)));
  });
  const fim = cons.filter(c => c[3] === 'ponte').length === 0;
  const MAT = [18, -22, 32, -34, 40, -40, 24, -18, 36, -30, 44, -44, 26, -26, 12];
  return { nome: X.nome, tema: X.tema, ceu: X.ceu, art: X.art, matiz: MAT[n], cons: fim ? cons : cons.filter(c => !(c[3] === 'ponte' && !X.ponte)) };
});
const FASES = [];
for (let n = 0; n < 15; n++) for (let k = 0; k < 10; k++) {
  const F = todas[n * 10 + k]; const id = 50 + n * 10 + k;
  const o = { nome: F.nome, cores: F.cores, moves: F.moves, mask: F.mask, obs: F.obs, goals: F.goals };
  { const tem = { caixa: ['c', 'C'], celular: ['p'], gelo: ['g'], corrente: ['k'] }, flat = F.obs.join(''); o.goals = o.goals.filter(g => !tem[g.t] || tem[g.t].some(ch => flat.includes(ch))); }
  for (const key of ['torres', 'viral', 'cartas', 'troll']) if (F[key]) o[key] = F[key];
  o.txt = F.txt; o.estrelas = F.estrelas; if (F.dif) o.dif = F.dif; o.dica = F.dica; o.id = id;
  FASES.push(o);
}
const QTD = ILHAS.map(() => 10);
const CAP = ILHAS_X.map(X => X.cap);
const out = `/* PARTE 2 do Reino do Respeito: 15 ilhas e 150 fases (51–200). Arquivo gerado por montar_extra.js */
(function (r) {
  const D = ${JSON.stringify({ ILHAS, QTD, FASES, CAP })};
  if (typeof module !== 'undefined' && module.exports) module.exports = D; else r.RR_EXTRA = D;
})(typeof window !== 'undefined' ? window : globalThis);
`;
fs.writeFileSync('/home/claude/aventura/levels_extra.js', out);
console.log('ok', FASES.length, ILHAS.length, out.length);
