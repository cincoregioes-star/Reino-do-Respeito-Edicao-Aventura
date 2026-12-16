# PROMPT MESTRE AJUSTADO · Reino do Respeito, Edição Aventura

Use este texto para pedir melhorias ou para recriar o jogo. Ele descreve o que o jogo **já tem** e o que ainda pode ser evoluído.

## 1. Objetivo
Jogo digital completo em HTML5/CSS3/JavaScript puro (sem frameworks), que roda no celular e no computador e publica no GitHub Pages.
Escopo: **somente a aventura de fases** (8 ilhas, 50 fases, 10 fases especiais). Sem álbum, sem painel do professor, sem simulados.
Tema: respeito, empatia e combate ao bullying e ao cyberbullying, para estudantes.

## 2. Estrutura de arquivos (obrigatória)
`index.html`, `style.css`, `script.js` (início), `game.js` (telas e fases), `core.js` (regras), `audio.js`, `levels.js`, `story.js`, `enemies.js`, `effects.js`, `meta.js` (medalhas, conquistas, missões, personagens) e `assets/` (`img/`, `audio/music|effects|voices|ambience|transitions`).
Cada módulo tem uma responsabilidade; nada de código duplicado entre arquivos.

## 3. Sistema de áudio
- Quatro canais com volume próprio e botão "Silenciar tudo": música, efeitos, vozes e ambiente.
- Músicas por função: menu, exploração, desafio, chefe, chefe final, bônus, secreta e encerramento, com crossfade entre trilhas.
- A música do chefe evolui (acelera) conforme a fúria do Troll.
- Efeitos: clique, hover, trocar, combinar, coletar, moeda, power-up, dano, explosão, whoosh, desbloqueio, level up, vitória, derrota, game over.
- Vozes em português do Brasil: Prepare-se!, Vamos começar!, Muito bem!, Excelente!, Combo!, Incrível!, Fase concluída!, Novo nível desbloqueado!, Temos um vencedor!, Você venceu!, Game Over!
  Usar arquivo gravado quando existir; senão, síntese de voz do navegador.
- Limite de sons simultâneos (8 no total, 3 por nome) para não travar. Pausar tudo ao sair da aba.

## 4. Estrutura de fases
1. **Fases principais 1–50** em 8 ilhas, com dificuldade crescente e um chefe (Troll) em fases marcadas.
2. **Fases especiais (10):** bônus (Chuva de Moedas, Tesouro das Joias, Festival das Cores), secretas (Passagem Secreta do Pátio, Biblioteca Escondida, Jardim dos Segredos), desafio (Coragem), sobrevivência (Maré de Fofocas) e chefes extras (Troll Relâmpago, Troll Espelho).
3. Cada fase especial tem requisito de liberação, prêmio na primeira vitória (moedas, cristais, itens, personagem) e história própria.
4. Ao liberar uma fase especial, mostrar o portal mágico com som de desbloqueio.

## 5. Transições profissionais
| Momento | Efeito visual | Som |
|---|---|---|
| Início do jogo | logo animada, partículas, cortina | intro |
| Mudança de tela ou fase | fade, zoom ou cortina | whoosh |
| Vitória | explosão de luz e partículas | victory |
| Derrota | tremor e tela em preto e branco | defeat |
| Fase bônus ou secreta | portal mágico | magic / unlock |
| Novo nível | luz dourada | levelup |
| Chefe | cinemática com sombra vermelha | boss-intro |
| Final do jogo | créditos rolando | ending |
Respeitar "reduzir movimento" do aparelho. Nenhuma transição pode travar o jogo; se falhar, a tela troca direto.

## 6. Recompensas e resultados
Medalhas (bronze, prata, ouro = 1, 2, 3 estrelas), moedas, cristais, chaves, reforços, baús, personagens desbloqueáveis, 20 conquistas e missões diárias.
Tela de resultados: medalha, estrelas, pontuação e novo recorde, tempo, peças juntadas, itens das metas, melhor combo, recompensas, conquistas novas, "Você sabia?" e botões Continuar / Jogar de novo.

## 7. Inimigos e IA
Troll das Sombras e variações com comportamento que muda pela energia restante (3 fases de combate): provoca, ataca com peças bloqueadoras, se defende e enfurece nas fases marcadas. Falas curtas e dicas educativas ligadas ao tema.

## 8. Interfaces
Início, configurações (volumes, histórico, créditos, zerar progresso), seleção de personagem, mapa do reino, seleção de fases (com especiais), loja, inventário, conquistas, histórico de pontuação, pausa, vitória, derrota, game over e créditos. Tudo com botões grandes (mínimo 44 px) e legível no celular em pé.

## 9. Qualidade e testes obrigatórios
- Console sem erros e nenhum arquivo 404.
- Fluxo completo: abrir, jogar uma fase, vencer, ver resultados, perder, game over, chefe, fase especial, créditos.
- Salvar e recarregar mantém moedas, fases e medalhas.
- Celular (420×860) e computador (1280×800).
- Calibrar metas de estrelas com bot de simulação.
- Carregamento rápido: imagens das ilhas pré-carregadas; áudio carregado sob demanda.

## 10. Entrega
Pasta pronta para GitHub Pages, com `README.md` (como rodar, estrutura, como trocar sons e vozes) e instruções de publicação:
Settings → Pages → Deploy from a branch → main / (root).

## 11. Próximos passos sugeridos (produção em 3 etapas)
1. **Áudio profissional:** gravar as 12 vozes e trocar os sons de transição sintetizados.
2. **Conteúdo:** mais fases especiais e uma cena final ilustrada.
3. **Ajuste fino:** análise do vídeo de referência (envie o vídeo para extrair trilhas, transições e ritmo por fase) e teste com estudantes.

---
## ATUALIZAÇÃO · Reino Dourado (vale sobre o texto acima)
- O jogo tem **200 fases em 23 distritos** (veja `docs/ROTEIRO-200-FASES.md`), não 50.
- **Não existe painel de tarefas.** Cada fase vencida ergue automaticamente uma construção dourada nova; a última fase do distrito ergue a ponte e abre o baú real. As joias azuis compram vidas, jogadas extras, pacotes de reforços e moedas.
- Roteiro no estilo de reconstrução de reino, com elenco original: Rei Benício, Rainha Aurora, Princesa Lia, Mestre Ravi (apresenta os reforços), Vizir Cochicho (vilão que se repara no final), além de Léo, Bia, Davi e os Trolls. Tema: combate ao bullying e ao cyberbullying.
- Prompts de arte e vídeo para o Google Flow: `docs/PROMPTS-GOOGLE-FLOW.md` e `docs/CONSTRUCOES-DOURADAS.md`.
