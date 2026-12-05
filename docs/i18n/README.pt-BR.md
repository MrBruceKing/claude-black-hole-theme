<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>Não entres docilmente nessa noite serena<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Um plugin do Claude Code que coloca um buraco negro vivo, inspirado em Interstellar, atrás do app desktop do Claude.**

Ele lê o que o Claude está fazendo (trabalhando, esperando por você, qual modelo, quanto sobra do seu limite) e transforma isso em gravidade e luz. Subagentes orbitam ao redor, erros disparam jatos, e você pode jogar planetas e estrelas nele.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.5.2-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#desempenho)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | **Português** | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Experimente no navegador" width="520"></a>

A mesma cena em uma página web, com botões que simulam o Claude trabalhando.

[![Claude trabalhando diante do buraco negro: chamadas de ferramentas caem no disco enquanto subagentes orbitam](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

Se o Gargântua de *Interestelar* nunca saiu da sua cabeça, isto é para você. Deixe o ponteiro sobre o disco e o tempo desacelera, um pouco como no planeta de Miller.

> Um buraco negro diante do qual você trabalha, com mais física de verdade (a sombra em forma de D de um buraco em rotação, o arrasto do espaço-tempo, o anel de fótons, a ruptura por maré, pontos quentes, jatos, o desvio gravitacional para o vermelho no horizonte), e cada efeito acompanha o que o Claude está fazendo. Nenhum botão para aprender: tudo fica no fundo, na linha de status, no menu de alto-falante do próprio app e num menu de clique direito para o som.

## A linha de status

Abaixo da caixa de texto, quatro leituras de relance: qual máquina, quanto resta do limite de 5 horas, o tamanho do contexto e o cronômetro do turno, que vira a contagem regressiva do cache quando o Claude responde, com um aviso quando faltam 5 minutos.

![A linha de status abaixo da caixa de texto, com cada campo explicado](../../docs/status-line.jpg)

## Ouça

Ligue o som pelo **menu de alto-falante na barra de título do app** (volume Low / Mid / High, mais uma chave separada para a ambiência). Depois, clique com o botão direito em qualquer mensagem, ou abra `/config`, para escolher uma ambiência e um Done sound:

| Ambience | O que você ouve |
|---|---|
| **Quiet** (silêncio, padrão) | Para quem quer os avisos e quase nada além. Sem zumbido, só um leve ponto de luz estelar a cada minuto mais ou menos. É o padrão porque o melhor som de fundo muitas vezes é quase nenhum. |
| **Deep Space** | O espaço é silencioso. Assim ele poderia soar se não fosse: um zumbido grave vindo de muito longe e, de vez em quando, um brilho de luz estelar à esquerda ou à direita. O som de sentar diante de uma vigia e ver o disco girar. |
| **Focus** | Ruído marrom: mais grave e suave que o ruído branco, como uma cachoeira distante ou o zumbido da cabine de um avião. Cobre os pequenos sons ao redor sem pedir atenção, por isso tanta gente estuda e programa com ele. Sem melodia, nada para acompanhar. |
| **432 Hz Resonance** | Uma ressonância grave e cheia, como estar ao lado de um grande sino. O zumbido profundo cresce e assenta a cada 10 segundos, mais ou menos, mas nunca se cala; dois tons longos, um à esquerda e outro à direita, separados por um fio, batem um contra o outro num tremor fino. De vez em quando uma taça tibetana é tocada, ou tem a borda friccionada devagar até soar.<br>A história: afinado em A = 432, um pouco abaixo do padrão atual de 440. Alguns chamam de "Lá de Verdi"; outros acreditam que é a frequência do universo. |
| **528 Hz Bright** | Mais leve e mais claro que o 432. O zumbido fica mais alto, a respiração é mais rasa e lenta (a cada 12 segundos) e as taças soam mais límpidas. Para quando você quer um pouco de luz sem ser incomodado.<br>A história: 528 Hz vem da lenda do Solfeggio, onde é chamada de "frequência do amor" e traria calma e renovação. |

| Done sound | |
|---|---|
| **Classic** (padrão) | A E A E. Um órgão que pergunta e responde, como o sinal de uma estação espacial: o trabalho acabou, venha ver. O órgão, porque é o instrumento mais próximo do próprio espaço soando. |
| **Falling** | E B A. Três notas que descem para repousar no Lá, como um pouso depois da missão. Mais discreto que o Classic, mais um ponto final. |

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

Experimente todas as ambiências e os dois sons de conclusão na [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/): ligue o 🔊 e as opções aparecem.

<details>
<summary>A história por trás do som</summary>

Tudo começou com uma pergunta: o que você quer ouvir enquanto trabalha horas com o Claude? Música não; música te leva junto. Uma sala. Uma sensação de espaço em volta do trabalho.

- **Feito para ser esquecido.** Sem batida, nada repentino, a luz estelar rara e suave. O teste era simples: você deve notar mais quando para do que enquanto toca.
- **Uma só paleta.** Cada ambiência é feita das mesmas poucas notas dos avisos (A B C D E, com o E aparecendo mais), então quando o Claude termina, o som de conclusão cai dentro da ambiência em vez de por cima. A luz estelar fica uma oitava acima do motivo de conclusão, para nunca ser confundida com o Claude terminando.
- **Vivo, não em loop.** 432 e 528 têm cada um três variantes próximas que se revezam a cada 3 a 5 minutos, e as taças seguem seu próprio tempo, como um segundo músico na sala. Horas depois, ainda não se repete.
- **Nenhuma gravação.** Cada camada é escrita como uma linha de partitura (onda, altura, volume, filtro, trêmolo, pan), e o app a toca ao vivo. O plugin não traz arquivos de áudio de ambiência; o volume fica com o menu de alto-falante do próprio app.
- **Esculpido de ouvido.** Uns cinquenta rascunhos curtos e duas rodadas de crítica com o Gemini como segundo par de ouvidos, cada um ouvido e cortado até não sobrar nada pedindo atenção.
- **Lenda, não remédio.** As histórias em torno de 432 e 528 fazem parte do encanto; aqui não se promete nenhum efeito sobre a saúde. Escolha a que seu ouvido preferir.

</details>

## Destaques

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Antes olhávamos para o céu e nos perguntávamos qual era nosso lugar entre as estrelas<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Ele chama você quando precisa** | Enquanto um pedido de permissão ou uma pergunta espera por você, o disco escurece, um brilho âmbar quente pulsa ao redor do anel de fótons e um segundo anel mais tênue se acende logo do lado de fora. De volta à mesa, você percebe num relance. |
| 🧠 **Medidor de contexto sem número** | O halo cresce conforme o contexto enche. Aos 85% ele fica vermelho e começa a pulsar devagar, um lembrete para compactar. |
| ⛽ **Seu limite de 5 horas é o combustível** | Quanto mais do limite você usa, mais fino e mais escuro o disco. Perto do fim, só restam as faixas mais brilhantes. Quando o limite de 5 horas ou semanal acaba, o buraco colapsa em uma estrela de nêutrons com feixes de pulsar varrendo o espaço até reiniciar. |
| 🕳️ **Subagentes orbitam como pequenos buracos negros** | Cada subagente em execução (até três) circula o buraco grande com seu próprio anel de fótons e lente gravitacional. Ao terminar, ele cai em espiral em dois segundos, o anel relampeja, o halo se ilumina e uma onda gravitacional se espalha. |
| 💤 **Cache frio faz ele dormir** | Uma hora depois da última resposta do Claude, o cache do prompt expirou: o disco se consome até virar um anel imóvel e fraco de brasas, o anel de fótons e o halo baixam para um brilho tênue e constante, e o som vira uma respiração grave e escura. Mande uma mensagem e ele reacende com um clarão (e um acorde de órgão, se o som estiver ligado). |
| 🪐 **Jogue planetas** | Pressione e segure no fundo vazio: um planeta aparece sob o cursor. Solte com delicadeza e a gravidade de verdade o faz dar algumas voltas em uma espiral cada vez mais fechada, esticado e avermelhado pelas marés. **Arremesse rápido e ele ganha impulso e escapa.** Até três ao mesmo tempo, cada um deixando um rastro fraco; eles se atraem entre si, e os buracos dos subagentes também puxam os planetas. Nunca se vê nada cruzando o horizonte: um planeta caindo desacelera, avermelha e some na borda, exatamente como um observador distante veria. |

<details>
<summary>Os outros 17 efeitos: cores por modelo, a luz dourada na borda, quasares, supernovas, o rebote após compactar, arremessar estrelas e um easter egg</summary>

### Ele mostra o que o Claude está fazendo

| | |
|---|---|
| ⚙️ **Trabalhando ou parado** | O disco gira rápido enquanto o Claude está ocupado e vai à deriva, devagar, quando ele espera por você. |
| 🔥 **Quanto mais ele pensa, mais quente fica** | A partir de 30 segundos em um turno, o disco interno esquenta; depois de cinco minutos, brilha em branco-azulado. |
| ✨ **Uma luz dourada percorre a janela** | Enquanto o Claude trabalha, uma luz dourada percorre devagar a borda da janela inteira, uma volta a cada 12 segundos mais ou menos, e desacelera ao passar perto do buraco, como se fosse arrastada pela gravidade dele. Enquanto o Claude espera por você, ela para, e a moldura inteira respira junto com o anel de fótons. |
| 🎨 **Chamadas de ferramenta em cores** | Cada chamada de ferramenta manda um grumo de matéria em espiral desde a borda, colorido por tipo: shell azul, escrita de arquivos laranja, web verde, leitura cinza, o que vai para fora vermelho (git push, uma release, um deploy, uma mensagem enviada), delegação roxo. O anel de fótons pisca quando ele cai. |
| 🌈 **Cada modelo tem sua própria luz** | Quatro níveis, do mais baixo ao mais alto: Haiku azul frio, Sonnet verde jade, Opus branco dourado, Fable e acima (Mythos também) rosa violeta. Um modelo que ele não reconhece recebe a luz do Opus. Troque de modelo e o disco muda de cor lentamente. |
| ⚠️ **Erros disparam jatos** | Um turno que termina em erro lança dois jatos branco-azulados pelos polos. |
| 🗜️ **A compactação colapsa e rebate** | O buraco encolhe e engole o próprio disco em menos de um segundo, depois rebate num clarão: uma onda de choque ondula a luz das estrelas para fora e o disco volta a crescer de dentro para fora, mais brilhante do que antes. |
| 📈 **Ele cresce com a sessão** | Até 25% maior com 400 chamadas de ferramenta. Uma nova sessão começa pequena de novo. |
| 🌀 **Quanto mais ocupado, mais rápido ele gira** | Buracos negros de verdade giram, e este também. Enquanto o Claude trabalha, ele gira mais rápido: a sombra se achata em formato de D de um lado, como num buraco negro em rotação (de Kerr), a luz das estrelas é arrastada ao redor dele e a borda interna do disco se aproxima, deixando apenas finos filetes caindo pelo vão. |
| 💫 **Cada mensagem deixa um ponto quente** | Cada mensagem que você envia adiciona um ponto brilhante orbitando logo fora da borda interna do disco, como os clarões vistos ao redor de Sagitário A*. Ele se apaga em alguns minutos; até três ao mesmo tempo. |
| 🔆 **Potência máxima o transforma num quasar** | Cerca de oito chamadas de ferramenta em rápida sequência e o disco se incendeia, dois longos jatos dourados disparam e a vizinhança se ilumina por alguns segundos. |
| 🌟 **Marcos deixam uma supernova** | No 5º, 15º, 50º e 100º turno, uma estrela distante explode e deixa uma nebulosa que fica até o fim da sessão. Cada uma tem o dobro do tamanho da anterior. |

### Para brincar

| | |
|---|---|
| ⭐ **Jogue uma estrela** | Clique duplo: uma estrela cai, é rasgada em um fluxo brilhante a menos de três raios, se enrola e é engolida em um clarão de ruptura por maré. |
| ⏳ **Dilatação do tempo** | Passe o mouse sobre o disco e o tempo desacelera ali: ele gira mais devagar e avermelha ao redor do ponteiro. Um clique envia uma onda gravitacional. |
| 💥 **Easter egg** | Alimente-o com três planetas em quinze segundos. |

### Atmosfera

| | |
|---|---|
| ☄️ **Cometas** | A cada três minutos, mais ou menos, um cometa cruza a tela, com a trajetória curvada pelo buraco e a cauda apontando para longe dele. |
| 🌗 **Eclipse da companheira** | Uma estrela companheira dá uma volta a cada dois minutos. Atrás do buraco, ela se dobra em arcos, e em um anel completo quando alinhada. |

</details>

## Galeria: o que dispara o quê

Capturas da [demo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Os efeitos do ponteiro (a luz das estrelas curvando ao redor do cursor, o tempo desacelerando no disco, a onda gravitacional no clique) só aparecem em movimento.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Cada modelo tem sua própria luz" width="100%"><br><b>Cada modelo tem sua própria luz</b><br><sub>Do mais baixo ao mais alto: Haiku azul frio, Sonnet verde jade, Opus branco dourado, Fable+ rosa violeta</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="Esperando você" width="100%"><br><b>Esperando você</b><br><sub>Uma permissão ou pergunta aberta: o anel respira</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Compactação" width="100%"><br><b>Compactação</b><br><sub>O contexto é compactado: o disco é engolido e volta a crescer</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Contexto quase cheio" width="100%"><br><b>Contexto quase cheio</b><br><sub>Contexto em 85% do limite: vermelho e pulsando na hora</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Buraco adormecido" width="100%"><br><b>Buraco adormecido</b><br><sub>Uma hora após a última resposta (cache expirado): brasas imóveis</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Subagente concluído" width="100%"><br><b>Subagente concluído</b><br><sub>Ele cai em espiral e o halo brilha</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Cerca de 8 chamadas de ferramenta seguidas: jatos dourados</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Turnos 5, 15, 50, 100: cada nebulosa com o dobro da anterior</sub></td></tr>
</table>

<details>
<summary>Mais estados: Erro, Planetas, Estrela, Estrela de nêutrons</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Erro" width="100%"><br><b>Erro</b><br><sub>Um turno termina com erro: jatos dos polos</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planetas" width="100%"><br><b>Planetas</b><br><sub>Você: segure e solte ou arremesse</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Estrela" width="100%"><br><b>Estrela</b><br><sub>Você: clique duplo; as marés a despedaçam</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Estrela de nêutrons" width="100%"><br><b>Estrela de nêutrons</b><br><sub>O limite de 5 horas ou semanal foi esgotado</sub></td></tr>
</table>

</details>

## Como funciona

Nada no app é modificado. É tudo a API de plugins padrão do Claude Code: um tema com um shader de GPU em oito passadas, uma linha de status e hooks.

```
hooks/register.tsx          theme, sound, status line, right-click menu; events → eight numbers for the shader
hooks/ambience.js           the five ambience scenes, the dormant one and the wake chord, as numbers the app synthesizes
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × limit used up + 8 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, eight passes; only pass 3 touches every pixel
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
  pass 8  shapes (edge)       the gold edge light: four thin strips along the window's sides
  passes 4–8 draw only small squares or thin strips around what they show, which is why it runs on any GPU
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **Os corpos voam com gravidade real.** Posições e velocidades ficam no buffer e são integradas a cada quadro: dois subpassos de Euler semi-implícito, uma atração 1/r² suavizada do buraco principal e de cada buraco de subagente, e um pouco de arrasto para que órbitas lentas decaiam em espiral.
- **Oito números é o limite** que um shader pode receber do seu mod, então vários sinais são empacotados em um só e desempacotados na GPU.
- **A lente gravitacional** é uma deflexão analítica de massa pontual, não uma integração de geodésicas. A estrela companheira é desenhada na coordenada distorcida pela lente, então seus arcos e o anel de Einstein saem da mesma fórmula de graça.
- **A rotação do disco** é kepleriana, com duas camadas de textura em transição suave, para que nunca se enrole em anéis finos, mesmo depois de horas.
- **Som é número, não arquivo.** As ambiências, os motivos e o acorde de despertar são declarados no tema, então o app os sintetiza e o próprio menu de alto-falante os controla. O único arquivo de áudio é um extra opcional (merge chirp).

## Desempenho

`claude plugin validate`: **roda em qualquer GPU a 30 fps**. Com Reduzir Movimento ativado, no celular ou em uma GPU lenta demais, o app mostra a imagem estática correspondente.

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
- Feche e reabra o app depois de instalar e depois digite `/blackhole` para aplicar o tema novamente.
- Sem som? Clique no alto-falante na barra de título; o tema fica mudo até você ligar por lá.

</details>

**Privacidade**: tudo roda no seu computador e o plugin não faz nenhuma requisição de rede. Ele só vê sinais de eventos (nomes e contagens de ferramentas, o modelo, tamanho e limites do contexto), nunca seus prompts, seus arquivos ou as respostas do Claude.

**Aviso**: um plugin pessoal e não oficial. Ele não é feito, endossado ou mantido pela Anthropic.

## Configurações

Definidas na instalação e alteráveis a qualquer momento em `/config`:

| Configuração | Padrão | O que faz |
|---|---|---|
| Context limit | 400.000 | Tamanho de contexto considerado cheio (tamanho do halo; vermelho e pulsando a partir de 85%) |
| Comets | ligado | Um cometa a cada três minutos, mais ou menos |
| Companion eclipse | ligado | A estrela companheira e seus arcos distorcidos pela lente gravitacional |
| Planet trails | ligado | Rastros fracos atrás dos planetas em voo |
| Frosted glass | ligado | Um leve vidro fosco entre o buraco e a conversa; desligue para um céu nítido |
| Status line | ligado | A linha abaixo da caixa de prompt |
| Merge chirp | desligado | Um som curto e ascendente quando o buraco de um subagente se funde. Toca pelo alto-falante do sistema, fora do menu de alto-falante do app |
| Ambience | quiet | O que toca ao fundo enquanto você trabalha: quiet, deep space, focus, 432 resonance ou 528 bright (veja [Ouça](#ouça)). Uma escolha no menu de clique direito prevalece sobre esta |
| Done sound | classic | O motivo de órgão quando o Claude termina: classic (A E A E) ou falling (E B A). Também no menu de clique direito |
| Wake chord | ligado | Um acorde de órgão quando você reacende o buraco adormecido. Toca pelo menu de alto-falante do app, então você só ouve quando o som está ligado lá |

## Roteiro

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> A humanidade nasceu na Terra. Nunca esteve destinada a morrer aqui<br>
> <sub><i>Interstellar</i> (2014)</sub>

Tudo o que já existe mantém a nota máxima, "roda em qualquer GPU". As ideias mais pesadas ficarão atrás de uma configuração de **alta qualidade** para GPUs rápidas, desligada por padrão, para que ninguém pague por elas com o notebook.

**Renderização mais pesada (opcional, GPUs rápidas)**

- [ ] Ray tracing de verdade: integrar os caminhos da luz pela [métrica de Kerr](https://en.wikipedia.org/wiki/Kerr_metric) de um buraco que gira, em vez da lente analítica, como fez o [renderizador DNGR de Interstellar](https://arxiv.org/abs/1502.03808)
- [ ] Anéis de fótons de ordem superior (a segunda e a terceira imagem do disco, cada vez mais finas)
- [ ] Cor relativística completa: o desvio para o vermelho gravitacional e o [beaming Doppler](https://en.wikipedia.org/wiki/Relativistic_beaming) como um deslocamento do espectro, não uma tonalidade
- [ ] Um disco turbulento, de maior resolução e com bloom
- [ ] Ângulos de câmera que derivam devagar, de frente até de lado

**Mais fenômenos cósmicos**

- [ ] Planetas que colidem entre si: eles se fundem ou se estilhaçam em um anel de detritos
- [ ] Caos de [três corpos](https://en.wikipedia.org/wiki/Three-body_problem): planetas e buracos de subagentes que se puxam até um ser arremessado para fora
- [ ] Espiral de aproximação de um [buraco negro binário](https://en.wikipedia.org/wiki/Binary_black_hole): dois subagentes que terminam juntos giram cada vez mais rápido um em torno do outro e se fundem com um chirp mais alto
- [ ] [Quilonova](https://en.wikipedia.org/wiki/Kilonova): a estrela de nêutrons sem combustível engole um buraco de subagente
- [ ] [Ergosfera](https://en.wikipedia.org/wiki/Ergosphere) e [processo de Penrose](https://en.wikipedia.org/wiki/Penrose_process): um planeta roça o buraco que gira e sai mais rápido do que chegou
- [ ] Erupções de [magnetar](https://en.wikipedia.org/wiki/Magnetar) na estrela de nêutrons
- [ ] [Microlente](https://en.wikipedia.org/wiki/Gravitational_microlensing): estrelas ao fundo ficam mais brilhantes ao passar por trás do buraco
- [ ] Jatos em precessão com o giro
- [ ] [Radiação Hawking](https://en.wikipedia.org/wiki/Hawking_radiation) como um leve cintilar no horizonte (na realidade é fraca demais, e essa é a graça)
- [ ] Um easter egg de [buraco de minhoca](https://en.wikipedia.org/wiki/Wormhole)

**Configurações**

- [ ] Escolher o limite de contexto por modelo

Ideias e pull requests são bem-vindos em [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues). Ou só passe para dar um oi no [livro de visitas](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1).

## Créditos e licença

- **Autor**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Código**: MIT, © 2026 Bruce Po Shu King. Veja [LICENSE](../../LICENSE).
- **Ideia original**: [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon), de Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT: um buraco negro atrás do app desktop do Claude e um medidor de contexto ao redor da sua sombra. Todo o resto deste repositório é original.
- **Física**: a curvatura da luz ao redor de um buraco negro de [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric) (Karl Schwarzschild, 1916), o giro de um buraco negro de [Kerr](https://en.wikipedia.org/wiki/Kerr_metric) (Roy Kerr, 1963), os pontos quentes observados ao redor de [Sagitário A*](https://en.wikipedia.org/wiki/Sagittarius_A*) e os [eventos de ruptura por maré](https://en.wikipedia.org/wiki/Tidal_disruption_event). A lente é uma aproximação analítica, não um ray tracing completo de geodésicas. Referências visuais: representações científicas públicas de discos de acreção finos, como a [visualização de buracos negros da NASA](https://svs.gsfc.nasa.gov/13326).
- **Inspiração**: o filme [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014), dirigido por [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), com [trilha sonora](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) de [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) e o físico [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) como consultor científico. O buraco negro do filme, Gargantua, fez uma geração inteira imaginar um. Nenhuma imagem, filmagem, música ou outro material do filme é usado aqui, e este projeto não tem relação alguma com o filme nem com seus criadores.
- **Fonte**: a marca d’água, a prévia social e o título do painel da demo são compostos em [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), uma fonte de código aberto encomendada pela [Agência Espacial de Taiwan](https://www.tasa.org.tw/en-US) e desenhada pela [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), sob a SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: auxiliar de cores do kit de criação de plugins do Claude Code.
- **Feito com** Claude (Anthropic) e Gemini (Google). O Gemini escreveu partes dos efeitos de giro, arrasto de referenciais e compactação e revisou o shader.

## Links

- **Este projeto**: [repositório](https://github.com/MrBruceKing/claude-black-hole-theme) · [demo web ao vivo](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [releases](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [livro de visitas](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **Inspiração**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [plugins](https://code.claude.com/docs/en/plugins) · [marketplaces de plugins](https://code.claude.com/docs/en/plugin-marketplaces) · [descobrir e instalar plugins](https://code.claude.com/docs/en/discover-plugins)
- **A ciência**: [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA: buracos negros](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **O filme**: [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
