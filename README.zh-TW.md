<div align="center">

# Black Hole Theme

**Claude 桌面版背後有一個活著的黑洞。它讀取 Claude 正在做什麼（工作中、等你回應、用哪個模型、額度還剩多少），再轉成重力與光。子代理繞著它公轉，錯誤會噴出噴流，你還可以朝它丟行星和恆星。**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.3.0-blue.svg)](.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#效能)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](README.md) | **繁體中文** | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

**[▶ 在瀏覽器中試玩](https://mrbruceking.github.io/claude-black-hole-theme/web/)**：同一個場景做成網頁，附按鈕可模擬 Claude 工作。

![Claude 在黑洞前工作：工具呼叫落入吸積盤，子代理繞著黑洞運行](docs/preview.webp)

</div>

如果看完《星際效應》，卡岡圖雅（Gargantua）那顆黑洞一直留在你腦海裡，這個主題就是為你做的。它待在對話後面，安靜地告訴你 Claude 在做什麼：Claude 忙的時候轉快，需要你的時候亮起金色光暈，派出去的子代理繞著它公轉。把游標停在吸積盤上，時間還會變慢，有點像電影裡的米勒星球。

> 這是 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) 的延伸完整版。概念相同：一個陪你工作的黑洞，但長成更完整的樣子：補進更多真實物理現象（自轉黑洞的 D 字陰影、時空拖曳、光子環、潮汐撕裂、熱點、噴流、視界邊緣的重力紅移），而且每個效果都跟著 Claude 當下的狀態變化。不必學任何按鈕：一切都在背景、狀態列和應用程式自己的喇叭選單裡。

## 亮點

### 讓你看見 Claude 在做什麼

| | |
|---|---|
| ⚙️ **工作中或閒置** | Claude 忙碌時吸積盤高速旋轉，等你回應時慢下來緩緩漂移。 |
| 🔥 **想得越久，燒得越旺** | 一個回合進行 30 秒後內盤開始升溫，五分鐘後發出藍白色光。 |
| 🎨 **工具呼叫有顏色** | 每次工具呼叫都會從邊緣送進一團物質，依類型上色：shell 藍、寫檔橘、網頁綠、讀取灰、對外訊息紅、委派紫。物質落入時光子環會閃一下。 |
| ✋ **需要你時會叫你** | 權限提示或問題在等你時，吸積盤暗下來，光子環外圍泛起溫暖的琥珀色光暈緩緩呼吸，外側還會亮起一道較淡的第二道光環。回到座位上，一眼就看得出來。 |
| 🧠 **沒有數字的 context 儀表** | context 越滿，光暈越大。到 85% 轉紅，到 90% 緩慢脈動，提醒你該壓縮了。 |
| ⛽ **5 小時額度就是它的燃料** | 額度用得越多，吸積盤越薄越暗。快見底時只剩最亮的幾道光痕。 |
| 🌈 **每個模型有自己的光色** | Opus 是金白色，Sonnet 是翠綠色，Haiku 是冷藍色，Fable 是紫粉色。切換模型時，吸積盤會慢慢變色。 |
| 🕳️ **子代理化為小黑洞公轉** | 每個執行中的子代理（最多三個）都帶著自己的光子環與透鏡效果繞著大黑洞轉。完成時它會在兩秒內螺旋墜入，光子環爆亮、光暈熾燃，並擴散出一道重力波。 |
| ⚠️ **錯誤會噴出噴流** | 回合以錯誤收場時，兩極會各射出一道藍白色噴流。 |
| 🗜️ **壓縮時先塌縮再反彈** | 黑洞在一秒內縮小、把自己的吸積盤吞進去，接著一閃反彈：一圈衝擊波把星光往外推開，吸積盤從內往外重新長出來，比原本更亮。 |
| 📈 **隨工作階段成長** | 工具呼叫達 400 次時最多放大 25%。新的工作階段會重新從小開始。 |
| ✴️ **快取變冷就成為中子星** | Claude 上次回答一小時後，prompt 快取已過期：黑洞塌縮成中子星，並掃出脈衝星光束。送出訊息後又變回黑洞。 |
| 🌀 **越忙轉越快** | 真實的黑洞都在自轉，這顆也是。Claude 工作時它轉得更快：陰影一側被壓成 D 字形（自轉的克爾黑洞就是這樣），周圍星光被拖著一起轉，吸積盤內緣往內移，縫隙裡只剩幾道細細的墜落光絲。 |
| 💫 **每則訊息留下一顆熱點** | 你每送出一則訊息，吸積盤內緣外側就多一顆繞著轉的亮點，就像天文學家在銀河系中心黑洞（人馬座 A*）周圍看到的閃焰。幾分鐘內慢慢淡掉，最多同時三顆。 |
| 🔆 **火力全開變成類星體** | 短時間內連續呼叫八次左右的工具，吸積盤會爆亮，兩道金色長噴流射出，周圍被照亮幾秒。 |
| 🌟 **里程碑留下超新星** | 第 5、15、50、100 個回合時，遠方一顆恆星爆炸，留下一團小星雲，整場都在。 |

### 可以玩的東西

| | |
|---|---|
| 🪐 **丟行星** | 在空白背景上按住不放，游標下會出現一顆行星。輕輕放開，真實的重力會帶著它繞幾圈、越轉越緊，並被潮汐拉長、染紅。**用力甩出去，它會被彈弓效應甩走。** 最多同時三顆，各自拖著淡淡的軌跡；行星之間會互相拉扯，子代理黑洞也會拉它們。你永遠看不到東西穿過視界：落入的行星會貼在邊緣越走越慢、越來越紅，然後淡出，跟遠方觀察者看到的一樣。 |
| ⭐ **丟恆星** | 連點兩下：一顆恆星墜入，在三倍半徑內被撕成發光的物質流，繞行後被吞沒，爆出一次潮汐瓦解閃光。 |
| ⏳ **時間膨脹** | 游標停在吸積盤上時，那裡的時間會變慢：游標周圍轉得更慢、顏色偏紅。點一下會送出重力波。 |
| 💥 **彩蛋** | 在十五秒內餵它三顆行星。 |

### 氛圍

| | |
|---|---|
| ☄️ **彗星** | 大約每半分鐘有一顆彗星橫越畫面，路徑被黑洞彎折，彗尾背向黑洞。 |
| 🌗 **伴星食** | 一顆伴星每兩分鐘繞行一圈。在黑洞後方時被彎成弧線，正好對齊時成為完整的光環。 |
| 🎵 **太空音效** | 低沉的嗡鳴（另有一層高八度，筆電喇叭也聽得到），偶爾夾雜星光鈴聲。Claude 完成時有往下回到主音的管風琴樂句（E B A），問你問題時是往上揚的兩個音（B E），壓縮時有一聲往下沉的音和低沉的鐘聲。全部由**應用程式標題列的喇叭選單**控制，分低、中、高三段，嗡鳴也可以單獨開關。 |
| 📊 **狀態列** | `💻 machine · ⚡ 5h 42% · 🧠 149k · ⏳ 47:12`：你的電腦、5 小時額度剩餘、context 大小，以及回合計時器（之後會變成快取倒數，剩 5 分鐘時跳出提示）。 |

### 狀態列

輸入框下方一行，四個數字一眼看完：哪台電腦、5 小時額度剩多少、context 用量、回合計時（Claude 回完後變成快取倒數）。

![輸入框下方的狀態列與四個欄位說明](docs/status-line.jpg)

### 聽聽看

請打開聲音。主題透過 App 自己的喇叭選單發聲：工作時低沉的嗡鳴、偶爾一聲星光鈴響，Claude 完成時響起一段管風琴樂句。

https://github.com/user-attachments/assets/7f36325a-1db4-4e68-9d15-a31f02975815

[網頁試玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)按 🔊 也聽得到同樣的聲音。

## 圖庫：什麼情況出現什麼

圖取自[網頁試玩版](https://mrbruceking.github.io/claude-black-hole-theme/web/)。游標效果（星光繞著游標彎、盤上時間變慢、點一下的重力波）要動起來才看得到。

<table>
<tr><td width="50%" valign="top"><img src="docs/models.jpg" alt="每個模型有自己的光" width="100%"><br><b>每個模型有自己的光</b><br><sub>Opus 金白、Sonnet 翠綠、Haiku 冷藍、Fable 紫粉</sub></td><td width="50%" valign="top"><img src="docs/gallery/merge.webp" alt="子代理完成" width="100%"><br><b>子代理完成</b><br><sub>子代理做完：螺旋併入、光暈大亮</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/compact.webp" alt="壓縮" width="100%"><br><b>壓縮</b><br><sub>context 被壓縮：盤被吞掉再長回來</sub></td><td width="50%" valign="top"><img src="docs/gallery/context-red.jpg" alt="context 快滿" width="100%"><br><b>context 快滿</b><br><sub>超過上限 85% 轉紅，90% 起脈動</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/quasar.webp" alt="類星體" width="100%"><br><b>類星體</b><br><sub>短時間約 8 次工具呼叫：金色長噴流</sub></td><td width="50%" valign="top"><img src="docs/gallery/fuel-low.jpg" alt="燃料見底" width="100%"><br><b>燃料見底</b><br><sub>5 小時額度剩不多：盤變稀薄暗淡</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/neutron.jpg" alt="中子星" width="100%"><br><b>中子星</b><br><sub>最後一次回覆後一小時（快取過期）</sub></td><td width="50%" valign="top"><img src="docs/gallery/supernova.webp" alt="超新星" width="100%"><br><b>超新星</b><br><sub>第 5、15、50、100 回合：留下一團星雲</sub></td></tr>
</table>

<details>
<summary>更多狀態：在 App 裡、工具呼叫、等你回應、子代理、閒置、回合太久，盤變熱、自轉、長大、出錯、行星、恆星、彗星</summary>

<table>
<tr><td width="50%" valign="top"><img src="docs/gallery/in-the-app.jpg" alt="在 App 裡" width="100%"><br><b>在 App 裡</b><br><sub>一直都在：黑洞是對話後面的背景</sub></td><td width="50%" valign="top"><img src="docs/gallery/tool-clump.jpg" alt="工具呼叫" width="100%"><br><b>工具呼叫</b><br><sub>每次呼叫工具；物質團依種類上色（綠＝網頁）</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/waiting.jpg" alt="等你回應" width="100%"><br><b>等你回應</b><br><sub>權限詢問或問題開著：光環呼吸發亮</sub></td><td width="50%" valign="top"><img src="docs/gallery/subagents.jpg" alt="子代理" width="100%"><br><b>子代理</b><br><sub>每個執行中的子代理（最多 3）是一顆繞行的小黑洞</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/idle.jpg" alt="閒置" width="100%"><br><b>閒置</b><br><sub>Claude 在等你：盤緩緩漂移</sub></td><td width="50%" valign="top"><img src="docs/gallery/hot.jpg" alt="回合太久，盤變熱" width="100%"><br><b>回合太久，盤變熱</b><br><sub>一個回合超過 30 秒；5 分鐘後偏藍白</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/spin.jpg" alt="自轉" width="100%"><br><b>自轉</b><br><sub>Claude 工作中：陰影壓成 D 字，盤內緣往內移</sub></td><td width="50%" valign="top"><img src="docs/gallery/growth.jpg" alt="長大" width="100%"><br><b>長大</b><br><sub>工具次數累積質量：400 次時大 25%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/error-jet.webp" alt="出錯" width="100%"><br><b>出錯</b><br><sub>回合以錯誤結束：兩極噴流</sub></td><td width="50%" valign="top"><img src="docs/gallery/planets.webp" alt="行星" width="100%"><br><b>行星</b><br><sub>按住空白處，再放手或甩出去</sub></td></tr>
<tr><td width="50%" valign="top"><img src="docs/gallery/star.webp" alt="恆星" width="100%"><br><b>恆星</b><br><sub>按兩下：恆星被潮汐扯成一條亮帶</sub></td><td width="50%" valign="top"><img src="docs/gallery/comet.webp" alt="彗星" width="100%"><br><b>彗星</b><br><sub>約每半分鐘一顆，被黑洞彎折</sub></td></tr>
</table>

</details>

## 運作原理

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

- **天體依真實重力飛行。** 位置與速度存在緩衝區裡，每一幀積分一次：兩個半隱式尤拉子步階，主黑洞與每個子代理黑洞各提供一股經軟化的 1/r² 引力，再加一點阻力，讓慢速軌道衰減成螺旋。
- **著色器最多只能從外掛接收八個數字**，所以多個訊號先打包進同一個數字，再到 GPU 上拆開。
- **透鏡效果**採用解析式的點質量偏折，不是測地線積分。伴星畫在被透鏡扭曲後的座標上，所以它的弧線與愛因斯坦環都由同一條公式順帶算出，不必另外計算。
- **吸積盤旋轉**採克卜勒轉速，用兩層交叉淡入淡出的紋理，即使跑上好幾個小時也不會捲成細環。
- **音效是數字，不是檔案。** 嗡鳴與樂句都宣告在主題裡，由應用程式自己合成，並交給它的喇叭選單控制。

## 效能

`claude plugin validate` 給它最高一級評等：**「在任何 GPU 上都能以 30 fps 執行」**。開啟「減少動態效果」、在行動裝置上，或 GPU 跟不上時，應用程式會改顯示對應的靜態圖片。

## 與原版比較

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| 光線路徑 | 在史瓦西時空中做光線追蹤 | 解析式透鏡 |
| 視角 | 五種鏡頭視角輪播 | 一個編排好的視角，外加伴星食 |
| 淺色模式 | 照片負片 | 刻意只做深色 |
| 游標 | 時間膨脹；點擊餵出一道物質流 | 時間膨脹；點擊送出重力波；**可丟行星與恆星** |
| Claude 工作時 | 物質流、光環閃光 | **吸積盤轉速、回合熱度、彩色工具物質團** |
| 等你回應時 | 無 | **會呼吸的光子環** |
| 模型 / 額度 | 無 | **每個模型有各自的盤色；5 小時額度耗盡時吸積盤變薄** |
| 子代理 | 無 | **公轉的小黑洞，完成時併入** |
| 錯誤 / 壓縮 | 無 | **兩極噴流 / 吸積盤被吞沒後重生** |
| 快取變冷 | 場景紅移 | **塌縮成中子星** |
| 音效 | 無 | **透過應用程式喇叭選單播放太空嗡鳴與管風琴樂句** |
| 狀態列 | 無 | **電腦 · 5 小時額度 · context · 快取倒數** |

原版在史瓦西時空裡精確追蹤每一道光，還有五種鏡頭視角，要這些請用原版。這個版本守住一個編排好的視角，往廣度延伸：更多物理現象，畫面隨工作階段的每個狀態改變。

## 安裝

需求：Claude Code 2.1.287 或更新版本，以及能執行主題著色器的 GPU。黑洞顯示在桌面版的 Code 分頁；安裝可以在 App 裡做，也可以用終端機。

**桌面版**：點提示框旁的 **+** → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`。結束並重新開啟應用程式。

**終端機**：

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

主題會在每個工作階段開始時自動套用；輸入 `/blackhole` 可重新套用。要聽音效，請點標題列的喇叭。

這是一般的 Claude Code 外掛，不會改動 App 本體。換別的主題就會關掉；要移除就跑 `claude plugin uninstall black-hole-theme@black-hole-theme`。

<details>
<summary>裝好了卻沒看到黑洞？</summary>

- 確認版本：`claude --version` 要 2.1.287 以上。
- 黑洞背景出現在桌面版的 **Code** 分頁，不在聊天分頁，也不在終端機。
- 系統設定開了**減少動態效果**，或顯示卡跟不上時，App 會改顯示一張靜態圖。
- 安裝後要完全結束 App 再打開，然後輸入 `/blackhole` 重新套用主題。
- 沒有聲音？點標題列的喇叭；要在那裡打開，主題才會出聲。

</details>

**隱私**：全部在你的電腦上執行，外掛不連任何網路。它只看得到事件訊號（工具名稱與次數、模型、context 大小與用量額度），看不到你打的訊息、你的檔案，也看不到 Claude 的回答。

**免責聲明**：個人製作的非官方外掛，不是 Anthropic 製作，也未經 Anthropic 認可或支援。

## 設定

安裝時會詢問，之後可隨時在 `/config` 修改：

| 設定 | 預設 | 作用 |
|---|---|---|
| Context limit | 400,000 | 視為已滿的 context 大小（影響光暈大小，85% 起轉紅） |
| Comets | on | 大約每半分鐘一顆彗星 |
| Companion eclipse | on | 伴星及其透鏡弧線 |
| Planet trails | on | 飛行中行星後方的淡淡軌跡 |
| Status line | on | 提示框下方的那一行 |
| Merge chirp | 關 | 子代理黑洞併入時一聲短促上揚的「啾」。走系統喇叭，不受 App 喇叭選單控制，所以預設關閉 |

## 路線圖

- [ ] 行星之間互相碰撞
- [ ] 依模型分別設定 context 上限
- [ ] 著色器全面改用英文註解

## 致謝

- 概念，以及在黑洞陰影周圍顯示 context 儀表的點子：[MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)（MIT）。
- 視覺參考：公開的科學圖像，描繪史瓦西黑洞周圍的薄吸積盤。
- `hooks/make-colors.js` 來自 Claude Code 的外掛開發工具包。
- 本儲存庫其餘內容皆為原創。
- 由 Claude（Anthropic）與 Gemini（Google）協作開發。Gemini 起草了自轉、時空拖曳與壓縮效果的部分程式，並審查著色器。
- 浮水印與社群預覽圖使用 [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter)：[國家太空中心（TASA）](https://www.tasa.org.tw/en-US)委託 [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection) 設計的台灣開源字體（SIL OFL 1.1），Google Fonts 免費下載，做太空主題特別合適。

## 授權

[MIT](LICENSE)
