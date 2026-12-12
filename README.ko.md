# 젤 버튼 · Gel Button

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Español](README.es.md) · **한국어**

무광 젤 질감의 웹 버튼입니다. 평소에는 평범한 무광 유리처럼 보이지만, 누르고 있는 동안 접촉점이 **안쪽에서** 밝아지고(빛이 밖으로 새지 않음), 윤곽 밖으로 끌면 젤처럼 늘어나며, 손을 떼면 진짜 2단 바운스로 돌아옵니다 — 먼저 제자리로 돌아오고, 안쪽으로 살짝 지나쳐 줄어들었다가 다시 튕겨 돌아옵니다. **렌즈나 굴절 효과는 없습니다** — 유리 광학이 아니라 젤입니다. 데모 페이지는 English / 中文를 지원합니다(오른쪽 위에서 전환).

<p align="center">
  <img src="assets/hero.png" width="300" alt="젤 버튼">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/gel-press.gif" width="180" alt="누르기"></td>
    <td align="center"><img src="assets/gel-drag.gif" width="180" alt="끌기"></td>
    <td align="center"><img src="assets/gel-release.gif" width="180" alt="놓기"></td>
  </tr>
  <tr>
    <td align="center"><sub>누르기 — 접촉점이 안쪽에서 빛남</sub></td>
    <td align="center"><sub>끌기 — 윤곽을 벗어난 만큼만 늘어남</sub></td>
    <td align="center"><sub>놓기 — 2단 바운스</sub></td>
  </tr>
</table>

## 왜 렌즈가 아니라 젤인가

세상의 「리퀴드 글래스」 라이브러리는 대부분 **렌즈** 유리입니다. 요소 뒤에 있는 것을 굴절시키고 확대해서 비춥니다. 그 모습은 어디에나 있습니다. 반면 같은 디자인 언어의 나머지 절반 — 버튼에 쓰이는 **무광 젤** — 은 이미지 왜곡이 아니라 물리 작동이 필요하기 때문인지 거의 만들어지지 않습니다.

이 프로젝트는 바로 그 나머지 절반을 다룹니다.

- **굴절하지 않습니다.** 표면은 부드러운 무광 막입니다. 두께는 *통과하는 빛이 줄어드는 것*으로 표현되지, 배경을 비튼 이미지로 표현되지 않습니다.
- **이미지가 아니라 물체입니다.** 누르면 접촉점이 안쪽에서 빛나고, 빛은 손가락을 따라가며 윤곽 밖으로 새어 나가지 않습니다.
- **물질처럼 변형합니다.** 윤곽 안에서는 살짝 흔들리고, 윤곽을 벗어나면 늘어난 뒤 실제 관성으로 튕겨 돌아옵니다(아래 곡선 참고).
- **늘 깔끔한 형태를 유지합니다.** 테두리는 굵기가 일정한 가는 선 하나라, 원형 버튼은 진짜 원 그대로이고 안에는 아이콘 외에 아무것도 없습니다.

렌즈 효과는 필요하면 따로 겹칠 수 있습니다. 변위 필터만으로는 이 변형, 안쪽 발광, 바운스를 만들 수 없습니다.

현대 리퀴드 글래스 디자인 언어의 젤 버튼에서 영감을 받은 독립적인 원본 구현입니다. Apple과 제휴하거나 승인받은 관계가 아닙니다.

## 특징

