const L = require('/home/claude/aventura/levels.js');
const fs = require('fs');
const NOMEG = { cor: 'cores', caixa: 'caixotes', gelo: 'gelo', corrente: 'correntes', celular: 'celulares', torre: 'torres', troll: 'chefe Troll', gigante: 'Troll Gigante', viral: 'viral', carta: 'cartas' };
const tipoFase = F => F.troll ? '👑 Chefe' : F.torres ? '⚔️ Batalha' : F.goals.some(g => g.t === 'gigante') ? '🧌 Gigante' : F.dif ? '🔥 Difícil' : '🎯 Normal';
const objetivo = F => F.goals.map(g => g.t === 'cor' ? `${g.n} peças` : NOMEG[g.t] || g.t).join(' + ');
let md = `# Reino do Respeito · Roteiro das 200 fases\n\nParte 1 = fases 1–50 (8 ilhas, já existentes). Parte 2 = fases 51–200 (15 ilhas novas, 10 fases cada).\nCada ilha da Parte 2 segue o mesmo ritmo: 1 abertura · 2 caixotes · 3 gelo · 4 celulares e correntes · 5 **batalha de torres** · 6 viral ou cartas · 7 mistura · 8 Troll Gigante · 9 desafio difícil · 10 **chefe**.\n\n`;
const cap = L.CAP_EXTRA;
L.ILHAS.forEach((I, i) => {
  md += `\n## Ilha ${i + 1} · ${I.nome}\n*${I.tema}*\n\n`;
  if (i >= 8) { const c = cap[i - 8]; md += `**Capítulo: ${c.titulo}.** ${c.intro}\n\n- **Objetivo:** ${c.objetivo}\n- **Desafios:** ${c.desafios}\n- **Recompensa:** ${c.recompensa}\n- **Segredo:** ${c.segredo}\n- **Encerramento:** ${c.encerramento}\n- **Gancho:** ${c.gancho}\n\n`; }
  md += `| Fase | Nome | Tipo | Objetivo | Jogadas | Estrelas (2★/3★) | História | Você sabia? |\n|---|---|---|---|---|---|---|---|\n`;
  for (let k = 0; k < L.QTD[i]; k++) { const n = L.INICIO[i] + k, F = L.FASES[n]; md += `| ${n + 1} | ${F.nome} | ${tipoFase(F)} | ${objetivo(F)} | ${F.moves} | ${F.estrelas.join(' / ')} | ${F.txt.replace(/\|/g, '/')} | ${(F.dica || '').replace(/\|/g, '/')} |\n`; }
});
fs.writeFileSync('/home/claude/aventura/docs/ROTEIRO-200-FASES.md', md);
console.log(md.length);
