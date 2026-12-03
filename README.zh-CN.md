<div align="center">

# Black Hole Theme

**Claude 桌面版背后有一个活着的黑洞。它读取 Claude 正在做什么（工作中、等你回应、用哪个模型、额度还剩多少），再转成引力与光。子代理绕着它公转，报错会喷出喷流，你还可以朝它扔行星和恒星。**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.3.0-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#性能)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](README.md) | [繁體中文](README.zh-TW.md) | **简体中文** | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

**[▶ 在浏览器中试玩](https://mrbruceking.github.io/claude-black-hole-theme/web/)**：同一个场景做成网页，带按钮可模拟 Claude 工作。

![Claude 在黑洞前工作：工具调用落入吸积盘，子代理绕着黑洞运行](docs/preview.webp)

</div>

如果看完《星际穿越》，卡冈图雅（Gargantua）那颗黑洞一直留在你脑海里，这个主题就是为你做的。它待在对话后面，安静地告诉你 Claude 在做什么：Claude 忙的时候转得更快，需要你的时候亮起金色光晕，派出去的子代理绕着它公转。把光标停在吸积盘上，时间还会变慢，有点像电影里的米勒星球。

> 这是 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) 的延伸完整版。理念相同：一个陪你工作的黑洞，但长成更完整的样子：补进更多真实物理现象（自转黑洞的 D 字阴影、时空拖曳、光子环、潮汐撕裂、热点、喷流、视界边缘的引力红移），而且每个效果都随 Claude 当下的状态变化。无需学习任何按钮：一切都在背景、状态栏和应用自带的喇叭菜单里。

## 亮点

### 让你看见 Claude 在做什么

| | |
|---|---|
| ⚙️ **工作中或空闲** | Claude 忙碌时吸积盘高速旋转，等你回应时慢下来缓缓漂移。 |
| 🔥 **想得越久，烧得越旺** | 一个回合进行 30 秒后内盘开始升温，五分钟后发出蓝白色光。 |
| 🎨 **工具调用有颜色** | 每次工具调用都会从边缘送进一团物质，按类型着色：shell 蓝、写文件橙、联网绿、读取灰、对外消息红、委派紫。物质落入时光子环会闪一下。 |
| ✋ **需要你时会叫你** | 权限提示或问题在等你时，吸积盘会变暗，光子环周围泛起温暖的琥珀色脉动光晕，外侧还会亮起一道更淡的第二光环。回到座位上，一眼就能看出来。 |
| 🧠 **没有数字的 context 仪表** | context 越满，光晕越大。到 85% 变红，到 90% 缓慢脉动，提醒你该压缩了。 |
| ⛽ **5 小时额度就是它的燃料** | 额度用得越多，吸积盘越薄越暗。快见底时只剩最亮的几道光痕。 |
| 🌈 **每个模型有自己的光色** | Opus 是金白色，Sonnet 是翠绿色，Haiku 是冷蓝色，Fable 是紫粉色。切换模型时，吸积盘会慢慢变色。 |
| 🕳️ **子代理化为小黑洞公转** | 每个运行中的子代理（最多三个）都带着自己的光子环与透镜效果绕着大黑洞转。完成时它会在两秒内螺旋坠入，光子环爆亮、光晕炽燃，并扩散出一道引力波。 |
| ⚠️ **报错会喷出喷流** | 回合以错误收场时，两极会各射出一道蓝白色喷流。 |
| 🗜️ **压缩会坍缩再反弹** | 黑洞在一秒内收缩并吞掉自己的吸积盘，随后在闪光中反弹：一道冲击波将星光向外推开，吸积盘从内侧重新长出，比之前更明亮。 |
| 📈 **随会话成长** | 工具调用达 400 次时最多放大 25%。新会话会重新从小开始。 |
| ✴️ **缓存变冷就成为中子星** | Claude 上次回答一小时后，提示缓存已过期：黑洞坍缩成中子星，并扫出脉冲星光束。发出消息后又变回黑洞。 |
| 🌀 **越忙碌，转得越快** | 真实的黑洞会自转，这颗也不例外。Claude 工作时它转得更快：阴影一侧会压扁成 D 字形，就像旋转的克尔黑洞那样；星光会被拖曳着绕行，吸积盘的内缘也会向内收缩，只剩下几缕细流跨过空隙坠入其中。 |
| 💫 **每条消息都会留下热点** | 你发出的每条消息都会在吸积盘内缘外侧添上一处绕行的亮点，宛如人马座 A* 周围观测到的耀斑。它会在几分钟内渐暗，最多同时存在三个。 |
| 🔆 **全速运转时化作类星体** | 短时间内连续触发约八次工具调用，吸积盘就会骤然爆亮，射出两道修长的金色喷流，把周围照亮好几秒。 |
| 🌟 **里程碑会留下超新星** | 在第 5、15、50 和 100 个回合，远处会有一颗恒星爆发，留下一小片星云，陪伴你直到本次会话结束。 |

