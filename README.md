# Reino do Respeito · Edição Aventura

Jogo de combinar peças (HTML5 + Canvas) só com a **aventura de fases**: **23 ilhas, 200 fases** e 10 fases especiais
(bônus, secretas, desafio, sobrevivência e chefes extras). Sem álbum, sem painel e sem simulados.
Parte 1 = fases 1–50 (8 ilhas). Parte 2 = fases 51–200 (15 ilhas novas, ver `docs/ROTEIRO-200-FASES.md`).
Idealização e projeto pedagógico: Prof. Carlos André Tavares de Lima.

## Como rodar
- **Online (recomendado):** publique no GitHub Pages (abaixo) e abra o link no celular ou no computador.
- **No computador:** dentro desta pasta rode `python3 -m http.server 8000` e abra http://localhost:8000.
  (Abrir o index.html com duplo clique não funciona em alguns navegadores, porque o jogo carrega arquivos.)
- As fontes (Lilita One e Nunito) vêm do Google Fonts, então a primeira abertura precisa de internet.

## Publicar no GitHub Pages
1. Crie um repositório novo (ex.: `reino-do-respeito-aventura`) e envie **todo o conteúdo desta pasta** (index.html na raiz).
2. No repositório: **Settings → Pages → Build and deployment → Deploy from a branch → main / (root) → Save**.
3. Em 1–2 minutos o jogo fica em `https://SEU-USUARIO.github.io/reino-do-respeito-aventura/`.
4. Ao trocar arquivos, aumente o `?v=1` dos `<script>` e do `style.css` no index.html para o navegador não usar cópia antiga.

## Estrutura de arquivos
| Arquivo | Função |
|---|---|
| `index.html` | telas e ordem de carregamento |
| `style.css` | todo o visual (inclui transições, medalhas, prêmios) |
| `script.js` | inicialização, pausa ao trocar de aba, aviso de erro |
| `game.js` | telas, mapa, fases, resultados, loja, vidas, salvamento |
| `core.js` | regras do jogo de combinar peças (sem tela) |
| `levels.js` | 8 ilhas, 50 fases, 10 fases especiais, estrelas por fase |
| `levels_extra.js` | Parte 2: 15 ilhas e 150 fases (51–200), gerado e calibrado por simulação |
| `docs/` | roteiro das 200 fases, análise do vídeo e prompts para o Google Flow |
| `story.js` | cenas de história, capítulos e créditos |
| `enemies.js` | inimigos, fases de fúria do Troll e dicas |
| `effects.js` | transições, cinemáticas, partículas, game over, créditos |
| `audio.js` | biblioteca de áudio (música, efeitos, vozes, ambiente) |
| `meta.js` | medalhas, conquistas, missões diárias, personagens, tela Prêmios |
| `arte.js`, `imagens.js` | desenhos e imagens do jogo |
| `assets/img/` | imagens · `assets/audio/` música, efeitos, transições, ambiente, vozes |

## Áudio
Três volumes independentes (música, efeitos, ambiente; a narração por voz está desligada, `NARRACAO` em audio.js) e botão "Silenciar tudo" nas Configurações.
- `assets/audio/music/` trilhas por ilha, menu, bônus, secreta, chefe e final (a música do chefe acelera conforme a fúria).
- `assets/audio/effects/` cliques, combos, moedas, vitória, derrota etc.
- `assets/audio/transitions/` sons das transições (introdução, whoosh, magia, desbloqueio, novo nível, chefe, final, game over). **Foram sintetizados por código**; troque por sons profissionais mantendo o mesmo nome.
- `assets/audio/ambience/` ondas do mar e vento suave.
- `assets/audio/voices/` **vazia de propósito**: enquanto não houver gravações, o navegador fala as frases em português com a voz do aparelho.
  Para usar vozes reais, grave os arquivos `.mp3` com estes nomes e liste-os em `lista.js`:
  prepare-se, vamos-comecar, muito-bem, excelente, combo, incrivel, fase-concluida, novo-nivel-desbloqueado,
  temos-um-vencedor, voce-venceu, voce-conseguiu, game-over.
  Exemplo: `window.RR_VOZES_GRAVADAS = ['prepare-se','vamos-comecar'];`

## Sistema de fases
- Medalhas: 1 estrela = bronze, 2 = prata, 3 = ouro (metas de pontos calibradas por simulação).
- Tela de resultados: medalha, pontuação, recorde, tempo, peças, melhor combo, recompensas, conquistas, missões.
- Fases especiais aparecem na aba **Fases** e liberam personagens (Bia, Davi, Tito, Professora Ana, Dona Lúcia) e prêmios.
- Progresso salvo no próprio navegador (`localStorage`, chave `rr_aventura_v1`). Em Configurações dá para zerar.

## Testes feitos
Carregamento sem erros e sem arquivos faltando, fluxo completo de uma fase (jogar, vencer, resultados), derrota, chefe com cinemática,
créditos, Prêmios (7 abas), fases especiais, salvar/recarregar, celular (420×860) e computador (1280×800).

## Parte 2 (fases 51–200)
- 15 ilhas novas com 10 fases cada, tema educativo por ilha e chefe na 10ª fase (Troll Supremo na fase 200).
- Padrão de cada ilha: abertura, caixotes, gelo, celulares e correntes, **batalha de torres**, viral ou cartas, mistura, Troll Gigante, desafio difícil, chefe.
- Enquanto você não colocar arte nova, as ilhas 9–23 reutilizam a arte das 8 primeiras com outra cor. Para usar arte do Flow, veja `docs/PROMPTS-GOOGLE-FLOW.md` e as listas `assets/img/ilhas/lista.js` e `assets/img/cenarios/lista.js`.
- Vídeos do Flow ainda não são tocados pelo jogo (hoje as cenas usam imagens e animações).

## Reino Dourado (construções automáticas)
- **Sem tarefas e sem compras de obra.** Cada fase vencida pela primeira vez ergue sozinha a construção dourada do seu lugar no distrito, com animação de obra e brilho. A última fase do distrito ergue a Ponte Dourada, abre o baú real e libera o próximo distrito.
- São 200 construções novas e douradas (`construcoes.js`, desenhadas em SVG). Para usar arte do Google Flow, veja `docs/CONSTRUCOES-DOURADAS.md` e `assets/img/construcoes/lista.js`.
- **Joias azuis**: compram vidas cheias, 5 jogadas extras ao perder a fase, pacotes de reforços e moedas (aba Loja).
- **Reforços liberados aos poucos** pelo Mestre Ravi (fases 3, 8, 10, 14, 16, 20, 28 e 36).
- **Elenco do Reino**: Rei Benício, Rainha Aurora, Princesa Lia, Mestre Ravi e Vizir Cochicho (desenhados em SVG em `construcoes.js`). Roteiro em `docs/ROTEIRO-REAL.md`.
- Para regerar os documentos: `node tools/gerar_construcoes_md.js` e `node tools/gerar_roteiro_real.js`.
