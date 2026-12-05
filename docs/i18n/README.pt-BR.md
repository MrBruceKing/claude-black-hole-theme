<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>Não entres docilmente nessa noite serena<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Um plugin do Claude Code que coloca um buraco negro vivo, inspirado em Interstellar, atrás do app desktop do Claude. Ele lê o que o Claude está fazendo (trabalhando, esperando por você, qual modelo, quanto sobra do seu limite) e transforma isso em gravidade e luz. Subagentes orbitam ao redor, erros disparam jatos, e você pode jogar planetas e estrelas nele.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#desempenho)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | **Português** | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Experimente no navegador" width="520"></a>

A mesma cena em uma página web, com botões que simulam o Claude trabalhando.

[![Claude trabalhando diante do buraco negro: chamadas de ferramentas caem no disco enquanto subagentes orbitam](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

Se a Gargântua de *Interestelar* nunca saiu da sua cabeça, isto é para você. Deixe o ponteiro sobre o disco e o tempo desacelera, um pouco como no planeta de Miller.

> Uma versão estendida e mais completa do [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). A mesma ideia, um buraco negro diante do qual você trabalha, mas ampliada: mais física real (a sombra em forma de D de um buraco em rotação, o arrasto do espaço-tempo, o anel de fótons, a ruptura por maré, pontos quentes, jatos, o desvio gravitacional para o vermelho no horizonte), e cada efeito acompanha o que o Claude está fazendo. Nenhum botão para aprender: tudo vive no fundo da tela, na linha de status, no menu de alto-falante do próprio app e em um menu de clique direito para o som.

## A linha de status

Abaixo da caixa de texto, quatro leituras de relance: qual máquina, quanto resta do limite de 5 horas, o tamanho do contexto e o cronômetro do turno, que vira a contagem regressiva do cache quando o Claude responde, com um aviso quando faltam 5 minutos.

![A linha de status abaixo da caixa de texto, com cada campo explicado](../../docs/status-line.jpg)

## Ouça

Ligue o som pelo **menu de alto-falante na barra de título do app** (volume Low / Mid / High, mais uma chave separada para a ambiência). Depois, clique com o botão direito em qualquer mensagem, ou abra `/config`, para escolher uma ambiência e um Done sound:

| Ambience | O que você ouve |
|---|---|
| **Deep Space** (padrão) | Um zumbido grave em A com uma camada uma oitava acima (para que os alto-falantes de notebook também o reproduzam), uma camada que clareia e escurece lentamente, um pouco de ruído marrom e um sino agudo suave a cada cerca de 25 segundos, panoramizado à esquerda ou à direita. |
| **Focus** | Ruído marrom em ambos os canais com filtros varrendo em direções opostas, sobre um A grave sutil. Textura pura: sem melodia, sem sinos. |
| **432 Hz Resonance** | Um zumbido contínuo afinado em A = 432 que cresce e recua a cada cerca de 10 segundos, um leve brilho estéreo e tigelas cantantes, percutidas ou friccionadas, em seus próprios momentos aleatórios. Três variantes próximas se alternam a cada 3 a 5 minutos. |
| **528 Hz Bright** | A mesma estrutura centrada em 528 Hz (três variantes alternadas, tigelas aleatórias), mais leve e mais brilhante, com uma ondulação mais rasa e mais lenta (a cada cerca de 12 segundos). |

| Done sound | |
|---|---|
| **Classic** (padrão) | A E A E, uma chamada e resposta lenta de órgão |
| **Falling** | E B A, resolvendo para baixo em A |

**Outros sinais e dormência:** uma pergunta ou pedido de permissão sobe e fica suspenso (B E); uma compactação desce duas oitavas sobre uma ondulação profunda. Depois de uma hora longe, o som entra em dormência com o buraco (dois tons graves oscilando devagar, um sino de vez em quando) e volta quando você envia uma mensagem.

https://github.com/user-attachments/assets/9beb5679-7387-470b-8051-d22b0a2f3879

Teste todas as quatro ambiências e ambos os sons de conclusão na [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/): ligue o 🔊 e as opções aparecem.

<details>
<summary>Como o som foi feito</summary>

- **Feito para ser esquecido.** Sem batida, nada repentino, sinos raros e suaves. O teste era se você o nota mais quando ele para do que enquanto toca.
- **Uma paleta, camadas independentes.** As ambiências são construídas em torno das mesmas poucas notas dos sinais (A B C D E, com E aparecendo mais), para que um sinal caia dentro da ambiência em vez de por cima dela. Em Deep Space, os sinos ficam uma oitava ou mais acima do motivo de conclusão, para que nunca sejam confundidos com o Claude terminando. Em 432 e 528, as tigelas cantantes ignoram a ondulação do zumbido, como um segundo instrumentista na sala.
- **Nada é gravado.** Cada camada é um punhado de números (onda, notas, volume, filtro, tremolo, pan) que o app sintetiza em tempo real. O plugin não inclui nenhum áudio de ambiência, e o próprio menu de alto-falante do app controla o volume e o mudo.
- **Ajustado de ouvido.** Cerca de cinquenta rascunhos curtos, cada um ouvido e cortado, até que nada neles pedisse atenção.
- **Apenas uma escolha de afinação.** 432 Hz e 528 Hz são referências alternativas de altura, uma mais quente, outra mais brilhante. Escolha a que soar melhor para você.

</details>

## Destaques

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Antes olhávamos para o céu e nos perguntávamos qual era nosso lugar entre as estrelas<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Ele chama você quando precisa** | Enquanto um pedido de permissão ou uma pergunta espera por você, o disco escurece, um brilho âmbar quente pulsa ao redor do anel de fótons e um segundo anel mais tênue se acende logo do lado de fora. De volta à mesa, você percebe num relance. |
| 🧠 **Medidor de contexto sem número** | O halo cresce conforme o contexto enche. A partir de 85% fica vermelho; a partir de 90% pulsa devagar, um aviso para compactar. |
| ⛽ **Seu limite de 5 horas é o combustível** | Quanto mais do limite você usa, mais fino e mais escuro o disco. Perto do fim, só restam as faixas mais brilhantes. Quando o limite de 5 horas ou semanal acaba, o buraco colapsa em uma estrela de nêutrons com feixes de pulsar varrendo o espaço até reiniciar. |
| 🕳️ **Subagentes orbitam como pequenos buracos negros** | Cada subagente em execução (até três) circula o buraco grande com seu próprio anel de fótons e lente gravitacional. Ao terminar, ele entra em espiral em dois segundos, o anel dispara, o halo arde e uma onda gravitacional se espalha. |
| 💤 **Um cache frio o coloca para dormir** | Uma hora depois da última resposta do Claude, o cache do prompt expirou: o disco se consome até virar um anel lento e fraco de brasas, o anel de fótons mal respira e o som silencia com ele. Envie uma mensagem e ele reacende com um clarão. |
| 🪐 **Jogue planetas** | Pressione e segure no fundo vazio: um planeta aparece sob o cursor. Solte com delicadeza e a gravidade de verdade o faz dar algumas voltas em uma espiral cada vez mais fechada, esticado e avermelhado pelas marés. **Arremesse rápido e ele ganha impulso e escapa.** Até três ao mesmo tempo, cada um deixando um rastro fraco; eles se atraem entre si, e os buracos dos subagentes também puxam os planetas. Nunca se vê nada cruzando o horizonte: um planeta caindo desacelera, avermelha e some na borda, exatamente como um observador distante veria. |

<details>
<summary>Os outros 16 efeitos</summary>

### Ele mostra o que o Claude está fazendo

| | |
|---|---|
| ⚙️ **Trabalhando ou parado** | O disco gira rápido enquanto o Claude está ocupado e vai à deriva, devagar, quando ele espera por você. |
| 🔥 **Quanto mais ele pensa, mais quente fica** | A partir de 30 segundos em um turno, o disco interno esquenta; depois de cinco minutos, brilha em branco azulado. |
| 🎨 **Chamadas de ferramenta em cores** | Cada chamada de ferramenta manda um grumo de matéria em espiral desde a borda, colorido por tipo: shell azul, escrita de arquivos laranja, web verde, leitura cinza, o que sai para fora vermelho (git push, uma release, um deploy, uma mensagem enviada), delegação roxo. O anel de fótons pisca quando ele cai. |
| 🌈 **Cada modelo tem sua própria luz** | Quatro níveis, do mais baixo ao mais alto: Haiku azul frio, Sonnet verde jade, Opus branco dourado, Fable e acima (Mythos também) rosa violeta. Um modelo que ele não reconhece recebe a luz do Opus. Troque de modelo e o disco muda de cor lentamente. |
| ⚠️ **Erros disparam jatos** | Um turno que termina em erro lança dois jatos branco-azulados pelos polos. |
| 🗜️ **A compactação colapsa e ricocheteia** | O buraco encolhe e engole o próprio disco em menos de um segundo, depois ricocheteia num clarão: uma onda de choque ondula a luz das estrelas para fora e o disco volta a crescer de dentro para fora, mais brilhante do que antes. |
| 📈 **Ele cresce com a sessão** | Até 25% maior com 400 chamadas de ferramenta. Uma nova sessão começa pequena de novo. |
| 🌀 **Quanto mais ocupado, mais rápido ele gira** | Buracos negros de verdade giram, e este também. Enquanto o Claude trabalha, ele gira mais rápido: a sombra se achata em formato de D de um lado, como num buraco negro em rotação (de Kerr), a luz das estrelas é arrastada ao redor dele e a borda interna do disco se aproxima, deixando apenas finos filetes caindo pelo vão. |
| 💫 **Cada mensagem deixa um ponto quente** | Cada mensagem que você envia adiciona um ponto brilhante orbitando logo fora da borda interna do disco, como os clarões vistos ao redor de Sagitário A*. Ele se apaga em alguns minutos; até três ao mesmo tempo. |
| 🔆 **Potência máxima o transforma num quasar** | Cerca de oito chamadas de ferramenta em rápida sequência e o disco incendeia, dois longos jatos dourados disparam e a vizinhança se ilumina por alguns segundos. |
| 🌟 **Marcos deixam uma supernova** | No 5º, 15º, 50º e 100º turno, uma estrela distante explode e deixa uma nebulosa que permanece pelo resto da sessão. Cada uma é maior que a anterior. |

### Para brincar

| | |
|---|---|
| ⭐ **Jogue uma estrela** | Clique duplo: uma estrela cai, é rasgada em um fluxo brilhante a menos de três raios, se enrola e é engolida em um clarão de ruptura por maré. |
| ⏳ **Dilatação do tempo** | Passe o mouse sobre o disco e o tempo desacelera ali: ele gira mais devagar e avermelha ao redor do ponteiro. Um clique envia uma onda gravitacional. |
| 💥 **Easter egg** | Alimente-o com três planetas em quinze segundos. |

### Atmosfera

| | |
|---|---|
| ☄️ **Cometas** | A cada meio minuto, mais ou menos, um cometa cruza a tela, com a trajetória curvada pelo buraco e a cauda apontando para longe dele. |
| 🌗 **Eclipse da companheira** | Uma estrela companheira dá uma volta a cada dois minutos. Atrás do buraco, ela se dobra em arcos, e em um anel completo quando alinhada. |

</details>

## Galeria: o que dispara o quê

Capturas da [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Os efeitos do ponteiro (a luz das estrelas curvando ao redor do cursor, o tempo desacelerando no disco, a onda gravitacional no clique) só aparecem em movimento.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Cada modelo tem sua própria luz" width="100%"><br><b>Cada modelo tem sua própria luz</b><br><sub>Do mais baixo ao mais alto: Haiku azul frio, Sonnet verde jade, Opus branco dourado, Fable+ rosa violeta</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="Esperando você" width="100%"><br><b>Esperando você</b><br><sub>Uma permissão ou pergunta aberta: o anel respira</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Compactação" width="100%"><br><b>Compactação</b><br><sub>O contexto é compactado: o disco é engolido e volta a crescer</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Contexto quase cheio" width="100%"><br><b>Contexto quase cheio</b><br><sub>Vermelho a partir de 85% do limite, pulsa a partir de 90%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Buraco dormente" width="100%"><br><b>Buraco dormente</b><br><sub>Uma hora após a última resposta (cache expirado): brasas</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Subagente concluído" width="100%"><br><b>Subagente concluído</b><br><sub>Ele cai em espiral e o halo brilha</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Cerca de 8 chamadas de ferramenta seguidas: jatos dourados</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Turnos 5, 15, 50 e 100: cada nebulosa maior que a anterior</sub></td></tr>
</table>

<details>
<summary>Mais estados: Chamada de ferramenta, Pouco combustível, Turno longo, disco quente, Crescimento, Erro, Planetas, Estrela, Cometa, Estrela de nêutrons</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="Chamada de ferramenta" width="100%"><br><b>Chamada de ferramenta</b><br><sub>Cada chamada; o aglomerado tem a cor do tipo (verde = web)</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="Pouco combustível" width="100%"><br><b>Pouco combustível</b><br><sub>Resta pouco do limite de 5 h: disco fino e fraco</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="Turno longo, disco quente" width="100%"><br><b>Turno longo, disco quente</b><br><sub>Um turno com mais de 30 s; branco-azulado após 5 min</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="Crescimento" width="100%"><br><b>Crescimento</b><br><sub>Chamadas somam massa: +25% em 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Erro" width="100%"><br><b>Erro</b><br><sub>Um turno termina com erro: jatos dos polos</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planetas" width="100%"><br><b>Planetas</b><br><sub>Você: segure e solte ou arremesse</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Estrela" width="100%"><br><b>Estrela</b><br><sub>Você: clique duplo; as marés a despedaçam</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="Cometa" width="100%"><br><b>Cometa</b><br><sub>A cada meio minuto mais ou menos, curvado pelo buraco</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Estrela de nêutrons" width="100%"><br><b>Estrela de nêutrons</b><br><sub>O limite de 5 horas ou semanal foi esgotado</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## Como funciona

Nada no app é modificado. É tudo a API de plugins padrão do Claude Code: um tema com um shader de GPU em sete passadas, uma linha de status e hooks.

```
hooks/register.tsx          theme, sound, status line, right-click menu; events → eight numbers for the shader
hooks/ambience.js           the four ambience scenes and the dormant one, as numbers the app synthesizes
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × limit used up + 8 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, seven passes; only pass 3 touches every pixel
  pass 1  buffer (24×1)       disk phase and speed, turn length, neutron-star and dormant blends, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (480×300)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back → arcs → photon ring → trails → horizon / neutron star
                              → jets → disk front → subagent hole shadows → tone map
  pass 4  shapes (novae)      supernova remnants at turns 5, 15, 50 and 100
  pass 5  shapes (spots)      hot spots, one per message
  pass 6  shapes (bodies)     planets, the star and the comet head
  pass 7  shapes (minis)      rings and halos of the subagent holes
  passes 4–7 draw only small squares around what they show, which is why it runs on any GPU
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Os corpos voam com gravidade real.** Posições e velocidades ficam no buffer e são integradas a cada quadro: dois subpassos de Euler semi-implícito, uma atração 1/r² suavizada do buraco principal e de cada buraco de subagente, e um pouco de arrasto para que órbitas lentas decaiam em espiral.
- **Oito números é o limite** que um shader pode receber da sua mod, então vários sinais são empacotados em um só e desempacotados na GPU.
- **A lente gravitacional** é uma deflexão analítica de massa pontual, não uma integração de geodésicas. A estrela companheira é desenhada na coordenada com lente, então seus arcos e o anel de Einstein saem da mesma fórmula de graça.
- **A rotação do disco** é kepleriana, com duas camadas de textura em transição suave, para que nunca se enrole em anéis finos, mesmo depois de horas.
- **Som é número, não arquivo.** A ambiência e os motivos são declarados no tema, então o app os sintetiza e o próprio menu de alto-falante os controla. Os únicos dois arquivos de áudio são extras opcionais (merge chirp, wake chord).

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
| Cache frio | Cena com desvio para o vermelho | **Entra em dormência: o disco se consome até virar brasas** |
| Limite esgotado | Nada | **Colapsa em uma estrela de nêutrons** |
| Som | Nada | **Quatro cenas de ambiência e motivos de órgão pelo menu de alto-falante do app** |
| Linha de status | Nada | **Máquina · limite de 5h · contexto · contagem regressiva do cache** |

O original traça cada raio de luz com exatidão no espaço-tempo de Schwarzschild e oferece cinco vistas de câmera; para isso, use o original. Este mantém uma única vista composta e vai em largura: mais fenômenos físicos e uma cena que muda com cada estado da sua sessão.

## Instalação

> <i>“We’ll find a way… We always have.”</i><br>
> Vamos encontrar um jeito. Sempre encontramos<br>
> <sub><i>Interstellar</i> (2014)</sub>

Requisitos: Claude Code 2.1.287 ou superior e uma GPU que rode shaders de tema. O fundo aparece na aba Code do app desktop; dá para instalar pelo app ou pelo terminal.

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
| Comets | ligado | Um cometa a cada meio minuto, mais ou menos |
| Companion eclipse | ligado | A estrela companheira e seus arcos com lente gravitacional |
| Planet trails | ligado | Rastros fracos atrás dos planetas em voo |
| Frosted glass | ligado | Um leve vidro fosco entre o buraco e a conversa; desligue para um céu nítido |
| Status line | ligado | A linha abaixo da caixa de prompt |
| Merge chirp | desligado | Um som curto e ascendente quando o buraco de um subagente se funde. Toca pelo alto-falante do sistema, fora do menu de alto-falante do app |
| Ambience | deep space | O que toca ao fundo enquanto você trabalha: deep space, focus, 432 resonance ou 528 bright (veja [Ouça](#ouça)). Uma escolha no menu de clique direito prevalece sobre esta |
| Done sound | classic | O motivo de órgão quando o Claude termina: classic (A E A E) ou falling (E B A). Também no menu de clique direito |
| Wake chord | desligado | Um acorde de órgão quando você reacende o buraco dormente. Toca pelo alto-falante do sistema, fora do menu de alto-falante do app |

## Roteiro

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> A humanidade nasceu na Terra. Nunca esteve destinada a morrer aqui<br>
> <sub><i>Interstellar</i> (2014)</sub>

Tudo o que já existe mantém a nota máxima, «roda em qualquer GPU». As ideias mais pesadas ficarão atrás de uma configuração de **alta qualidade** para GPUs rápidas, desligada por padrão, para que ninguém pague por elas com o notebook.

**Renderização mais pesada (opcional, GPUs rápidas)**

- [ ] Ray tracing de verdade: integrar os caminhos da luz pela [métrica de Kerr](https://en.wikipedia.org/wiki/Kerr_metric) de um buraco que gira, em vez da lente analítica, como fez o [renderizador DNGR de Interstellar](https://arxiv.org/abs/1502.03808)
- [ ] Anéis de fótons de ordem superior (a segunda e a terceira imagem do disco, cada vez mais finas)
- [ ] Cor relativística completa: o desvio para o vermelho gravitacional e o [beaming Doppler](https://en.wikipedia.org/wiki/Relativistic_beaming) como um deslocamento do espectro, não uma tintura
- [ ] Um disco turbulento, de maior resolução e com bloom
- [ ] Ângulos de câmera que derivam devagar, de frente a de lado

**Mais fenômenos cósmicos**

- [ ] Planetas que colidem entre si: eles se fundem ou se estilhaçam em um anel de detritos
- [ ] Caos de [três corpos](https://en.wikipedia.org/wiki/Three-body_problem): planetas e buracos de subagentes que se puxam até um ser arremessado para fora
- [ ] Espiral de aproximação de um [buraco negro binário](https://en.wikipedia.org/wiki/Binary_black_hole): dois subagentes que terminam juntos giram cada vez mais rápido um em torno do outro e se fundem com um chirp mais alto
- [ ] [Quilonova](https://en.wikipedia.org/wiki/Kilonova): a estrela de nêutrons sem combustível engole um buraco de subagente
- [ ] [Ergosfera](https://en.wikipedia.org/wiki/Ergosphere) e [processo de Penrose](https://en.wikipedia.org/wiki/Penrose_process): um planeta roça o buraco que gira e sai mais rápido do que chegou
- [ ] Erupções de [magnetar](https://en.wikipedia.org/wiki/Magnetar) na estrela de nêutrons
- [ ] [Microlente](https://en.wikipedia.org/wiki/Gravitational_microlensing): estrelas ao fundo ficam mais brilhantes ao passar por trás do buraco
- [ ] Jatos que precessam com o giro
- [ ] [Radiação Hawking](https://en.wikipedia.org/wiki/Hawking_radiation) como um leve cintilar no horizonte (na realidade é fraca demais, e essa é a graça)
- [ ] Um easter egg de [buraco de minhoca](https://en.wikipedia.org/wiki/Wormhole)

**Configurações**

- [ ] Escolher o limite de contexto por modelo

Ideias e pull requests são bem-vindos em [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues).

## Créditos e licença

- **Autor**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Código**: MIT, © 2026 Bruce Po Shu King. Veja [LICENSE](../../LICENSE).
- **Ideia original**: [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon), de Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT: um buraco negro atrás do app desktop do Claude e um medidor de contexto ao redor da sua sombra. Todo o resto deste repositório é original.
- **Física**: a curvatura da luz ao redor de um buraco negro de [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric) (Karl Schwarzschild, 1916), o giro de um buraco negro de [Kerr](https://en.wikipedia.org/wiki/Kerr_metric) (Roy Kerr, 1963), os pontos quentes observados ao redor de [Sagitário A*](https://en.wikipedia.org/wiki/Sagittarius_A*) e os [eventos de ruptura por maré](https://en.wikipedia.org/wiki/Tidal_disruption_event). A lente é uma aproximação analítica, não um ray tracing completo de geodésicas. Referências visuais: representações científicas públicas de discos de acreção finos, como a [visualização de buracos negros da NASA](https://svs.gsfc.nasa.gov/13326).
- **Inspiração**: o filme [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014), dirigido por [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), com [trilha sonora](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) de [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) e o físico [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) como consultor científico. O buraco negro do filme, Gargantua, fez uma geração inteira imaginar um. Nenhuma imagem, filmagem, música ou outro material do filme é usado aqui, e este projeto não tem relação alguma com o filme nem com seus criadores.
- **Fonte**: a marca d’água, a prévia social e o título do painel da demo são compostos em [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), uma fonte de código aberto encomendada pela [Agência Espacial de Taiwan](https://www.tasa.org.tw/en-US) e desenhada pela [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), sob a SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: auxiliar de cores do kit de criação de plugins do Claude Code.
- **Feito com** Claude (Anthropic) e Gemini (Google). O Gemini redigiu partes dos efeitos de giro, arrasto de referenciais e compactação e revisou o shader.

## Links

- **Este projeto**: [repositório](https://github.com/MrBruceKing/claude-black-hole-theme) · [demo web ao vivo](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [releases](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [livro de visitas](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **O original**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [plugins](https://code.claude.com/docs/en/plugins) · [marketplaces de plugins](https://code.claude.com/docs/en/plugin-marketplaces) · [descobrir e instalar plugins](https://code.claude.com/docs/en/discover-plugins)
- **A ciência**: [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA: buracos negros](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **O filme**: [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
