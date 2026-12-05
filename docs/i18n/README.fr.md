<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>N’entre pas sans violence dans cette bonne nuit<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Un plugin Claude Code qui place un trou noir vivant, inspiré d'Interstellar, derrière l'application de bureau Claude. Il lit ce que fait Claude (au travail, en attente de vous, quel modèle, combien il reste de votre limite) et le transforme en gravité et en lumière. Les sous-agents l'orbitent, les erreurs projettent des jets, et vous pouvez lui lancer des planètes et des étoiles.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#performances)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | **Français** | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Essayez-le dans votre navigateur" width="520"></a>

La même scène dans une page web, avec des boutons pour simuler le travail de Claude.

[![Claude au travail devant le trou noir : les appels d’outils tombent dans le disque, les sous-agents en orbite](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

Si Gargantua, dans *Interstellar*, ne vous a jamais vraiment quitté, ce thème est pour vous. Posez le pointeur sur le disque et le temps ralentit, un peu comme sur la planète de Miller.

> Une version étendue et plus complète de [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon). La même idée, un trou noir devant lequel on travaille, mais développée : davantage de vraie physique (l'ombre en D d'un trou en rotation, l'entraînement de l'espace-temps, l'anneau de photons, la rupture par effet de marée, les points chauds, les jets, le décalage gravitationnel vers le rouge à l'horizon), et chaque effet suit ce que Claude fait réellement. Aucun bouton à apprendre : tout se passe dans l'arrière-plan, la ligne d'état, le menu haut-parleur de l'application et un menu clic droit pour le son.

## La ligne d’état

Sous la zone de saisie, quatre indicateurs d’un coup d’œil : quelle machine, ce qu’il reste de la limite de 5 heures, la taille du contexte, et le chrono du tour qui devient le compte à rebours du cache une fois que Claude a répondu, avec une notification à 5 minutes de la fin.

![La ligne d’état sous la zone de saisie, chaque champ annoté](../../docs/status-line.jpg)

## Écoutez

Activez le son depuis le **menu haut-parleur de la barre de titre de l'application** (volume Faible / Moyen / Fort, avec un interrupteur séparé pour l'ambiance). Faites ensuite un clic droit sur n'importe quel message, ou ouvrez `/config`, pour choisir une ambiance et un son de fin :

| Ambience | Ce que vous entendez |
|---|---|
| **Deep Space** (espace profond, par défaut) | Un bourdon grave en A doublé d'une couche une octave plus haut (pour rester audible sur les haut-parleurs d'ordinateur portable), une couche qui s'éclaircit et s'assombrit lentement, un peu de bruit brun et un doux carillon aigu toutes les 25 secondes environ, panoramiqué à gauche ou à droite. |
| **Focus** (concentration) | Du bruit brun dans les deux canaux avec des filtres balayant en sens opposés, sur un léger A grave. Pure texture : pas de mélodie, pas de carillons. |
| **432 Hz Resonance** (résonance à 432 Hz) | Un bourdon continu accordé sur A = 432 qui enfle toutes les 10 secondes environ, un léger miroitement stéréo et des bols chantants, frappés ou frottés, à des moments aléatoires indépendants. Trois variantes proches alternent toutes les 3 à 5 minutes. |
| **528 Hz Bright** (brillance à 528 Hz) | Le même dispositif centré sur 528 Hz (trois variantes en rotation, bols aléatoires), plus léger et plus lumineux, avec une ondulation plus douce et plus lente (toutes les 12 secondes environ). |

| Done sound | |
|---|---|
| **Classic** (classique, par défaut) | A E A E, un lent appel-réponse d'orgue |
| **Falling** (descendant) | E B A, qui redescend se poser sur le A |

**Autres signaux et mise en veille :** une question ou une demande d'autorisation monte et reste suspendue (B E) ; une compaction descend de deux octaves sur une houle profonde. Après une heure d'absence, le son passe en veille avec le trou (deux tons graves qui oscillent lentement, un carillon de temps en temps) et revient dès que vous envoyez un message.

