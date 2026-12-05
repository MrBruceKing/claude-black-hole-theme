<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>あの良き夜に穏やかに身をゆだねるな<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Claude デスクトップアプリの背後で、『インターステラー』に着想を得たブラックホールがリアルタイムに回る Claude Code プラグイン。Claude が何をしているか（作業中、あなたの返事待ち、使用モデル、利用枠の残り）を読み取り、重力と光に変えます。サブエージェントはその周りを公転し、エラーはジェットを噴き出し、惑星や恒星を投げ込むこともできます。**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#パフォーマンス)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | **日本語** | [한국어](README.ko.md) | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ ブラウザで試す" width="520"></a>

同じシーンを Web ページにしたもの。Claude の作業を再現するボタン付き。

[![ブラックホールの前で作業する Claude：ツール呼び出しが円盤に落ち、サブエージェントが周回する](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

『インターステラー』のガルガンチュアが今も忘れられないなら、このテーマはあなたのためのものです。ディスクにポインターを置くと時間がゆっくり流れます。ちょっとミラーの惑星のように。

> [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon) を拡張した、より完全な版です。発想は同じ、目の前で一緒に働くブラックホールですが、本物の物理現象をより多く取り込み（自転するブラックホールの D 字型の影、時空の引きずり、光子リング、潮汐破壊、ホットスポット、ジェット、地平面での重力赤方偏移）、すべての効果が Claude の実際の状態に応じて変化します。覚えるボタンはありません。すべて背景、ステータスライン、アプリ自身のスピーカーメニュー、そしてサウンド用の右クリックメニューの中で完結します。

## ステータスライン

入力欄の下の一行で、4 つの数値がひと目でわかります：どのマシンか、5 時間枠の残り、コンテキスト量、ターンタイマー（Claude の回答後はキャッシュのカウントダウンに切り替わり、残り 5 分で通知）。

![入力欄の下のステータスラインと各項目の説明](../../docs/status-line.jpg)

## 音を聴く

**アプリのタイトルバーにあるスピーカーメニュー**からサウンドをオンにしてください（音量 小 / 中 / 大、アンビエンス専用のスイッチ付き）。その後、任意のメッセージを右クリックするか `/config` を開いて、アンビエンスと完了音を選べます：

| Ambience | 聴こえる音 |
|---|---|
| **Deep Space**（ディープスペース、デフォルト） | 低い A のドローンに 1 オクターブ上の層を重ね（ノート PC のスピーカーでも届くようになっています）、ゆっくり明暗が変化する層、少量のブラウンノイズ、そして約 25 秒ごとに左右どちらかに振られて鳴る柔らかな高音のチャイム。 |
| **Focus**（フォーカス） | かすかな低い A の上に、左右のチャンネルで互いに逆方向へスイープするフィルターをかけたブラウンノイズ。純粋な質感のみで、メロディもチャイムもありません。 |
| **432 Hz Resonance**（432 Hz 共鳴） | A = 432 にチューニングされ約 10 秒ごとにうねる連続ドローン、わずかなステレオのきらめき、そして思い思いのランダムなタイミングで叩かれたり擦られたりするシンギングボウル。よく似た 3 つのバリエーションが 3〜5 分ごとに切り替わります。 |
| **528 Hz Bright**（528 Hz ブライト） | 528 Hz を中心にした同じ構成（切り替わる 3 つのバリエーションとランダムなボウル）で、より軽く明るい音色になり、うねりは浅くゆっくり（約 12 秒ごと）になります。 |

| Done sound | |
|---|---|
| **Classic**（クラシック、デフォルト） | A E A E、ゆったりとしたオルガンの掛け合い |
| **Falling**（フォーリング） | E B A、A へと降りて落ち着く音 |

**その他の合図と休眠：** 質問や許可プロンプトでは問いかけるように上昇して余韻を残し（B E）、コンテキストの圧縮では深いうねりの上で 2 オクターブ沈み込みます。1 時間離れると、サウンドもブラックホールと一緒に休眠状態に入り（低い 2 つの音がゆっくり揺れ、ときどきチャイムが鳴る）、メッセージを送ると戻ってきます。

https://github.com/user-attachments/assets/9beb5679-7387-470b-8051-d22b0a2f3879

[Web デモ](https://mrbruceking.github.io/claude-black-hole-theme/web/)では 4 種類のアンビエンスと 2 種類の完了音をすべて試せます。🔊 をオンにすると選択肢が表示されます。

<details>
<summary>サウンドの作り方</summary>

- **意識から消えるように作られています。** ビートはなく、急な変化もなく、チャイムはまれで柔らか。判断基準は、鳴っている間よりも止まったときに気づくかどうかでした。
- **ひとつのパレット、独立した層。** アンビエンスは合図と同じ少数の音（A B C D E、特に E が多め）を中心に組まれているため、合図がアンビエンスの上に被さるのではなく、その中に溶け込みます。Deep Space ではチャイムを完了モチーフより 1 オクターブ以上高く配置しているため、Claude の完了と聞き間違えることはありません。432 と 528 では、シンギングボウルがドローンのうねりとは無関係に鳴り、同じ部屋にいる 2 人目の奏者のように振る舞います。
- **録音は一切ありません。** 各層は少数の数値（波形、音程、音量、フィルター、トレモロ、パン）だけで構成され、アプリがリアルタイムに合成します。プラグインにはアンビエンス音声を同梱しておらず、音量やミュートはアプリ自身のスピーカーメニューで制御します。
- **耳で調整しました。** 約 50 本の短い試作をひとつずつ聴いて削り、注意を引く要素が何も残らなくなるまで仕上げました。
- **あくまでチューニングの違いです。** 432 Hz と 528 Hz は異なる基準ピッチの選択肢で、一方はより温かく、もう一方はより明るい響きになります。一番心地よく聴こえる方を選んでください。

</details>

## ハイライト

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> かつて私たちは空を見上げ、星々の中での自分たちの居場所に思いを馳せた<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **用があるときは呼びかける** | 権限の確認や質問が待っているあいだ、円盤が暗くなり、フォトンリングの周りに温かな琥珀色の光が脈打ち、そのすぐ外側にも淡い 2 つ目のリングが灯ります。席に戻ったとき、ひと目で分かります。 |
| 🧠 **数字のないコンテキストゲージ** | コンテキストが埋まるほどハローが大きくなります。85% で赤くなり、90% からはゆっくり脈打って、圧縮のタイミングを知らせます。 |
| ⛽ **5 時間の利用枠が燃料** | 使うほど円盤は薄く暗くなり、残りわずかになると最も明るい筋だけが残ります。5 時間または週間の利用枠を使い切ると、リセットされるまでブラックホールは中性子星に崩壊してパルサービームを振り回します。 |
| 🕳️ **サブエージェントは小さなブラックホールとして公転** | 実行中のサブエージェント（最大 3 つ）は、それぞれ独自のフォトンリングと重力レンズを持って大きなブラックホールを周回します。完了すると 2 秒かけて螺旋を描いて落ち込み、リングが閃き、ハローが燃え上がり、重力波が広がります。 |
| 💤 **キャッシュが冷えると眠りにつく** | Claude の最後の回答から 1 時間でプロンプトキャッシュが切れると、円盤はゆっくりと暗い残り火の輪へと燃え尽き、光子リングはわずかに息づくだけになり、音もそれに合わせて静まります。メッセージを送ると閃光とともに再び灯ります。 |
| 🪐 **惑星を投げる** | 何もない背景を長押しすると、カーソルの下に惑星が現れます。そっと離すと本物の重力が働き、潮汐で引き伸ばされ赤く染まりながら、数周かけてきつさを増す螺旋を描いていきます。**勢いよく弾けばスイングバイで飛び去ります。** 同時に最大 3 つ、それぞれ淡い軌跡を残し、互いに引き合うほか、サブエージェントのブラックホールも引力を及ぼします。事象の地平面を越える瞬間は決して見えません。落ち込む惑星は遠くの観測者から見えるように、縁で減速し、赤みを増しながら消えていきます。 |

<details>
<summary>ほかの 16 の効果</summary>

### Claude の状況が見える

| | |
|---|---|
| ⚙️ **作業中か待機中か** | Claude が忙しいあいだは円盤が速く回り、あなたの返事を待つあいだはゆっくり漂います。 |
| 🔥 **考えるほど熱くなる** | ターン開始から 30 秒で内側の円盤が熱を帯び、5 分後には青白く輝きます。 |
| 🎨 **ツール呼び出しを色で表示** | ツールを呼ぶたびに、縁から物質の塊が渦を巻いて流れ込みます。色は種類別で、shell は青、ファイル書き込みはオレンジ、Web は緑、読み取りはグレー、外へ出す操作は赤（git push、リリース、デプロイ、メッセージ送信）、委任は紫。落ち込む瞬間にフォトンリングが光ります。 |
| 🌈 **モデルごとに違う光** | 低い方から高い方へ四段階：Haiku は冷たい青、Sonnet は翡翠色、Opus は金白色、Fable 以上（Mythos も）は紫がかったピンク。知らないモデルには Opus の光が付きます。モデルを切り替えると、円盤の色がゆっくり変わります。 |
| ⚠️ **エラーはジェットになる** | エラーで終わったターンでは、両極から青白いジェットが 2 本噴き出します。 |
| 🗜️ **圧縮は収縮して跳ね返る** | ブラックホールが 1 秒足らずで縮んで自らの円盤を飲み込み、次の瞬間に閃光とともに跳ね返ります。衝撃波が星明かりを外側へ波打たせ、円盤は内側から以前より明るく再生します。 |
| 📈 **セッションとともに成長** | ツール呼び出し 400 回で最大 25% 大きくなります。新しいセッションでは再び小さく始まります。 |
| 🌀 **忙しいほど速く自転する** | 本物のブラックホールと同じように、これも自転しています。Claude が作業しているあいだは回転が速まり、回転する（カー）ブラックホールのように影の片側が D 字型に潰れ、星明かりが周囲へ引きずられ、円盤の内縁が内側へ寄り、隙間を越えて落ち込む細い流れだけが残ります。 |
| 💫 **メッセージごとにホットスポットが生まれる** | メッセージを送るたび、いて座 A* の周囲で観測されるフレアのように、円盤の内縁すぐ外側を周回する明るい点が加わります。数分かけて薄れ、同時に最大 3 つまで現れます。 |
| 🔆 **フルパワーでクエーサーに変わる** | 短時間にツール呼び出しが 8 回ほど続くと円盤が激しく輝き、2 本の長い黄金色のジェットが噴き出して、数秒間あたり一面を照らします。 |
| 🌟 **節目に超新星が残る** | 5、15、50、100 ターン目に、遠くの星が爆発し、そのセッションが終わるまで残る星雲を残します。回を追うごとに大きくなります。 |

### 遊べること

| | |
|---|---|
| ⭐ **恒星を投げる** | ダブルクリック：恒星が落ち込み、半径 3 つ分の内側で光る流れにちぎられ、巻きついてから潮汐破壊フレアとともに飲み込まれます。 |
| ⏳ **時間の遅れ** | 円盤の上にカーソルを置くと、そこだけ時間が遅くなります。ポインタの周りは回転がゆっくりになり、赤みを帯びます。クリックすると重力波が広がります。 |
| 💥 **隠し要素** | 15 秒以内に惑星を 3 つ食べさせてみてください。 |

### 雰囲気

| | |
|---|---|
| ☄️ **彗星** | 30 秒に一度ほど彗星が画面を横切り、軌道はブラックホールに曲げられ、尾は反対向きに伸びます。 |
| 🌗 **伴星の食** | 伴星が 2 分ごとに一周します。ブラックホールの背後では弧状に曲げられ、一直線に並ぶと完全なリングになります。 |

</details>

## ギャラリー：何が起きると何が見えるか

画像は[Web デモ](https://mrbruceking.github.io/claude-black-hole-theme/web/)から。ポインター効果（カーソル周りで曲がる星の光、ディスク上で遅くなる時間、クリックの重力波）は動きの中でだけ見えます。

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="モデルごとの光" width="100%"><br><b>モデルごとの光</b><br><sub>低い方から：Haiku は冷たい青、Sonnet は翡翠色、Opus は金白、Fable 以上は紫ピンク</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="あなた待ち" width="100%"><br><b>あなた待ち</b><br><sub>許可確認や質問が開いている：リングが呼吸</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="コンパクト" width="100%"><br><b>コンパクト</b><br><sub>コンテキスト圧縮：ディスクが飲み込まれ、また育つ</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="コンテキスト残りわずか" width="100%"><br><b>コンテキスト残りわずか</b><br><sub>上限の 85% で赤、90% から脈動</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="休眠中のブラックホール" width="100%"><br><b>休眠中のブラックホール</b><br><sub>最後の回答から 1 時間（キャッシュ期限切れ）：残り火</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="サブエージェント完了" width="100%"><br><b>サブエージェント完了</b><br><sub>完了すると螺旋を描いて合体、ハローが輝く</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="クエーサー" width="100%"><br><b>クエーサー</b><br><sub>短時間に約 8 回のツール呼び出し：金色のジェット</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="超新星" width="100%"><br><b>超新星</b><br><sub>5・15・50・100 ターン目：星雲が回ごとに大きくなる</sub></td></tr>
</table>

<details>
<summary>その他の状態：ツール呼び出し、燃料切れ間近、長いターン、熱いディスク、成長、エラー、惑星、恒星、彗星、中性子星</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="ツール呼び出し" width="100%"><br><b>ツール呼び出し</b><br><sub>呼び出しごと；塊は種類で色分け（緑＝Web）</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="燃料切れ間近" width="100%"><br><b>燃料切れ間近</b><br><sub>5 時間枠の残りが少ない：ディスクが薄暗く</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="長いターン、熱いディスク" width="100%"><br><b>長いターン、熱いディスク</b><br><sub>30 秒を超えるターン；5 分で青白く</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="成長" width="100%"><br><b>成長</b><br><sub>ツール呼び出しで質量増加：400 回で +25%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="エラー" width="100%"><br><b>エラー</b><br><sub>ターンがエラーで終わる：両極からジェット</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="惑星" width="100%"><br><b>惑星</b><br><sub>あなた：長押しして放す、または投げる</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="恒星" width="100%"><br><b>恒星</b><br><sub>あなた：ダブルクリック；潮汐で引き裂かれる</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="彗星" width="100%"><br><b>彗星</b><br><sub>30 秒ほどごとに、穴に曲げられて通過</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="中性子星" width="100%"><br><b>中性子星</b><br><sub>5 時間または週間の利用枠を使い切った状態</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## 仕組み

アプリには一切手を加えていません。すべて Claude Code の通常のプラグイン API だけで動いています：7 パスの GPU シェーダーを持つテーマ、ステータスライン、フック。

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

- **天体は本物の重力で飛びます。** 位置と速度はバッファに保持され、毎フレーム積分されます。半陰的オイラー法を 2 サブステップ、主ブラックホールと各サブエージェントのブラックホールからの softening 付き 1/r² の引力、そして遅い軌道が螺旋に崩れるよう少しの抵抗を加えています。
- **8 つの数値が上限です。** シェーダーが mod から受け取れる数がそれだけなので、複数の信号を 1 つにまとめ、GPU 側で取り出しています。
- **重力レンズ**は測地線の積分ではなく、点質量の解析的な偏向です。伴星はレンズ後の座標に描かれるので、その弧もアインシュタインリングも同じ式から無料で得られます。
- **円盤の回転**はケプラー回転で、2 枚のテクスチャ層をクロスフェードさせるため、何時間経っても細いリングに巻き込まれません。
- **サウンドはファイルではなく数値です。** アンビエンスとモチーフはテーマの中で宣言され、アプリ自身が合成し、アプリのスピーカーメニューで制御されます。音声ファイルとして用意されているのは、任意でオンにする 2 つの追加機能（merge chirp、wake chord）だけです。

## パフォーマンス

`claude plugin validate`：**どの GPU でも 30 fps で動作します**。視差効果を減らす設定、モバイル、または GPU の性能が足りない場合は、アプリが代わりに対応する静止画を表示します。

## オリジナルとの比較

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| 光の経路 | シュヴァルツシルト時空でのレイトレーシング | 解析的なレンズ効果 |
| ビュー | 5 つのカメラビューを巡回 | 構図を決めた 1 つのビューと伴星の食 |
| ライトモード | 写真のネガ | 意図的にダークのみ |
| ポインタ | 時間の遅れ、クリックで物質の流れを供給 | 時間の遅れ、クリックで重力波、**惑星と恒星を投げられる** |
| Claude の作業中 | 物質の流れ、リングの閃光 | **円盤の回転速度、ターンの熱、色付きのツール物質塊** |
| あなたを待つ間 | なし | **呼吸するフォトンリング** |
| モデル / 利用枠 | なし | **モデルごとの円盤色、5 時間枠が減ると円盤が薄くなる** |
| サブエージェント | なし | **公転する小さなブラックホール、完了で合体** |
| エラー / 圧縮 | なし | **極ジェット / 円盤が飲み込まれ再生** |
| キャッシュ切れ | シーンが赤方偏移 | **休眠状態に：円盤が残り火へと燃え尽きる** |
| 利用枠の使い切り | なし | **中性子星に崩壊** |
| サウンド | なし | **アプリのスピーカーメニューで 4 つのアンビエンスシーンとオルガンのモチーフ** |
| ステータスライン | なし | **マシン · 5 時間枠 · コンテキスト · キャッシュのカウントダウン** |

オリジナルはシュワルツシルト時空ですべての光線を正確に追跡し、5 つのカメラ視点を持っています。それが欲しいならオリジナルを。こちらは構図を一つに絞り、幅を広げました。より多くの物理現象と、セッションのあらゆる状態に応じて変わる画面です。

## インストール

> <i>“We’ll find a way… We always have.”</i><br>
> 道は見つかる。いつだってそうだった<br>
> <sub><i>Interstellar</i> (2014)</sub>

必要なもの：Claude Code 2.1.287 以降と、テーマシェーダーを再生できる GPU。背景はデスクトップアプリの Code タブに表示されます。インストールはアプリからでもターミナルからでもできます。

**デスクトップアプリ**：プロンプト欄の横の **+** をクリック → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`。アプリを終了して開き直してください。

**ターミナル**：

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

テーマはセッション開始のたびに自動で適用されます。`/blackhole` で再適用もできます。音を出すには、タイトルバーのスピーカーをクリックしてください。

通常の Claude Code プラグインで、アプリ本体は変更しません。別のテーマを選べばオフになり、削除は `claude plugin uninstall black-hole-theme@black-hole-theme`。

<details>
<summary>インストールしたのにブラックホールが見えない？</summary>

- バージョンを確認：`claude --version` が 2.1.287 以降であることを確認してください。
- 背景が表示されるのはデスクトップアプリの **Code** タブのみです。チャットタブやターミナルには表示されません。
- システム設定で**視差効果を減らす**がオンになっている場合や、GPU の処理が追いつかない場合は、代わりに静止画が表示されます。
- インストール後にアプリを終了して再起動し、`/blackhole` と入力してテーマを再適用してください。
- 音が出ない場合は、タイトルバーのスピーカーをクリックしてください。そこでオンにするまでテーマはミュートになっています。

</details>

**プライバシー**：すべてお使いのコンピュータ上でローカルに動作し、プラグインはネットワーク通信を一切行いません。参照するのはイベント信号（ツール名と回数、モデル、コンテキストのサイズと上限）のみで、プロンプトやファイル、Claude の返答を見ることはありません。

**免責事項**：個人による非公式プラグインです。Anthropic によって制作、承認、またはサポートされているものではありません。

## 設定

インストール時に尋ねられ、あとから `/config` でいつでも変更できます。

| 設定 | 既定値 | 内容 |
|---|---|---|
| Context limit | 400,000 | 満杯とみなすコンテキストサイズ（ハローの大きさ、85% から赤） |
| Comets | オン | 30 秒に一度ほど彗星が通過 |
| Companion eclipse | オン | 伴星とそのレンズ効果の弧 |
| Planet trails | オン | 飛ぶ惑星の後ろに残る淡い軌跡 |
| Frosted glass | オン | ブラックホールと会話のあいだの薄いすりガラス。オフにするとくっきりした星空 |
| Status line | オン | プロンプト欄の下の 1 行 |
| Merge chirp | オフ | サブエージェントのブラックホールが合体するときに鳴る、短く駆け上がるチャープ音。アプリのスピーカーメニューではなくシステムのスピーカーから再生されます |
| Ambience | deep space | 作業中に背後で流れる音: deep space、focus、432 resonance または 528 bright（[音を聴く](#音を聴く)を参照）。右クリックメニューでの選択がこちらより優先されます |
| Done sound | classic | Claude の完了時に鳴るオルガンモチーフ: classic (A E A E) または falling (E B A)。右クリックメニューにもあります |
| Wake chord | オフ | 休眠中のブラックホールを再び灯したときに鳴るオルガンの和音。アプリのスピーカーメニューではなくシステムのスピーカーから再生されます |

## ロードマップ

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> 人類は地球で生まれた。だが、ここで死ぬ運命ではない<br>
> <sub><i>Interstellar</i> (2014)</sub>

ここまでのすべての表現は、最高評価の「どの GPU でも動く」を保っています。重い表現は、速い GPU 向けの**高画質**設定の後ろに置き、デフォルトはオフ。ノート PC に負担をかけません。

**より重い描画（任意、速い GPU 向け）**

- [ ] 本物のレイトレーシング：解析的なレンズ効果の代わりに、回転するブラックホールの[カー計量](https://en.wikipedia.org/wiki/Kerr_metric)に沿って光路を積分します。[インターステラーの DNGR レンダラー](https://arxiv.org/abs/1502.03808)と同じやり方です
- [ ] 高次のフォトンリング（円盤の 2 番目、3 番目の像。回を追うごとに細くなる）
- [ ] 完全な相対論的な色：重力赤方偏移と[ドップラービーミング](https://en.wikipedia.org/wiki/Relativistic_beaming)を、色味ではなくスペクトルのシフトとして表現
- [ ] 乱流を持つ高解像度の円盤とブルーム
- [ ] 正面から真横まで、ゆっくり漂うカメラアングル

**さらなる宇宙現象**

- [ ] 惑星同士の衝突：合体するか、破片のリングに砕け散る
- [ ] [三体問題](https://en.wikipedia.org/wiki/Three-body_problem)のカオス：惑星とサブエージェントのブラックホールが引っ張り合い、どれかが弾き出される
- [ ] [連星ブラックホール](https://en.wikipedia.org/wiki/Binary_black_hole)の合体（インスパイラル）：2 つのサブエージェントが同時に終わると、互いに速く回り込み、より大きなチャープ音とともに合体
- [ ] [キロノバ](https://en.wikipedia.org/wiki/Kilonova)：燃料切れの中性子星がサブエージェントのブラックホールを飲み込む
- [ ] [エルゴ領域](https://en.wikipedia.org/wiki/Ergosphere)と[ペンローズ過程](https://en.wikipedia.org/wiki/Penrose_process)：惑星が回転するブラックホールをかすめ、来たときより速く去っていく
- [ ] 中性子星の[マグネター](https://en.wikipedia.org/wiki/Magnetar)フレア
- [ ] [マイクロレンズ](https://en.wikipedia.org/wiki/Gravitational_microlensing)：背景の星がブラックホールの後ろを通るとき明るくなる
- [ ] 自転とともに歳差運動するジェット
- [ ] 地平線にかすかに揺らぐ[ホーキング放射](https://en.wikipedia.org/wiki/Hawking_radiation)（現実にはあまりに弱く、それがネタです）
- [ ] [ワームホール](https://en.wikipedia.org/wiki/Wormhole)のイースターエッグ

**設定**

- [ ] モデルごとのコンテキスト上限の設定

アイデアやプルリクエストは [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) で歓迎します。

## クレジットとライセンス

- **作者**：Bruce Po Shu King（[MrBruceKing](https://github.com/MrBruceKing)）。
- **コード**：MIT、© 2026 Bruce Po Shu King。[LICENSE](../../LICENSE) を参照。
- **元のアイデア**：Olivier BERTHIER Msc（[MoebiuS451](https://github.com/MoebiuS451)）の [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)（MIT）。Claude デスクトップアプリの背後にブラックホールを置き、その影の周りにコンテキストゲージを描くというものです。このリポジトリのそれ以外はすべてオリジナルです。
- **物理**：[シュヴァルツシルト](https://en.wikipedia.org/wiki/Schwarzschild_metric)ブラックホール周りの光の曲がり（Karl Schwarzschild、1916）、[カー](https://en.wikipedia.org/wiki/Kerr_metric)ブラックホールの自転（Roy Kerr、1963）、[いて座 A*](https://en.wikipedia.org/wiki/Sagittarius_A*) の周りで観測されるホットスポット、そして[潮汐破壊現象](https://en.wikipedia.org/wiki/Tidal_disruption_event)。レンズ効果は解析的な近似であり、完全な測地線のレイトレーシングではありません。ビジュアルの参考：薄い降着円盤の公開されている科学的レンダリング。たとえば [NASA のブラックホール可視化](https://svs.gsfc.nasa.gov/13326)。
- **インスピレーション**：映画[『インターステラー』](https://en.wikipedia.org/wiki/Interstellar_(film))（*Interstellar*、2014）。監督は[クリストファー・ノーラン](https://en.wikipedia.org/wiki/Christopher_Nolan)、[音楽](https://en.wikipedia.org/wiki/Interstellar_(soundtrack))は[ハンス・ジマー](https://en.wikipedia.org/wiki/Hans_Zimmer)、科学顧問は物理学者の[キップ・ソーン](https://en.wikipedia.org/wiki/Kip_Thorne)。作中のブラックホール「ガルガンチュア」は、一世代の人々にブラックホールの姿を思い描かせました。この映画の画像、映像、音楽、その他の素材は一切使っておらず、このプロジェクトは映画や制作者とは無関係です。
- **フォント**：透かし、ソーシャルプレビュー、デモのパネルタイトルは [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter) で組んでいます。[台湾国家宇宙センター（TASA）](https://www.tasa.org.tw/en-US)の依頼で [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection) がデザインしたオープンソース書体で、SIL Open Font License 1.1 です（[`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)）。
- **`hooks/make-colors.js`**：Claude Code のプラグイン作成キット由来のカラーヘルパー。
- **制作**：Claude（Anthropic）と Gemini（Google）。Gemini は自転、時空の引きずり、圧縮の効果の一部を下書きし、シェーダーをレビューしました。

## リンク

- **このプロジェクト**：[リポジトリ](https://github.com/MrBruceKing/claude-black-hole-theme) · [ライブ Web デモ](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [リリース](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [ゲストブック](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **オリジナル**：[MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**：[プラグイン](https://code.claude.com/docs/en/plugins) · [プラグインマーケットプレイス](https://code.claude.com/docs/en/plugin-marketplaces) · [プラグインの検索とインストール](https://code.claude.com/docs/en/discover-plugins)
- **科学**：[イベント・ホライズン・テレスコープ](https://eventhorizontelescope.org/) · [NASA：ブラックホール](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808)（James、von Tunzelmann、Franklin、Thorne、2015）
- **映画**：[『インターステラー』](https://en.wikipedia.org/wiki/Interstellar_(film)) · [クリストファー・ノーラン](https://en.wikipedia.org/wiki/Christopher_Nolan) · [ハンス・ジマー](https://en.wikipedia.org/wiki/Hans_Zimmer) · [キップ・ソーン](https://en.wikipedia.org/wiki/Kip_Thorne)
