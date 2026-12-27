# 設計筆記

[README](../README.zh-TW.md) 裡講「為什麼」與「怎麼做」的部分搬到這裡；README 只留挑選與使用需要的內容。

## 聲音

每種環境音的完整說明，以及背後的想法。

| 環境音 | 聽到的是 |
|---|---|
| **Quiet 靜謐**（預設） | 給只想要提示音、其餘越少越好的人。沒有底音，大約一分鐘才有一點極輕的星光。把它設成預設，是因為最好的背景音，常常是幾乎沒有。 |
| **Deep Space 深空** | 太空本身沒有聲音。這是「如果太空會發聲」的樣子：極深沉、冷靜、空曠的低鳴（A1 與 E2）加上緩慢呼吸的深空真空低噪，偶爾在左右閃過遠方星光。像坐在觀景窗前，看著吸積盤慢慢轉。 |
| **Voyager 航海家** | 純粹的暖類比太空合成器，完全沒有噪音、鈴聲、頌缽或拍點。三組開放五度與開放九度和弦（Dsus2 → Am9 → Gadd9）每 3 到 5 分鐘緩緩淡入輪換，靠低通濾波的慢呼吸與極細微的左右失諧撐出溫暖包覆感，偶爾在霧裡浮出柔和長音。與冷靜空曠的深空形成鮮明對比，適合長時間沉浸工作。 |
| **Focus 專注** | 棕噪音：比白噪音更低、更柔，像遠方的瀑布，或飛機客艙裡的低鳴。它把身邊零碎的聲音蓋住，自己卻不搶注意力，底層極淡的低音也對齊 A = 440 完成音，所以很多人在讀書、寫程式時整天開著它。沒有旋律，也沒有需要跟著聽的東西。 |
| **432 Hz Resonance 共鳴** | 低而厚的共鳴，像站在一口大鐘旁邊。底音很深，大約每 10 秒緩緩起伏一次，但不會完全停下；左右兩道音高差一點點的長音互相拍打，帶著細細的顫動。頌缽偶爾被敲響，或沿著碗緣慢慢磨出聲音。<br>背景：以 A = 432 調音，比現在通用的 440 略低。有人稱它「威爾第音高」，也有人相信它是宇宙的頻率。 |
| **528 Hz Bright 明亮** | 比 432 輕，也比 432 亮。底音高一些，起伏更淺、更慢（大約每 12 秒一次），頌缽的聲音更清透。適合想要一點光亮感、又不想被打擾的時候。<br>背景：528 Hz 出自索爾費吉奧音階的傳說，被稱為「愛的頻率」，相傳能帶來平靜與修復。 |

一切從一個問題開始：跟 Claude 一起工作好幾個小時，你想聽到什麼？不是音樂，音樂會拉著你走。是一個房間，一種包圍著工作的空間感。

- **讓人忘記它在響（環境音樂原則）。** 呼應環境音樂之父 Brian Eno 的判準：「既值得細聽，又能輕易被忽略（as ignorable as it is interesting）」。沒有節拍、沒有突兀聲響，星光少而輕。檢驗標準很簡單：關掉的時候，要比播放中更容易察覺。
- **同一組音，各自走自己的頻譜車道（頻譜讓位）。** 低頻（49 到 200 Hz）給深空與航海家的暖底音，中頻（A4 / B4 / E5）留給完成音與提問音，高八度（880 Hz 以上）才放稀少星光。每種環境音都對齊提示音的調性（A B C D E，連 Focus 底層的微弱低音也對齊 A = 440），所以 Claude 做完時，完成音會融進環境音裡，而不是疊在上面打架。
- **活的，不是循環播放（生成式音樂）。** Voyager、432 與 528 各有三組相近和弦版本，每 3 到 5 分鐘淡入輪換；音量呼吸（10 到 15 秒）、濾波開合（32 秒）與隨機散落的星光、暖光或頌缽彼此週期互質，聽上好幾個小時也聽不到重複。
- **開放五度與九度的中性空間感。** 決定和弦開心或悲傷的是三度音。Voyager 刻意以無三度的開放五度與開放九度（Dsus2、Gadd9）為主，只留極淡的小調光暈，讓空間保持遼闊、沉靜、有微光，而不幫使用者決定情緒。
- **減法合成與微失諧，沒有任何一段錄音。** 每一層都像樂譜上的一行（波形、音高、音量、濾波、顫音、左右聲道），由 App 現場演奏。Voyager 以減法合成把三角波的尖銳高頻用低通濾波削圓，再用 32 秒緩慢開合濾波與 ±5 cent（約 0.35 Hz）的左右微失諧，不用任何音檔就雕出暖類比太空合成器的絲絨寬廣感。
- **一刀一刀用耳朵刻出來。** 歷經多輪試聽稿與頻譜分析，一段段聽、一段段刪，直到剩下的聲音都不再搶注意力。
- **是傳說，不是療法。** 432 與 528 的故事是它們迷人的一部分，但這裡不宣稱任何療效。你的耳朵喜歡哪個，就選哪個。