https://github.com/user-attachments/assets/9beb5679-7387-470b-8051-d22b0a2f3879

Essayez les quatre ambiances et les deux sons de fin dans la [démo web](https://mrbruceking.github.io/claude-black-hole-theme/web/) : activez 🔊 et les choix apparaissent.

<details>
<summary>Comment le son a été conçu</summary>

- **Fait pour se faire oublier.** Pas de rythme, rien de brusque, des carillons rares et doux. Le critère était de savoir si on le remarque davantage quand il s'arrête que pendant qu'il joue.
- **Une seule palette, des couches indépendantes.** Les ambiances sont construites autour des mêmes quelques notes que les signaux (A B C D E, avec E qui revient le plus souvent), de sorte qu'un signal s'intègre dans l'ambiance au lieu de s'y superposer. Dans Deep Space, les carillons se situent une octave ou plus au-dessus du motif de fin, pour qu'on ne les confonde jamais avec la fin d'une réponse de Claude. Dans 432 et 528, les bols chantants ignorent l'ondulation du bourdon, comme un second musicien dans la pièce.
- **Rien n'est enregistré.** Chaque couche tient en une poignée de nombres (forme d'onde, notes, volume, filtre, trémolo, panoramique) que l'application synthétise en temps réel. Le plugin ne contient aucun fichier audio d'ambiance, et c'est le menu haut-parleur de l'application qui gère le volume et la coupure du son.
- **Réglé à l'oreille.** Une cinquantaine de courts essais, écoutés puis élagués un à un, jusqu'à ce que rien n'y réclame l'attention.
- **Un simple choix d'accordage.** 432 Hz et 528 Hz sont d'autres diapasons de référence, l'un plus chaleureux, l'autre plus lumineux. Choisissez celui qui vous plaît le plus.

</details>

