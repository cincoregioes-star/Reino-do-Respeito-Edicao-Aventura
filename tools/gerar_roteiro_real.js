/* Gera docs/ROTEIRO-REAL.md (bíblia de roteiro do Reino Dourado). Uso: node tools/gerar_roteiro_real.js */
global.window = global;
const fs = require('fs'), path = require('path'), R = path.join(__dirname, '..');
const F = require(path.join(R, 'levels.js')); const EX = require(path.join(R, 'levels_extra.js'));
// capítulos da Parte 1 vêm de story.js (texto), então lemos pelo arquivo
const src = fs.readFileSync(path.join(R, 'story.js'), 'utf8');
const caps1 = [...src.matchAll(/\{ titulo: '([^']+)', objetivo: '([^']+)'/g)].map(m => ({ titulo: m[1], objetivo: m[2] }));
const caps = caps1.concat(EX.CAP.map(c => ({ titulo: c.titulo, objetivo: c.objetivo })));
const o = [];
o.push('# Roteiro do Reino Dourado\n');
o.push('Estrutura de reconstrução de reino no estilo dos jogos de combinar peças com cinemáticas, distritos e mago de reforços, mas com **elenco, nomes, textos e arte originais**, sempre com o tema do combate ao bullying e ao cyberbullying.\n');
o.push('## Elenco\n');
o.push('| Personagem | Papel |\n|---|---|\n| **Léo** | Guardião do Respeito (o jogador). Usa a Coroa da Coragem. |\n| **Bia** | Amiga e especialista em segurança digital. |\n| **Davi** | Amigo esportista, ex-alvo de bullying. |\n| **Rei Benício** | Governante gentil. Pede ajuda e abre os baús reais. |\n| **Rainha Aurora** | Cuida da paz do reino e acende as luzes douradas nas festas. |\n| **Princesa Lia** | Repórter do Mural Real, a rede mágica do reino. Traz as notícias de cada distrito. |\n| **Mestre Ravi** | Coruja sábia. Apresenta os reforços um a um (fases 3, 8, 10, 14, 16, 20, 28 e 36). |\n| **Vizir Cochicho** | Vilão. Conselheiro invejoso que espalha boatos e cria os Trolls. No fim, reconhece a dor e repara o dano. |\n| **Troll das Sombras, Troll-Mor, Troll Supremo** | Monstros feitos de boatos, medo e silêncio. |\n| Professora Ana, Dona Lúcia, Tito, Nina, Kauã, Malu, Capitã Rosa | Aliados da comunidade e da escola. |\n');
o.push('## Enredo em três atos\n');
o.push('1. **Parte 1 (fases 1 a 50, 8 distritos):** o Vizir Cochicho invade o Mural Real e cobre o reino de sombras. Léo recebe a Coroa da Coragem e reergue a escola, a vila, a arena, a cidade digital, a torre dos games, o vale da empatia, o porto da proteção e o castelo. Fase 50: batalha contra o Grande Troll das Sombras. O Vizir foge pelo mar.\n2. **Parte 2 (fases 51 a 200, 15 distritos):** o Vizir reúne os distritos vizinhos. Cada um ensina uma lição (escuta, coragem, autoestima, diversidade, inclusão, igualdade, verdade, privacidade, reparação, emoções, jogo limpo, mediação e paz).\n3. **Final (fase 200):** o Troll Supremo, feito de todas as ofensas. Derrotado, o Vizir confessa que ninguém o ouviu quando era pequeno. O Rei não o humilha: exige reparação. Mensagem final: **vencer o bullying é acolher, ter regras claras e reparar, não humilhar pessoas.**\n');
o.push('## Ritmo de jogo (como cada distrito funciona)\n');
o.push('- Cada fase vencida ergue **uma construção dourada** sozinha, na ordem do distrito (sem tarefas e sem comprar nada).\n- A última fase ergue a **Ponte Dourada**, abre o **baú real** e libera o próximo distrito.\n- Cada distrito começa com um pedido da realeza (Rainha, Rei, Lia ou Ravi) e traz uma cena de aliados.\n- Cinemática do Vizir antes das primeiras Torres da Fofoca (fase 4) e antes do primeiro Troll (fase 6).\n- Padrão de fases: abertura, caixotes, gelo, celulares e correntes, **batalha de torres**, viral ou cartas, mistura, Troll Gigante, desafio difícil, chefe.\n- As **joias azuis** agora compram: vidas cheias, 5 jogadas extras ao perder, pacotes de reforços e moedas.\n');
o.push('## Distritos\n');
o.push('| # | Distrito | Capítulo | Objetivo |\n|---|---|---|---|');
F.ILHAS.forEach((I, i) => { const c = caps[i] || {}; o.push(`| ${i + 1} | ${I.nome} | ${c.titulo || ''} | ${c.objetivo || ''} |`); });
o.push('\nO texto de cada fase (história curta e "Você sabia?") está em `ROTEIRO-200-FASES.md`; os nomes das construções, em `CONSTRUCOES-DOURADAS.md`.');
fs.writeFileSync(path.join(R, 'docs', 'ROTEIRO-REAL.md'), o.join('\n') + '\n'); console.log('ok', F.ILHAS.length, caps.length);
