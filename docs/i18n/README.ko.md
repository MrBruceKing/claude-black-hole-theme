<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>순순히 어두운 밤을 받아들이지 마오<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Claude 데스크톱 앱 뒤에 《인터스텔라》에서 영감을 받은 블랙홀을 실시간으로 띄우는 Claude Code 플러그인. Claude가 하는 일(작업 중인지, 당신을 기다리는지, 어떤 모델인지, 한도가 얼마나 남았는지)을 읽어 중력과 빛으로 바꿉니다. 서브에이전트는 그 주위를 공전하고, 오류는 제트를 뿜고, 행성과 별을 던져 넣을 수도 있습니다.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.4.0-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#성능)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | **한국어** | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ 브라우저에서 체험하기" width="520"></a>

같은 장면을 웹 페이지로 옮겼고, Claude의 작업을 흉내 내는 버튼이 있습니다.

[![블랙홀 앞에서 일하는 Claude: 도구 호출이 원반으로 떨어지고 서브에이전트가 공전한다](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

〈인터스텔라〉의 가르강튀아가 오래 기억에 남았다면, 이 테마는 당신을 위한 것입니다. 원반 위에 포인터를 올리면 시간이 느려집니다. 밀러 행성처럼요.

> [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)을 확장한, 더 완전한 버전입니다. 작업하는 화면 앞의 블랙홀이라는 발상은 같지만, 실제 물리 현상을 더 많이 담았고(회전하는 블랙홀의 D자형 그림자, 시공간 끌림, 광자 고리, 조석 붕괴, 핫스팟, 제트, 사건의 지평선에서의 중력 적색편이) 모든 효과가 Claude의 실제 상태에 따라 바뀝니다. 익힐 버튼은 없습니다. 모든 것이 배경, 상태 표시줄, 앱 자체의 스피커 메뉴, 그리고 소리용 오른쪽 클릭 메뉴 안에 있습니다.

## 상태 표시줄

입력창 아래 한 줄에서 네 가지를 한눈에: 어느 컴퓨터인지, 5시간 한도 잔량, 컨텍스트 크기, 턴 타이머(Claude가 답한 뒤에는 캐시 카운트다운으로 바뀌고, 5분 남으면 토스트 알림).

![입력창 아래 상태 표시줄과 각 항목 설명](../../docs/status-line.jpg)

## 들어 보기

**앱 제목 표시줄의 스피커 메뉴**에서 소리를 켜세요(음량 낮음 / 중간 / 높음, 별도의 앰비언스 스위치 포함). 그런 다음 아무 메시지나 오른쪽 클릭하거나 `/config`를 열어 앰비언스와 완료음을 고를 수 있습니다.

| Ambience | 들리는 소리 |
|---|---|
| **Deep Space** (깊은 우주, 기본값) | 낮은 A 드론에 한 옥타브 위 레이어(노트북 스피커에서도 들리도록)를 더하고, 천천히 밝아졌다 어두워지는 레이어, 약간의 브라운 노이즈, 그리고 약 25초마다 왼쪽이나 오른쪽으로 패닝되어 울리는 부드럽고 높은 종소리가 어우러집니다. |
| **Focus** (집중) | 희미한 낮은 A 음 위로, 양쪽 채널의 브라운 노이즈 필터가 서로 반대 방향으로 쓸고 지나갑니다. 멜로디도 종소리도 없는 순수한 질감입니다. |
| **432 Hz Resonance** (432 Hz 공명) | A = 432에 맞춘 지속적인 드론이 약 10초마다 부풀어 오르고, 은은한 스테레오 반짝임과 함께 두드리거나 문지른 싱잉볼 소리가 제각각 무작위 순간에 울립니다. 비슷한 세 가지 변주가 3분에서 5분마다 순환합니다. |
| **528 Hz Bright** (528 Hz 밝은 톤) | 528 Hz를 중심으로 한 같은 구성(세 가지 순환 변주, 무작위 싱잉볼)이지만 더 가볍고 밝으며, 부풀어 오르는 폭이 얕고 느립니다(약 12초마다). |

| Done sound | |
|---|---|
| **Classic** (기본값) | A E A E, 느린 오르간 문답 선율 |
| **Falling** | E B A, A 음으로 내려오며 마무리 |

**다른 신호와 휴면 상태:** 질문이나 권한 요청이 뜨면 올라가며 여운을 남기고(B E), 컨텍스트 압축 시에는 깊은 울림 위로 두 옥타브 아래로 가라앉습니다. 한 시간 동안 자리를 비우면 소리도 블랙홀과 함께 휴면 상태에 들어가고(느리게 흔들리는 두 낮은 음과 가끔 울리는 종소리), 메시지를 보내면 다시 돌아옵니다.

https://github.com/user-attachments/assets/7f36325a-1db4-4e68-9d15-a31f02975815

[웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/)에서 네 가지 앰비언스와 두 가지 완료음을 모두 들어 볼 수 있습니다. 🔊 버튼을 켜면 선택지가 나타납니다.

<details>
<summary>소리를 만든 방식</summary>

- **잊히도록 만들었습니다.** 박자도, 갑작스러운 소리도 없고, 종소리는 드물고 부드럽습니다. 재생 중일 때보다 멈췄을 때 더 존재감이 느껴지는지를 기준으로 삼았습니다.
- **하나의 음계, 독립된 레이어.** 앰비언스는 신호음과 같은 몇 개의 음(A B C D E, 그중 E가 가장 자주 나옴)을 중심으로 짜여 있어 신호음이 앰비언스 위에 얹히는 대신 그 안에 자연스럽게 놓입니다. Deep Space에서 종소리는 완료 선율보다 한 옥타브 이상 높은 곳에 두어 Claude의 작업 완료 소리로 착각하지 않게 했습니다. 432와 528에서 싱잉볼은 드론의 파동을 따르지 않고, 마치 방 안의 두 번째 연주자처럼 독립적으로 울립니다.
- **녹음된 소리는 하나도 없습니다.** 각 레이어는 앱이 실시간으로 합성하는 몇 개의 숫자(파형, 음높이, 음량, 필터, 트레몰로, 패닝)로 이루어져 있습니다. 플러그인에는 앰비언스 오디오 파일이 전혀 들어 있지 않으며, 앱 자체의 스피커 메뉴가 음량과 음소거를 제어합니다.
- **귀로 직접 다듬었습니다.** 약 50개의 짧은 시안을 하나씩 들어 보고 덜어 내며, 주의를 끄는 요소가 하나도 남지 않을 때까지 손봤습니다.
- **단순한 조율 선택입니다.** 432 Hz와 528 Hz는 서로 다른 기준 피치로, 하나는 더 따뜻하고 다른 하나는 더 밝게 들립니다. 귀에 가장 듣기 좋은 쪽을 고르시면 됩니다.

</details>

## 주요 기능

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> 우리는 하늘을 올려다보며 별들 사이에서 우리의 자리를 궁금해하곤 했다<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **필요하면 부릅니다** | 권한 확인이나 질문이 당신을 기다리는 동안 원반이 어두워지고, 광자 고리 주위로 따뜻한 호박빛 광채가 맥동하며 바로 바깥쪽에 더 희미한 두 번째 고리가 켜집니다. 자리로 돌아오면 한눈에 알 수 있습니다. |
| 🧠 **숫자 없는 컨텍스트 게이지** | 컨텍스트가 차오를수록 후광이 커집니다. 85%부터 붉어지고, 90%부터는 천천히 맥동하며 압축을 권합니다. |
| ⛽ **5시간 한도가 곧 연료입니다** | 한도를 많이 쓸수록 원반이 얇고 어두워집니다. 거의 바닥나면 가장 밝은 줄기만 남습니다. 5시간 한도나 주간 한도를 다 쓰면, 초기화될 때까지 블랙홀이 중성자별로 붕괴하고 펄서 빔이 휩쓸고 지나갑니다. |
| 🕳️ **서브에이전트는 작은 블랙홀로 공전합니다** | 실행 중인 서브에이전트(최대 세 개)가 각자의 광자 고리와 렌즈 효과를 지닌 채 큰 블랙홀을 돕니다. 작업이 끝나면 2초에 걸쳐 나선을 그리며 합쳐지고, 고리가 번쩍이고, 후광이 타오르며 중력파가 퍼져 나갑니다. |
| 💤 **식은 캐시는 블랙홀을 잠들게 합니다** | Claude의 마지막 답변 후 한 시간이 지나면 프롬프트 캐시가 만료됩니다. 원반은 느리고 희미한 잔불 고리로 타들어 가고, 광자 고리는 겨우 숨만 쉬며, 소리도 함께 조용해집니다. 메시지를 보내면 번쩍이며 다시 불이 켜집니다. |
| 🪐 **행성 던지기** | 빈 배경을 길게 누르면 커서 아래에 행성이 나타납니다. 살며시 놓으면 실제 중력이 행성을 몇 바퀴 돌리며 점점 조여드는 나선으로 끌고 가고, 조석력에 늘어나며 붉게 변합니다. **빠르게 던지면 스윙바이로 튕겨 나갑니다.** 동시에 세 개까지, 각각 희미한 궤적을 남기며 서로 끌어당기고 서브에이전트 블랙홀도 행성을 끌어당깁니다. 사건의 지평선을 넘어가는 모습은 결코 보이지 않습니다. 먼 관측자에게 보이듯, 떨어지는 행성은 가장자리에서 느려지고 붉어지다가 서서히 사라집니다. |

<details>
<summary>나머지 효과 16가지</summary>

### Claude가 무엇을 하는지 보여 줍니다

| | |
|---|---|
| ⚙️ **작업 중 또는 대기 중** | Claude가 바쁠 때 원반이 빠르게 돌고, 당신을 기다릴 때는 천천히 흘러갑니다. |
| 🔥 **오래 생각할수록 뜨겁게 타오릅니다** | 한 턴이 시작되고 30초가 지나면 안쪽 원반이 달아오르고, 5분이 지나면 청백색으로 빛납니다. |
| 🎨 **도구 호출을 색으로** | 도구를 호출할 때마다 물질 덩어리가 가장자리에서 나선을 그리며 빨려 들어오고, 종류별로 색이 다릅니다. 셸은 파랑, 파일 쓰기는 주황, 웹은 초록, 읽기는 회색, 밖으로 내보내는 작업은 빨강(git push, 릴리스, 배포, 메시지 발송), 위임은 보라입니다. 덩어리가 떨어질 때 광자 고리가 번쩍입니다. |
| 🌈 **모델마다 고유한 빛** | 낮은 쪽부터 높은 쪽까지 네 단계입니다. Haiku는 차가운 파랑, Sonnet은 비취색, Opus는 금백색, Fable 이상(Mythos 포함)은 보라빛 분홍입니다. 알 수 없는 모델은 Opus의 빛을 받습니다. 모델을 바꾸면 원반 색이 천천히 바뀝니다. |
| ⚠️ **오류는 제트를 뿜습니다** | 오류로 끝난 턴은 양극에서 청백색 제트 두 줄기를 쏘아 냅니다. |
| 🗜️ **압축은 수축했다가 되튑니다** | 블랙홀이 1초도 안 되어 움츠러들며 자신의 원반을 삼킨 뒤 섬광과 함께 되튑니다. 충격파가 별빛을 바깥으로 일렁이게 하고, 원반이 안쪽에서 이전보다 더 밝게 다시 자라납니다. |
| 📈 **세션과 함께 자랍니다** | 도구 호출 400회에서 최대 25%까지 커집니다. 새 세션은 다시 작게 시작합니다. |
| 🌀 **바쁠수록 더 빠르게 회전합니다** | 실제 블랙홀이 자전하듯 이 블랙홀도 회전합니다. Claude가 작업하는 동안 더 빠르게 돌면서 회전하는(커) 블랙홀처럼 그림자 한쪽이 D 모양으로 납작해지고, 별빛이 주위로 끌려가며, 원반의 안쪽 가장자리가 안으로 당겨져 틈을 가로질러 떨어지는 가느다란 줄기만 남습니다. |
| 💫 **메시지마다 뜨거운 점이 남습니다** | 메시지를 보낼 때마다 궁수자리 A* 주변에서 관측되는 플레어처럼 원반의 안쪽 가장자리 바로 바깥을 도는 밝은 점이 생깁니다. 몇 분에 걸쳐 서서히 사라지며, 동시에 세 개까지 유지됩니다. |
| 🔆 **최대 출력에서는 퀘이사가 됩니다** | 도구 호출이 여덟 번가량 빠르게 이어지면 원반이 타오르고, 긴 황금빛 제트 두 줄기가 뻗어 나가며 몇 초 동안 주변이 환하게 밝아집니다. |
| 🌟 **이정표마다 초신성이 남습니다** | 5번째, 15번째, 50번째, 100번째 턴에 먼 별이 폭발해 세션이 끝날 때까지 남는 성운을 남깁니다. 매번 이전보다 더 큽니다. |

### 가지고 놀기

| | |
|---|---|
| ⭐ **별 던지기** | 더블 클릭하면 별이 떨어져 들어옵니다. 세 반지름 안에서 빛나는 흐름으로 찢기고, 감겨 돌다가 조석 파괴 섬광과 함께 삼켜집니다. |
| ⏳ **시간 지연** | 원반 위에 마우스를 올리면 그곳의 시간이 느려집니다. 포인터 주변에서 더 느리게 돌고 붉어집니다. 클릭하면 중력파가 퍼집니다. |
| 💥 **이스터 에그** | 15초 안에 행성 세 개를 먹여 보세요. |

### 분위기

| | |
|---|---|
| ☄️ **혜성** | 30초에 한 번쯤 혜성이 화면을 가로지릅니다. 경로는 블랙홀에 휘고, 꼬리는 블랙홀 반대편을 향합니다. |
| 🌗 **동반성 식** | 2분마다 동반성이 한 바퀴 돕니다. 블랙홀 뒤에서는 호로 휘고, 일직선이 되면 완전한 고리가 됩니다. |

</details>

## 갤러리: 무엇이 무엇을 일으키나

[웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/)에서 캡처했습니다. 포인터 효과(커서 주변에서 휘는 별빛, 원반 위에서 느려지는 시간, 클릭 시 중력파)는 움직일 때만 보입니다.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="모델마다 다른 빛" width="100%"><br><b>모델마다 다른 빛</b><br><sub>낮은 쪽부터: Haiku 차가운 파랑, Sonnet 비취색, Opus 금백색, Fable 이상 보라분홍</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="승인 대기" width="100%"><br><b>승인 대기</b><br><sub>권한 요청이나 질문이 열림: 고리가 숨 쉬듯 빛남</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="압축" width="100%"><br><b>압축</b><br><sub>컨텍스트 압축: 원반이 삼켜졌다 다시 자람</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="컨텍스트 거의 참" width="100%"><br><b>컨텍스트 거의 참</b><br><sub>한도의 85%부터 빨강, 90%부터 맥동</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="휴면 블랙홀" width="100%"><br><b>휴면 블랙홀</b><br><sub>마지막 답변 후 1시간(캐시 만료): 잔불</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="서브에이전트 완료" width="100%"><br><b>서브에이전트 완료</b><br><sub>끝나면 나선으로 합쳐지고 헤일로가 번쩍</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="퀘이사" width="100%"><br><b>퀘이사</b><br><sub>짧은 시간에 도구 호출 약 8번: 황금빛 제트</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="초신성" width="100%"><br><b>초신성</b><br><sub>5·15·50·100번째 턴: 성운이 매번 더 커짐</sub></td></tr>
</table>

<details>
<summary>더 많은 상태: 도구 호출, 연료 부족, 긴 턴, 뜨거운 원반, 성장, 오류, 행성, 항성, 혜성, 중성자별</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/tool-clump.jpg" alt="도구 호출" width="100%"><br><b>도구 호출</b><br><sub>호출할 때마다; 덩어리는 종류별 색(초록 = 웹)</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/fuel-low.jpg" alt="연료 부족" width="100%"><br><b>연료 부족</b><br><sub>5시간 한도가 얼마 안 남음: 원반이 옅고 어두움</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/hot.jpg" alt="긴 턴, 뜨거운 원반" width="100%"><br><b>긴 턴, 뜨거운 원반</b><br><sub>30초를 넘긴 턴; 5분 뒤 청백색</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/growth.jpg" alt="성장" width="100%"><br><b>성장</b><br><sub>도구 호출이 질량을 더함: 400회에 +25%</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="오류" width="100%"><br><b>오류</b><br><sub>턴이 오류로 끝남: 양극 제트</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="행성" width="100%"><br><b>행성</b><br><sub>직접: 길게 눌렀다 놓거나 던지기</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="항성" width="100%"><br><b>항성</b><br><sub>직접: 더블클릭; 조석력에 찢어짐</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/comet.webp" alt="혜성" width="100%"><br><b>혜성</b><br><sub>30초쯤마다 블랙홀에 휘어지며 지나감</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="중성자별" width="100%"><br><b>중성자별</b><br><sub>5시간 또는 주간 한도를 모두 사용함</sub></td><td width="50%" valign="top"></td></tr>
</table>

</details>

## 작동 원리

앱은 전혀 건드리지 않습니다. 모두 Claude Code의 일반 플러그인 API로 동작합니다: 7패스 GPU 셰이더를 가진 테마, 상태 표시줄, 훅.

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

- **천체는 실제 중력으로 날아갑니다.** 위치와 속도는 버퍼에 저장되어 매 프레임 적분됩니다. 반암시적 오일러 2단계, 주 블랙홀과 각 서브에이전트 블랙홀에서 오는 완화된 1/r² 인력, 느린 궤도가 나선으로 줄어들게 하는 약간의 항력을 씁니다.
- **여덟 개의 숫자가 한계입니다.** 셰이더가 모드로부터 받을 수 있는 값이 그만큼이라, 여러 신호를 하나로 묶어 GPU에서 풀어 씁니다.
- **렌즈 효과**는 측지선 적분이 아니라 점질량 편향의 해석식입니다. 동반성은 렌즈로 휜 좌표에 그려지므로, 호와 아인슈타인 고리가 같은 공식에서 공짜로 나옵니다.
- **원반 회전**은 케플러 회전이며 두 텍스처 층을 교차 페이드해서, 몇 시간이 지나도 가는 고리로 감기지 않습니다.
- **소리는 파일이 아니라 숫자입니다.** 앰비언스와 선율은 테마에 선언되어 있어 앱이 직접 합성하고, 앱의 스피커 메뉴가 이를 제어합니다. 오디오 파일은 선택적으로 켤 수 있는 두 가지 추가 효과(merge chirp, wake chord)뿐입니다.

## 성능

`claude plugin validate`: **어떤 GPU에서도 30fps로 동작**합니다. 동작 줄이기 설정을 켰거나, 모바일이거나, GPU가 감당하지 못하면 앱이 해당하는 정지 이미지를 대신 보여 줍니다.

## 원작과의 비교

| | claude-desktop-event-horizon | Black Hole Theme |
|---|---|---|
| 빛의 경로 | 슈바르츠실트 시공간에서 광선 추적 | 해석적 렌즈 효과 |
| 시점 | 카메라 뷰 다섯 개를 순환 | 하나의 구성된 뷰와 동반성 식 |
| 라이트 모드 | 사진 네거티브 | 의도적으로 다크 전용 |
| 포인터 | 시간 지연, 클릭하면 물질 흐름 공급 | 시간 지연, 클릭하면 파동, **행성과 별 던지기** |
| Claude 작업 중 | 물질의 흐름, 고리 번쩍임 | **원반 속도, 턴 열기, 색깔 있는 도구 덩어리** |
| 당신을 기다릴 때 | 없음 | **숨 쉬는 광자 고리** |
| 모델 / 한도 | 없음 | **모델별 원반 색, 5시간 한도가 줄면 원반이 얇아짐** |
| 서브에이전트 | 없음 | **공전하는 작은 블랙홀, 끝나면 합쳐짐** |
| 오류 / 압축 | 없음 | **극 제트 / 원반이 삼켜졌다 다시 자람** |
| 식은 캐시 | 장면이 적색편이 | **휴면 상태: 원반이 잔불로 타들어 감** |
| 한도 소진 | 없음 | **중성자별로 붕괴** |
| 소리 | 없음 | **앱 스피커 메뉴로 조절하는 네 가지 앰비언스 장면과 오르간 선율** |
| 상태 표시줄 | 없음 | **컴퓨터 · 5시간 한도 · 컨텍스트 · 캐시 카운트다운** |

원작은 슈바르츠실트 시공간에서 모든 광선을 정확히 추적하고 다섯 가지 카메라 시점을 제공합니다. 그것을 원한다면 원작을 쓰세요. 이 버전은 하나의 구도를 지키면서 폭을 넓혔습니다. 더 많은 물리 현상, 그리고 세션의 모든 상태에 따라 바뀌는 화면입니다.

## 설치

> <i>“We’ll find a way… We always have.”</i><br>
> 우리는 방법을 찾을 거야. 늘 그래왔듯이<br>
> <sub><i>Interstellar</i> (2014)</sub>

요구 사항: Claude Code 2.1.287 이상, 테마 셰이더를 재생할 수 있는 GPU. 배경은 데스크톱 앱의 Code 탭에 표시되며, 설치는 앱에서도 터미널에서도 할 수 있습니다.

**데스크톱 앱**: 프롬프트 입력창 옆의 **+** 클릭 → **Plugins** → **Add marketplace** → `MrBruceKing/claude-black-hole-theme` → **Add plugin** → `black-hole-theme`. 앱을 완전히 종료한 뒤 다시 엽니다.

**터미널**:

```bash
claude plugin marketplace add MrBruceKing/claude-black-hole-theme
claude plugin install black-hole-theme@black-hole-theme
```

테마는 매 세션 시작 때 자동으로 적용되며, `/blackhole`로 다시 적용할 수 있습니다. 소리를 들으려면 제목 표시줄의 스피커를 클릭하세요.

일반 Claude Code 플러그인이며 앱 자체는 수정하지 않습니다. 다른 테마를 고르면 꺼지고, 제거는 `claude plugin uninstall black-hole-theme@black-hole-theme`.

<details>
<summary>설치했는데 블랙홀이 보이지 않나요?</summary>

- 버전을 확인하세요: `claude --version`이 2.1.287 이상이어야 합니다.
- 배경은 데스크톱 앱의 **Code** 탭에서만 표시되며, 채팅 탭이나 터미널에서는 보이지 않습니다.
- 시스템 설정에서 **동작 줄이기**가 켜져 있거나 GPU 성능이 부족하면 대신 정지 이미지가 표시됩니다.
- 설치 후 앱을 완전히 종료했다가 다시 연 다음, `/blackhole`을 입력해 테마를 다시 적용해 보세요.
- 소리가 나지 않나요? 제목 표시줄의 스피커를 클릭하세요. 거기서 켜기 전까지는 테마가 무음 상태입니다.

</details>

**개인정보 보호**: 모든 것이 사용자의 컴퓨터에서 로컬로 실행되며, 플러그인은 네트워크 요청을 전혀 보내지 않습니다. 이벤트 신호(도구 이름과 횟수, 모델, 컨텍스트 크기와 한도)만 확인할 뿐 프롬프트, 파일, Claude의 답변은 절대 보지 않습니다.

**면책 조항**: 개인이 만든 비공식 플러그인입니다. Anthropic이 제작, 보증 또는 지원하지 않습니다.

## 설정

설치할 때 묻고, 언제든 `/config`에서 바꿀 수 있습니다.

| 설정 | 기본값 | 기능 |
|---|---|---|
| 컨텍스트 한도 | 400,000 | 가득 찬 것으로 간주할 컨텍스트 크기(후광 크기, 85%부터 붉어짐) |
| 혜성 | 켬 | 30초에 한 번쯤 혜성 등장 |
| 동반성 식 | 켬 | 동반성과 렌즈로 휜 호 |
| 행성 궤적 | 켬 | 날아가는 행성 뒤의 희미한 궤적 |
| 젖빛 유리 | 켬 | 블랙홀과 대화 사이의 옅은 젖빛 유리. 끄면 흐림 없는 선명한 하늘 |
| 상태 표시줄 | 켬 | 프롬프트 입력창 아래의 줄 |
| Merge chirp | 끔 | 서브에이전트 블랙홀이 합쳐질 때 울리는 짧고 올라가는 처프음. 앱의 스피커 메뉴가 아니라 시스템 스피커로 재생됩니다 |
| Ambience | deep space | 작업 배경에 재생되는 소리: deep space, focus, 432 resonance 또는 528 bright([들어 보기](#들어-보기) 참고). 오른쪽 클릭 메뉴에서 선택한 항목이 이 설정보다 우선합니다 |
| Done sound | classic | Claude가 작업을 마쳤을 때 울리는 오르간 모티프: classic (A E A E) 또는 falling (E B A). 오른쪽 클릭 메뉴에도 있습니다 |
| Wake chord | 끔 | 휴면 상태의 블랙홀을 다시 밝힐 때 울리는 오르간 화음. 앱의 스피커 메뉴가 아니라 시스템 스피커로 재생됩니다 |

## 로드맵

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> 인류는 지구에서 태어났지만, 이곳에서 죽을 운명은 아니다<br>
> <sub><i>Interstellar</i> (2014)</sub>

지금까지 나온 모든 효과는 최고 등급인 "어떤 GPU에서도 돌아간다"를 유지합니다. 더 무거운 아이디어는 빠른 GPU용 **고화질** 설정 뒤에 두고 기본값은 꺼 둡니다. 노트북이 그 값을 치르게 하지 않기 위해서입니다.

**더 무거운 렌더링 (선택, 빠른 GPU용)**

- [ ] 진짜 레이 트레이싱: 해석적 렌즈 효과 대신 회전하는 블랙홀의 [커 계량](https://en.wikipedia.org/wiki/Kerr_metric)을 따라 빛의 경로를 적분합니다. [인터스텔라의 DNGR 렌더러](https://arxiv.org/abs/1502.03808)가 한 방식과 같습니다
- [ ] 고차 광자 고리 (원반의 두 번째, 세 번째 상, 갈수록 더 가늘어짐)
- [ ] 완전한 상대론적 색: 중력 적색편이와 [도플러 빔잉](https://en.wikipedia.org/wiki/Relativistic_beaming)을 색조가 아니라 스펙트럼 이동으로 표현
- [ ] 난류가 있는 고해상도 원반과 블룸
- [ ] 정면에서 측면까지 천천히 떠도는 카메라 각도

**더 많은 우주 현상**

- [ ] 행성끼리 충돌: 합쳐지거나 파편 고리로 부서짐
- [ ] [삼체](https://en.wikipedia.org/wiki/Three-body_problem) 혼돈: 행성과 서브에이전트 블랙홀이 서로 끌어당기다 하나가 튕겨 나감
- [ ] [쌍성 블랙홀](https://en.wikipedia.org/wiki/Binary_black_hole) 나선 접근: 서브에이전트 둘이 동시에 끝나면 서로 점점 빠르게 돌다가 더 큰 처프음과 함께 합쳐짐
- [ ] [킬로노바](https://en.wikipedia.org/wiki/Kilonova): 연료가 바닥난 중성자별이 서브에이전트 블랙홀을 삼킴
- [ ] [에르고 영역](https://en.wikipedia.org/wiki/Ergosphere)과 [펜로즈 과정](https://en.wikipedia.org/wiki/Penrose_process): 행성이 회전하는 블랙홀을 스치고 올 때보다 빠르게 떠남
- [ ] 중성자별의 [마그네타](https://en.wikipedia.org/wiki/Magnetar) 플레어
- [ ] [미세 중력렌즈](https://en.wikipedia.org/wiki/Gravitational_microlensing): 배경 별이 블랙홀 뒤로 지나갈 때 밝아짐
- [ ] 자전에 따라 세차하는 제트
- [ ] 사건의 지평선에 희미하게 일렁이는 [호킹 복사](https://en.wikipedia.org/wiki/Hawking_radiation) (현실에서는 너무 약해서 보이지 않습니다, 그게 포인트입니다)
- [ ] [웜홀](https://en.wikipedia.org/wiki/Wormhole) 이스터 에그

**설정**

- [ ] 모델별 컨텍스트 한도 설정

아이디어와 풀 리퀘스트는 [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues)에서 환영합니다.

## 크레딧과 라이선스

- **저자**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **코드**: MIT, © 2026 Bruce Po Shu King. [LICENSE](../../LICENSE) 참고.
- **원래 아이디어**: Olivier BERTHIER Msc([MoebiuS451](https://github.com/MoebiuS451))의 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)(MIT). Claude 데스크톱 앱 뒤에 블랙홀을 두고 그림자 둘레에 컨텍스트 게이지를 두른 프로젝트입니다. 이 저장소의 나머지는 모두 오리지널입니다.
- **물리**: [슈바르츠실트](https://en.wikipedia.org/wiki/Schwarzschild_metric) 블랙홀 주변의 빛 휨(Karl Schwarzschild, 1916), [커](https://en.wikipedia.org/wiki/Kerr_metric) 블랙홀의 자전(Roy Kerr, 1963), [궁수자리 A*](https://en.wikipedia.org/wiki/Sagittarius_A*) 주변에서 관측된 핫스팟, 그리고 [조석 파괴 사건](https://en.wikipedia.org/wiki/Tidal_disruption_event). 렌즈 효과는 해석적 근사이며 완전한 측지선 레이 트레이싱이 아닙니다. 시각 자료: 얇은 강착 원반을 다룬 공개 과학 렌더링, 예를 들어 [NASA의 블랙홀 시각화](https://svs.gsfc.nasa.gov/13326).
- **영감**: 영화 [《인터스텔라》](https://en.wikipedia.org/wiki/Interstellar_(film))(*Interstellar*, 2014). 감독 [크리스토퍼 놀란](https://en.wikipedia.org/wiki/Christopher_Nolan), [음악](https://en.wikipedia.org/wiki/Interstellar_(soundtrack))은 [한스 짐머](https://en.wikipedia.org/wiki/Hans_Zimmer), 과학 자문은 물리학자 [킵 손](https://en.wikipedia.org/wiki/Kip_Thorne). 작중 블랙홀 가르강튀아는 한 세대가 블랙홀을 떠올리게 만든 존재입니다. 영화의 이미지, 영상, 음악, 그 밖의 자료는 전혀 쓰지 않았으며, 이 프로젝트는 영화나 제작진과 아무 관련이 없습니다.
- **서체**: 워터마크, 소셜 미리보기, 데모의 패널 제목은 [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter)로 짰습니다. [대만 우주국(TASA)](https://www.tasa.org.tw/en-US)의 의뢰로 [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection)가 디자인한 오픈소스 서체이며, SIL Open Font License 1.1을 따릅니다([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: Claude Code의 plugin-authoring 키트에서 가져온 색상 헬퍼.
- **함께 만든 도구**: Claude(Anthropic)와 Gemini(Google). Gemini는 회전, 시공간 끌림, 압축 효과의 일부 초안을 쓰고 셰이더를 검토했습니다.

## 링크

- **이 프로젝트**: [저장소](https://github.com/MrBruceKing/claude-black-hole-theme) · [라이브 웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [릴리스](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [방명록](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **원작**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [플러그인](https://code.claude.com/docs/en/plugins) · [플러그인 마켓플레이스](https://code.claude.com/docs/en/plugin-marketplaces) · [플러그인 찾기와 설치](https://code.claude.com/docs/en/discover-plugins)
- **과학**: [이벤트 호라이즌 망원경](https://eventhorizontelescope.org/) · [NASA: 블랙홀](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **영화**: [《인터스텔라》](https://en.wikipedia.org/wiki/Interstellar_(film)) · [크리스토퍼 놀란](https://en.wikipedia.org/wiki/Christopher_Nolan) · [한스 짐머](https://en.wikipedia.org/wiki/Hans_Zimmer) · [킵 손](https://en.wikipedia.org/wiki/Kip_Thorne)