## Points forts

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Avant, on levait les yeux vers le ciel en se demandant quelle était notre place parmi les étoiles<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Il vous appelle quand il a besoin de vous** | Tant qu'une demande d'autorisation ou une question attend votre réponse, le disque s'assombrit, une douce lueur ambrée pulse autour de l'anneau de photons et un second anneau plus discret s'illumine juste à l'extérieur. De retour à votre bureau, vous le voyez d'un coup d'œil. |
| 🧠 **Jauge de contexte sans chiffre** | Le halo grandit à mesure que le contexte se remplit. À partir de 85 %, il vire au rouge ; à partir de 90 %, il pulse lentement, une invitation à compacter. |
| ⛽ **Votre limite de 5 heures est son carburant** | Plus vous consommez de limite, plus le disque s'amincit et pâlit. Presque à sec, il ne reste que les traînées les plus brillantes. Quand la limite de 5 heures ou la limite hebdomadaire est épuisée, le trou s'effondre en étoile à neutrons balayée par des faisceaux de pulsar jusqu'à la réinitialisation. |
| 🕳️ **Les sous-agents orbitent en petits trous noirs** | Chaque sous-agent en cours (jusqu'à trois) tourne autour du grand trou avec son propre anneau de photons et sa lentille. À la fin, il y tombe en spirale en deux secondes, l'anneau flambe, le halo s'embrase et une onde gravitationnelle se propage. |
| 💤 **Un cache froid l'endort** | Une heure après la dernière réponse de Claude, le cache du prompt a expiré : le disque se consume en un anneau de braises lent et terne, l'anneau de photons respire à peine et le son s'éteint avec lui. Envoyez un message et il se rallume d'un éclair. |
| 🪐 **Lancer des planètes** | Maintenez le clic sur l'arrière-plan vide : une planète apparaît sous votre curseur. Relâchez doucement et la vraie gravité lui fait faire quelques tours dans une spirale de plus en plus serrée, étirée et rougie par les marées. **Lancez-la vite et elle repart en fronde gravitationnelle.** Jusqu'à trois à la fois, chacune laissant une traînée discrète ; elles s'attirent entre elles, et les trous des sous-agents les attirent aussi. On ne voit jamais rien franchir l'horizon : une planète qui tombe ralentit, rougit et s'efface au bord, comme le verrait un observateur lointain. |

<details>
<summary>Les 16 autres effets</summary>

### Il vous montre ce que fait Claude

| | |
|---|---|
| ⚙️ **Au travail ou au repos** | Le disque tourne vite quand Claude est occupé et ralentit jusqu'à dériver quand il vous attend. |
| 🔥 **Plus il réfléchit, plus il brûle** | Après 30 secondes dans un tour, le disque intérieur chauffe ; après cinq minutes, il rougeoie en blanc bleuté. |
| 🎨 **Appels d'outils en couleur** | Chaque appel d'outil envoie un amas de matière qui spirale depuis le bord, coloré selon son type : shell en bleu, écriture de fichiers en orange, web en vert, lecture en gris, ce qui part vers l'extérieur en rouge (git push, une release, un déploiement, un message envoyé), délégation en violet. L'anneau de photons s'illumine à sa chute. |
| 🌈 **Chaque modèle a sa lumière** | Quatre niveaux, du plus bas au plus haut : Haiku bleu froid, Sonnet vert jade, Opus blanc doré, Fable et au-delà (Mythos aussi) rose violacé. Un modèle qu’il ne reconnaît pas reçoit la lumière d’Opus. Changez de modèle et le disque change lentement de couleur. |
| ⚠️ **Les erreurs projettent des jets** | Un tour qui se termine en erreur lance deux jets blanc bleuté depuis les pôles. |
| 🗜️ **La compaction s'effondre puis rebondit** | Le trou rétrécit et avale son propre disque en moins d'une seconde, puis rebondit dans un éclair : une onde de choc fait onduler la lumière des étoiles vers l'extérieur et le disque repousse depuis l'intérieur, plus lumineux qu'avant. |
| 📈 **Il grandit avec la session** | Jusqu'à 25 % plus grand à 400 appels d'outils. Une nouvelle session repart petite. |
| 🌀 **Plus il est occupé, plus il tourne vite** | Les vrais trous noirs tournent sur eux-mêmes, et celui-ci aussi. Quand Claude travaille, il accélère : son ombre s'aplatit en forme de D d'un côté, comme celle d'un trou noir en rotation (de Kerr), la lumière des étoiles est entraînée autour de lui et le bord intérieur du disque se rapproche, ne laissant que de fins filets tomber dans l'interstice. |
| 💫 **Chaque message laisse un point chaud** | Chaque message que vous envoyez ajoute un point lumineux en orbite juste au-delà du bord intérieur du disque, comme les éruptions observées autour de Sagittarius A*. Il s'estompe en quelques minutes ; jusqu'à trois à la fois. |
| 🔆 **À pleine puissance, il devient un quasar** | Environ huit appels d'outils coup sur coup et le disque s'embrase, deux longs jets dorés jaillissent et tout l'environnement s'illumine pendant quelques secondes. |
| 🌟 **Les paliers laissent une supernova** | Aux 5e, 15e, 50e et 100e tours, une étoile lointaine explose et laisse une nébuleuse qui reste visible jusqu’à la fin de la session. Chacune est plus grande que la précédente. |

### De quoi jouer

| | |
|---|---|
| ⭐ **Lancer une étoile** | Double-clic : une étoile tombe, est déchirée en un flot lumineux à moins de trois rayons, s'enroule et est avalée dans un éclat de rupture par effet de marée. |
| ⏳ **Dilatation du temps** | Survolez le disque et le temps y ralentit : il tourne plus lentement et rougit autour de votre pointeur. Un clic envoie une onde gravitationnelle. |
| 💥 **Œuf de Pâques** | Donnez-lui trois planètes en quinze secondes. |

### Ambiance

| | |
|---|---|
| ☄️ **Comètes** | Environ toutes les demi-minutes, une comète traverse l'écran, sa trajectoire courbée par le trou, sa queue pointant à l'opposé. |
| 🌗 **Éclipse de la compagne** | Une étoile compagne fait le tour toutes les deux minutes. Derrière le trou, elle est étirée en arcs, et en anneau complet à l'alignement. |

</details>

## Galerie : qu’est-ce qui déclenche quoi

Captures de la [démo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Les effets du pointeur (la lumière des étoiles courbée autour du curseur, le temps qui ralentit sur le disque, l’onde gravitationnelle au clic) ne se voient qu’en mouvement.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Chaque modèle a sa propre lumière" width="100%"><br><b>Chaque modèle a sa propre lumière</b><br><sub>Du plus bas au plus haut : Haiku bleu froid, Sonnet vert jade, Opus blanc doré, Fable+ rose violet</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="En attente de vous" width="100%"><br><b>En attente de vous</b><br><sub>Une autorisation ou une question ouverte : l’anneau respire</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Compactage" width="100%"><br><b>Compactage</b><br><sub>Le contexte est compacté : le disque est avalé puis repousse</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Contexte presque plein" width="100%"><br><b>Contexte presque plein</b><br><sub>Rouge dès 85 % de la limite, pulse dès 90 %</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Trou en veille" width="100%"><br><b>Trou en veille</b><br><sub>Une heure après la dernière réponse (cache expiré) : braises</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Sous-agent terminé" width="100%"><br><b>Sous-agent terminé</b><br><sub>Il plonge en spirale, le halo s’embrase</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Environ 8 appels d'outils d'affilée : jets dorés</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Tours 5, 15, 50, 100 : chaque nébuleuse plus grande que la précédente</sub></td></tr>
</table>

<details>
<summary>Autres états : Appel d’outil, Carburant bas, Tour long, disque chaud, Croissance, Erreur, Planètes, Étoile, Comète, Étoile à neutrons</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="Appel d’outil" width="100%"><br><b>Appel d’outil</b><br><sub>Chaque appel ; l’amas prend la couleur du type (vert = web)</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="Carburant bas" width="100%"><br><b>Carburant bas</b><br><sub>Peu de la limite de 5 h restante : disque fin et terne</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="Tour long, disque chaud" width="100%"><br><b>Tour long, disque chaud</b><br><sub>Un tour de plus de 30 s ; blanc bleuté après 5 min</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="Croissance" width="100%"><br><b>Croissance</b><br><sub>Les appels ajoutent de la masse : +25 % à 400</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Erreur" width="100%"><br><b>Erreur</b><br><sub>Un tour se termine en erreur : jets aux pôles</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planètes" width="100%"><br><b>Planètes</b><br><sub>Vous : maintenez puis relâchez ou lancez</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Étoile" width="100%"><br><b>Étoile</b><br><sub>Vous : double-clic ; les marées la déchirent</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="Comète" width="100%"><br><b>Comète</b><br><sub>Toutes les trente secondes environ, déviée par le trou</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Étoile à neutrons" width="100%"><br><b>Étoile à neutrons</b><br><sub>La limite de 5 heures ou la limite hebdomadaire est épuisée</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## Fonctionnement

Rien n’est modifié dans l’application. Tout passe par l’API de plugins standard de Claude Code : un thème avec un shader GPU en sept passes, une ligne d’état et des hooks.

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

- **Les corps volent selon une vraie gravité.** Positions et vitesses vivent dans le tampon et sont intégrées à chaque image : deux sous-pas d'Euler semi-implicite, une attraction en 1/r² adoucie du trou principal et de chaque trou de sous-agent, et un léger frottement pour que les orbites lentes décroissent en spirale.
- **Huit nombres, c'est la limite** qu'un shader peut recevoir de son mod : plusieurs signaux sont donc empaquetés en un seul puis dépaquetés sur le GPU.
- **La lentille** est une déflexion analytique de masse ponctuelle, pas une intégration de géodésiques. L'étoile compagne est dessinée à la coordonnée lentillée, si bien que ses arcs et l'anneau d'Einstein sortent gratuitement de la même formule.
- **La rotation du disque** est képlérienne, avec deux couches de texture en fondu enchaîné : il ne s'enroule jamais en anneaux fins, même après des heures.
- **Le son, ce sont des nombres, pas des fichiers.** L'ambiance et les motifs sont déclarés dans le thème : l'application les synthétise et son propre menu haut-parleur les commande. Les deux seuls fichiers audio sont des suppléments optionnels (merge chirp, wake chord).

## Performances

`claude plugin validate` : **fonctionne sur n'importe quel GPU à 30 i/s**. Avec Réduire les animations activé, sur mobile, ou sur un GPU trop lent, l'application affiche à la place l'image fixe correspondante.

## Comparaison avec l'original

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| Trajets de la lumière | Lancer de rayons dans l'espace-temps de Schwarzschild | Lentille analytique |
| Vues | Cinq vues de caméra en alternance | Une vue composée, plus une éclipse de la compagne |
| Mode clair | Négatif photographique | Sombre uniquement, par choix |
| Pointeur | Dilatation du temps ; le clic alimente un flux | Dilatation du temps ; le clic envoie une onde ; **lancez planètes et étoiles** |
| Claude au travail | Flux de matière, éclairs de l'anneau | **Vitesse du disque, chaleur du tour, amas d'outils colorés** |
| En attente de vous | Rien | **Anneau de photons qui respire** |
| Modèle / limites | Rien | **Couleur du disque selon le modèle ; le disque s'amincit à mesure que la limite de 5 heures s'épuise** |
| Sous-agents | Rien | **Petits trous noirs en orbite, qui fusionnent à la fin** |
| Erreurs / compaction | Rien | **Jets polaires / disque avalé puis régénéré** |
| Cache froid | Scène décalée vers le rouge | **Passe en veille : le disque se consume en braises** |
| Limite épuisée | Rien | **S'effondre en étoile à neutrons** |
| Son | Rien | **Quatre scènes d'ambiance et motifs d'orgue via le menu haut-parleur de l'application** |
| Ligne d'état | Rien | **Ordinateur · limite 5h · contexte · compte à rebours du cache** |

L'original suit chaque rayon lumineux exactement dans l'espace-temps de Schwarzschild et propose cinq vues de caméra ; pour cela, prenez l'original. Celui-ci garde une seule vue composée et va en largeur : plus de phénomènes physiques, et une scène qui change avec chaque état de votre session.

## Installation

> <i>“We’ll find a way… We always have.”</i><br>
> On trouvera un moyen. On l’a toujours fait<br>
> <sub><i>Interstellar</i> (2014)</sub>

Prérequis : Claude Code 2.1.287 ou plus récent, et un GPU capable d'exécuter des shaders de thème. Le fond s'affiche dans l'onglet Code de l'application de bureau ; l'installation peut se faire depuis l'application ou depuis le terminal.

**Application de bureau** : cliquez sur **+** à côté de la zone de saisie → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. Quittez puis rouvrez l'application.

**Terminal** :

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

Le thème s'applique tout seul au début de chaque session ; `/blackhole` le réapplique. Pour le son, cliquez sur le haut-parleur dans la barre de titre.

C’est un plugin Claude Code ordinaire, qui ne modifie pas l’application. Choisissez un autre thème pour le désactiver, ou supprimez-le avec `claude plugin uninstall black-hole-theme@black-hole-theme`.

<details>
<summary>Installé, mais aucun trou noir à l'écran ?</summary>

- Vérifiez la version : `claude --version` doit être 2.1.287 ou ultérieure.
- L'arrière-plan s'affiche dans l'onglet **Code** de l'application de bureau, pas dans l'onglet de chat ni dans le terminal.
- Si **Réduire les animations** est activé dans les réglages système, ou si votre GPU ne suit pas, l'application affiche une image fixe à la place.
- Quittez puis rouvrez l'application après l'installation, puis tapez `/blackhole` pour réappliquer le thème.
- Pas de son ? Cliquez sur le haut-parleur dans la barre de titre ; le thème reste muet tant que vous ne l'y activez pas.

</details>

**Confidentialité** : tout s'exécute sur votre ordinateur et le plugin n'effectue aucune requête réseau. Il ne voit que des signaux d'événements (noms et nombres d'outils, modèle, taille et limites du contexte), jamais vos prompts, vos fichiers ni les réponses de Claude.

**Avertissement** : plugin personnel et non officiel. Il n'est ni créé, ni approuvé, ni pris en charge par Anthropic.

## Réglages

Demandés à l'installation, modifiables à tout moment dans `/config` :

| Réglage | Par défaut | Effet |
|---|---|---|
| Limite de contexte | 400,000 | Taille de contexte considérée comme pleine (taille du halo, rouge à partir de 85 %) |
| Comètes | activé | Une comète environ toutes les demi-minutes |
| Éclipse de la compagne | activé | L'étoile compagne et ses arcs lentillés |
| Traînées de planètes | activé | Traînées discrètes derrière les planètes en vol |
| Verre dépoli | activé | Un léger voile dépoli entre le trou et la conversation ; désactivez-le pour un ciel net |
| Ligne d'état | activé | La ligne sous la zone de saisie |
| Merge chirp | désactivé | Un bref son ascendant lorsqu'un trou de sous-agent fusionne. Joué par le haut-parleur du système, en dehors du menu haut-parleur de l'application |
| Ambience | deep space | Ce qui joue en arrière-plan pendant votre travail : deep space, focus, 432 resonance ou 528 bright (voir [Écoutez](#écoutez)). Un choix dans le menu du clic droit prime sur ce réglage |
| Done sound | classic | Le motif d'orgue quand Claude a terminé : classic (A E A E) ou falling (E B A). Aussi dans le menu du clic droit |
| Wake chord | désactivé | Un accord d'orgue lorsque vous rallumez le trou en veille. Joué par le haut-parleur du système, en dehors du menu haut-parleur de l'application |

## Feuille de route

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> L’humanité est née sur Terre. Elle n’a jamais été destinée à y mourir<br>
> <sub><i>Interstellar</i> (2014)</sub>

Tout ce qui existe déjà garde la meilleure note, « tourne sur n'importe quel GPU ». Les idées plus lourdes iront derrière un réglage **haute qualité** pour les GPU rapides, désactivé par défaut, pour que personne ne paie leur coût avec son portable.

**Rendu plus lourd (optionnel, GPU rapides)**

- [ ] Vrai lancer de rayons : intégrer les trajets de la lumière dans la [métrique de Kerr](https://en.wikipedia.org/wiki/Kerr_metric) d'un trou noir en rotation au lieu de la lentille analytique, comme l'a fait le [moteur de rendu DNGR d'Interstellar](https://arxiv.org/abs/1502.03808)
- [ ] Anneaux de photons d'ordre supérieur (la deuxième et la troisième image du disque, chacune plus fine)
- [ ] Couleur relativiste complète : le décalage vers le rouge gravitationnel et l'[effet de faisceau Doppler](https://en.wikipedia.org/wiki/Relativistic_beaming) comme un décalage du spectre, pas une simple teinte
- [ ] Un disque turbulent, de plus haute résolution, avec bloom
- [ ] Des angles de caméra qui dérivent lentement, de face à de profil

**Plus de phénomènes cosmiques**

- [ ] Des planètes qui se percutent : elles fusionnent ou se brisent en un anneau de débris
- [ ] Chaos à [trois corps](https://en.wikipedia.org/wiki/Three-body_problem) : planètes et trous de sous-agents qui s'attirent jusqu'à ce que l'un soit éjecté
- [ ] Spirale d'un [trou noir binaire](https://en.wikipedia.org/wiki/Binary_black_hole) : deux sous-agents qui finissent ensemble tournent de plus en plus vite l'un autour de l'autre, puis fusionnent avec un chirp plus fort
- [ ] [Kilonova](https://en.wikipedia.org/wiki/Kilonova) : l'étoile à neutrons à court de carburant avale un trou de sous-agent
- [ ] [Ergosphère](https://en.wikipedia.org/wiki/Ergosphere) et [processus de Penrose](https://en.wikipedia.org/wiki/Penrose_process) : une planète frôle le trou en rotation et repart plus vite qu'elle n'est venue
- [ ] Éruptions de [magnétar](https://en.wikipedia.org/wiki/Magnetar) sur l'étoile à neutrons
- [ ] [Microlentille](https://en.wikipedia.org/wiki/Gravitational_microlensing) : les étoiles d'arrière-plan s'éclaircissent en passant derrière le trou
- [ ] Des jets qui précessent avec la rotation
- [ ] [Rayonnement de Hawking](https://en.wikipedia.org/wiki/Hawking_radiation) comme un faible miroitement à l'horizon (bien trop faible dans la réalité, c'est la blague)
- [ ] Un easter egg de [trou de ver](https://en.wikipedia.org/wiki/Wormhole)

**Réglages**

- [ ] Choisir la limite de contexte par modèle

Les idées et les pull requests sont les bienvenues dans les [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues).

## Crédits et licence

- **Auteur** : Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Code** : MIT, © 2026 Bruce Po Shu King. Voir [LICENSE](../../LICENSE).
- **Idée originale** : [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) d'Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT : un trou noir derrière l'application de bureau Claude, et une jauge de contexte autour de son ombre. Tout le reste de ce dépôt est original.
- **Physique** : la courbure de la lumière autour d'un trou noir de [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric) (Karl Schwarzschild, 1916), la rotation d'un trou noir de [Kerr](https://en.wikipedia.org/wiki/Kerr_metric) (Roy Kerr, 1963), les points chauds observés autour de [Sagittarius A*](https://en.wikipedia.org/wiki/Sagittarius_A*) et les [événements de disruption par effet de marée](https://en.wikipedia.org/wiki/Tidal_disruption_event). La lentille est une approximation analytique, pas un lancer de rayons complet sur les géodésiques. Références visuelles : rendus scientifiques publics de disques d'accrétion minces, comme la [visualisation de trous noirs de la NASA](https://svs.gsfc.nasa.gov/13326).
- **Inspiration** : le film [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014), réalisé par [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), avec une [bande originale](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) de [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) et le physicien [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) comme conseiller scientifique. Son trou noir, Gargantua, a fait imaginer cet objet à toute une génération. Aucune image, séquence, musique ni autre matériau du film n'est utilisé ici, et ce projet n'a aucun lien avec le film ni avec ses auteurs.
- **Police** : le filigrane, l'aperçu social et le titre du panneau de la démo sont composés en [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), une police open source commandée par l'[Agence spatiale de Taïwan](https://www.tasa.org.tw/en-US) et dessinée par [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), sous licence SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`** : utilitaire de couleurs issu du kit de création de plugins de Claude Code.
- **Réalisé avec** Claude (Anthropic) et Gemini (Google). Gemini a rédigé une partie des effets de rotation, d'entraînement des référentiels et de compactage, et a relu le shader.

## Liens

- **Ce projet** : [dépôt](https://github.com/MrBruceKing/claude-black-hole-theme) · [démo web en ligne](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [versions](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [livre d'or](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **L'original** : [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code** : [plugins](https://code.claude.com/docs/en/plugins) · [places de marché de plugins](https://code.claude.com/docs/en/plugin-marketplaces) · [découvrir et installer des plugins](https://code.claude.com/docs/en/discover-plugins)
- **La science** : [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA : trous noirs](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **Le film** : [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
