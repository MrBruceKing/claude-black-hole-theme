<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>不要温和地走进那个良夜<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**一个 Claude Code 插件，在 Claude 桌面版背后放一颗受《星际穿越》启发、实时运转的黑洞。它读取 Claude 正在做什么（工作中、等你回应、用哪个模型、额度还剩多少），再转成引力与光。子代理绕着它公转，报错会喷出喷流，你还可以朝它扔行星和恒星。**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#性能)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | **简体中文** | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ 在浏览器中试玩" width="520"></a>

同一个场景做成网页，带按钮可模拟 Claude 工作。

[![Claude 在黑洞前工作：工具调用落入吸积盘，子代理绕着黑洞运行](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

如果看完《星际穿越》，卡冈图雅（Gargantua）那颗黑洞一直留在你脑海里，这个主题就是为你做的。把光标停在吸积盘上，时间会变慢，有点像电影里的米勒星球。

> 这是 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) 的延伸完整版。理念相同：一个陪你工作的黑洞，但长成更完整的样子：补进更多真实物理现象（自转黑洞的 D 字阴影、时空拖曳、光子环、潮汐撕裂、热点、喷流、视界边缘的引力红移），而且每个效果都随 Claude 当下的状态变化。无需学习任何按钮：一切都在背景、状态栏、应用自带的喇叭菜单，以及控制声音的右键菜单里。

## 状态栏

输入框下方一行，四个数字一眼看完：哪台电脑、5 小时额度剩多少、上下文用量、回合计时（Claude 回复后变成缓存倒计时，剩 5 分钟时弹出提示）。

![输入框下方的状态栏与四个字段说明](../../docs/status-line.jpg)

## 听听看

从**应用标题栏的扬声器菜单**开启声音（分低、中、高三档音量，环境音可单独开关）。然后右键点击任意消息，或打开 `/config`，即可选择环境音与完成提示音：

| Ambience | 听到的声音 |
|---|---|
| **Deep Space** 深空（默认） | 低沉的 A 音持续嗡鸣，叠加高八度的一层（笔记本扬声器也能听清），再加一层缓慢明暗起伏的音色、少量布朗噪音，以及大约每 25 秒一次、偏左或偏右声道的轻柔高音铃响。 |
| **Focus** 专注 | 左右双声道中带有反向扫频滤波的布朗噪音，底下衬着微弱的低音 A。纯粹的质感声景：没有旋律，也没有铃响。 |
| **432 Hz Resonance** 432 Hz 共鸣 | 以 A = 432 调音的持续嗡鸣，大约每 10 秒起伏一次，带有细微的立体声闪烁感，并伴随随机时刻敲击或摩擦发声的颂钵声。三个相近变体每 3 到 5 分钟轮换一次。 |
| **528 Hz Bright** 528 Hz 明亮 | 与上方相同的配置，但中心频率改为 528 Hz（同样三个轮换变体与随机颂钵），更轻盈明亮，起伏也更浅、更慢（约每 12 秒一次）。 |

| Done sound | |
|---|---|
| **Classic** 经典（默认） | A E A E，一段缓慢的管风琴呼应乐句 |
| **Falling** 下落 | E B A，下行落回主音 A |

**其他提示音与休眠：** 提问或权限确认提示会响起上扬悬停的两个音（B E）；压缩上下文时伴随深沉的起伏声，音高下沉两个八度。离开一小时后，声音会随黑洞一同进入休眠（两个低音缓缓摇曳，偶尔一声铃响），发出消息后便会恢复。

https://github.com/user-attachments/assets/9beb5679-7387-470b-8051-d22b0a2f3879

在[网页试玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)里可以试听全部四种环境音与两种完成提示音：打开 🔊 就会出现选项。

<details>
<summary>声音是怎么做出来的</summary>

- **为了让你忘记它的存在。** 没有节拍，没有突兀的变化，铃响稀疏而轻柔。检验的标准是：你在它停下时比它在播放时更容易察觉。
- **同一套音阶，彼此独立的声部。** 环境音和提示音围绕相同的几个音符构建（A B C D E，其中 E 出现最多），因此提示音会融进环境音里，而不是压在上面。在 Deep Space 中，铃响比完成乐句高出一个八度以上，不会让人误以为 Claude 已经完成。在 432 和 528 中，颂钵不会跟随嗡鸣的强弱起伏，就像房间里另一位独立演奏的乐手。
- **没有任何录音文件。** 每一层只是一组数字（波形、音符、音量、滤波、颤音、声像），由应用实时合成。插件本身不附带环境音音频，音量与静音由应用自带的喇叭菜单控制。
- **靠耳朵一遍遍调校。** 大约五十版短小草稿，逐一试听并删减，直到没有任何声音会抢走注意力。
- **只是调音基准的选择。** 432 Hz 和 528 Hz 是两种不同的音高基准，一个更温暖，一个更明亮，选你听着最舒服的就行。

</details>

## 亮点

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> 我们曾经仰望星空，思索自己在群星之间的位置<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **需要你时会叫你** | 权限提示或问题在等你时，吸积盘会变暗，光子环周围泛起温暖的琥珀色脉动光晕，外侧还会亮起一道更淡的第二光环。回到座位上，一眼就能看出来。 |
| 🧠 **没有数字的 context 仪表** | context 越满，光晕越大。到 85% 变红，到 90% 缓慢脉动，提醒你该压缩了。 |
| ⛽ **5 小时额度就是它的燃料** | 额度用得越多，吸积盘越薄越暗。快见底时只剩最亮的几道光痕。当 5 小时或每周额度用尽时，黑洞会坍缩成中子星，并扫出脉冲星光束，直到额度重置。 |
| 🕳️ **子代理化为小黑洞公转** | 每个运行中的子代理（最多三个）都带着自己的光子环与透镜效果绕着大黑洞转。完成时它会在两秒内螺旋坠入，光子环爆亮、光晕炽燃，并扩散出一道引力波。 |
| 💤 **缓存变冷就进入休眠** | Claude 上次回答一小时后，提示缓存已过期：吸积盘燃尽为一圈缓慢暗淡的余烬，光子环几乎不再呼吸，声音也随之安静下来。发出消息后，它就会伴随一道闪光重新点亮。 |
| 🪐 **扔行星** | 在空白背景上按住不放，光标下会出现一颗行星。轻轻松开，真实的引力会带着它绕行几圈，滑入越缩越紧的螺旋，被潮汐拉长、染红。**用力甩出去，它会被弹弓效应甩走。** 最多同时三颗，各自拖着淡淡的轨迹；它们彼此吸引，子代理黑洞也会拉扯它们。你永远不会看到任何东西跨过视界：坠落的行星会在边缘变慢、变红并逐渐淡去，正如远方观测者看到的那样。 |

<details>
<summary>其余 16 项效果</summary>

### 让你看见 Claude 在做什么

| | |
|---|---|
| ⚙️ **工作中或空闲** | Claude 忙碌时吸积盘高速旋转，等你回应时慢下来缓缓漂移。 |
| 🔥 **想得越久，烧得越旺** | 一个回合进行 30 秒后内盘开始升温，五分钟后发出蓝白色光。 |
| 🎨 **工具调用有颜色** | 每次工具调用都会从边缘送进一团物质，按类型着色：shell 蓝、写文件橙、联网绿、读取灰、送出去的红（git push、发版、部署、发出消息）、委派紫。物质落入时光子环会闪一下。 |
| 🌈 **每个模型有自己的光色** | Haiku 是冷蓝色，Sonnet 是翠绿色，Opus 是金白色，Fable 及以上（含 Mythos）是紫粉色，由低到高共四档。遇到不认识的模型，就用 Opus 的光色。切换模型时，吸积盘会慢慢变色。 |
| ⚠️ **报错会喷出喷流** | 回合以错误收场时，两极会各射出一道蓝白色喷流。 |
| 🗜️ **压缩会坍缩再反弹** | 黑洞在一秒内收缩并吞掉自己的吸积盘，随后在闪光中反弹：一道冲击波将星光向外推开，吸积盘从内侧重新长出，比之前更明亮。 |
| 📈 **随会话成长** | 工具调用达 400 次时最多放大 25%。新会话会重新从小开始。 |
| 🌀 **越忙碌，转得越快** | 真实的黑洞会自转，这颗也不例外。Claude 工作时它转得更快：阴影一侧会压扁成 D 字形，就像旋转的克尔黑洞那样；星光会被拖曳着绕行，吸积盘的内缘也会向内收缩，只剩下几缕细流跨过空隙坠入其中。 |
| 💫 **每条消息都会留下热点** | 你发出的每条消息都会在吸积盘内缘外侧添上一处绕行的亮点，宛如人马座 A* 周围观测到的耀斑。它会在几分钟内渐暗，最多同时存在三个。 |
| 🔆 **全速运转时化作类星体** | 短时间内连续触发约八次工具调用，吸积盘就会骤然爆亮，射出两道修长的金色喷流，把周围照亮好几秒。 |
| 🌟 **里程碑会留下超新星** | 在第 5、15、50 和 100 个回合，远处会有一颗恒星爆发，留下一片会保留到本次会话结束的星云。每一次都比上一次更大。 |

### 可以玩的东西

| | |
|---|---|
| ⭐ **扔恒星** | 双击：一颗恒星坠入，在三倍半径内被撕成发光的物质流，绕行后被吞没，爆出一次潮汐瓦解耀斑。 |
| ⏳ **时间膨胀** | 光标停在吸积盘上时，那里的时间会变慢：指针周围转得更慢、颜色偏红。点一下会发出引力波。 |
| 💥 **彩蛋** | 在十五秒内喂它三颗行星。 |

### 氛围

| | |
|---|---|
| ☄️ **彗星** | 大约每半分钟有一颗彗星横越画面，路径被黑洞弯折，彗尾背向黑洞。 |
| 🌗 **伴星食** | 一颗伴星每两分钟绕行一圈。在黑洞后方时被弯成弧线，正好对齐时成为完整的光环。 |

</details>

## 图库：什么情况出现什么

图取自[网页试玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)。光标效果（星光绕着光标弯折、盘上时间变慢、点击的引力波）要动起来才看得到。

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="每个模型有自己的光" width="100%"><br><b>每个模型有自己的光</b><br><sub>由低到高：Haiku 冷蓝、Sonnet 翠绿、Opus 金白、Fable 及以上紫粉</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="等你批准" width="100%"><br><b>等你批准</b><br><sub>权限询问或问题开着：光环呼吸发亮</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="压缩" width="100%"><br><b>压缩</b><br><sub>上下文被压缩：盘被吞掉再长回来</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="上下文快满" width="100%"><br><b>上下文快满</b><br><sub>超过上限 85% 转红，90% 起脉动</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="休眠黑洞" width="100%"><br><b>休眠黑洞</b><br><sub>最后一次回复后一小时（缓存过期）：余烬</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="子代理完成" width="100%"><br><b>子代理完成</b><br><sub>子代理完成：螺旋并入、光晕大亮</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="类星体" width="100%"><br><b>类星体</b><br><sub>短时间内约 8 次工具调用：金色长喷流</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="超新星" width="100%"><br><b>超新星</b><br><sub>第 5、15、50、100 轮：星云一次比一次大</sub></td></tr>
</table>

<details>
<summary>更多状态：工具调用、燃料见底、回合太久，盘变热、长大、出错、行星、恒星、彗星、中子星</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="工具调用" width="100%"><br><b>工具调用</b><br><sub>每次调用工具；物质团按种类上色（绿＝网页）</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="燃料见底" width="100%"><br><b>燃料见底</b><br><sub>5 小时额度剩不多：盘变稀薄暗淡</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="回合太久，盘变热" width="100%"><br><b>回合太久，盘变热</b><br><sub>一个回合超过 30 秒；5 分钟后偏蓝白</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="长大" width="100%"><br><b>长大</b><br><sub>工具次数累积质量：400 次时大 25%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="出错" width="100%"><br><b>出错</b><br><sub>回合以错误结束：两极喷流</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="行星" width="100%"><br><b>行星</b><br><sub>你：按住，再松手或甩出去</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="恒星" width="100%"><br><b>恒星</b><br><sub>你：双击，被潮汐扯成一条亮带</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="彗星" width="100%"><br><b>彗星</b><br><sub>约每半分钟一颗，被黑洞弯折</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="中子星" width="100%"><br><b>中子星</b><br><sub>5 小时或每周额度已用尽</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## 工作原理

不改动应用本身，全部走 Claude Code 的标准插件 API：一个带七遍 GPU 着色器的主题、一行状态栏和几个 hook。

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

- **天体按真实引力飞行。** 位置与速度存在缓冲区里，每一帧积分一次：两个半隐式欧拉子步，主黑洞与每个子代理黑洞各提供一股经软化的 1/r² 引力，再加一点阻力，让慢速轨道衰减成螺旋。
- **八个数字是上限**，着色器只能从它的 mod 获取这么多，所以多个信号被打包进同一个数字，再在 GPU 上拆开。
- **透镜效果**采用解析式的点质量偏折，不是测地线积分。伴星画在被透镜扭曲后的坐标上，所以它的弧线与爱因斯坦环都由同一个公式免费得到。
- **吸积盘旋转**采用开普勒转速，用两层交叉淡入淡出的纹理，即使跑上好几个小时也不会卷成细环。
- **音效是数字，不是文件。** 嗡鸣与乐句都声明在主题里，由应用自己合成，并交给它的喇叭菜单控制。仅有的两个音频文件是可选的额外音效（合并啁啾 merge chirp、唤醒和弦 wake chord）。

## 性能

`claude plugin validate`：**在任何 GPU 上都能以 30 fps 运行**。在“减少动态效果”模式下、移动设备上，或 GPU 太慢时，应用会改为显示对应的静态图片。

## 与原版对比

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| 光线路径 | 在史瓦西时空中做光线追踪 | 解析式透镜 |
| 视角 | 五种镜头视角轮播 | 一个编排好的视角，外加伴星食 |
| 浅色模式 | 照片底片 | 刻意只做深色 |
| 光标 | 时间膨胀；点击喂出一道物质流 | 时间膨胀；点击发出引力波；**可扔行星与恒星** |
| Claude 工作时 | 物质流、光环闪光 | **吸积盘转速、回合热度、彩色工具物质团** |
| 等你回应时 | 无 | **会呼吸的光子环** |
| 模型 / 额度 | 无 | **每个模型有各自的盘色；5 小时额度耗尽时吸积盘变薄** |
| 子代理 | 无 | **公转的小黑洞，完成时并入** |
| 错误 / 压缩 | 无 | **两极喷流 / 吸积盘被吞没后重生** |
| 缓存变冷 | 场景红移 | **进入休眠：吸积盘燃尽成余烬** |
| 额度用尽 | 无 | **坍缩成中子星** |
| 音效 | 无 | **通过应用喇叭菜单播放四种环境音场景与管风琴乐句** |
| 状态栏 | 无 | **电脑 · 5 小时额度 · context · 缓存倒计时** |

原版在史瓦西时空里精确追踪每一道光，还有五种镜头视角，想要这些请用原版。这个版本守住一个编排好的视角，往广度延伸：更多物理现象，画面随会话的每个状态改变。

## 安装

> <i>“We’ll find a way… We always have.”</i><br>
> 我们会找到办法的，一直都是如此<br>
> <sub><i>Interstellar</i> (2014)</sub>

要求：Claude Code 2.1.287 或更高版本，以及能播放主题着色器的 GPU。黑洞显示在桌面版的 Code 标签页；可以在应用里安装，也可以用终端安装。

**桌面版**：点提示框旁的 **+** → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`。退出并重新打开应用。

**终端**：

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

主题会在每个会话开始时自动应用；输入 `/blackhole` 可重新应用。要听音效，请点标题栏的喇叭。

这是普通的 Claude Code 插件，不会改动 App 本体。换别的主题即可关闭；要移除就运行 `claude plugin uninstall black-hole-theme@black-hole-theme`。

<details>
<summary>装好了却看不到黑洞？</summary>

- 检查版本：`claude --version` 应为 2.1.287 或更高版本。
- 背景只显示在桌面应用的 **Code** 标签页中，不会出现在聊天标签页或终端里。
- 如果系统设置开启了**减弱动态效果**，或显卡性能跟不上，应用会改用静态图像显示。
- 安装后完全退出并重新打开应用，然后输入 `/blackhole` 重新应用主题。
- 没有声音？点击标题栏的喇叭图标；在那里打开之前，主题默认静音。

</details>

**隐私**：一切都在你的电脑本地运行，插件不发起任何网络请求。它只接收事件信号（工具名称与次数、模型、context 大小与上限），绝不会接触你的提示词、文件或 Claude 的回复。

**免责声明**：个人开发的非官方插件，并非由 Anthropic 制作、背书或提供支持。

## 设置

安装时会询问，之后可随时在 `/config` 中修改：

| 设置 | 默认 | 作用 |
|---|---|---|
| Context limit | 400,000 | 视为已满的 context 大小（影响光晕大小，85% 起变红） |
| Comets | 开 | 大约每半分钟一颗彗星 |
| Companion eclipse | 开 | 伴星及其透镜弧线 |
| Planet trails | 开 | 飞行中行星后方的淡淡轨迹 |
| Frosted glass | 开 | 黑洞与对话之间一层淡淡的毛玻璃；关掉就是清晰无模糊的星空 |
| Status line | 开 | 提示框下方的那一行 |
| Merge chirp | 关 | 子代理黑洞合并时发出一声短促上扬的啁啾声。通过系统扬声器播放，不受应用喇叭菜单控制 |
| Ambience | deep space | 工作时的背景音：deep space、focus、432 resonance 或 528 bright（参见[听听看](#听听看)）。右键菜单中的选择优先于此设置 |
| Done sound | classic | Claude 完成时的管风琴主题音：classic (A E A E) 或 falling (E B A)。也可在右键菜单中选择 |
| Wake chord | 关 | 重新点亮休眠的黑洞时响起一声管风琴和弦。通过系统扬声器播放，不受应用喇叭菜单控制 |

## 路线图

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> 人类生于地球，但从未注定要死在这里<br>
> <sub><i>Interstellar</i> (2014)</sub>

目前所有效果都维持最高评级“任何 GPU 都能跑”。更吃性能的呈现会放在**高画质**设置后面，只给快的显卡开，默认关闭，不让笔记本替它们买单。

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

- [ ] 按模型分别设置 context 上限

欢迎到 [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) 提想法或提交 PR。

## 致谢与许可

- **作者**：Bruce Po Shu King（[MrBruceKing](https://github.com/MrBruceKing)）。
- **代码**：MIT，© 2026 Bruce Po Shu King。见 [LICENSE](../../LICENSE)。
- **原始创意**：Olivier BERTHIER Msc（[MoebiuS451](https://github.com/MoebiuS451)）的 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)（MIT）：在 Claude 桌面版背后放一个黑洞，并在黑洞阴影周围显示 context 仪表。本仓库其余内容均为原创。
- **物理**：[史瓦西](https://en.wikipedia.org/wiki/Schwarzschild_metric)黑洞周围的光线弯曲（Karl Schwarzschild，1916）、[克尔](https://en.wikipedia.org/wiki/Kerr_metric)黑洞的自转（Roy Kerr，1963）、[人马座 A*](https://en.wikipedia.org/wiki/Sagittarius_A*) 周围观测到的热点，以及[潮汐瓦解事件](https://en.wikipedia.org/wiki/Tidal_disruption_event)。透镜效果是解析式近似，不是完整的测地线光线追踪。视觉参考：公开的科学图像，例如 [NASA 的黑洞可视化](https://svs.gsfc.nasa.gov/13326)。
- **灵感**：电影[《星际穿越》](https://en.wikipedia.org/wiki/Interstellar_(film))（*Interstellar*，2014），导演[克里斯托弗·诺兰](https://en.wikipedia.org/wiki/Christopher_Nolan)，[配乐](https://en.wikipedia.org/wiki/Interstellar_(soundtrack))由[汉斯·季默](https://en.wikipedia.org/wiki/Hans_Zimmer)创作，物理学家[基普·索恩](https://en.wikipedia.org/wiki/Kip_Thorne)担任科学顾问。片中的黑洞卡冈图雅，让整整一代人有了黑洞的样子。本项目未使用电影的任何画面、影像、音乐或其他素材，与电影及其制作方没有任何关系。
- **字体**：水印、社交预览图与试玩页面板标题使用 [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter)：由[台湾国家太空中心（TASA）](https://www.tasa.org.tw/en-US)委托 [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection) 设计的开源字体，采用 SIL Open Font License 1.1（[`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)）。
- **`hooks/make-colors.js`**：来自 Claude Code 插件开发工具包的颜色辅助程序。
- **协作开发**：Claude（Anthropic）与 Gemini（Google）。Gemini 起草了自转、时空拖曳与压缩效果的部分代码，并审查着色器。

## 链接

- **本项目**：[仓库](https://github.com/MrBruceKing/claude-black-hole-theme) · [在线试玩](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [版本发布](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [留言板](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **原版**：[MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**：[插件](https://code.claude.com/docs/en/plugins) · [插件市场](https://code.claude.com/docs/en/plugin-marketplaces) · [发现与安装插件](https://code.claude.com/docs/en/discover-plugins)
- **科学**：[事件视界望远镜（EHT）](https://eventhorizontelescope.org/) · [NASA：黑洞](https://science.nasa.gov/universe/black-holes/) · [自转黑洞的引力透镜：天体物理与电影《星际穿越》](https://arxiv.org/abs/1502.03808)（James、von Tunzelmann、Franklin、Thorne，2015）
- **电影**：[《星际穿越》](https://en.wikipedia.org/wiki/Interstellar_(film)) · [克里斯托弗·诺兰](https://en.wikipedia.org/wiki/Christopher_Nolan) · [汉斯·季默](https://en.wikipedia.org/wiki/Hans_Zimmer) · [基普·索恩](https://en.wikipedia.org/wiki/Kip_Thorne)