## 為什麼是這個樣子：寧靜科技（Calm Technology）

整個黑洞主題的視覺與聲音，本質上遵循 Mark Weiser 提出的**寧靜科技**原則：好的介面大部分時間安靜待在注意力的「邊緣（periphery）」，只在需要你介入的那一刻才平順地滑進「中心（center）」。

- **眼角餘光讀狀態**：吸積盤轉速、context 轉紅、等你確認的琥珀呼吸、視窗 12 秒慢速流光，全都設計成不必停下來讀字就能感知。
- **用「變安靜」傳達休眠**：快取過期時黑洞熄滅、環境音退成極暗低呼吸，用消失本身當訊號，而不是跳彈窗打擾。
- **最小干擾是預設**：Quiet 為預設、彗星約三分鐘才飛過一次、不加固定拍點，全都是為了守住長時間工作的專注力。

## 怎麼做的

完全不改 App 本體，全部走 Claude Code 的標準外掛 API：一個分八道步驟繪製的 GPU 著色器主題、一行狀態列和幾個 hook。

```
hooks/register.tsx          theme, sound, status line, right-click menu; events → eight numbers for the shader
hooks/ambience.js           the six ambience scenes, the dormant one and the wake chord, as numbers the app synthesizes
  fill     context / limit
  calls    tool calls, mod 1024
  mode     busy + 2 × waiting for you + 4 × limit used up + 8 × cache expired
  agents   running subagents, 0 to 3
  evts     errors + 32 × compactions (each mod 32)
  mass     tool calls / 400
  fuel     5-hour limit left
  look     model + 4 × kind of the last tool + 28 × switched-off effects
hooks/scenes/black-hole.ts  the GPU shader, eight passes; only pass 3 touches every pixel
  pass 1  buffer (25×1)       disk phase and speed, turn length, neutron-star and dormant blends, clump in flight,
                              pointer and double-click, 5 bodies (3 planets, a star, a comet:
                              position, velocity, state), event clocks, subagent presence, model tint
  pass 2  buffer (480×300)    trails: each body splats its color, everything fades over ~0.7 s
  pass 3  picture             lensing (main hole + subagent holes) → companion star → halo
                              → disk back, bent into a hat → underside glow → photon ring → trails → horizon / neutron star
                              → jets → disk front → subagent hole shadows → tone map
  pass 4  shapes (novae)      supernova remnants at turns 5, 15, 50 and 100
  pass 5  shapes (spots)      hot spots, one per message
  pass 6  shapes (bodies)     planets, the star and the comet head
  pass 7  shapes (minis)      rings and halos of the subagent holes
  pass 8  shapes (edge)       the gold edge light: four thin strips along the window's sides
  passes 4–8 draw only small squares or thin strips around what they show, which is why it runs on any GPU
web/index.html              the same scene in WebGL2 + GLSL, state simulated in JavaScript
```

- **天體依真實重力飛行。** 位置與速度存在緩衝區裡，每一幀積分一次：兩個半隱式尤拉子步階，主黑洞與每個子代理黑洞各提供一股經軟化的 1/r² 引力，再加一點阻力，讓慢速軌道衰減成螺旋。
- **著色器最多只能從外掛接收八個數字**，所以多個訊號先打包進同一個數字，再到 GPU 上拆開。
- **透鏡效果**採用解析式的點質量偏折，不是測地線積分。伴星畫在被透鏡扭曲後的座標上，所以它的弧線與愛因斯坦環都由同一條公式順帶算出，不必另外計算。
- **帽子（1.6）**：黑洞上方的每個像素，改到「光被重力彎過來的那個半徑」去讀吸積盤，所以遠側的盤會包過黑影上方；下方則透出盤底的柔光。光落在哪裡，是事先依薄盤的解析式透鏡近似（Beloborodov 2002）擬合出的曲線，每個像素只多幾個乘法，盤面仍只取樣一次，所以守得住「任何 GPU」。工具呼叫丟進去的物質團也跟著彎。
- **吸積盤旋轉**採克卜勒轉速，用兩層交叉淡入淡出的紋理，即使跑上好幾個小時也不會捲成細環。
- **音效是數字，不是檔案。** 環境音、樂句與喚醒和弦都宣告在主題裡，由App自己合成，並交給它的喇叭選單控制。唯一的音檔是選用的額外音效（子代理併入的啾聲）。
