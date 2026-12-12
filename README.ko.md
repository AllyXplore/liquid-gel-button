# 젤 버튼 · Gel Button

[English](README.md) · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Español](README.es.md) · **한국어**

무광 젤 질감의 웹 버튼입니다. 평소에는 평범한 무광 유리처럼 보이지만, 누르고 있는 동안 접촉점이 **안쪽에서** 밝아지고(빛이 밖으로 새지 않음), 윤곽 밖으로 끌면 젤처럼 늘어나며, 손을 떼면 점성 있는 스프링으로 되돌아옵니다. **렌즈나 굴절 효과는 없습니다** — 유리 광학이 아니라 젤입니다. 데모 페이지는 English / 中文를 지원합니다(오른쪽 위에서 전환).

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
    <td align="center"><sub>놓기 — 점성 스프링으로 복귀</sub></td>
  </tr>
</table>

현대 리퀴드 글래스 디자인 언어의 젤 버튼에서 영감을 받은 독립적인 원본 구현입니다. Apple과 제휴하거나 승인받은 관계가 아닙니다.

## 특징

- 의존성 없음, 프레임워크 없음, 빌드 단계 없음. 파일 두 개만 불러오면 끝
- 어떤 모양이든: 원형 / 사각형 / 캡슐 / 카드. 형태는 전적으로 호스트 요소가 정하며 테두리는 모서리 반경을 자동으로 따라감
- 흑백 복합 테두리: 위쪽 흰 하이라이트, 아래쪽 흰 반사와 어두운 구간, 바깥을 마감하는 얇은 어두운 선. 위아래 구간이 대칭
- 두 가지 질감: 기본 「미스트」(낮은 블러, 거의 투명, 이미 무광인 컨테이너용)와 `gel-thick`「두꺼운 유리」(빛을 흡수하는 강한 블러, 화려한 배경 위에 단독으로 놓는 버튼용)
- 데드존 드래그: 윤곽 안에서는 손가락이 살짝 흔들릴 뿐이고, 윤곽을 벗어난 거리만 늘어남에 매핑됨
- 임계 감쇠에 가까운 스프링 복귀 — 젤의 점성 있는 손맛. 터치와 마우스 드래그가 동일하게 동작
- 스킨리스 마운트(`skin: false`): 테두리와 변형만 겹치고 호스트의 모양은 그대로 유지. 기존 UI에 끼워 넣기에 적합
- 아이콘, 라벨, 모든 파라미터를 실행 중에 교체 가능. 정지 시 자동으로 잠들어 프레임을 쓰지 않고, 시스템의 동작 줄이기 설정을 따름
- `--gel-tint` 변수로 라이트 테마의 막 색상에 대응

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
  springZeta:  0.82, // 감쇠비(클수록 점성이 강하고 덜 튐)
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

0이면 어두운 구간 테두리만 남고 흰 하이라이트가 사라지며, 1이 표준, 1보다 크면 더 밝고 더 유리처럼 보입니다. 데모 페이지 하단에 실시간 슬라이더가 있습니다.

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

## 주의

- 엔진이 호스트에 자동으로 `overflow: hidden`을 추가합니다(내부 발광이 밖으로 새지 않게 하는 전제). 드롭다운 레이어가 필요한 요소는 바깥 컨테이너에 마운트하세요.
- 호스트 자체의 `background`는 젤의 빛 흡수 바탕색을 가립니다.
- `backdrop-filter`에 의존합니다: Chrome / Edge 76+, Safari 9+(접두사), Firefox 103+. 지원하지 않는 브라우저는 반투명 바탕색으로 대체됩니다.

## 호환성

Chrome 76+ · Edge 76+ · Safari 9+ · Firefox 103+ · Android WebView(Chromium 버전은 시스템을 따름)

## 변경 기록

- 1.1.2: `setLabel` / `setIcon`을 처음 호출할 때 호스트의 기존 내용이 흡수되지 않아 옛 내용과 새 내용이 나란히 놓여 텍스트가 어긋나던 문제 수정. 데모 페이지에 영어 / 중국어 전환 추가(기본 영어, 오른쪽 위에서 전환).
- 1.1.1: `--gel-white` 변수 추가 — 테두리 하이라이트, 내부 그림자, 볼륨 레이어, 누를 때의 빛무리의 흰색 깊이를 통합 조절할 수 있어 배경 밝기에 맞춰 버튼 밝기를 바꿀 수 있음. 데모 페이지 하단에 실시간 조정 패널 추가(슬라이더를 움직이면 즉시 미리보기, 질감 전환 포함). 코드를 건드리지 않고 파라미터를 시험 가능.
- 1.1.0: 스킨리스 마운트(`skin:false` / `data-gel-skin="off"`, 테두리와 변형만) 추가. 미스트 / 두꺼운 유리(`gel-thick`) 두 질감과 `--gel-tint` 테마 막 색상 변수 추가. 테두리를 위아래 대칭으로 변경. 마우스가 요소 밖으로 나가면 늘어남이 끊기던 문제 수정(누르는 동안 window에 대체 리스너 설치). 복귀 속도와 점성을 파라미터로 개방(`springOmega` / `springZeta`).
- 1.0.0: 첫 공개 버전.

## 라이선스

[MIT](LICENSE)
