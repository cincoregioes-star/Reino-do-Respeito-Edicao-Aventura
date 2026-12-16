/* Gera docs/CONSTRUCOES-DOURADAS.md: tabela das 200 construções (fase, distrito, nome) e prompts do Google Flow.
   Uso: node tools/gerar_construcoes_md.js */
global.window = global;
const fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..');
const F = require(path.join(R, 'levels.js'));
require(path.join(R, 'construcoes.js'));
const { ILHAS, QTD, INICIO } = F;
RRConst.aplicar(ILHAS, QTD, INICIO);
const DESC = {
  biblioteca: 'a grand library with a golden pediment, tall columns and an open book emblem',
  cupula: 'a columned hall topped by a big shiny golden dome with a star finial',
  arena: 'a round open-air sports arena with arches, golden rim and waving banners',
  torreSino: 'a square bell tower with a big golden bell and a pointed golden roof',
  teatro: 'a small theater with a golden curved roof, red velvet curtains and a smiling mask emblem',
  relogio: 'a slim clock tower with a round clock face and a golden cone roof',
  moinho: 'a cute stone windmill with a golden dome and cream sails',
  farol: 'a red-and-white lighthouse with a golden lantern room and soft light beams',
  fonte: 'a three-tier stone fountain with sparkling water and a golden star on top',
  coreto: 'an octagonal gazebo with white columns and a golden onion-shaped roof',
  estatua: 'a stone pedestal holding a golden heart sculpture with sparkles',
  arco: 'a stone gate with a golden arch, flags on both sides and a star keystone',
  mural: 'a stone-framed mural wall with a golden frame painted with a rainbow and a heart',
  jardim: 'a flower garden with a golden trellis arch covered in colorful roses',
  coracao: 'a round stepped podium with a giant golden heart monument',
  casa: 'a cozy cottage with a golden gabled roof, round windows and a colorful door',
  torre: 'a round stone tower with a golden cone roof and a waving flag',
  castelo: 'a small fairytale castle with three towers topped by golden cone roofs and flags'
};
const out = [];
out.push('# Construções douradas: 200 construções, uma por fase\n');
out.push('Ao vencer uma fase pela primeira vez, a construção daquele lugar se ergue sozinha no distrito (nada de tarefas ou compras). A última fase de cada distrito ergue a **Ponte Dourada** até o próximo. Os desenhos que vêm no jogo são em SVG; para trocar por arte do Google Flow, salve a imagem como `assets/img/construcoes/NNN.webp` (NNN = número da fase com 3 dígitos) e escreva o número em `assets/img/construcoes/lista.js`.\n');
out.push('## Como gerar no Google Flow\n');
out.push('> **STYLE LOCK DOURADO:** stylized 3D animated feature-film look, glossy polished GOLD trim and golden roofs on cream stone walls, warm cinematic lighting, soft global illumination, rounded friendly shapes, rich saturated colors, tiny sparkles, clean children-friendly design, no text, no watermark, no logos.\n');
out.push('Modelo de prompt: `STYLE LOCK DOURADO. Isolated game building on a transparent or plain white background, centered, 3/4 front view, ground contact at the bottom, with a soft round shadow: <DESCRIÇÃO>. Accent color: <COR>. Square 1:1 image, 600x650.`\n');
out.push('Dicas: gere a mesma construção em 4 variações de cor de acento (vermelho, azul, verde, roxo) para ter reserva; remova o fundo antes de salvar em webp com transparência.\n');
const ACC = ['red', 'blue', 'green', 'purple', 'orange', 'teal'];
ILHAS.forEach((I, i) => {
  out.push(`\n## Distrito ${i + 1} · ${I.nome}\n`);
  out.push('| Fase | Construção | Tipo | Prompt (Flow) |\n|---|---|---|---|');
  I.cons.forEach((c, k) => {
    const L = INICIO[i] + k + 1;
    if (c[3] === 'ponte') { out.push(`| ${L} | ${c[0]} | ponte | \`STYLE LOCK DOURADO. A stone bridge with golden railings and glowing lanterns connecting two floating islands, side view, transparent background, wide 768x283.\` |`); return; }
    const [, arq, , ai] = c[1].split(':');
    out.push(`| ${L} | ${c[0]} | ${arq} | \`STYLE LOCK DOURADO. Isolated game building, centered, 3/4 front view, soft ground shadow, transparent background: ${DESC[arq]}. Accent color: ${ACC[+ai % 6]}. Square 600x650.\` |`);
  });
});
out.push('\n## Personagens do Reino (fichas para o Flow)\n');
out.push('1. **Rei Benício**: `STYLE LOCK. Character sheet, three poses: kind elderly king, round friendly face, white beard, golden crown with ruby, red royal robe with white fur collar, warm smile, holds a golden scepter.`');
out.push('2. **Rainha Aurora**: `STYLE LOCK. Character sheet, three poses: elegant queen, brown hair in a high bun, small golden tiara with a blue gem, purple gown with golden necklace, gentle confident smile.`');
out.push('3. **Princesa Lia**: `STYLE LOCK. Character sheet, three poses: cheerful princess, orange pigtails, freckles, small golden crown, blue vest with a press badge, holds a glowing magic tablet called the Royal Mural.`');
out.push('4. **Mestre Ravi**: `STYLE LOCK. Character sheet, three poses: wise owl wizard with golden round glasses, tall blue pointed hat with golden stars, brown feathers and a cream belly, holds a small scroll.`');
out.push('5. **Vizir Cochicho**: `STYLE LOCK. Character sheet, three poses: sly royal advisor, purple turban with a red jewel, long thin face, narrow eyes, pointy dark beard, dark violet cloak with a high collar, whispering gesture, cartoon villain, not scary for kids.`');
fs.writeFileSync(path.join(R, 'docs', 'CONSTRUCOES-DOURADAS.md'), out.join('\n') + '\n');
console.log('ok', ILHAS.reduce((n, I) => n + I.cons.length, 0), 'construções');