- 의존성 없음, 프레임워크 없음, 빌드 단계 없음. 파일 두 개만 불러오면 끝
- 어떤 모양이든: 원형 / 사각형 / 캡슐 / 카드. 형태는 전적으로 호스트 요소가 정하며 테두리는 모서리 반경을 자동으로 따라감
- 흑백 헤어라인 테두리: 바깥 가장자리를 따라 0.5px 흰 하이라이트, 바깥쪽 0.5px 어두운 선이 마감. 선 굵기는 둘레 전체에서 동일
- 두 가지 질감: 기본 「미스트」(낮은 블러, 거의 투명, 이미 무광인 컨테이너용)와 `gel-thick`「두꺼운 유리」(빛을 흡수하는 강한 블러, 화려한 배경 위에 단독으로 놓는 버튼용)
- 데드존 드래그: 윤곽 안에서는 손가락이 살짝 흔들릴 뿐이고, 윤곽을 벗어난 거리만 늘어남에 매핑됨
- 놓을 때 2단 바운스: 제자리로 돌아온 뒤 안쪽으로 살짝 지나쳐 줄어들었다가 다시 튕겨 돌아옴. 누르거나 끄는 동안은 여전히 강하게 감쇠되어 손가락을 따라감. 터치와 마우스 드래그가 동일하게 동작
- 스킨리스 마운트(`skin: false`): 테두리와 변형만 겹치고 호스트의 모양은 그대로 유지. 기존 UI에 끼워 넣기에 적합
- 아이콘, 라벨, 모든 파라미터를 실행 중에 교체 가능. 정지 시 자동으로 잠들어 프레임을 쓰지 않고, 시스템의 동작 줄이기 설정을 따름
- `--gel-tint` 변수로 라이트 테마의 막 색상에 대응

## 2단 바운스

감쇠된 스프링이 그저 부드럽게 제자리로 미끄러져 돌아오면 「튕기는」 느낌이 아니라 「미끄러지는」 느낌으로 보입니다. Gel Button은 낮은 감쇠로 놓아 두어, 동작이 눈에 보이는 두 단계로 나뉩니다.

<img src="assets/bounce-curve.svg" width="680" alt="놓은 후 버튼 배율의 시간에 따른 그래프. 이전 곡선은 100%로 돌아와 멈추고, 새 곡선은 약 0.13초에 100%로 돌아온 뒤 약 0.25초에 96.9%까지 줄어들고 약 0.4초에 100%로 튕겨 돌아옵니다">

기본 파라미터(`pressBoost` 0.05, `springOmega` 13, `springZeta` 0.40)에서는 누르는 동안 버튼이 5% 커집니다. 손을 떼면 약 0.13초 만에 원래 크기로 돌아오고, 약 0.25초에 96.9%까지 줄어들었다가 약 0.4초에 100%로 돌아옵니다. 드래그 후에는 위치에서 같은 동작이 일어납니다: 버튼이 원점을 지나쳤다가 돌아옵니다.

이 느낌은 `springZeta`로 조절합니다. 낮을수록 더 많이 튕기고, `0.82`는 이전 버전의 1단 복귀, `1`은 바운스를 완전히 없앱니다.

## 설치

`gel-button.css`와 `gel-button.js` 두 파일을 원하는 방법으로 가져오세요.

