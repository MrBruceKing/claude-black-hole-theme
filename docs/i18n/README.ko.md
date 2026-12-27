<div align="center">

<p><i>“Do not go gentle into that good night.”</i><br>순순히 어두운 밤을 받아들이지 마오<br><sub>Dylan Thomas · <i>Interstellar</i> (2014)</sub></p>

# Black Hole Theme

**Claude 데스크톱 앱 뒤에 《인터스텔라》에서 영감을 받은 블랙홀을 실시간으로 띄우는 Claude Code 플러그인.**

Claude가 하는 일(작업 중인지, 당신을 기다리는지, 어떤 모델인지, 한도가 얼마나 남았는지)을 읽어 중력과 빛으로 바꿉니다. 서브에이전트는 그 주위를 공전하고, 오류는 제트를 뿜고, 행성과 별을 던져 넣을 수도 있습니다.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](../../LICENSE)
[![Claude Code mod](https://img.shields.io/badge/Claude%20Code-mod-d97757.svg)](https://code.claude.com/docs/en/plugins)
[![Version](https://img.shields.io/badge/version-1.6.3-blue.svg)](../../.claude-plugin/plugin.json)
[![GPU](https://img.shields.io/badge/runs%20on-any%20GPU-6f42c1.svg)](#대가와-한계)
[![Inspired by](https://img.shields.io/badge/inspired%20by-claude--desktop--event--horizon-555.svg)](https://github.com/MoebiuS451/claude-desktop-event-horizon)
[![validates](https://raw.githubusercontent.com/karanb192/awesome-claude-code-mods/main/badges/MrBruceKing--claude-black-hole-theme--black-hole-theme-validates.svg)](https://mods.aidojo.si/mods/MrBruceKing--claude-black-hole-theme--black-hole-theme/)
[![reach](https://raw.githubusercontent.com/karanb192/awesome-claude-code-mods/main/badges/MrBruceKing--claude-black-hole-theme--black-hole-theme-reach.svg)](https://mods.aidojo.si/mods/MrBruceKing--claude-black-hole-theme--black-hole-theme/)

[English](../../README.md) | [繁體中文](../../README.zh-TW.md) | [简体中文](README.zh-CN.md) | [日本語](README.ja.md) | **한국어** | [Español](README.es.md) | [Français](README.fr.md) | [Deutsch](README.de.md) | [Português](README.pt-BR.md) | [Русский](README.ru.md)

<a href="https://mrbruceking.github.io/claude-black-hole-theme/web/"><img src="../../docs/demo-button.png" alt="▶ 브라우저에서 체험하기" width="520"></a>

같은 장면을 웹 페이지로 옮겼고, Claude의 작업을 흉내 내는 버튼이 있습니다.

[![블랙홀 앞에서 일하는 Claude: 도구 호출이 원반으로 떨어지고 서브에이전트가 공전한다](../../docs/preview.webp)](https://mrbruceking.github.io/claude-black-hole-theme/web/)

</div>

> **1.6 대규모 업데이트: 진짜 블랙홀처럼 보입니다.** 더 이상 검은 별처럼 보이지 않습니다. 원반의 먼 쪽이 중력에 휘어 모자처럼 그림자 위를 감싸고, 그림자 아래로는 원반 아랫면이 희미하게 빛나며, 광자 고리는 가는 선 하나가 되었고, 우리 쪽으로 다가오는 원반이 멀어지는 쪽보다 확실히 밝습니다. 모든 효과는 그대로이고, 여전히 어떤 GPU에서도 돌아갑니다. [변경 내용](../../CHANGELOG.md)

![변경 전후 비교: 왼쪽 1.5, 오른쪽 1.6](../compare-1.5-1.6.jpg)

《인터스텔라》의 가르강튀아가 오래 기억에 남았다면, 이 테마는 당신을 위한 것입니다. 원반 위에 포인터를 올리면 시간이 느려집니다. 밀러 행성처럼요.

> 작업하는 화면 뒤의 블랙홀에 실제 물리 현상을 더 많이 담았습니다(회전하는 블랙홀의 D자형 그림자, 시공간 끌림, 광자 고리, 조석 파괴, 핫스팟, 제트, 사건의 지평선에서의 중력 적색편이). 모든 효과가 Claude의 실제 상태에 따라 바뀝니다. 익힐 버튼은 없습니다. 모든 것이 배경, 상태 표시줄, 앱 자체의 스피커 메뉴, 그리고 소리용 오른쪽 클릭 메뉴 안에 있습니다.

## 상태 표시줄

입력창 아래 한 줄에서 네 가지를 한눈에: 어느 컴퓨터인지, 5시간 한도 잔량, 컨텍스트 크기, 턴 타이머(Claude가 답한 뒤에는 캐시 카운트다운으로 바뀌고, 5분 남으면 토스트 알림).

![입력창 아래 상태 표시줄과 각 항목 설명](../../docs/status-line.jpg)

## 들어 보기

**앱 제목 표시줄의 스피커 메뉴**에서 소리를 켜세요(음량 낮음 / 중간 / 높음, 별도의 앰비언스 스위치 포함). 그런 다음 아무 메시지나 오른쪽 클릭하거나 `/config`를 열어 앰비언스와 완료음을 고를 수 있습니다.

| Ambience | 들리는 소리 |
|---|---|
| **Quiet** (고요, 기본값) | 드론 없이, 1분에 한 번쯤 희미한 별빛만. |
| **Deep Space** (깊은 우주) | 천천히 숨 쉬는 진공 노이즈 위의 깊고 광활한 저음, 그리고 이따금 좌우로 반짝이는 먼 별빛. |
| **Voyager** (보이저) | 종소리도 싱잉볼도 비트도 없는 따뜻한 아날로그 스페이스 패드. 열린 5도와 9도 화음이 천천히 바뀝니다. |
| **Focus** (집중) | 브라운 노이즈. 먼 폭포처럼 주변의 자잘한 소리를 덮어 줍니다. |
| **432 Hz Resonance** (432 Hz 공명) | 깊고 두꺼운 드론이 천천히 부풀었다 가라앉고, 이따금 싱잉볼이 울립니다. |
| **528 Hz Bright** (528 Hz 밝은 톤) | 더 높고 가벼운 드론에, 맑고 밝게 울리는 싱잉볼. |

| Done sound | |
|---|---|
| **Classic** (기본값) | A E A E. 오르간의 묻고 답하기, 우주 정거장의 시보처럼: 다 됐어요, 와서 보세요. 오르간을 고른 것은 공간 자체가 소리를 내는 것에 가장 가까운 악기이기 때문입니다. |
| **Falling** | E B A. 임무를 마친 착륙처럼 세 음이 A로 내려와 자리 잡습니다. Classic보다 조용하고, 더 마침표 같습니다. |

컴퓨터 두 대로 동시에 작업한다면 각각 다른 Done sound를 지정해 두세요. 어느 쪽이 부르는지 소리만으로 알 수 있습니다.

https://github.com/user-attachments/assets/30c3dd60-570a-49f2-a54e-8fe27feb6807

[웹 데모](https://mrbruceking.github.io/claude-black-hole-theme/web/)에서 🔊를 켜면 선택지가 나타나고, 모든 앰비언스와 두 가지 완료음을 들어 볼 수 있습니다.

각 환경음이 왜 이런 소리인지(Deep Space, Voyager, Focus, 432, 528)와 사운드 설계 이야기 → [../design.md](../design.md)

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
<summary>나머지 효과 16가지: 모델별 빛, 창을 도는 금빛, 퀘이사, 초신성, 압축 후 반동, 별 던지기, 그리고 이스터 에그</summary>

### Claude가 무엇을 하는지 보여 줍니다

| | |
|---|---|
| ⚙️ **작업 중 또는 대기 중** | Claude가 바쁠 때 원반이 빠르게 돌고, 당신을 기다릴 때는 천천히 흘러갑니다. |
| 🔥 **오래 생각할수록 뜨겁게 타오릅니다** | 한 턴이 시작되고 30초가 지나면 안쪽 원반이 달아오르고, 5분이 지나면 청백색으로 빛납니다. |
| ✨ **금빛이 창 테두리를 돕니다** | Claude가 일하는 동안 금빛이 창 가장자리를 돌아, 아직 작동 중이라는 걸 한눈에 알 수 있습니다. 당신 차례이거나 Claude가 당신의 결정을 기다릴 때는 대신 테두리가 천천히 숨 쉬듯 밝아졌다 어두워집니다. 사이드바를 열어 두면 왼쪽에서는 빛이 사이드바 뒤로 지나갑니다. |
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

앱은 전혀 건드리지 않습니다. 모두 Claude Code의 일반 플러그인 API로 동작합니다: 8패스 GPU 셰이더를 가진 테마, 상태 표시줄, 훅. 만든 방법 → [../design.md](../design.md)

## 대가와 한계

- `claude plugin validate`: **어떤 GPU에서도 30fps로 동작**합니다. 동작 줄이기 설정을 켰거나, 모바일이거나, GPU가 감당하지 못하면 앱이 해당하는 정지 이미지를 대신 보여 줍니다.
- macOS(Apple Silicon)와 Windows(내장/보급형 노트북 GPU)에서 동작을 확인했습니다.
- 창이 보이는 동안 GPU 셰이더가 계속 돌아가므로, 노트북에서는 배터리를 더 쓸 수 있습니다.
- 일반 Claude Code 플러그인이며 앱 자체는 수정하지 않습니다. 다른 테마를 고르면 꺼지고, 제거는 `claude plugin uninstall black-hole-theme@black-hole-theme`.
- Claude 앱이 업데이트되면 플러그인이 따라 업데이트될 때까지 일부 효과가 잠시 어긋날 수 있습니다.

## 하지 않는 것

- 데이터를 수집하지 않고 네트워크에도 연결하지 않습니다.
- 채팅 화면의 레이아웃을 바꾸지 않으며, 프롬프트와 파일, Claude의 답변도 읽지 않습니다.
- 색상 사용자 지정은 제공하지 않습니다. 색마다 뜻이 있어서(모델, 도구, 컨텍스트가 차면 빨강) 바꾸면 그 신호가 흐려지기 때문입니다.
- 사운드에 건강 효과를 내세우지 않습니다.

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

<details>
<summary>설치했는데 블랙홀이 보이지 않나요?</summary>

- 버전을 확인하세요: `claude --version`이 2.1.287 이상이어야 합니다.
- 배경은 데스크톱 앱의 **Code** 탭에서만 표시되며, 채팅 탭이나 터미널에서는 보이지 않습니다.
- 시스템 설정에서 **동작 줄이기**가 켜져 있거나 GPU 성능이 부족하면 대신 정지 이미지가 표시됩니다.
- 설치 후 앱을 완전히 종료했다가 다시 연 다음, `/blackhole`을 입력해 테마를 다시 적용해 보세요.
- 소리가 나지 않나요? 제목 표시줄의 스피커를 클릭하세요. 거기서 켜기 전까지는 테마가 무음 상태입니다.

</details>

**개인정보 보호**: 모든 것이 사용자의 컴퓨터에서 로컬로 실행되며, 플러그인은 네트워크 요청을 전혀 보내지 않습니다. 이벤트 신호(도구 이름과 횟수, 모델, 컨텍스트 크기와 한도)만 확인할 뿐 프롬프트, 파일, Claude의 답변은 절대 보지 않습니다. 플러그인이 실행하는 프로그램은 `scutil --get ComputerName`(macOS가 아니면 `hostname`) 하나뿐이며, 상태 표시줄에 컴퓨터 이름을 표시하려고 세션 시작 시 한 번 실행합니다.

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
| 메시지 불투명도 (%) | 80 | 메시지 카드 배경의 불투명도. 0(완전 투명)부터 100(완전 불투명)까지 자유롭게 조절 |
| 상태 표시줄 | 켬 | 프롬프트 입력창 아래의 줄 |
| Merge chirp | 끔 | 서브에이전트 블랙홀이 합쳐질 때 울리는, 음이 올라가는 짧은 처프음. 앱의 스피커 메뉴가 아니라 시스템 스피커로 재생됩니다 |
| Ambience | quiet | 작업 배경에 재생되는 소리: quiet, deep space, voyager, focus, 432 resonance 또는 528 bright([들어 보기](#들어-보기) 참고). 오른쪽 클릭 메뉴에서 선택한 항목이 이 설정보다 우선합니다 |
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
- **1.6의 시각 참고 자료**: threejs.cc의 [Kerr Black Hole](https://threejs.cc/en/item/kerr-black-hole-fable-52/)과 [Pocket Black Hole](https://threejs.cc/en/item/pocket-black-hole-fable-52/)([라이브 데모](https://paulgegenyi.com/blackhole/)). 같은 기울기에서 스크린샷을 나란히 비교하고 Gemini에게도 보여 주며 모자, 고리, 밝기를 다듬었습니다. 이들의 코드나 이미지는 사용하지 않았습니다. 휘어진 원반의 위치는 [Beloborodov(2002)](https://arxiv.org/abs/astro-ph/0202199)의 해석적 렌즈 근사에 맞춰 피팅했습니다.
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
