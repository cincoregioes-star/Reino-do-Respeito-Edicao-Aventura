# Análise do vídeo das 6 primeiras fases

O vídeo (8 min 51 s, tela vertical) é a gameplay de um jogo de combinar peças com reconstrução de reino. Abaixo está o que foi observado e como cada ponto foi adaptado ao **Reino do Respeito**, sempre com personagens, nomes e arte próprios (nada do jogo original foi copiado).

## 1. Estrutura do vídeo
| Tempo aproximado | O que acontece | Adaptação no Reino do Respeito |
|---|---|---|
| 0:00–1:30 | Cinemática de abertura com legendas: um líder e seus amigos procuram um lugar para reconstruir o reino | Cenas `inicio` (Parte 1) e `parte2` (Parte 2), com legenda e botão Pular |
| 1:30–2:15 | Fase 1: tabuleiro com caixotes nas laterais e embaixo, 29 jogadas, objetivo: quebrar caixotes. Termina com "Wonderful!" | Fases de caixotes (2ª de cada ilha) e tela de resultados |
| 2:15–3:10 | Mapa da casa: ilha do castelo, progresso do distrito 0/5, botão grande "Level 2", janela de recompensas e reforços. Fase 2 (30 jogadas) | Tela do Reino: ilha, tarefas de construção, botão "Fase N" e janela "Reforços para começar" |
| 3:10–4:30 | Mago apresenta os "potes mágicos" (reforço bloqueado até a fase 32). Fase 3: campo grande de caixotes (32 jogadas) | Padrões de caixotes: moldura, listras, xadrez, bloco, cruz |
| 4:30–5:30 | Fase 4: objetivo de limpar o gelo (49 casas, 25 jogadas), peças especiais (foguete, bomba, bola relâmpago) | Fases de gelo (3ª de cada ilha) e peças especiais já existentes |
| 5:30–6:40 | Nível do reino 5 e cinemática do vilão (rei das sombras) reunindo as tropas; tela de carregamento com dica de combinação | Cenas de chefe com sombra vermelha (`RREfx.chefe`) e dicas nas telas de carregamento |
| 6:40–8:15 | Fase 5: **batalha** com castelo e torres com barra de vida; as combinações atacam as torres. Termina com "Perfect!" | Fases de batalha (5ª de cada ilha), torres da fofoca |
| 8:15–8:51 | Fase 6: caixotes + gelo juntos, janela de reforços grátis com setas amarelas | Fases mistas (7ª) e janela "Reforços para começar" |

## 2. Mecânicas observadas
- **Tabuleiro de 8×8 com formas** (máscaras) e começo coberto por obstáculos.
- **Caixotes** (quebram com combinação ao lado), **gelo** (quebra combinando em cima), **torres** (levam dano das combinações próximas).
- **5–6 cores de peça** e **peças especiais**: foguete (4 em linha), bomba (formato L/T), bola relâmpago (5 em linha), combos entre especiais.
- **Contador de jogadas** grande no canto, **objetivo** no topo com contagem regressiva.
- **Recompensa por fase** (moedas, cristais, reforços), reforços liberados aos poucos.
- **Progresso do distrito**: reconstruir pontos do mapa dá sensação de avanço.

## 3. Efeitos observados
Chuva de confetes na vitória, flash branco e raios nas bolas relâmpago, explosões com fumaça, caixotes que se estilhaçam, gelo que racha com brilho azul, faíscas nas torres, balão de elogio ("Wonderful!", "Perfect!") e animação do personagem na recompensa. Todos têm equivalente no jogo (`effects.js`, partículas e `RREfx.vitoria`).

## 4. O que foi adaptado (e o que é novo)
- **200 fases em 23 ilhas** (as 50 originais mais 150 novas em 15 ilhas), todas calibradas por simulação.
- **Roteiro educativo próprio:** cada ilha trata de um tema (convivência, comunicação, escuta, coragem, autoestima, racismo, inclusão, igualdade, fake news, privacidade, reparação, emoções, fair play, mediação, paz).
- **Cinemáticas novas:** `parte2`, cenas de personagens novos e final do jogo.
- **Chefes a cada 10 fases** e Troll Supremo na fase 200.
- **Mundo com 23 ilhas** rolável e abas de ilhas deslizantes.

## 5. Limites desta análise
O vídeo foi analisado por quadros (1 a cada 5 s), sem ouvir o som. Músicas, vozes e efeitos sonoros do original não foram reproduzidos; o jogo usa a trilha e os sons próprios.
Ainda não implementado: liberação gradual dos reforços por fase (no vídeo há cadeados), mago de apresentação e nível do reino separado do nível do jogador.