### 可以玩的东西

| | |
|---|---|
| 🪐 **扔行星** | 在空白背景上按住不放，光标下会出现一颗行星。轻轻松开，真实的引力会带着它绕行几圈，滑入越缩越紧的螺旋，被潮汐拉长、染红。**用力甩出去，它会被弹弓效应甩走。** 最多同时三颗，各自拖着淡淡的轨迹；它们彼此吸引，子代理黑洞也会拉扯它们。你永远不会看到任何东西跨过视界：坠落的行星会在边缘变慢、变红并逐渐淡去，正如远方观测者看到的那样。 |
| ⭐ **扔恒星** | 双击：一颗恒星坠入，在三倍半径内被撕成发光的物质流，绕行后被吞没，爆出一次潮汐瓦解耀斑。 |
| ⏳ **时间膨胀** | 光标停在吸积盘上时，那里的时间会变慢：指针周围转得更慢、颜色偏红。点一下会发出引力波。 |
| 💥 **彩蛋** | 在十五秒内喂它三颗行星。 |

### 氛围

| | |
|---|---|
| ☄️ **彗星** | 大约每半分钟有一颗彗星横越画面，路径被黑洞弯折，彗尾背向黑洞。 |
| 🌗 **伴星食** | 一颗伴星每两分钟绕行一圈。在黑洞后方时被弯成弧线，正好对齐时成为完整的光环。 |
| 🎵 **太空音效** | 低沉的嗡鸣（叠加高八度的一层，笔记本扬声器也能听清），偶尔夹杂星光铃声。Claude 完成时响起缓慢的管风琴乐句（E B A，落回主音），问你问题时则是上扬的（B E），压缩 context 时伴随下沉音与一声深沉的钟响。全部由**应用标题栏的喇叭菜单**控制（低 / 中 / 高三档，嗡鸣可单独开关）。 |
| 📊 **状态栏** | `💻 machine · ⚡ 5h 42% · 🧠 149k · ⏳ 47:12`：你的电脑、5 小时额度剩余、context 大小，以及回合计时器（之后会变成缓存倒计时，剩 5 分钟时弹出提示）。 |

### 状态栏

输入框下方一行，四个数字一眼看完：哪台电脑、5 小时额度剩多少、上下文用量、回合计时（Claude 回复后变成缓存倒计时）。

![输入框下方的状态栏与四个字段说明](docs/status-line.jpg)

### 听听看

请打开声音。主题通过 App 自带的扬声器菜单发声：工作时低沉的嗡鸣、偶尔一声星光铃响，Claude 完成时响起一段管风琴乐句。

https://github.com/user-attachments/assets/7f36325a-1db4-4e68-9d15-a31f02975815

[网页试玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)按 🔊 也能听到同样的声音。

## 图库：什么情况出现什么

图取自[网页试玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)。光标效果（星光绕着光标弯折、盘上时间变慢、点击的引力波）要动起来才看得到。

<table>
<tr><td width="50%" valign="top"><img src="docs/models.jpg" alt="每个模型有自己的光" width="100%"><br><b>每个模型有自己的光</b><br><sub>Opus 金白、Sonnet 翠绿、Haiku 冷蓝、Fable 紫粉</sub></td><td width="50%" valign="top"><img src="docs/gallery/merge.webp" alt="子代理完成" width="100%"><br><b>子代理完成</b><br><sub>子代理完成：螺旋并入、光晕大亮</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/compact.webp" alt="压缩" width="100%"><br><b>压缩</b><br><sub>上下文被压缩：盘被吞掉再长回来</sub></td><td width="50%" valign="top"><img src="docs/gallery/context-red.jpg" alt="上下文快满" width="100%"><br><b>上下文快满</b><br><sub>超过上限 85% 转红，90% 起脉动</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/quasar.webp" alt="类星体" width="100%"><br><b>类星体</b><br><sub>短时间内约 8 次工具调用：金色长喷流</sub></td><td width="50%" valign="top"><img src="docs/gallery/fuel-low.jpg" alt="燃料见底" width="100%"><br><b>燃料见底</b><br><sub>5 小时额度剩不多：盘变稀薄暗淡</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/neutron.jpg" alt="中子星" width="100%"><br><b>中子星</b><br><sub>最后一次回复后一小时（缓存过期）</sub></td><td width="50%" valign="top"><img src="docs/gallery/supernova.webp" alt="超新星" width="100%"><br><b>超新星</b><br><sub>第 5、15、50、100 轮：留下一团星云</sub></td></tr>
</table>

