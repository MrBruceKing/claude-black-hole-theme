<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>순순히 어두운 밤을 받아들이지 마오<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Claude 데스크톱 앱 뒤에 《인터스텔라》에서 영감을 받은 블랙홀을 실시간으로 띄우는 Claude Code 플러그인.**

Claude가 하는 일(작업 중인지, 당신을 기다리는지, 어떤 모델인지, 한도가 얼마나 남았는지)을 읽어 중력과 빛으로 바꿉니다. 서브에이전트는 그 주위를 공전하고, 오류는 제트를 뿜고, 행성과 별을 던져 넣을 수도 있습니다.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.5.2-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#성능)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | **한국어** | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ 브라우저에서 체험하기" width="520"></a>

같은 장면을 웹 페이지로 옮겼고, Claude의 작업을 흉내 내는 버튼이 있습니다.

[![블랙홀 앞에서 일하는 Claude: 도구 호출이 원반으로 떨어지고 서브에이전트가 공전한다](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

《인터스텔라》의 가르강튀아가 오래 기억에 남았다면, 이 테마는 당신을 위한 것입니다. 원반 위에 포인터를 올리면 시간이 느려집니다. 밀러 행성처럼요.

> 작업하는 화면 뒤의 블랙홀에 실제 물리 현상을 더 많이 담았습니다(회전하는 블랙홀의 D자형 그림자, 시공간 끌림, 광자 고리, 조석 파괴, 핫스팟, 제트, 사건의 지평선에서의 중력 적색편이). 모든 효과가 Claude의 실제 상태에 따라 바뀝니다. 익힐 버튼은 없습니다. 모든 것이 배경, 상태 표시줄, 앱 자체의 스피커 메뉴, 그리고 소리용 오른쪽 클릭 메뉴 안에 있습니다.

## 상태 표시줄

입력창 아래 한 줄에서 네 가지를 한눈에: 어느 컴퓨터인지, 5시간 한도 잔량, 컨텍스트 크기, 턴 타이머(Claude가 답한 뒤에는 캐시 카운트다운으로 바뀌고, 5분 남으면 토스트 알림).

![입력창 아래 상태 표시줄과 각 항목 설명](../../docs/status-line.jpg)

## 들어 보기

**앱 제목 표시줄의 스피커 메뉴**에서 소리를 켜세요(음량 낮음 / 중간 / 높음, 별도의 앰비언스 스위치 포함). 그런 다음 아무 메시지나 오른쪽 클릭하거나 `/config`를 열어 앰비언스와 완료음을 고를 수 있습니다.

| Ambience | 들리는 소리 |
|---|---|
| **Quiet** (고요, 기본값) | 신호음만 있으면 되는 사람을 위해. 드론 없이, 1분에 한 번쯤 희미한 별빛 하나만 울립니다. 가장 좋은 배경음은 거의 아무것도 없는 경우가 많기에, 이것이 기본값입니다. |
| **Deep Space** (깊은 우주) | 우주 자체에는 소리가 없습니다. 만약 우주가 소리를 낸다면 이럴 것입니다. 아주 먼 곳에서 건너오는 낮은 울림, 그리고 이따금 왼쪽이나 오른쪽에서 반짝이는 별빛. 관측창 앞에 앉아 원반이 도는 것을 바라보는 소리입니다. |
| **Focus** (집중) | 브라운 노이즈. 화이트 노이즈보다 낮고 부드러워, 먼 폭포나 비행기 객실의 웅웅거림 같습니다. 주변의 자잘한 소리를 덮으면서도 주의를 빼앗지 않아, 많은 사람이 공부하고 코딩할 때 틀어 둡니다. 선율도, 따라갈 것도 없습니다. |
| **432 Hz Resonance** (432 Hz 공명) | 낮고 두툼한 울림. 커다란 종 옆에 서 있는 듯한 소리입니다. 깊은 드론이 약 10초마다 천천히 부풀었다 가라앉지만 완전히 멈추지는 않습니다. 왼쪽과 오른쪽에서 음높이가 아주 조금 다른 두 긴 음이 서로 맞부딪혀 잔잔한 떨림을 만듭니다. 이따금 싱잉볼을 두드리거나 가장자리를 천천히 문질러 소리를 냅니다.<br>배경: A = 432로 조율했습니다. 지금 표준인 440보다 조금 낮은 음입니다. '베르디 피치'라고 부르는 사람도 있고, 우주의 주파수라고 믿는 사람도 있습니다. |
| **528 Hz Bright** (528 Hz 밝은 톤) | 432보다 가볍고 밝습니다. 드론은 조금 높고, 숨은 더 얕고 느리며(약 12초마다), 싱잉볼 소리도 더 맑습니다. 약간의 밝음은 원하지만 방해받고 싶지는 않을 때 어울립니다.<br>배경: 528 Hz는 솔페지오 전설에서 나온 '사랑의 주파수'로, 평온과 회복을 가져다준다고 전해집니다. |

| Done sound | |
|---|---|
| **Classic** (기본값) | A E A E. 오르간의 묻고 답하기, 우주 정거장의 시보처럼: 다 됐어요, 와서 보세요. 오르간을 고른 것은 공간 자체가 소리를 내는 것에 가장 가까운 악기이기 때문입니다. |
| **Falling** | E B A. 임무를 마친 착륙처럼 세 음이 A로 내려와 자리 잡습니다. Classic보다 조용하고, 더 마침표 같습니다. |

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

[웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/)에서 🔊를 켜면 선택지가 나타나고, 모든 앰비언스와 두 가지 완료음을 들어 볼 수 있습니다.

<details>
<summary>소리에 담긴 이야기</summary>

시작은 하나의 질문이었습니다. Claude와 몇 시간씩 일하는 동안, 무엇이 들렸으면 할까? 음악은 아닙니다. 음악은 사람을 끌고 가니까요. 원한 것은 방 하나, 일을 감싸는 공간감이었습니다.

- **잊히도록 만든다.** 박자도, 갑작스러운 소리도 없고, 별빛은 드물고 부드럽습니다. 기준은 간단합니다. 울릴 때보다 멈췄을 때 더 알아차리게 되는 소리일 것.
- **하나의 팔레트.** 모든 앰비언스는 신호음과 같은 몇 개의 음(A B C D E, E가 가장 자주)으로 만들어져, Claude가 끝냈을 때 완료음이 앰비언스 위에 얹히지 않고 그 안에 녹아듭니다. 별빛은 완료음보다 한 옥타브 위에 있어 Claude의 완료로 착각할 일이 없습니다.
- **반복이 아니라 살아 있는 소리.** 432와 528은 각각 비슷한 세 가지 변주가 있어 3~5분마다 바뀌고, 싱잉볼은 자기만의 박자를 지켜 방 안의 두 번째 연주자 같습니다. 몇 시간을 들어도 반복이 느껴지지 않습니다.
- **녹음은 단 하나도 없다.** 각 레이어는 악보의 한 줄처럼(파형, 음높이, 음량, 필터, 트레몰로, 팬) 쓰여 있고, 앱이 그 자리에서 연주합니다. 플러그인에는 앰비언스 오디오 파일이 없으며, 음량은 앱 자체의 스피커 메뉴가 맡습니다.
- **귀로 깎아 낸 소리.** 짧은 시안 약 50개를, Gemini를 두 번째 귀로 삼아 두 차례 평가받으며 하나씩 듣고 잘라 냈습니다. 주의를 끄는 소리가 하나도 남지 않을 때까지.
- **치료가 아니라 전설.** 432와 528에 얽힌 이야기는 그 매력의 일부지만, 여기서는 어떤 효능도 내세우지 않습니다. 귀가 좋아하는 쪽을 고르세요.

</details>

## 주요 기능

> <i>“We used to look up at the sky and wonder at our place in the stars.”</i><br>
> 우리는 하늘을 올려다보며 별들 사이에서 우리의 자리를 궁금해하곤 했다<br>
> <sub><i>Interstellar</i> (2014)</sub>

| | |
|---|---|
| ✋ **필요하면 부릅니다** | 권한 확인이나 질문에 대한 응답을 기다리는 동안 원반이 어두워지고, 광자 고리 주위로 따뜻한 호박빛 광채가 맥동하며 바로 바깥쪽에 더 희미한 두 번째 고리가 켜집니다. 자리로 돌아오면 한눈에 알 수 있습니다. |
| 🧠 **숫자 없는 컨텍스트 게이지** | 컨텍스트가 차오를수록 후광이 커집니다. 85%에서 바로 붉어지며 천천히 맥동해 압축을 권합니다. |
| ⛽ **5시간 한도가 곧 연료입니다** | 한도를 많이 쓸수록 원반이 얇고 어두워집니다. 거의 바닥나면 가장 밝은 줄기만 남습니다. 5시간 한도나 주간 한도를 다 쓰면, 초기화될 때까지 블랙홀이 중성자별로 붕괴하고 펄서 빔이 휩쓸고 지나갑니다. |
| 🕳️ **서브에이전트는 작은 블랙홀로 공전합니다** | 실행 중인 서브에이전트(최대 세 개)가 각자의 광자 고리와 렌즈 효과를 지닌 채 큰 블랙홀을 돕니다. 작업이 끝나면 2초에 걸쳐 나선을 그리며 합쳐지고, 고리가 번쩍이고, 후광이 타오르며 중력파가 퍼져 나갑니다. |
| 💤 **식은 캐시는 블랙홀을 잠들게 합니다** | Claude의 마지막 답변 후 한 시간이 지나면 프롬프트 캐시가 만료됩니다. 원반은 멈춘 듯 희미한 잔불 고리로 타들어가고, 광자 고리와 후광은 희미하고 고른 빛만 남기며, 소리도 낮고 어두운 숨결로 바뀝니다. 메시지를 보내면 번쩍이며 다시 불이 켜집니다(소리가 켜져 있으면 오르간 화음도). |
| 🪐 **행성 던지기** | 빈 배경을 길게 누르면 커서 아래에 행성이 나타납니다. 살며시 놓으면 실제 중력이 행성을 몇 바퀴 돌리며 점점 조여드는 나선으로 끌고 가고, 조석력에 늘어나며 붉게 변합니다. **빠르게 던지면 스윙바이로 튕겨 나갑니다.** 동시에 세 개까지, 각각 희미한 궤적을 남기며 서로 끌어당기고 서브에이전트 블랙홀도 행성을 끌어당깁니다. 사건의 지평선을 넘어가는 모습은 결코 보이지 않습니다. 먼 관측자에게 보이듯, 떨어지는 행성은 가장자리에서 느려지고 붉어지다가 서서히 사라집니다. |

<details>
<summary>나머지 효과 17가지: 모델별 빛, 창을 도는 금빛, 퀘이사, 초신성, 압축 후 반동, 별 던지기, 그리고 이스터 에그</summary>

### Claude가 무엇을 하는지 보여 줍니다

| | |
|---|---|
| ⚙️ **작업 중 또는 대기 중** | Claude가 바쁠 때 원반이 빠르게 돌고, 당신을 기다릴 때는 천천히 흘러갑니다. |
| 🔥 **오래 생각할수록 뜨겁게 타오릅니다** | 한 턴이 시작되고 30초가 지나면 안쪽 원반이 달아오르고, 5분이 지나면 청백색으로 빛납니다. |
| ✨ **금빛이 창 테두리를 돕니다** | Claude가 일하는 동안 금빛 한 줄기가 창 전체의 가장자리를 천천히 돕니다(약 12초에 한 바퀴). 블랙홀 곁을 지날 때는 중력에 끌리듯 느려집니다. 당신의 응답을 기다리는 동안에는 멈추고, 테두리 전체가 광자 고리와 함께 숨 쉽니다. |
| 🎨 **도구 호출을 색으로** | 도구를 호출할 때마다 물질 덩어리가 가장자리에서 나선을 그리며 빨려 들어오고, 종류별로 색이 다릅니다. 셸은 파랑, 파일 쓰기는 주황, 웹은 초록, 읽기는 회색, 밖으로 내보내는 작업은 빨강(git push, 릴리스, 배포, 메시지 발송), 위임은 보라입니다. 덩어리가 떨어질 때 광자 고리가 번쩍입니다. |
| 🌈 **모델마다 고유한 빛** | 낮은 쪽부터 높은 쪽까지 네 단계입니다. Haiku는 차가운 파랑, Sonnet은 비취색, Opus는 금백색, Fable 이상(Mythos 포함)은 보랏빛 분홍입니다. 알 수 없는 모델은 Opus의 빛을 받습니다. 모델을 바꾸면 원반 색이 천천히 바뀝니다. |
| ⚠️ **오류는 제트를 뿜습니다** | 오류로 끝난 턴은 양극에서 청백색 제트 두 줄기를 쏘아 냅니다. |
| 🗜️ **압축은 수축했다가 되튑니다** | 블랙홀이 1초도 안 되어 움츠러들며 자신의 원반을 삼킨 뒤 섬광과 함께 되튑니다. 충격파가 별빛을 바깥으로 일렁이게 하고, 원반이 안쪽에서 이전보다 더 밝게 다시 자라납니다. |
| 📈 **세션과 함께 자랍니다** | 도구 호출 400회에서 최대 25%까지 커집니다. 새 세션은 다시 작게 시작합니다. |
| 🌀 **바쁠수록 더 빠르게 회전합니다** | 실제 블랙홀이 자전하듯 이 블랙홀도 회전합니다. Claude가 작업하는 동안 더 빠르게 돌면서 회전하는(커) 블랙홀처럼 그림자 한쪽이 D 모양으로 납작해지고, 별빛이 주위로 끌려가며, 원반의 안쪽 가장자리가 안으로 당겨져 틈을 가로질러 떨어지는 가느다란 줄기만 남습니다. |
| 💫 **메시지마다 뜨거운 점이 남습니다** | 메시지를 보낼 때마다 궁수자리 A* 주변에서 관측되는 플레어처럼 원반의 안쪽 가장자리 바로 바깥을 도는 밝은 점이 생깁니다. 몇 분에 걸쳐 서서히 사라지며, 동시에 세 개까지 유지됩니다. |
| 🔆 **최대 출력에서는 퀘이사가 됩니다** | 도구 호출이 여덟 번가량 빠르게 이어지면 원반이 타오르고, 긴 황금빛 제트 두 줄기가 뻗어 나가며 몇 초 동안 주변이 환하게 밝아집니다. |
| 🌟 **이정표마다 초신성이 남습니다** | 5번째, 15번째, 50번째, 100번째 턴에 먼 별이 폭발해 세션이 끝날 때까지 유지되는 성운을 남깁니다. 매번 이전의 두 배 크기입니다. |

### 가지고 놀기

| | |
|---|---|
| ⭐ **별 던지기** | 더블클릭하면 별이 떨어져 들어옵니다. 반지름의 세 배 안쪽에서 빛나는 흐름으로 찢기고, 감겨 돌다가 조석 파괴 섬광과 함께 삼켜집니다. |
| ⏳ **시간 지연** | 원반 위에 마우스를 올리면 그곳의 시간이 느려집니다. 포인터 주변에서 더 느리게 돌고 붉어집니다. 클릭하면 중력파가 퍼집니다. |
| 💥 **이스터 에그** | 15초 안에 행성 세 개를 먹여 보세요. |

### 분위기

| | |
|---|---|
| ☄️ **혜성** | 3분에 한 번쯤 혜성이 화면을 가로지릅니다. 경로는 블랙홀의 중력에 휘고, 꼬리는 블랙홀 반대편을 향합니다. |
| 🌗 **동반성 식** | 2분마다 동반성이 한 바퀴 돕니다. 블랙홀 뒤에서는 호로 휘고, 일직선이 되면 완전한 고리가 됩니다. |

</details>

## 갤러리: 무엇이 무엇을 일으키나

[웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/)에서 캡처했습니다. 포인터 효과(커서 주변에서 휘는 별빛, 원반 위에서 느려지는 시간, 클릭 시 중력파)는 움직일 때만 보입니다.

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/models.webp" alt="모델마다 다른 빛" width="100%"><br><b>모델마다 다른 빛</b><br><sub>낮은 쪽부터: Haiku 차가운 파랑, Sonnet 비취색, Opus 금백색, Fable 이상 보라분홍</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/waiting.webp" alt="승인 대기" width="100%"><br><b>승인 대기</b><br><sub>권한 요청이나 질문이 뜸: 고리가 숨 쉬듯 빛남</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/compact.webp" alt="압축" width="100%"><br><b>압축</b><br><sub>컨텍스트 압축: 원반이 삼켜졌다 다시 자람</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/context-red.webp" alt="컨텍스트 거의 참" width="100%"><br><b>컨텍스트 거의 참</b><br><sub>한도의 85%: 바로 붉어지며 맥동</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/dormant.webp" alt="휴면 블랙홀" width="100%"><br><b>휴면 블랙홀</b><br><sub>마지막 답변 후 한 시간(캐시 만료): 멈춘 잔불</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/merge.webp" alt="서브에이전트 완료" width="100%"><br><b>서브에이전트 완료</b><br><sub>끝나면 나선으로 합쳐지고 후광이 번쩍</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/quasar.webp" alt="퀘이사" width="100%"><br><b>퀘이사</b><br><sub>짧은 시간에 도구 호출 약 8번: 황금빛 제트</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/supernova.webp" alt="초신성" width="100%"><br><b>초신성</b><br><sub>5, 15, 50, 100번째 턴: 성운이 매번 이전의 두 배</sub></td></tr>
</table>

<details>
<summary>더 많은 상태: 오류, 행성, 항성, 중성자별</summary>

<table>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/error-jet.webp" alt="오류" width="100%"><br><b>오류</b><br><sub>턴이 오류로 끝남: 양극 제트</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/planets.webp" alt="행성" width="100%"><br><b>행성</b><br><sub>직접: 길게 눌렀다 놓거나 던지기</sub></td></tr>
<tr><td width="50%" valign="top"><img src="../../docs/gallery/star.webp" alt="항성" width="100%"><br><b>항성</b><br><sub>직접: 더블클릭; 조석력에 찢어짐</sub></td><td width="50%" valign="top"><img src="../../docs/gallery/neutron.webp" alt="중성자별" width="100%"><br><b>중성자별</b><br><sub>5시간 또는 주간 한도를 모두 사용함</sub></td></tr>
</table>

</details>

## 작동 원리

앱은 전혀 건드리지 않습니다. 모두 Claude Code의 일반 플러그인 API로 동작합니다: 8패스 GPU 셰이더를 가진 테마, 상태 표시줄, 훅.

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

- **천체는 실제 중력으로 날아갑니다.** 위치와 속도는 버퍼에 저장되어 매 프레임 적분됩니다. 반암시적 오일러 2단계, 주 블랙홀과 각 서브에이전트 블랙홀에서 오는 완화된 1/r² 인력, 느린 궤도가 나선으로 줄어들게 하는 약간의 항력을 씁니다.
- **여덟 개의 숫자가 한계입니다.** 셰이더가 플러그인으로부터 받을 수 있는 값이 그만큼이라, 여러 신호를 하나로 묶어 GPU에서 풀어 씁니다.
- **렌즈 효과**는 측지선 적분이 아니라 점질량 편향의 해석식입니다. 동반성은 렌즈로 휜 좌표에 그려지므로, 호와 아인슈타인 고리가 같은 공식에서 공짜로 나옵니다.
- **원반 회전**은 케플러 회전이며 두 텍스처 층을 교차 페이드해서, 몇 시간이 지나도 가는 고리로 감기지 않습니다.
- **소리는 파일이 아니라 숫자입니다.** 앰비언스, 완료음, Wake chord는 테마에 선언되어 있어 앱이 직접 합성하고, 앱의 스피커 메뉴가 이를 제어합니다. 오디오 파일은 선택적으로 켤 수 있는 추가 효과(merge chirp) 하나뿐입니다.

## 성능

`claude plugin validate`: **어떤 GPU에서도 30fps로 동작**합니다. 동작 줄이기 설정을 켰거나, 모바일이거나, GPU가 감당하지 못하면 앱이 해당하는 정지 이미지를 대신 보여 줍니다.

## 설치

> <i>“We’ll find a way… We always have.”</i><br>
> 우리는 방법을 찾을 거야. 늘 그래왔듯이<br>
> <sub><i>Interstellar</i> (2014)</sub>

요구 사항: Claude Code 2.1.287 이상, 테마 셰이더를 실행할 수 있는 GPU. 배경은 데스크톱 앱의 Code 탭에 표시되며, 설치는 앱에서도 터미널에서도 할 수 있습니다.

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
| 컨텍스트 한도 | 400,000 | 가득 찬 것으로 보는 컨텍스트 크기(후광 크기, 85%부터 붉게 맥동) |
| 혜성 | 켬 | 3분에 한 번쯤 혜성 등장 |
| 동반성 식 | 켬 | 동반성과 렌즈로 휜 호 |
| 행성 궤적 | 켬 | 날아가는 행성 뒤의 희미한 궤적 |
| 젖빛 유리 | 켬 | 블랙홀과 대화 사이의 옅은 젖빛 유리. 끄면 흐림 없는 선명한 하늘 |
| 상태 표시줄 | 켬 | 프롬프트 입력창 아래의 줄 |
| Merge chirp | 끔 | 서브에이전트 블랙홀이 합쳐질 때 울리는, 음이 올라가는 짧은 처프음. 앱의 스피커 메뉴가 아니라 시스템 스피커로 재생됩니다 |
| Ambience | quiet | 작업 배경에 재생되는 소리: quiet, deep space, focus, 432 resonance 또는 528 bright([들어 보기](#들어-보기) 참고). 오른쪽 클릭 메뉴에서 선택한 항목이 이 설정보다 우선합니다 |
| Done sound | classic | Claude가 작업을 마쳤을 때 울리는 오르간 모티프: classic (A E A E) 또는 falling (E B A). 오른쪽 클릭 메뉴에도 있습니다 |
| Wake chord | 켬 | 휴면 상태의 블랙홀을 다시 밝힐 때 울리는 오르간 화음. 앱의 스피커 메뉴로 재생되므로, 거기서 소리를 켰을 때만 들립니다 |

## 로드맵

> <i>“Mankind was born on Earth. It was never meant to die here.”</i><br>
> 인류는 지구에서 태어났지만, 이곳에서 죽을 운명은 아니다<br>
> <sub><i>Interstellar</i> (2014)</sub>

지금까지 나온 모든 효과는 최고 등급인 "어떤 GPU에서도 돌아간다"를 유지합니다. 더 무거운 아이디어는 빠른 GPU용 **고화질** 설정 뒤에 두고 기본값은 꺼 둡니다. 노트북이 그 값을 치르게 하지 않기 위해서입니다.

**더 무거운 렌더링 (선택, 빠른 GPU용)**

- [ ] 진짜 레이 트레이싱: 해석적 렌즈 효과 대신 회전하는 블랙홀의 [커 계량](https://en.wikipedia.org/wiki/Kerr_metric)을 따라 빛의 경로를 적분합니다. [인터스텔라의 DNGR 렌더러](https://arxiv.org/abs/1502.03808)가 한 방식과 같습니다
- [ ] 고차 광자 고리 (원반의 두 번째, 세 번째 상, 갈수록 더 가늘어짐)
- [ ] 완전한 상대론적 색: 중력 적색편이와 [도플러 비밍](https://en.wikipedia.org/wiki/Relativistic_beaming)을 색조가 아니라 스펙트럼 이동으로 표현
- [ ] 난류가 있는 고해상도 원반과 블룸
- [ ] 정면에서 측면까지 천천히 떠도는 카메라 각도

**더 많은 우주 현상**

- [ ] 행성끼리 충돌: 합쳐지거나 파편 고리로 부서짐
- [ ] [삼체](https://en.wikipedia.org/wiki/Three-body_problem) 혼돈: 행성과 서브에이전트 블랙홀이 서로 끌어당기다 하나가 튕겨 나감
- [ ] [쌍성 블랙홀](https://en.wikipedia.org/wiki/Binary_black_hole) 나선 접근: 서브에이전트 둘이 동시에 끝나면 서로 점점 빠르게 돌다가 더 큰 처프음과 함께 합쳐짐
- [ ] [킬로노바](https://en.wikipedia.org/wiki/Kilonova): 연료가 바닥난 중성자별이 서브에이전트 블랙홀을 삼킴
- [ ] [에르고 영역](https://en.wikipedia.org/wiki/Ergosphere)과 [펜로즈 과정](https://en.wikipedia.org/wiki/Penrose_process): 행성이 회전하는 블랙홀을 스쳐 지나가며 들어올 때보다 빠르게 떠남
- [ ] 중성자별의 [마그네타](https://en.wikipedia.org/wiki/Magnetar) 플레어
- [ ] [미세 중력렌즈](https://en.wikipedia.org/wiki/Gravitational_microlensing): 배경 별이 블랙홀 뒤로 지나갈 때 밝아짐
- [ ] 자전에 따라 세차 운동하는 제트
- [ ] 사건의 지평선에 희미하게 일렁이는 [호킹 복사](https://en.wikipedia.org/wiki/Hawking_radiation) (현실에서는 너무 약해서 보이지 않지만, 그게 포인트입니다)
- [ ] [웜홀](https://en.wikipedia.org/wiki/Wormhole) 이스터 에그

**설정**

- [ ] 모델별 컨텍스트 한도 설정

아이디어와 풀 리퀘스트는 [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues)에서 환영합니다. [방명록](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1)에 인사 한마디 남겨 주셔도 좋습니다.

## 크레딧과 라이선스

- **저자**: Bruce Po Shu King ([MrBruceKing](https://github.com/MrBruceKing)).
- **코드**: MIT, © 2026 Bruce Po Shu King. [LICENSE](../../LICENSE) 참고.
- **원래 아이디어**: Olivier BERTHIER Msc([MoebiuS451](https://github.com/MoebiuS451))의 [claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)(MIT). Claude 데스크톱 앱 뒤에 블랙홀을 두고 그림자 둘레에 컨텍스트 게이지를 두른 프로젝트입니다. 이 저장소의 나머지는 모두 오리지널입니다.
- **물리**: [슈바르츠실트](https://en.wikipedia.org/wiki/Schwarzschild_metric) 블랙홀 주변의 빛 휨(Karl Schwarzschild, 1916), [커](https://en.wikipedia.org/wiki/Kerr_metric) 블랙홀의 자전(Roy Kerr, 1963), [궁수자리 A*](https://en.wikipedia.org/wiki/Sagittarius_A*) 주변에서 관측된 핫스팟, 그리고 [조석 파괴 사건](https://en.wikipedia.org/wiki/Tidal_disruption_event). 렌즈 효과는 해석적 근사이며 완전한 측지선 레이 트레이싱이 아닙니다. 시각 자료: 얇은 강착 원반을 다룬 공개 과학 렌더링, 예를 들어 [NASA의 블랙홀 시각화](https://svs.gsfc.nasa.gov/13326).
- **영감**: 영화 [《인터스텔라》](https://en.wikipedia.org/wiki/Interstellar_(film))(*Interstellar*, 2014). 감독 [크리스토퍼 놀란](https://en.wikipedia.org/wiki/Christopher_Nolan), [음악](https://en.wikipedia.org/wiki/Interstellar_(soundtrack))은 [한스 짐머](https://en.wikipedia.org/wiki/Hans_Zimmer), 과학 자문은 물리학자 [킵 손](https://en.wikipedia.org/wiki/Kip_Thorne). 작중 블랙홀 가르강튀아는 한 세대의 머릿속에 블랙홀의 모습을 각인시킨 존재입니다. 영화의 이미지, 영상, 음악, 그 밖의 자료는 전혀 쓰지 않았으며, 이 프로젝트는 영화나 제작진과 아무 관련이 없습니다.
- **서체**: 워터마크, 소셜 미리보기, 데모의 패널 제목에는 [TASA Orbiter](https://fonts.google.com/specimen/TASA+Orbiter) 서체를 사용했습니다. [대만 우주국(TASA)](https://www.tasa.org.tw/en-US)의 의뢰로 [Local Remote](https://github.com/localremotetw/TASA-Typeface-Collection)가 디자인한 오픈소스 서체이며, SIL Open Font License 1.1을 따릅니다([`web/fonts/OFL.txt`](../../web/fonts/OFL.txt)).
- **`hooks/make-colors.js`**: Claude Code의 plugin-authoring 키트에서 가져온 색상 헬퍼.
- **함께 만든 도구**: Claude(Anthropic)와 Gemini(Google). Gemini는 회전, 시공간 끌림, 압축 효과의 일부 초안을 쓰고 셰이더를 검토했습니다.

## 링크

- **이 프로젝트**: [저장소](https://github.com/MrBruceKing/claude-black-hole-theme) · [라이브 웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/) · [Issues](https://github.com/MrBruceKing/claude-black-hole-theme/issues) · [릴리스](https://github.com/MrBruceKing/claude-black-hole-theme/releases) · [방명록](https://github.com/MrBruceKing/claude-black-hole-theme/issues/1) · [CHANGELOG](../../CHANGELOG.md)
- **영감을 준 프로젝트**: [MoebiuS451/claude-desktop-event-horizon](https://github.com/MoebiuS451/claude-desktop-event-horizon)
- **Claude Code**: [플러그인](https://code.claude.com/docs/en/plugins) · [플러그인 마켓플레이스](https://code.claude.com/docs/en/plugin-marketplaces) · [플러그인 찾기와 설치](https://code.claude.com/docs/en/discover-plugins)
- **과학**: [이벤트 호라이즌 망원경](https://eventhorizontelescope.org/) · [NASA: 블랙홀](https://science.nasa.gov/universe/black-holes/) · [Gravitational lensing by spinning black holes in astrophysics, and in the movie Interstellar](https://arxiv.org/abs/1502.03808) (James, von Tunzelmann, Franklin, Thorne, 2015)
- **영화**: [《인터스텔라》](https://en.wikipedia.org/wiki/Interstellar_(film)) · [크리스토퍼 놀란](https://en.wikipedia.org/wiki/Christopher_Nolan) · [한스 짐머](https://en.wikipedia.org/wiki/Hans_Zimmer) · [킵 손](https://en.wikipedia.org/wiki/Kip_Thorne)
