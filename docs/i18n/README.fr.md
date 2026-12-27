<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>N’entre pas sans violence dans cette bonne nuit<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Un plugin Claude Code qui place un trou noir vivant, inspiré d'Interstellar, derrière l'application de bureau Claude.**

Il lit ce que fait Claude (au travail, en attente de vous, quel modèle, combien il reste de votre limite) et le transforme en gravité et en lumière. Les sous-agents orbitent autour de lui, les erreurs projettent des jets, et vous pouvez lui lancer des planètes et des étoiles.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.6.3-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#contreparties-et-limites)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)
[![validates](https://raw.githubusercontent.com/karanb192/awesome-claude-code-mods/main/badges/MrBruceKing--claude-black-hole-theme--black-hole-theme-validates.svg)](https://mods.aidojo.si/mods/MrBruceKing--claude-black-hole-theme--black-hole-theme/)
[![reach](https://raw.githubusercontent.com/karanb192/awesome-claude-code-mods/main/badges/MrBruceKing--claude-black-hole-theme--black-hole-theme-reach.svg)](https://mods.aidojo.si/mods/MrBruceKing--claude-black-hole-theme--black-hole-theme/)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | **Français** | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ Essayez-le dans votre navigateur" width="520"></a>

La même scène dans une page web, avec des boutons pour simuler le travail de Claude.

[![Claude au travail devant le trou noir : les appels d’outils tombent dans le disque, les sous-agents en orbite](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

> **Nouveau en 1.6 : une grande refonte visuelle.** Il ressemble désormais à un vrai trou noir, plus à une étoile sombre. La partie éloignée du disque est courbée par-dessus l’ombre comme un chapeau qui l’épouse, le dessous du disque luit faiblement en bas, l’anneau de photons n’est plus qu’un trait fin, et le côté du disque qui vient vers vous est nettement plus lumineux que celui qui s’éloigne. Tous les effets restent, et il tourne toujours sur n’importe quel GPU. [Ce qui a changé](../../CHANGELOG.md)

![Avant et après : 1.5 à gauche, 1.6 à droite](../compare-1.5-1.6.jpg)

Si Gargantua, dans *Interstellar*, ne vous a jamais vraiment quitté, ce thème est pour vous. Posez le pointeur sur le disque et le temps ralentit, un peu comme sur la planète de Miller.

> Un trou noir devant lequel on travaille, avec davantage de vraie physique (l'ombre en D d'un trou en rotation, l'entraînement de l'espace-temps, l'anneau de photons, la rupture par effet de marée, les points chauds, les jets, le décalage gravitationnel vers le rouge à l'horizon), et chaque effet suit ce que Claude fait réellement. Aucun bouton à apprendre : tout se passe dans l'arrière-plan, la ligne d'état, le menu haut-parleur de l'application et un menu du clic droit pour le son.

## La ligne d’état

Sous la zone de saisie, quatre indicateurs d’un coup d’œil : quelle machine, ce qu’il reste de la limite de 5 heures, la taille du contexte, et le chrono du tour qui devient le compte à rebours du cache une fois que Claude a répondu, avec une notification à 5 minutes de la fin.

![La ligne d’état sous la zone de saisie, chaque champ annoté](../../docs/status-line.jpg)

## Écoutez

Activez le son depuis le **menu haut-parleur de la barre de titre de l'application** (volume Faible / Moyen / Fort, avec un interrupteur séparé pour l'ambiance). Faites ensuite un clic droit sur n'importe quel message, ou ouvrez `/config`, pour choisir une ambiance et un son de fin :

| Ambience | Ce que vous entendez |
|---|---|
| **Quiet** (silence, par défaut) | Pas de bourdon, seulement un léger point de lumière d’étoile environ une fois par minute. |
| **Deep Space** (espace profond) | Un grondement vaste et profond sur un léger bruit de vide qui respire lentement, et de rares éclats d’étoiles au loin, à gauche ou à droite. |
| **Voyager** | Une nappe spatiale analogique chaleureuse en quintes et neuvièmes ouvertes. Sans cloches, bols ni rythme. |
| **Focus** (concentration) | Un bruit brun, comme une cascade lointaine, qui couvre les petits bruits autour de vous. |
| **432 Hz Resonance** (résonance à 432 Hz) | Un bourdon grave et plein qui enfle et s’apaise lentement, avec de temps en temps un bol chantant. |
| **528 Hz Bright** (brillance à 528 Hz) | Un bourdon plus aigu et plus léger, avec des bols chantants clairs et lumineux. |

| Done sound | |
|---|---|
| **Classic** (classique, par défaut) | A E A E. Un orgue qui pose une question et y répond, comme le carillon d'une station : c'est fini, venez voir. L'orgue, parce que c'est l'instrument le plus proche de l'espace lui-même qui résonne. |
| **Falling** (descendant) | E B A. Trois notes qui descendent se poser sur le A, comme un atterrissage après la mission. Plus discret que Classic, davantage un point final. |

Vous travaillez sur deux ordinateurs à la fois ? Donnez à chacun un Done sound différent : vous saurez à l'oreille lequel vous rappelle.

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

Essayez toutes les ambiances et les deux sons de fin dans la [démo web](https://mrbruceking.github.io/claude-black-hole-theme/web/) : activez 🔊 et les choix apparaissent.

Pourquoi chaque ambiance sonne ainsi (Deep Space, Voyager, Focus, 432, 528) et comment le son a été conçu → [../design.md](../design.md)

## Points forts

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> Avant, on levait les yeux vers le ciel en se demandant quelle était notre place parmi les étoiles<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **Il vous appelle quand il a besoin de vous** | Tant qu'une demande d'autorisation ou une question attend votre réponse, le disque s'assombrit, une douce lueur ambrée pulse autour de l'anneau de photons et un second anneau plus discret s'illumine juste à l'extérieur. De retour à votre bureau, vous le voyez d'un coup d'œil. |
| 🧠 **Jauge de contexte sans chiffre** | Le halo grandit à mesure que le contexte se remplit. À 85 %, il vire au rouge et se met à pulser lentement, une invitation à compacter. |
| ⛽ **Votre limite de 5 heures est son carburant** | Plus vous entamez votre limite, plus le disque s'amincit et pâlit. Presque à sec, il ne reste que les traînées les plus brillantes. Quand la limite de 5 heures ou la limite hebdomadaire est épuisée, le trou s'effondre en étoile à neutrons balayée par des faisceaux de pulsar jusqu'à la réinitialisation. |
| 🕳️ **Les sous-agents orbitent en petits trous noirs** | Chaque sous-agent en cours (jusqu'à trois) tourne autour du grand trou avec son propre anneau de photons et sa lentille. À la fin, il y tombe en spirale en deux secondes, l'anneau flambe, le halo s'embrase et une onde gravitationnelle se propage. |
| 💤 **Un cache froid l'endort** | Une heure après la dernière réponse de Claude, le cache du prompt a expiré : le disque se consume en un anneau de braises immobile et terne, l'anneau de photons et le halo se réduisent à une lueur faible et stable, et le son devient une respiration grave et sombre. Envoyez un message et il se rallume d'un éclair (avec un accord d'orgue, si le son est activé). |
| 🪐 **Lancer des planètes** | Maintenez le clic sur l'arrière-plan vide : une planète apparaît sous votre curseur. Relâchez doucement et la vraie gravité lui fait faire quelques tours dans une spirale de plus en plus serrée, étirée et rougie par les marées. **Lancez-la vite et elle repart en fronde gravitationnelle.** Jusqu'à trois à la fois, chacune laissant une traînée discrète ; elles s'attirent entre elles, et les trous des sous-agents les attirent aussi. On ne voit jamais rien franchir l'horizon : une planète qui tombe ralentit, rougit et s'efface au bord, comme le verrait un observateur lointain. |

<details>
<summary>Les 16 autres effets : couleurs par modèle, la lumière dorée sur les bords, quasars, supernovae, rebond après compactage, lancer d’étoiles et un easter egg</summary>

### Il vous montre ce que fait Claude

| | |
|---|---|
| ⚙️ **Au travail ou au repos** | Le disque tourne vite quand Claude est occupé et ralentit jusqu'à dériver quand il vous attend. |
| 🔥 **Plus il réfléchit, plus il brûle** | Après 30 secondes dans un tour, le disque intérieur chauffe ; après cinq minutes, il brille d'un blanc bleuté. |
| ✨ **Une lumière dorée fait le tour de la fenêtre** | Pendant que Claude travaille, une lumière dorée fait le tour du bord de la fenêtre : vous voyez d'un coup d'œil qu'il est toujours en marche. Quand c'est à vous, ou que Claude attend votre décision, le cadre respire lentement à la place. Avec la barre latérale ouverte, la lumière passe derrière elle à gauche. |
| 🎨 **Appels d'outils en couleur** | Chaque appel d'outil envoie un amas de matière qui plonge en spirale depuis le bord, coloré selon son type : shell en bleu, écriture de fichiers en orange, web en vert, lecture en gris, ce qui part vers l'extérieur en rouge (git push, une release, un déploiement, un message envoyé), délégation en violet. L'anneau de photons s'illumine à sa chute. |
| 🌈 **Chaque modèle a sa lumière** | Quatre niveaux, du plus bas au plus haut : Haiku bleu froid, Sonnet vert jade, Opus blanc doré, Fable et au-delà (Mythos aussi) rose violacé. Un modèle qu’il ne reconnaît pas reçoit la lumière d’Opus. Changez de modèle et le disque change lentement de couleur. |
| ⚠️ **Les erreurs projettent des jets** | Un tour qui se termine en erreur lance deux jets blanc bleuté depuis les pôles. |
| 🗜️ **Le compactage s'effondre puis rebondit** | Le trou rétrécit et avale son propre disque en moins d'une seconde, puis rebondit dans un éclair : une onde de choc fait onduler la lumière des étoiles vers l'extérieur et le disque repousse depuis l'intérieur, plus lumineux qu'avant. |
| 📈 **Il grandit avec la session** | Jusqu'à 25 % plus grand à 400 appels d'outils. Une nouvelle session repart petite. |
| 🌀 **Plus il est occupé, plus il tourne vite** | Les vrais trous noirs tournent sur eux-mêmes, et celui-ci aussi. Quand Claude travaille, il accélère : son ombre s'aplatit en forme de D d'un côté, comme celle d'un trou noir en rotation (de Kerr), la lumière des étoiles est entraînée autour de lui et le bord intérieur du disque se rapproche, ne laissant que de fins filets tomber dans l'interstice. |
| 💫 **Chaque message laisse un point chaud** | Chaque message que vous envoyez ajoute un point lumineux en orbite juste au-delà du bord intérieur du disque, comme les éruptions observées autour de Sagittarius A*. Il s'estompe en quelques minutes ; jusqu'à trois à la fois. |
| 🔆 **À pleine puissance, il devient un quasar** | Environ huit appels d'outils coup sur coup et le disque s'embrase, deux longs jets dorés jaillissent et tout l'environnement s'illumine pendant quelques secondes. |
| 🌟 **Les paliers laissent une supernova** | Aux 5e, 15e, 50e et 100e tours, une étoile lointaine explose et laisse une nébuleuse qui reste visible jusqu’à la fin de la session. Chacune fait le double de la précédente. |

### De quoi jouer

| | |
|---|---|
| ⭐ **Lancer une étoile** | Double-clic : une étoile tombe, est déchirée en un flot lumineux à moins de trois rayons, s'enroule et est avalée dans un éclat de rupture par effet de marée. |
| ⏳ **Dilatation du temps** | Survolez le disque et le temps y ralentit : il tourne plus lentement et rougit autour de votre pointeur. Un clic envoie une onde gravitationnelle. |

### Ambiance

| | |
|---|---|
| ☄️ **Comètes** | Environ toutes les trois minutes, une comète traverse l'écran, sa trajectoire courbée par le trou, sa queue pointant à l'opposé. |
| 🌗 **Éclipse de la compagne** | Une étoile compagne fait le tour toutes les deux minutes. Derrière le trou, elle est étirée en arcs, et en anneau complet à l'alignement. |

</details>

## Galerie : qu’est-ce qui déclenche quoi

Captures de la [démo web](https://mrbruceking.github.io/claude-black-hole-theme/web/). Les effets du pointeur (la lumière des étoiles courbée autour du curseur, le temps qui ralentit sur le disque, l’onde gravitationnelle au clic) ne se voient qu’en mouvement.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="Chaque modèle a sa propre lumière" width="100%"><br><b>Chaque modèle a sa propre lumière</b><br><sub>Du plus bas au plus haut : Haiku bleu froid, Sonnet vert jade, Opus blanc doré, Fable+ rose violet</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="En attente de vous" width="100%"><br><b>En attente de vous</b><br><sub>Une autorisation ou une question ouverte : l’anneau respire</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="Compactage" width="100%"><br><b>Compactage</b><br><sub>Le contexte est compacté : le disque est avalé puis repousse</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="Contexte presque plein" width="100%"><br><b>Contexte presque plein</b><br><sub>Contexte à 85 % de la limite : rouge et pulsant aussitôt</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="Trou en veille" width="100%"><br><b>Trou en veille</b><br><sub>Une heure après la dernière réponse (cache expiré) : braises immobiles</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="Sous-agent terminé" width="100%"><br><b>Sous-agent terminé</b><br><sub>Il plonge en spirale, le halo s’embrase</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="Quasar" width="100%"><br><b>Quasar</b><br><sub>Environ 8 appels d'outils d'affilée : jets dorés</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="Supernova" width="100%"><br><b>Supernova</b><br><sub>Tours 5, 15, 50, 100 : chaque nébuleuse fait le double de la précédente</sub></td></tr>
</table>

<details>
<summary>Autres états : Erreur, Planètes, Étoile, Étoile à neutrons</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="Erreur" width="100%"><br><b>Erreur</b><br><sub>Un tour se termine en erreur : jets aux pôles</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="Planètes" width="100%"><br><b>Planètes</b><br><sub>Vous : maintenez puis relâchez ou lancez</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="Étoile" width="100%"><br><b>Étoile</b><br><sub>Vous : double-clic ; les marées la déchirent</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="Étoile à neutrons" width="100%"><br><b>Étoile à neutrons</b><br><sub>La limite de 5 heures ou la limite hebdomadaire est épuisée</sub></td></tr>
</table>

</details>

## Fonctionnement

Rien n’est modifié dans l’application. Tout passe par l’API de plugins standard de Claude Code : un thème avec un shader GPU en huit passes, une ligne d’état et des hooks. Comment c’est construit → [../design.md](../design.md)

## Contreparties et limites

- `claude plugin validate` : **fonctionne sur n'importe quel GPU à 30 i/s**. Avec Réduire les animations activé, sur mobile, ou sur un GPU trop lent, l'application affiche à la place l'image fixe correspondante.
- Testé sur macOS (Apple Silicon) et Windows (GPU intégré / d'entrée de gamme pour ordinateur portable).
- Un shader GPU tourne tant que la fenêtre est visible : sur un portable, il peut consommer davantage de batterie.
- C’est un plugin Claude Code ordinaire, qui ne modifie pas l’application. Choisissez un autre thème pour le désactiver, ou supprimez-le avec `claude plugin uninstall black-hole-theme@black-hole-theme`.
- Après une mise à jour de l’app Claude, un effet peut mal se comporter un temps, jusqu’à ce que le plugin suive.

## Ce qu’il ne fait pas

- Aucune collecte de données, aucune requête réseau.
- Aucun changement à la mise en page du chat, et il ne lit jamais vos messages, vos fichiers ni les réponses de Claude.
- Pas de choix de couleurs personnalisé : chaque couleur a un sens (le modèle, l’outil, le contexte qui vire au rouge), et des couleurs libres brouilleraient ces signaux.
- Aucune promesse thérapeutique pour les sons.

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

<details>
<summary>Installé, mais aucun trou noir à l'écran ?</summary>

- Vérifiez la version : `claude --version` doit être 2.1.287 ou ultérieure.
- L'arrière-plan s'affiche dans l'onglet **Code** de l'application de bureau, pas dans l'onglet de chat ni dans le terminal.
- Si **Réduire les animations** est activé dans les réglages système, ou si votre GPU ne suit pas, l'application affiche une image fixe à la place.
- Quittez puis rouvrez l'application après l'installation, puis tapez `/blackhole` pour réappliquer le thème.
- Pas de son ? Cliquez sur le haut-parleur dans la barre de titre ; le thème reste muet tant que vous ne l'y activez pas.

</details>

**Confidentialité** : tout s'exécute sur votre ordinateur et le plugin n'effectue aucune requête réseau. Il ne voit que des signaux d'événements (noms et nombres d'outils, modèle, taille et limites du contexte), jamais vos prompts, vos fichiers ni les réponses de Claude. Le seul programme qu'il lance est `scutil --get ComputerName` (ou `hostname` hors macOS), une fois par session, pour afficher le nom de votre machine dans la ligne d'état.

**Avertissement** : plugin personnel et non officiel. Il n'est ni créé, ni approuvé, ni pris en charge par Anthropic.

## Réglages

Demandés à l'installation, modifiables à tout moment dans `/config` :

| Réglage | Par défaut | Effet |
|---|---|---|
| Limite de contexte | 400 000 | Taille de contexte considérée comme pleine (taille du halo ; rouge et pulsant dès 85 %) |
| Comètes | activé | Une comète environ toutes les trois minutes |
| Éclipse de la compagne | activé | L'étoile compagne et ses arcs déformés par la lentille |
| Traînées de planètes | activé | Traînées discrètes derrière les planètes en vol |
| Verre dépoli | activé | Un léger voile dépoli entre le trou et la conversation ; désactivez-le pour un ciel net |
| Opacité des messages (%) | 80 | Opacité des cartes de messages devant le trou, réglable librement de 0 (entièrement transparent) à 100 (opaque) |
| Ligne d'état | activé | La ligne sous la zone de saisie |
| Merge chirp | désactivé | Un bref son ascendant lorsqu'un trou de sous-agent fusionne. Joué par le haut-parleur du système, en dehors du menu haut-parleur de l'application |
| Ambience | quiet | Ce qui joue en arrière-plan pendant votre travail : quiet, deep space, voyager, focus, 432 resonance ou 528 bright (voir [Écoutez](#écoutez)). Un choix dans le menu du clic droit prime sur ce réglage |
| Done sound | classic | Le motif d'orgue quand Claude a terminé : classic (A E A E) ou falling (E B A). Aussi dans le menu du clic droit |
| Wake chord | activé | Un accord d'orgue lorsque vous rallumez le trou en veille. Joué via le menu haut-parleur de l'application : vous ne l'entendez que si le son y est activé |

## Feuille de route

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> L’humanité est née sur Terre. Elle n’a jamais été destinée à y mourir<br>
> <sub><i>Interstellar</i> (2014)</sub>

Tout ce qui existe déjà garde la meilleure note, « tourne sur n'importe quel GPU ». Les idées plus lourdes iront derrière un réglage **haute qualité** pour les GPU rapides, désactivé par défaut, pour qu'aucun ordinateur portable n'en paie le prix.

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
- [ ] [Microlentille](https://en.wikipedia.org/wiki/Gravitational_microlensing) : les étoiles d'arrière-plan deviennent plus brillantes en passant derrière le trou
- [ ] Des jets qui précessent avec la rotation
- [ ] [Rayonnement de Hawking](https://en.wikipedia.org/wiki/Hawking_radiation) comme un faible miroitement à l'horizon (bien trop faible dans la réalité, c'est la blague)
- [ ] Un easter egg de [trou de ver](https://en.wikipedia.org/wiki/Wormhole)

**Réglages**

- [ ] Choisir la limite de contexte par modèle

Les idées et les pull requests sont les bienvenues dans les [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues). Ou passez simplement dire bonjour dans le [livre d’or](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1).

## Crédits et licence

- **Auteur** : Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **Code** : MIT, © 2026 Bruce Po Shu King. Voir [LICENSE](../../LICENSE).
- **Idée originale** : [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) d'Olivier BERTHIER Msc ([MoebiuS451](https://github.com/MoebiuS451)), MIT : un trou noir derrière l'application de bureau Claude, et une jauge de contexte autour de son ombre. Tout le reste de ce dépôt est original.
- **Physique** : la courbure de la lumière autour d'un trou noir de [Schwarzschild](https://en.wikipedia.org/wiki/Schwarzschild_metric) (Karl Schwarzschild, 1916), la rotation d'un trou noir de [Kerr](https://en.wikipedia.org/wiki/Kerr_metric) (Roy Kerr, 1963), les points chauds observés autour de [Sagittarius A*](https://en.wikipedia.org/wiki/Sagittarius_A*) et les [événements de rupture par effet de marée](https://en.wikipedia.org/wiki/Tidal_disruption_event). La lentille est une approximation analytique, pas un lancer de rayons complet sur les géodésiques. Références visuelles : rendus scientifiques publics de disques d'accrétion minces, comme la [visualisation de trous noirs de la NASA](https://svs.gsfc.nasa.gov/13326).
- **Références visuelles de la 1.6** : [Kerr Black Hole](https://threejs.cc/en/item/kerr-black-hole-fable-52/) et [Pocket Black Hole](https://threejs.cc/en/item/pocket-black-hole-fable-52/) ([démo en ligne](https://paulgegenyi.com/blackhole/)), tous deux sur threejs.cc. Des captures ont été comparées côte à côte à la même inclinaison, avec Gemini comme second regard, pour régler le chapeau, l’anneau et la luminosité. Aucun code ni aucune image n’en est repris. La position du disque courbé est ajustée sur la lentille analytique de [Beloborodov (2002)](https://arxiv.org/abs/astro-ph/0202199).
- **Inspiration** : le film [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) (2014), réalisé par [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan), avec une [bande originale](https://en.wikipedia.org/wiki/Interstellar_(soundtrack)) de [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) et le physicien [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne) comme conseiller scientifique. Son trou noir, Gargantua, a fait imaginer cet objet à toute une génération. Aucune image, séquence, musique ni autre matériau du film n'est utilisé ici, et ce projet n'a aucun lien avec le film ni avec ses auteurs.
- **Police** : le filigrane, l'aperçu social et le titre du panneau de la démo sont composés en [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter), une police open source commandée par l'[Agence spatiale de Taïwan](https://www.tasa.org.tw/en-US) et dessinée par [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection), sous licence SIL Open Font License 1.1 ([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`** : utilitaire de couleurs issu du kit de création de plugins de Claude Code.
- **Réalisé avec** Claude (Anthropic) et Gemini (Google). Gemini a rédigé une partie des effets de rotation, d'entraînement des référentiels et de compactage, et a relu le shader.

## Liens

- **Ce projet** : [dépôt](https://github.com/MrBruceKing/claude-black-hole-theme) · [démo web en ligne](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [versions](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [livre d'or](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **Inspiration** : [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code** : [plugins](https://code.claude.com/docs/en/plugins) · [places de marché de plugins](https://code.claude.com/docs/en/plugin-marketplaces) · [découvrir et installer des plugins](https://code.claude.com/docs/en/discover-plugins)
- **La science** : [Event Horizon Telescope](https://eventhorizontelescope.org/) · [NASA : trous noirs](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **Le film** : [*Interstellar*](https://en.wikipedia.org/wiki/Interstellar_(film)) · [Christopher Nolan](https://en.wikipedia.org/wiki/Christopher_Nolan) · [Hans Zimmer](https://en.wikipedia.org/wiki/Hans_Zimmer) · [Kip Thorne](https://en.wikipedia.org/wiki/Kip_Thorne)