<details>
<summary>更多状态：在 App 里、工具调用、等你批准、子代理、空闲、回合太久，盘变热、自转、长大、出错、行星、恒星、彗星</summary>

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/in-the-app.jpg" alt="在 App 里" width="100%"><br><b>在 App 里</b><br><sub>一直都在：黑洞是对话后面的背景</sub></td><td width="50%" valign="top"><img src="docs/gallery/tool-clump.jpg" alt="工具调用" width="100%"><br><b>工具调用</b><br><sub>每次调用工具；物质团按种类上色（绿＝网页）</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/waiting.jpg" alt="等你批准" width="100%"><br><b>等你批准</b><br><sub>权限询问或问题开着：光环呼吸发亮</sub></td><td width="50%" valign="top"><img src="docs/gallery/subagents.jpg" alt="子代理" width="100%"><br><b>子代理</b><br><sub>每个运行中的子代理（最多 3）是一颗绕行的小黑洞</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/idle.jpg" alt="空闲" width="100%"><br><b>空闲</b><br><sub>Claude 在等你：盘慢慢转</sub></td><td width="50%" valign="top"><img src="docs/gallery/hot.jpg" alt="回合太久，盘变热" width="100%"><br><b>回合太久，盘变热</b><br><sub>一个回合超过 30 秒；5 分钟后偏蓝白</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/spin.jpg" alt="自转" width="100%"><br><b>自转</b><br><sub>Claude 工作中：阴影压成 D 字形，盘内缘向内移</sub></td><td width="50%" valign="top"><img src="docs/gallery/growth.jpg" alt="长大" width="100%"><br><b>长大</b><br><sub>工具次数累积质量：400 次时大 25%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/error-jet.webp" alt="出错" width="100%"><br><b>出错</b><br><sub>回合以错误结束：两极喷流</sub></td><td width="50%" valign="top"><img src="docs/gallery/planets.webp" alt="行星" width="100%"><br><b>行星</b><br><sub>你：按住，再松手或甩出去</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/star.webp" alt="恒星" width="100%"><br><b>恒星</b><br><sub>你：双击，被潮汐扯成一条亮带</sub></td><td width="50%" valign="top"><img src="docs/gallery/comet.webp" alt="彗星" width="100%"><br><b>彗星</b><br><sub>约每半分钟一颗，被黑洞弯折</sub></td></tr>
</table>

</details>

## 工作原理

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

- **天体按真实引力飞行。** 位置与速度存在缓冲区里，每一帧积分一次：两个半隐式欧拉子步，主黑洞与每个子代理黑洞各提供一股经软化的 1/r² 引力，再加一点阻力，让慢速轨道衰减成螺旋。
- **八个数字是上限**，着色器只能从它的 mod 获取这么多，所以多个信号被打包进同一个数字，再在 GPU 上拆开。
- **透镜效果**采用解析式的点质量偏折，不是测地线积分。伴星画在被透镜扭曲后的坐标上，所以它的弧线与爱因斯坦环都由同一个公式免费得到。
- **吸积盘旋转**采用开普勒转速，用两层交叉淡入淡出的纹理，即使跑上好几个小时也不会卷成细环。
- **音效是数字，不是文件。** 嗡鸣与乐句都声明在主题里，由应用自己合成，并交给它的喇叭菜单控制。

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
| 缓存变冷 | 场景红移 | **坍缩成中子星** |
| 音效 | 无 | **通过应用喇叭菜单播放太空嗡鸣与管风琴乐句** |
| 状态栏 | 无 | **电脑 · 5 小时额度 · context · 缓存倒计时** |

原版在史瓦西时空里精确追踪每一道光，还有五种镜头视角，想要这些请用原版。这个版本守住一个编排好的视角，往广度延伸：更多物理现象，画面随会话的每个状态改变。

## 安装

要求：Claude Code 2.1.287 或更高版本（桌面版 Code 标签页或 CLI），以及能播放主题着色器的 GPU。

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
| Comets | on | 大约每半分钟一颗彗星 |
| Companion eclipse | on | 伴星及其透镜弧线 |
| Planet trails | on | 飞行中行星后方的淡淡轨迹 |
| Status line | on | 提示框下方的那一行 |
| Merge chirp | off | 子代理黑洞合并时发出一声短促上扬的啁啾声。通过系统扬声器播放，不受应用喇叭菜单控制 |

## 路线图

- [ ] 行星之间互相碰撞
- [ ] 按模型分别设置 context 上限
- [ ] 着色器全面改用英文注释

## 致谢

- 概念，以及在黑洞阴影周围显示 context 仪表的点子：[MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)（MIT）。
- 视觉参考：公开的科学图像，描绘史瓦西黑洞周围的薄吸积盘。
- `hooks/make-colors.js` 来自 Claude Code 的插件开发工具包。
- 本仓库其余内容均为原创。
- 由 Claude（Anthropic）与 Gemini（Google）协作开发。Gemini 起草了自转、时空拖曳与压缩效果的部分代码，并审查着色器。
- 水印与社交预览图使用 [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter)：由[台湾国家太空中心（TASA）](https://www.tasa.org.tw/en-US)委托 [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection) 设计的开源字体（SIL OFL 1.1），可在 Google Fonts 免费下载，很适合太空主题。

## 许可证

[MIT](LICENSE)
