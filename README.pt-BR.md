<div align="center">

# Black Hole Theme

**Um buraco negro vivo atrás do app desktop do Claude. Ele lê o que o Claude está fazendo (trabalhando, esperando por você, qual modelo, quanto sobra do seu limite) e transforma isso em gravidade e luz. Subagentes orbitam ao redor, erros disparam jatos, e você pode jogar planetas e estrelas nele.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.3.0-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#desempenho)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](README.md) | [繁體中文](README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | **Português** | [Русский](README.ru.md)

**[▶ Experimente no navegador](https://mrbruceking.github.io/claude-black-hole-theme/web/)**: a mesma cena em uma página web, com botões que simulam o Claude trabalhando.

![Claude trabalhando diante do buraco negro: chamadas de ferramentas caem no disco enquanto subagentes orbitam](docs/preview.webp)

</div>

Se a Gargântua de *Interestelar* nunca saiu da sua cabeça, isto é para você. O buraco negro fica atrás da sua conversa e mostra, em silêncio, o que o Claude está fazendo: gira mais rápido enquanto o Claude trabalha, brilha em âmbar quando ele precisa de você e mantém seus subagentes em órbita. Deixe o ponteiro sobre o disco e o tempo desacelera, um pouco como no planeta de Miller.

> Uma versão estendida e mais completa do [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). A mesma ideia, um buraco negro diante do qual você trabalha, mas ampliada: mais física real (a sombra em forma de D de um buraco em rotação, o arrasto do espaço-tempo, o anel de fótons, a ruptura por maré, pontos quentes, jatos, o desvio gravitacional para o vermelho no horizonte), e cada efeito acompanha o que o Claude está fazendo. Nenhum botão para aprender: tudo vive no fundo da tela, na linha de status e no menu de alto-falante do próprio app.

## Destaques

### Ele mostra o que o Claude está fazendo

| | |
|---|---|
| ⚙️ **Trabalhando ou parado** | O disco gira rápido enquanto o Claude está ocupado e vai à deriva, devagar, quando ele espera por você. |
| 🔥 **Quanto mais ele pensa, mais quente fica** | A partir de 30 segundos em um turno, o disco interno esquenta; depois de cinco minutos, brilha em branco azulado. |
| 🎨 **Chamadas de ferramenta em cores** | Cada chamada de ferramenta manda um grumo de matéria em espiral desde a borda, colorido por tipo: shell azul, escrita de arquivos laranja, web verde, leitura cinza, mensagens enviadas vermelho, delegação roxo. O anel de fótons pisca quando ele cai. |
| ✋ **Ele chama você quando precisa** | Enquanto um pedido de permissão ou uma pergunta espera por você, o disco escurece, um brilho âmbar quente pulsa ao redor do anel de fótons e um segundo anel mais tênue se acende logo do lado de fora. De volta à mesa, você percebe num relance. |
| 🧠 **Medidor de contexto sem número** | O halo cresce conforme o contexto enche. A partir de 85% fica vermelho; a partir de 90% pulsa devagar, um aviso para compactar. |
| ⛽ **Seu limite de 5 horas é o combustível** | Quanto mais do limite você usa, mais fino e mais escuro o disco. Perto do fim, só restam as faixas mais brilhantes. |
| 🌈 **Cada modelo tem sua própria luz** | Opus brilha em branco dourado, Sonnet em verde jade, Haiku em azul frio, Fable em rosa violeta. Troque de modelo e o disco muda de cor lentamente. |
| 🕳️ **Subagentes orbitam como pequenos buracos negros** | Cada subagente em execução (até três) circula o buraco grande com seu próprio anel de fótons e lente gravitacional. Ao terminar, ele entra em espiral em dois segundos, o anel dispara, o halo arde e uma onda gravitacional se espalha. |
| ⚠️ **Erros disparam jatos** | Um turno que termina em erro lança dois jatos branco-azulados pelos polos. |
| 🗜️ **A compactação colapsa e ricocheteia** | O buraco encolhe e engole o próprio disco em menos de um segundo, depois ricocheteia num clarão: uma onda de choque ondula a luz das estrelas para fora e o disco volta a crescer de dentro para fora, mais brilhante do que antes. |
| 📈 **Ele cresce com a sessão** | Até 25% maior com 400 chamadas de ferramenta. Uma nova sessão começa pequena de novo. |
| ✴️ **Cache frio vira estrela de nêutrons** | Uma hora depois da última resposta do Claude, o cache do prompt expirou: o buraco colapsa em uma estrela de nêutrons com feixes de pulsar varrendo o espaço. Envie uma mensagem e ele volta a ser um buraco negro. |
| 🌀 **Quanto mais ocupado, mais rápido ele gira** | Buracos negros de verdade giram, e este também. Enquanto o Claude trabalha, ele gira mais rápido: a sombra se achata em formato de D de um lado, como num buraco negro em rotação (de Kerr), a luz das estrelas é arrastada ao redor dele e a borda interna do disco se aproxima, deixando apenas finos filetes caindo pelo vão. |
| 💫 **Cada mensagem deixa um ponto quente** | Cada mensagem que você envia adiciona um ponto brilhante orbitando logo fora da borda interna do disco, como os clarões vistos ao redor de Sagitário A*. Ele se apaga em alguns minutos; até três ao mesmo tempo. |
| 🔆 **Potência máxima o transforma num quasar** | Cerca de oito chamadas de ferramenta em rápida sequência e o disco incendeia, dois longos jatos dourados disparam e a vizinhança se ilumina por alguns segundos. |
| 🌟 **Marcos deixam uma supernova** | No 5º, 15º, 50º e 100º turno, uma estrela distante explode e deixa uma pequena nebulosa que permanece pelo resto da sessão. |

### Para brincar

| | |
|---|---|
| 🪐 **Jogue planetas** | Pressione e segure no fundo vazio: um planeta aparece sob o cursor. Solte com delicadeza e a gravidade de verdade o faz dar algumas voltas em uma espiral cada vez mais fechada, esticado e avermelhado pelas marés. **Arremesse rápido e ele ganha impulso e escapa.** Até três ao mesmo tempo, cada um deixando um rastro fraco; eles se atraem entre si, e os buracos dos subagentes também puxam os planetas. Nunca se vê nada cruzando o horizonte: um planeta caindo desacelera, avermelha e some na borda, exatamente como um observador distante veria. |
| ⭐ **Jogue uma estrela** | Clique duplo: uma estrela cai, é rasgada em um fluxo brilhante a menos de três raios, se enrola e é engolida em um clarão de ruptura por maré. |
| ⏳ **Dilatação do tempo** | Passe o mouse sobre o disco e o tempo desacelera ali: ele gira mais devagar e avermelha ao redor do ponteiro. Um clique envia uma onda gravitacional. |
| 💥 **Easter egg** | Alimente-o com três planetas em quinze segundos. |

### Atmosfera

| | |
|---|---|
| ☄️ **Cometas** | A cada meio minuto, mais ou menos, um cometa cruza a tela, com a trajetória curvada pelo buraco e a cauda apontando para longe dele. |
| 🌗 **Eclipse da companheira** | Uma estrela companheira dá uma volta a cada dois minutos. Atrás do buraco, ela se dobra em arcos, e em um anel completo quando alinhada. |
| 🎵 **Som espacial** | Um zumbido grave (com uma camada uma oitava acima, para que os alto-falantes de notebook também o reproduzam) e um tilintar ocasional de luz estelar. Um motivo lento de órgão quando o Claude termina (E B A, pousando em casa) ou pergunta algo (B E, subindo), e um tom descendente com um sino grave quando o contexto é compactado. Tudo pelo **menu de alto-falante na barra de título do app** (Low / Mid / High, mais uma chave separada para o zumbido). |
| 📊 **Linha de status** | `💻 machine · ⚡ 5h 42% · 🧠 149k · ⏳ 47:12`: seu computador, o limite de 5 horas restante, o tamanho do contexto e um cronômetro do turno que vira a contagem regressiva do cache (aviso aos 5 minutos finais). |

### A linha de status

Abaixo da caixa de texto, quatro leituras de relance: qual máquina, quanto resta do limite de 5 horas, o tamanho do contexto e o cronômetro do turno, que vira a contagem regressiva do cache quando o Claude responde.

![A linha de status abaixo da caixa de texto, com cada campo explicado](docs/status-line.jpg)

### Ouça

Ligue o som. O tema toca pelo próprio menu de alto-falante do app: um zumbido grave enquanto você trabalha, um sino estelar de vez em quando e um motivo de órgão quando o Claude termina.

https://github.com/user-attachments/assets/7f36325a-1db4-4e68-9d15-a31f02975815

A [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/) tem o mesmo som no botão 🔊.

## Galeria: o que dispara o quê

Capturas da [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Os efeitos do ponteiro (a luz das estrelas curvando ao redor do cursor, o tempo desacelerando no disco, a onda gravitacional no clique) só aparecem em movimento.

<table>
<tr><td width="50%" valign="top"><img src="docs/models.jpg" alt="Cada modelo tem sua própria luz" width="100%"><br><b>Cada modelo tem sua própria luz</b><br><sub>Opus branco dourado, Sonnet verde jade, Haiku azul frio, Fable rosa violeta</sub></td><td width="50%" valign="top"><img src="docs/gallery/merge.webp" alt="Subagente concluído" width="100%"><br><b>Subagente concluído</b><br><sub>Ele cai em espiral e o halo brilha</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/compact.webp" alt="Compactação" width="100%"><br><b>Compactação</b><br><sub>O contexto é compactado: o disco é engolido e volta a crescer</sub></td><td width="50%" valign="top"><img src="docs/gallery/context-red.jpg" alt="Contexto quase cheio" width="100%"><br><b>Contexto quase cheio</b><br><sub>Vermelho a partir de 85% do limite, pulsa a partir de 90%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Cerca de 8 chamadas de ferramenta seguidas: jatos dourados</sub></td><td width="50%" valign="top"><img src="docs/gallery/fuel-low.jpg" alt="Pouco combustível" width="100%"><br><b>Pouco combustível</b><br><sub>Resta pouco do limite de 5 h: disco fino e fraco</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/neutron.jpg" alt="Estrela de nêutrons" width="100%"><br><b>Estrela de nêutrons</b><br><sub>Uma hora após a última resposta (cache expirado)</sub></td><td width="50%" valign="top"><img src="docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>5º, 15º, 50º e 100º turno: uma nebulosa que fica</sub></td></tr>
</table>

<details>
<summary>Mais estados: No app, Chamada de ferramenta, Esperando você, Subagentes, Ocioso, Turno longo, disco quente, Rotação, Crescimento, Erro, Planetas, Estrela, Cometa</summary>

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/in-the-app.jpg" alt="No app" width="100%"><br><b>No app</b><br><sub>Sempre: o fundo atrás da sua conversa</sub></td><td width="50%" valign="top"><img src="docs/gallery/tool-clump.jpg" alt="Chamada de ferramenta" width="100%"><br><b>Chamada de ferramenta</b><br><sub>Cada chamada; o aglomerado tem a cor do tipo (verde = web)</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/waiting.jpg" alt="Esperando você" width="100%"><br><b>Esperando você</b><br><sub>Uma permissão ou pergunta aberta: o anel respira</sub></td><td width="50%" valign="top"><img src="docs/gallery/subagents.jpg" alt="Subagentes" width="100%"><br><b>Subagentes</b><br><sub>Cada subagente ativo (até 3) orbita como um buraco pequeno</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/idle.jpg" alt="Ocioso" width="100%"><br><b>Ocioso</b><br><sub>O Claude está esperando você: o disco gira devagar</sub></td><td width="50%" valign="top"><img src="docs/gallery/hot.jpg" alt="Turno longo, disco quente" width="100%"><br><b>Turno longo, disco quente</b><br><sub>Um turno com mais de 30 s; branco-azulado após 5 min</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/spin.jpg" alt="Rotação" width="100%"><br><b>Rotação</b><br><sub>Claude trabalhando: a sombra achata em D e a borda interna se aproxima</sub></td><td width="50%" valign="top"><img src="docs/gallery/growth.jpg" alt="Crescimento" width="100%"><br><b>Crescimento</b><br><sub>Chamadas somam massa: +25% em 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/error-jet.webp" alt="Erro" width="100%"><br><b>Erro</b><br><sub>Um turno termina com erro: jatos dos polos</sub></td><td width="50%" valign="top"><img src="docs/gallery/planets.webp" alt="Planetas" width="100%"><br><b>Planetas</b><br><sub>Você: segure e solte ou arremesse</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/star.webp" alt="Estrela" width="100%"><br><b>Estrela</b><br><sub>Você: clique duplo; as marés a despedaçam</sub></td><td width="50%" valign="top"><img src="docs/gallery/comet.webp" alt="Cometa" width="100%"><br><b>Cometa</b><br><sub>A cada meio minuto mais ou menos, curvado pelo buraco</sub></td></tr>
</table>

</details>

## Como funciona

```
hooks/register.tsx          theme, sound, status line; events → eight numbers for the shader
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, three passes
  pass 1  buffer (24×1)       disk phase and speed, turn length, neutron-star blend, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (240×150)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back → arcs → photon ring → trails → planets, star, comet
                              → horizon / neutron star → jets → disk front → subagent holes → tone map
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Os corpos voam com gravidade real.** Posições e velocidades ficam no buffer e são integradas a cada quadro: dois subpassos de Euler semi-implícito, uma atração 1/r² suavizada do buraco principal e de cada buraco de subagente, e um pouco de arrasto para que órbitas lentas decaiam em espiral.
- **Oito números é o limite** que um shader pode receber da sua mod, então vários sinais são empacotados em um só e desempacotados na GPU.
- **A lente gravitacional** é uma deflexão analítica de massa pontual, não uma integração de geodésicas. A estrela companheira é desenhada na coordenada com lente, então seus arcos e o anel de Einstein saem da mesma fórmula de graça.
- **A rotação do disco** é kepleriana, com duas camadas de textura em transição suave, para que nunca se enrole em anéis finos, mesmo depois de horas.
- **Som é número, não arquivo.** O zumbido e o motivo são declarados no tema, então o app os sintetiza e o próprio menu de alto-falante os controla.

## Desempenho

`claude plugin validate`: **roda em qualquer GPU a 30 fps**. Com Reduzir Movimento ativado, no celular ou em uma GPU lenta demais, o app mostra a imagem estática correspondente.

## Comparação com o original

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| Trajetos da luz | Ray tracing no espaço-tempo de Schwarzschild | Lente analítica |
| Vistas | Cinco vistas de câmera, em rodízio | Uma vista composta, mais um eclipse da companheira |
| Modo claro | Negativo fotográfico | Só escuro, por escolha |
| Ponteiro | Dilatação do tempo; clique alimenta um fluxo | Dilatação do tempo; clique envia uma onda; **jogue planetas e estrelas** |
| Claude trabalhando | Fluxos de matéria, flashes do anel | **Velocidade do disco, calor do turno, grumos coloridos por ferramenta** |
| Esperando por você | Nada | **Anel de fótons que respira** |
| Modelo / limites | Nada | **Cor do disco por modelo; o disco afina conforme o limite de 5 horas acaba** |
| Subagentes | Nada | **Pequenos buracos negros em órbita, que se fundem ao terminar** |
| Erros / compactação | Nada | **Jatos polares / disco engolido e recriado** |
| Cache frio | Cena com desvio para o vermelho | **Colapsa em uma estrela de nêutrons** |
| Som | Nada | **Zumbido espacial e motivo de órgão pelo menu de alto-falante do app** |
| Linha de status | Nada | **Máquina · limite de 5h · contexto · contagem regressiva do cache** |

O original traça cada raio de luz com exatidão no espaço-tempo de Schwarzschild e oferece cinco vistas de câmera; para isso, use o original. Este mantém uma única vista composta e vai em largura: mais fenômenos físicos e uma cena que muda com cada estado da sua sessão.

## Instalação

Requisitos: Claude Code 2.1.287 ou superior (aba Code do app desktop, ou CLI) e uma GPU que rode shaders de tema.

**App desktop**: clique em **+** ao lado da caixa de prompt → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. Feche e reabra o app.

**Terminal**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

O tema se aplica sozinho no início de cada sessão; `/blackhole` o aplica de novo. Para ter som, clique no alto-falante da barra de título.

É um plugin comum do Claude Code e não modifica o app. Escolha outro tema para desligá-lo, ou remova com `claude plugin uninstall black-hole-theme@black-hole-theme`.

<details>
<summary>Instalou mas não vê nenhum buraco negro?</summary>

- Verifique a versão: `claude --version` deve ser 2.1.287 ou mais recente.
- O fundo aparece na aba **Code** do app desktop, não na aba de chat nem no terminal.
- Com **Reduzir Movimento** ativado nos ajustes do sistema, ou numa GPU que não dê conta, o app mostra uma imagem estática no lugar.
- Feche e reabra o app depois de instalar, então digite `/blackhole` para aplicar o tema novamente.
- Sem som? Clique no alto-falante na barra de título; o tema fica mudo até você ligar por lá.

</details>

**Privacidade**: tudo roda no seu computador e o plugin não faz nenhuma requisição de rede. Ele só vê sinais de eventos (nomes e contagens de ferramentas, o modelo, tamanho e limites do contexto), nunca seus prompts, seus arquivos ou as respostas do Claude.

**Aviso**: um plugin pessoal e não oficial. Ele não é feito, endossado ou mantido pela Anthropic.

## Configurações

Perguntadas na instalação e alteráveis a qualquer momento em `/config`:

| Configuração | Padrão | O que faz |
|---|---|---|
| Context limit | 400,000 | Tamanho de contexto considerado cheio (tamanho do halo, vermelho a partir de 85%) |
| Comets | on | Um cometa a cada meio minuto, mais ou menos |
| Companion eclipse | on | A estrela companheira e seus arcos com lente gravitacional |
| Planet trails | on | Rastros fracos atrás dos planetas em voo |
| Status line | on | A linha abaixo da caixa de prompt |
| Merge chirp | off | Um som curto e ascendente quando o buraco de um subagente se funde. Toca pelo alto-falante do sistema, fora do menu de alto-falante do app |

## Roteiro

- [ ] Planetas colidindo entre si
- [ ] Escolher o limite de contexto por modelo
- [ ] Comentários em inglês em todo o shader

## Créditos

- Conceito e a ideia de um medidor de contexto em volta da sombra: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) (MIT).
- Referências visuais: renderizações científicas públicas de discos de acreção finos em torno de um buraco negro de Schwarzschild.
- `hooks/make-colors.js` vem do kit de criação de plugins do Claude Code.
- Todo o resto neste repositório é original.
- Feito com Claude (Anthropic) e Gemini (Google). O Gemini rascunhou parte dos efeitos de rotação, arrasto e compactação e revisou o shader.
- A marca d’água e a prévia social usam [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), uma fonte de código aberto (SIL OFL 1.1) encomendada pela [Agência Espacial de Taiwan](https://www.tasa.org.tw/en-US) e desenhada pela [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection). Grátis no Google Fonts e perfeita para temas espaciais.

## Licença

[MIT](LICENSE)
