<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>不要温和地走进那个良夜<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**一个 Claude Code 插件，在 Claude 桌面版背后放一颗受《星际穿越》启发、实时运转的黑洞。**

它读取 Claude 正在做什么（工作中、等你回应、用哪个模型、额度还剩多少），再转成引力与光。子代理绕着它公转，报错会喷出喷流，你还可以朝它扔行星和恒星。

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.5.2-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#性能)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | **简体中文** | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ 在浏览器中试玩" width="520"></a>

同一个场景做成网页，带按钮可模拟 Claude 工作。

[![Claude 在黑洞前工作：工具调用落入吸积盘，子代理绕着黑洞运行](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

如果看完《星际穿越》，卡冈图雅（Gargantua）那颗黑洞一直留在你脑海里，这个主题就是为你做的。把光标停在吸积盘上，时间会变慢，有点像电影里的米勒星球。

> 一个陪你工作的黑洞，放进更多真实物理现象（自转黑洞的 D 字阴影、时空拖曳、光子环、潮汐瓦解、热点、喷流、视界边缘的引力红移），而且每个效果都随 Claude 当下的状态变化。不必学任何按钮：一切都在背景、状态栏、应用自己的喇叭菜单，以及选声音用的右键菜单里。

## 状态栏

输入框下方一行，四项信息一眼看完：哪台电脑、5 小时额度剩多少、上下文用量、回合计时（Claude 回复后变成缓存倒计时，剩 5 分钟时弹出提示）。

![输入框下方的状态栏与四个字段说明](../../docs/status-line.jpg)

## 听听看

从**应用标题栏的喇叭菜单**开启声音（分低、中、高三档音量，环境音可单独开关）。然后右键点击任意消息，或打开 `/config`，即可选择环境音与完成提示音：

| Ambience | 听到的声音 |
|---|---|
| **Quiet 静谧**（默认） | 给只想要提示音、其余越少越好的人。没有底音，大约一分钟才有一点极轻的星光。把它设为默认，是因为最好的背景音，常常是几乎没有。 |
| **Deep Space 深空** | 太空本身没有声音。这是“如果太空会发声”的样子：一个从很远很远传来的低鸣，偶尔在左边或右边闪过一点星光。像坐在舷窗前，看着吸积盘慢慢转。 |
| **Focus 专注** | 棕噪音：比白噪音更低、更柔，像远方的瀑布，或飞机客舱里的低鸣。它把身边零碎的声音盖住，自己却不抢注意力，所以很多人读书、写代码都开着它。没有旋律，没有要跟的东西。 |
| **432 Hz Resonance 共鸣** | 低而厚的共鸣，像站在一口大钟旁边。底音很深，大约每 10 秒缓缓起伏一次，但不会完全停下；左右两道音高差一点点的长音互相拍打，带着细细的颤动。颂钵偶尔被敲响，或沿着钵缘慢慢磨出声音。<br>背景：以 A = 432 调音，比现在通用的 440 略低。有人称它“威尔第音高”，也有人相信它是宇宙的频率。 |
| **528 Hz Bright 明亮** | 比 432 轻，也比 432 亮。底音高一些，起伏更浅、更慢（大约每 12 秒一次），颂钵的声音更清透。适合想要一点光亮感、又不想被打扰的时候。<br>背景：528 Hz 出自索尔费吉奥音阶的传说，被称为“爱的频率”，相传能带来平静与修复。 |

| Done sound | |
|---|---|
| **Classic 经典**（默认） | A E A E。管风琴一问一答，像空间站的报时钟：做完了，回来看看。选管风琴，是因为它最像空间本身在发声。 |
| **Falling 下行** | E B A。三个音一路落回 A，像任务结束后缓缓降落。比经典版更安静，更像一个句号。 |

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

在[在线试玩](https://mrbruceking.github.io/claude-black-hole-theme/web/)中打开 🔊 后会出现选项，每种环境音与两种完成音都能试听。

<details>
<summary>声音背后的故事</summary>

一切从一个问题开始：和 Claude 一起工作好几个小时，你想听到什么？不是音乐，音乐会拉着你走。是一个房间，一种包围着工作的空间感。

- **让人忘记它在响。** 没有节拍、没有突兀的声响，星光少而轻。检验标准很简单：关掉的时候，要比播放时更容易察觉。
- **同一组音。** 每种环境音都由提示音用的那几个音组成（A B C D E，E 出现最多），所以 Claude 完成时，完成音会融进环境音里，而不是叠在上面。星光比完成音高一个八度，不会被误以为 Claude 做完了。
- **活的，不是循环播放。** 432 与 528 各有三个相近版本，每 3 到 5 分钟轮换；颂钵各走各的节奏，像房间里的第二位演奏者。听上好几个小时，也听不到重复。
- **没有任何一段录音。** 每一层都像乐谱上的一行（波形、音高、音量、滤波、颤音、左右声道），由应用现场演奏。插件里没有任何环境音音频文件，音量交给应用自己的喇叭菜单。
- **一刀一刀用耳朵刻出来。** 大约五十段试听稿，请 Gemini 当第二双耳朵评了两轮，一段段听、一段段删，直到剩下的声音都不再抢注意力。
- **是传说，不是疗法。** 432 与 528 的故事是它们迷人的一部分，但这里不宣称任何疗效。你的耳朵喜欢哪个，就选哪个。

</details>

## 亮点

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> 我们曾经仰望星空，思索自己在群星之间的位置<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **需要你时会叫你** | 权限提示或问题在等你时，吸积盘会变暗，光子环周围泛起温暖的琥珀色脉动光晕，外侧还会亮起一道更淡的第二光环。回到座位上，一眼就能看出来。 |
| 🧠 **没有数字的上下文仪表** | 上下文越满，光晕越大。到 85% 直接变红并缓慢脉动，提醒你该压缩了。 |
| ⛽ **5 小时额度就是它的燃料** | 额度用得越多，吸积盘越薄越暗。快见底时只剩最亮的几道光痕。当 5 小时或每周额度用尽时，黑洞会坍缩成中子星，并扫出脉冲星光束，直到额度重置。 |
| 🕳️ **子代理化为小黑洞公转** | 每个运行中的子代理（最多三个）都带着自己的光子环与透镜效果绕着大黑洞转。完成时它会在两秒内螺旋坠入，光子环爆亮、光晕炽燃，并扩散出一道引力波。 |
| 💤 **缓存变冷，黑洞就休眠** | Claude 上次回答一小时后，prompt 缓存已过期：吸积盘烧成一圈静止、暗红的余烬，光子环与光晕只剩微弱而稳定的光，声音也换成低沉的呼吸。发送消息，它会一闪重新点燃（开着声音时还有一声管风琴和弦）。 |
| 🪐 **扔行星** | 在空白背景上按住不放，光标下会出现一颗行星。轻轻松开，真实的引力会带着它绕行几圈，滑入越缩越紧的螺旋，被潮汐拉长、染红。**用力甩出去，它会被弹弓效应甩走。** 最多同时三颗，各自拖着淡淡的轨迹；它们彼此吸引，子代理黑洞也会拉扯它们。你永远不会看到任何东西跨过视界：坠落的行星会在边缘变慢、变红并逐渐淡去，正如远方观测者看到的那样。 |

<details>
<summary>其余 17 项效果：模型光色、金光绕窗口、类星体、超新星、压缩反弹、扔恒星，还有一个彩蛋</summary>

### 让你看见 Claude 在做什么

| | |
|---|---|
| ⚙️ **工作中或空闲** | Claude 忙碌时吸积盘高速旋转，等你回应时慢下来缓缓漂移。 |
| 🔥 **想得越久，烧得越旺** | 一个回合进行 30 秒后内盘开始升温，五分钟后发出蓝白色光。 |
| ✨ **金光绕着窗口走** | Claude 工作时，一道金光沿着整个窗口边缘慢慢绕，大约 12 秒一圈，经过黑洞附近时会被引力拖慢。等你回应时它停下来，整圈外框跟着光子环一起呼吸。 |
| 🎨 **工具调用有颜色** | 每次工具调用都会从边缘送进一团物质，按类型着色：shell 蓝、写文件橙、联网绿、读取灰、对外发送红（git push、发版、部署、发出消息）、委派紫。物质落入时光子环会闪一下。 |
| 🌈 **每个模型有自己的光色** | Haiku 是冷蓝色，Sonnet 是翠绿色，Opus 是金白色，Fable 及以上（含 Mythos）是紫粉色，由低到高共四档。遇到不认识的模型，就用 Opus 的光色。切换模型时，吸积盘会慢慢变色。 |
| ⚠️ **报错会喷出喷流** | 回合以错误收场时，两极会各射出一道蓝白色喷流。 |
| 🗜️ **压缩会坍缩再反弹** | 黑洞在一秒内收缩并吞掉自己的吸积盘，随后在闪光中反弹：一道冲击波将星光向外推开，吸积盘从内侧重新长出，比之前更明亮。 |
| 📈 **随会话成长** | 工具调用达 400 次时最多放大 25%。新会话会重新从小开始。 |
| 🌀 **越忙碌，转得越快** | 真实的黑洞会自转，这颗也不例外。Claude 工作时它转得更快：阴影一侧会压扁成 D 字形，就像旋转的克尔黑洞那样；星光会被拖曳着绕行，吸积盘的内缘也会向内收缩，只剩下几缕细流跨过空隙坠入其中。 |
| 💫 **每条消息都会留下热点** | 你发出的每条消息都会在吸积盘内缘外侧添上一处绕行的亮点，宛如人马座 A* 周围观测到的耀斑。它会在几分钟内渐暗，最多同时存在三个。 |
| 🔆 **全速运转时化作类星体** | 短时间内连续触发约八次工具调用，吸积盘就会骤然爆亮，射出两道修长的金色喷流，把周围照亮好几秒。 |
| 🌟 **里程碑留下超新星** | 第 5、15、50、100 个回合时，远方一颗恒星爆炸，留下一团星云，整场都在。每一团都是上一团的两倍大。 |

### 可以玩的东西

| | |
|---|---|
| ⭐ **扔恒星** | 双击：一颗恒星坠入，在三倍半径内被撕成发光的物质流，绕行后被吞没，爆出一次潮汐瓦解耀斑。 |
| ⏳ **时间膨胀** | 光标停在吸积盘上时，那里的时间会变慢：光标周围转得更慢、颜色偏红。点一下会发出引力波。 |
| 💥 **彩蛋** | 在十五秒内喂它三颗行星。 |

### 氛围

| | |
|---|---|
| ☄️ **彗星** | 大约每三分钟有一颗彗星横越画面，路径被黑洞弯折，彗尾背向黑洞。 |
| 🌗 **伴星食** | 一颗伴星每两分钟绕行一圈。在黑洞后方时被弯成弧线，正好对齐时成为完整的光环。 |

</details>

## 图库：什么情况出现什么

图取自[网页试玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)。光标效果（星光绕着光标弯折、盘上时间变慢、点击的引力波）要动起来才看得到。

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="每个模型有自己的光" width="100%"><br><b>每个模型有自己的光</b><br><sub>由低到高：Haiku 冷蓝、Sonnet 翠绿、Opus 金白、Fable 及以上紫粉</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="等你批准" width="100%"><br><b>等你批准</b><br><sub>有权限询问或问题待回应：光环呼吸发亮</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="压缩" width="100%"><br><b>压缩</b><br><sub>上下文被压缩：盘被吞掉再长回来</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="上下文快满" width="100%"><br><b>上下文快满</b><br><sub>到上限 85%：直接变红并脉动</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="休眠黑洞" width="100%"><br><b>休眠黑洞</b><br><sub>最后一次回复后一小时（缓存过期）：静止的余烬</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="子代理完成" width="100%"><br><b>子代理完成</b><br><sub>子代理完成：螺旋并入、光晕大亮</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="类星体" width="100%"><br><b>类星体</b><br><sub>短时间内约 8 次工具调用：金色长喷流</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="超新星" width="100%"><br><b>超新星</b><br><sub>第 5、15、50、100 回合：每团星云是上一团的两倍大</sub></td></tr>
</table>

<details>
<summary>更多状态：出错、行星、恒星、中子星</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="出错" width="100%"><br><b>出错</b><br><sub>回合以错误结束：两极喷流</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="行星" width="100%"><br><b>行星</b><br><sub>你：按住，再松手或甩出去</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="恒星" width="100%"><br><b>恒星</b><br><sub>你：双击，被潮汐扯成一条亮带</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="中子星" width="100%"><br><b>中子星</b><br><sub>5 小时或每周额度已用尽</sub></td></tr>
</table>

</details>

## 工作原理

不改动应用本身，全部走 Claude Code 的标准插件 API：一个分八遍渲染的 GPU 着色器主题、一行状态栏和几个 hook。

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

- **天体按真实引力飞行。** 位置与速度存在缓冲区里，每一帧积分一次：两个半隐式欧拉子步，主黑洞与每个子代理黑洞各提供一股经软化的 1/r² 引力，再加一点阻力，让慢速轨道衰减成螺旋。
- **八个数字是上限**，着色器只能从它的 mod 获取这么多，所以多个信号被打包进同一个数字，再在 GPU 上拆开。
- **透镜效果**采用解析式的点质量偏折，不是测地线积分。伴星画在被透镜扭曲后的坐标上，所以它的弧线与爱因斯坦环都由同一个公式顺带得到。
- **吸积盘旋转**采用开普勒转速，用两层交叉淡入淡出的纹理，即使跑上好几个小时也不会卷成细环。
- **音效是数字，不是文件。** 环境音、乐句与唤醒和弦都声明在主题里，由应用自己合成，并交给它的喇叭菜单控制。唯一的音频文件是可选的额外音效（合并啁啾 merge chirp）。

## 性能

`claude plugin validate`：**在任何 GPU 上都能以 30 fps 运行**。在“减弱动态效果”模式下、移动设备上，或 GPU 太慢时，应用会改为显示对应的静态图片。

## 安装

> <i>“We’ll find a way… We always have.”</i><br>
> 我们会找到办法的，一直都是如此<br>
> <sub><i>Interstellar</i> (2014)</sub>

要求：Claude Code 2.1.287 或更高版本，以及能播放主题着色器的 GPU。黑洞显示在桌面版的 Code 标签页；可以在应用里安装，也可以用终端安装。

**桌面版**：点输入框旁的 **+** → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`。退出并重新打开应用。

**终端**：

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

主题会在每个会话开始时自动应用；输入 `/blackhole` 可重新应用。要听音效，请点标题栏的喇叭。

这是普通的 Claude Code 插件，不会改动应用本身。换别的主题即可关闭；要移除就运行 `claude plugin uninstall black-hole-theme@black-hole-theme`。

<details>
<summary>装好了却看不到黑洞？</summary>

- 检查版本：`claude --version` 应为 2.1.287 或更高版本。
- 背景只显示在桌面应用的 **Code** 标签页中，不会出现在聊天标签页或终端里。
- 如果系统设置开启了**减弱动态效果**，或显卡性能跟不上，应用会改用静态图像显示。
- 安装后完全退出并重新打开应用，然后输入 `/blackhole` 重新应用主题。
- 没有声音？点击标题栏的喇叭图标；在那里打开之前，主题默认静音。

</details>

**隐私**：一切都在你的电脑本地运行，插件不发起任何网络请求。它只接收事件信号（工具名称与次数、模型、上下文大小与上限），绝不会接触你的提示词、文件或 Claude 的回复。

**免责声明**：个人开发的非官方插件，并非由 Anthropic 制作、背书或提供支持。

## 设置

安装时会询问，之后可随时在 `/config` 中修改：

| 设置 | 默认 | 作用 |
|---|---|---|
| Context limit | 400,000 | 视为已满的上下文大小（影响光晕大小，85% 起变红并脉动） |
| Comets | 开 | 大约每三分钟一颗彗星 |
| Companion eclipse | 开 | 伴星及其透镜弧线 |
| Planet trails | 开 | 飞行中行星后方的淡淡轨迹 |
| Frosted glass | 开 | 黑洞与对话之间一层淡淡的毛玻璃；关掉就是清晰无模糊的星空 |
| Status line | 开 | 输入框下方的那一行 |
| Merge chirp | 关 | 子代理黑洞合并时发出一声短促上扬的啁啾声。通过系统扬声器播放，不受应用喇叭菜单控制 |
| Ambience | quiet | 工作时的背景音：quiet、deep space、focus、432 resonance 或 528 bright（参见[听听看](#听听看)）。右键菜单中的选择优先于此设置 |
| Done sound | classic | Claude 完成时的管风琴主题音：classic (A E A E) 或 falling (E B A)。也可在右键菜单中选择 |
| Wake chord | 开 | 唤醒休眠黑洞时一声管风琴和弦。走应用的喇叭菜单，所以只有在那里开着声音时才会响 |

## 路线图

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> 人类生于地球，但从未注定要死在这里<br>
> <sub><i>Interstellar</i> (2014)</sub>

目前所有效果都维持最高评级“任何 GPU 都能跑”。更吃性能的渲染效果会归入**高画质**设置，只给快的显卡开，默认关闭，不让笔记本替它们买单。

**更吃性能的呈现（可选，需要快的 GPU）**

- [ ] 真正的光线追踪：沿自转黑洞的[克尔度规](https://en.wikipedia.org/wiki/Kerr_metric)积分光线，取代现在的解析式透镜，做法同[《星际穿越》背后的 DNGR 渲染器](https://arxiv.org/abs/1502.03808)
- [ ] 更高阶的光子环（吸积盘的第二、第三个像，一圈比一圈细）
- [ ] 完整的相对论色彩：引力红移与[多普勒增亮](https://en.wikipedia.org/wiki/Relativistic_beaming)改为整段光谱位移，不只是上色
- [ ] 带湍流的高分辨率吸积盘，加泛光
- [ ] 缓慢漂移的镜头视角，从正面到侧面

**更多天体现象**

- [ ] 行星互撞：合并成一颗，或碎成一圈碎屑环
- [ ] [三体运动](https://en.wikipedia.org/wiki/Three-body_problem)：行星和子代理黑洞互相拉扯，直到其中一个被甩出去
- [ ] [双黑洞](https://en.wikipedia.org/wiki/Binary_black_hole)旋近：两个子代理同时完成时互相绕得越来越快，再带着更响的啁啾声合并
- [ ] [千新星](https://en.wikipedia.org/wiki/Kilonova)：燃料耗尽后的中子星吞下一个子代理黑洞
- [ ] [能层](https://en.wikipedia.org/wiki/Ergosphere)与[彭罗斯过程](https://en.wikipedia.org/wiki/Penrose_process)：行星擦过自转黑洞，离开时比来时更快
- [ ] 中子星上的[磁星](https://en.wikipedia.org/wiki/Magnetar)耀斑
- [ ] [微引力透镜](https://en.wikipedia.org/wiki/Gravitational_microlensing)：背景恒星滑到黑洞后方时短暂变亮
- [ ] 随自转进动的喷流
- [ ] [霍金辐射](https://en.wikipedia.org/wiki/Hawking_radiation)：视界边缘一层淡淡的微光（现实中弱到看不见，这正是笑点）
- [ ] [虫洞](https://en.wikipedia.org/wiki/Wormhole)彩蛋

**设置**

- [ ] 按模型分别设置上下文上限

欢迎到 [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) 提想法或提交 PR。也欢迎到[留言板](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1)打个招呼。

## 致谢与许可

- **作者**：Bruce Po Shu King（[MrBruceKing](https://github.com/MrBruceKing)）。
- **代码**：MIT，© 2026 Bruce Po Shu King。见 [LICENSE](../../LICENSE)。
- **原始创意**：Olivier BERTHIER Msc（[MoebiuS451](https://github.com/MoebiuS451)）的 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)（MIT）：在 Claude 桌面版背后放一个黑洞，并在黑洞阴影周围显示上下文仪表。本仓库其余内容均为原创。
- **物理**：[史瓦西](https://en.wikipedia.org/wiki/Schwarzschild_metric)黑洞周围的光线弯曲（Karl Schwarzschild，1916）、[克尔](https://en.wikipedia.org/wiki/Kerr_metric)黑洞的自转（Roy Kerr，1963）、[人马座 A*](https://en.wikipedia.org/wiki/Sagittarius_A*) 周围观测到的热点，以及[潮汐瓦解事件](https://en.wikipedia.org/wiki/Tidal_disruption_event)。透镜效果是解析式近似，不是完整的测地线光线追踪。视觉参考：公开的科学图像，例如 [NASA 的黑洞可视化](https://svs.gsfc.nasa.gov/13326)。
- **灵感**：电影[《星际穿越》](https://en.wikipedia.org/wiki/Interstellar_(film))（*Interstellar*，2014），导演[克里斯托弗·诺兰](https://en.wikipedia.org/wiki/Christopher_Nolan)，[配乐](https://en.wikipedia.org/wiki/Interstellar_(soundtrack))由[汉斯·季默](https://en.wikipedia.org/wiki/Hans_Zimmer)创作，物理学家[基普·索恩](https://en.wikipedia.org/wiki/Kip_Thorne)担任科学顾问。片中的黑洞卡冈图雅，让整整一代人心中有了黑洞的模样。本项目未使用电影的任何画面、影像、音乐或其他素材，与电影及其制作方没有任何关系。
- **字体**：水印、社交预览图与试玩页面板标题使用 [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter)：由[台湾国家太空中心（TASA）](https://www.tasa.org.tw/en-US)委托 [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection) 设计的开源字体，采用 SIL Open Font License 1.1（[`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)）。
- **`hooks/make-colors.js`**：来自 Claude Code 插件开发工具包的颜色辅助程序。
- **协作开发**：Claude（Anthropic）与 Gemini（Google）。Gemini 起草了自转、时空拖曳与压缩效果的部分代码，并审查着色器。

## 链接

- **本项目**：[仓库](https://github.com/MrBruceKing/claude-black-hole-theme) · [在线试玩](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [版本发布](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [留言板](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **灵感来源**：[MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**：[插件](https://code.claude.com/docs/en/plugins) · [插件市场](https://code.claude.com/docs/en/plugin-marketplaces) · [发现与安装插件](https://code.claude.com/docs/en/discover-plugins)
- **科学**：[事件视界望远镜（EHT）](https://eventhorizontelescope.org/) · [NASA：黑洞](https://science.nasa.gov/universe/black-holes/) · [自转黑洞的引力透镜：天体物理与电影《星际穿越》](https://arxiv.org/abs/1502.03808)（James、von Tunzelmann、Franklin、Thorne，2015）
- **电影**：[《星际穿越》](https://en.wikipedia.org/wiki/Interstellar_(film)) · [克里斯托弗·诺兰](https://en.wikipedia.org/wiki/Christopher_Nolan) · [汉斯·季默](https://en.wikipedia.org/wiki/Hans_Zimmer) · [基普·索恩](https://en.wikipedia.org/wiki/Kip_Thorne)