- **다운로드:** [Releases](https://github.com/AllyXplore/liquid-gel-button/releases)에서 최신 버전의 소스 아카이브를 내려받아 두 파일을 프로젝트에 복사합니다.
- **클론:** `git clone https://github.com/AllyXplore/liquid-gel-button.git`
- **CDN:** 태그 버전을 직접 참조하면 되고 다운로드가 필요 없습니다:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/AllyXplore/liquid-gel-button@v1.1.3/gel-button.css">
<script src="https://cdn.jsdelivr.net/gh/AllyXplore/liquid-gel-button@v1.1.3/gel-button.js"></script>
```

각 버전은 변경 내용과 함께 [Releases](https://github.com/AllyXplore/liquid-gel-button/releases)에 정리되어 있고, 같은 내용이 [CHANGELOG.md](CHANGELOG.md)에도 있습니다.

## 빠른 시작

```html
<link rel="stylesheet" href="gel-button.css">
<script src="gel-button.js"></script>

<!-- data-gel만 붙이면 자동으로 마운트됩니다 -->
<button style="width:72px;height:72px;border-radius:50%;border:none;color:#fff"
        data-gel>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
    <path d="M12 5v14M5 12h14"/>
  </svg>
</button>
```

스크립트로 마운트하는 방법(옵션 포함):

```js
var btn = GelButton.attach(el, {
  maxStretch: 22,    // 늘어남 기준 길이: 윤곽에서 몇 픽셀 벗어나면 최대로 늘어나는지
  pressBoost: 0.05,  // 누를 때 확대율(0.05 = 5% 확대)
  stretchMax: 0.25,  // 늘어남 상한 비율
  pullRate:   0.55,  // 윤곽을 벗어난 거리의 매핑 계수
  deadScale:  0.85,  // 데드존 반경 계수(짧은 변 반경의 85% 이내에서는 살짝 흔들림)
  draggable:  true,  // false = 고정 모드: 누를 때 발광과 스프링 복귀만 유지
  springOmega: 13,   // 스프링 주파수(클수록 빨리 복귀)
  springZeta:  0.40, // 놓을 때의 감쇠비(낮을수록 더 많이 튕김. 0.82 = 1단 복귀, 1 = 바운스 없음)
  skin:       true   // false = 스킨리스: 테두리와 변형만, 호스트 모양은 그대로
});
```

## 두 가지 질감과 흰색 깊이

기본은 「미스트」입니다. 아주 옅은 막만 남겨 배경이 비쳐 보이므로 이미 무광인 컨테이너(상단 바, 카드)에 어울립니다.
화려한 배경 위에 단독으로 놓아 존재감이 필요할 때는 요소에 `gel-thick` 클래스를 붙여 빛을 흡수하는 「두꺼운 유리」로 전환합니다(데모 페이지에서 원과 사각형 버튼이 두꺼운 유리, 캡슐과 카드는 기본 미스트).

**흰색 요소의 깊이 조절 가능**: 테두리 하이라이트, 내부 그림자, 볼륨 레이어, 누를 때의 빛무리의 흰색 불투명도가 모두 `--gel-white` 변수로 일괄 조절됩니다. 배경 밝기에 맞춰 밝은 배경에서는 낮추고 어두운 배경에서는 높이세요:

```css
/* 전체 미세 조정 */
.gel-surface { --gel-white: 0.85; }   /* 흰 테두리 밝기 15% 감소 */

/* 특정 버튼만 조정 */
<button class="gel-thick" style="--gel-white: 1.3" data-gel>...</button>
```

0이면 바깥쪽 어두운 선만 남고 흰 하이라이트가 사라지며, 1이 표준, 1보다 크면 더 밝고 더 유리처럼 보입니다. 데모 페이지 하단에 실시간 슬라이더가 있습니다.

라이트 테마에서는 흰 막이 흰 배경에서 사라지므로 컴포넌트는 `--gel-tint` 변수로 막 색을 바꾸며, 라이트 테마 대응 규칙을 기본으로 포함합니다. 호스트의 명암 로직이 다르면 직접 덮어쓰세요:

```css
/* 예: 다크 테마에서 보이는 어두운 막 추가 */
html[data-theme="dark"] .gel-surface {
  --gel-tint: rgba(255, 255, 255, 0.06);
}
```

## 실행 중 아이콘 / 텍스트 / 파라미터 변경

```js
btn.setIcon('<svg ...>...</svg>'); // 임의의 인라인 SVG 문자열
btn.setLabel('계속');              // 텍스트 교체
btn.setOption('stretchMax', 0.4);  // 실행 중 임의 옵션 변경
btn.destroy();                     // 마운트 해제. 호스트는 원래 상태로 복원
```

텍스트의 글자 크기, 색, 굵기는 호스트 요소 자체의 CSS(`font-size`, `color` 등)를 그대로 따릅니다. 컴포넌트는 조판을 관리하지 않습니다.

## 속성으로 마운트

| 속성 | 설명 |
|---|---|
| `data-gel` | 젤 효과 켜기 |
| `data-gel-fixed` | 고정 모드, 드래그 변형 끄기 |
| `data-gel-skin="off"` | 스킨리스 마운트: 테두리와 변형만, 호스트 모양은 그대로 |
| `data-gel-stretch="22"` | 늘어남 기준 길이 |
| `data-gel-boost="0.05"` | 누를 때 확대율 |
| `data-gel-stretch-max="0.25"` | 늘어남 상한 비율 |

## 이벤트

```js
el.addEventListener('gel:tap', handler);         // 탭
el.addEventListener('gel:pressstart', handler);  // 누름 시작
el.addEventListener('gel:pressend', handler);    // 놓음
```

이벤트는 버블링되므로 호스트 요소에서 바로 구독해 비즈니스 로직에 연결할 수 있습니다.

## 실제 사용 사례

**[Anultor](https://github.com/AllyXplore/Anultor)** 는 다양한 AI 기능을 갖춘 Android AI 어시스턴트로, 앱 안의 버튼에 Gel Button을 사용합니다. 이 컴포넌트를 바탕으로 만들어진 제품 중 하나입니다.

## 주의

- 엔진이 호스트에 자동으로 `overflow: hidden`을 추가합니다(내부 발광이 밖으로 새지 않게 하는 전제). 드롭다운 레이어가 필요한 요소는 바깥 컨테이너에 마운트하세요.
- 호스트 자체의 `background`는 젤의 빛 흡수 바탕색을 가립니다.
- `backdrop-filter`에 의존합니다: Chrome / Edge 76+, Safari 9+(접두사), Firefox 103+. 지원하지 않는 브라우저는 반투명 바탕색으로 대체됩니다.

## 호환성

Chrome 76+ · Edge 76+ · Safari 9+ · Firefox 103+ · Android WebView(Chromium 버전은 시스템을 따름)

## 변경 기록

- 1.1.3: 놓을 때 진짜 2단 바운스 — 제자리로 돌아온 뒤 안쪽으로 살짝 지나쳐 줄어들었다가 다시 튕겨 돌아옴(누르거나 끄는 동안은 여전히 강하게 감쇠). 테두리를 굵기가 일정한 0.5px 헤어라인으로 바꾸고 안쪽 어두운 구간을 없애, 원형 버튼이 늘 진짜 원을 유지. 드래그 후 원점을 지나쳐 지나치게 멀리 나가게 하던 추가 가속 제거. 프레임 시간 차가 음수일 때 스프링이 거꾸로 계산되던 문제 수정. 자세한 내용은 [CHANGELOG.md](CHANGELOG.md).
- 1.1.2: `setLabel` / `setIcon`을 처음 호출할 때 호스트의 기존 내용이 흡수되지 않아 옛 내용과 새 내용이 나란히 놓여 텍스트가 어긋나던 문제 수정. 데모 페이지에 영어 / 중국어 전환 추가(기본 영어, 오른쪽 위에서 전환).
- 1.1.1: `--gel-white` 변수 추가 — 테두리 하이라이트, 내부 그림자, 볼륨 레이어, 누를 때의 빛무리의 흰색 깊이를 통합 조절할 수 있어 배경 밝기에 맞춰 버튼 밝기를 바꿀 수 있음. 데모 페이지 하단에 실시간 조정 패널 추가(슬라이더를 움직이면 즉시 미리보기, 질감 전환 포함). 코드를 건드리지 않고 파라미터를 시험 가능.
- 1.1.0: 스킨리스 마운트(`skin:false` / `data-gel-skin="off"`, 테두리와 변형만) 추가. 미스트 / 두꺼운 유리(`gel-thick`) 두 질감과 `--gel-tint` 테마 막 색상 변수 추가. 테두리를 위아래 대칭으로 변경. 마우스가 요소 밖으로 나가면 늘어남이 끊기던 문제 수정(누르는 동안 window에 대체 리스너 설치). 복귀 속도와 점성을 파라미터로 개방(`springOmega` / `springZeta`).
- 1.0.0: 첫 공개 버전.

## 라이선스

[MIT](LICENSE)
