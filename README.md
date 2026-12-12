# Gel Button

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

A frosted gel button for the web: at rest it looks like plain frosted glass, when pressed the contact point brightens *from inside* (no light spills out), dragging past its outline stretches it like gel, and releasing produces a real two-stage bounce — it returns to rest, overshoots inward, then springs back. **No lens / refraction effects** — it is gel, not glass optics. The demo page supports English / 中文 (top-right toggle).

<p align="center">
  <img src="assets/hero.png" width="300" alt="Gel Button">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/gel-press.gif" width="180" alt="Press"></td>
    <td align="center"><img src="assets/gel-drag.gif" width="180" alt="Drag"></td>
    <td align="center"><img src="assets/gel-release.gif" width="180" alt="Release"></td>
  </tr>
  <tr>
    <td align="center"><sub>Press — the contact point glows from inside</sub></td>
    <td align="center"><sub>Drag — stretches only past the outline</sub></td>
    <td align="center"><sub>Release — two-stage bounce</sub></td>
  </tr>
</table>

## Why gel, not a lens

Most "liquid glass" libraries are **lens** glass: they refract and magnify whatever sits behind the element. That look is everywhere. The other half of the design language — the **frosted, jelly-like gel** used for buttons — is rarely attempted, because it is physics rather than image distortion.

This project is about that second half:

- **No refraction.** The surface is a soft frosted film. Thickness reads as *less light coming through*, not as a bent picture of the background.
- **It is a body, not a picture.** A press lights up the contact point from inside, the light follows the finger and never spills past the outline.
- **It deforms like a substance.** Inside the outline the button only wobbles; past the outline it stretches, and it springs back with real inertia (see the curve below).
- **It stays a clean shape.** The edge is a single hairline of even width, so a round button stays a true circle with nothing inside it except your icon.

Lens effects can be layered on separately if you want them. A displacement filter alone cannot give you the deformation, the inner glow or the bounce.

Inspired by the gel buttons of the modern liquid-glass design language. This is an independent original implementation, not affiliated with or endorsed by Apple.

## Features

- Zero dependencies, no framework, no build step — drop in two files
- Any shape: circle / square / capsule / card; geometry comes entirely from the host element, and the ring follows its corner radius
- Hairline black-and-white ring: a 0.5 px white highlight hugging the outer edge, closed by a 0.5 px dark outer line — the line has the same width all the way round
- Two finishes: default "mist" (low blur, nearly transparent — for containers that are already frosted) and `gel-thick` "thick glass" (light-absorbing heavy blur — for standalone buttons on busy backgrounds)
- Dead-zone drag: the finger only wobbles slightly inside the outline; stretching maps only to the distance travelled beyond it
- Two-stage bounce on release: back to rest, then a small overshoot inward, then spring back — while the press and drag phases stay firmly damped and track the finger
- Skinless attach mode (`skin: false`): overlays only the ring and deformation, leaving the host's appearance untouched — good for embedding into existing UI
- Icon, label and every parameter replaceable at runtime; sleeps automatically at rest (no frames burned); respects the system's reduced-motion preference
- Adapts to light themes through the `--gel-tint` variable

## Two-stage bounce

A damped spring that merely glides back to rest reads as "sliding", not "bouncing". Gel Button releases with low damping, so the motion has two visible stages:

<img src="assets/bounce-curve.svg" width="680" alt="Chart of button scale over time after release: the old curve returns to 100 percent and stops; the new curve returns to 100 percent at about 0.13 seconds, overshoots to 96.9 percent at about 0.25 seconds, and springs back to 100 percent at about 0.4 seconds">

With the default parameters (`pressBoost` 0.05, `springOmega` 13, `springZeta` 0.40) a tap scales the button up 5% while pressed. On release it is back at its original size after about 0.13 s, shrinks to 96.9% at about 0.25 s, and is back at 100% by about 0.4 s. Dragging gives the same motion in position: the button overshoots past its origin, then returns.

`springZeta` controls this. Lower is bouncier, `0.82` is the older one-stage return, and `1` removes the bounce entirely.

## Install

Grab the two files (`gel-button.css` and `gel-button.js`) any way you like:

- **Download:** open [Releases](https://github.com/AllyXplore/liquid-gel-button/releases), download the source archive of the latest version, and copy the two files into your project.
- **Clone:** `git clone https://github.com/AllyXplore/liquid-gel-button.git`
- **CDN:** reference a tagged version directly, no download needed:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/AllyXplore/liquid-gel-button@v1.1.3/gel-button.css">
<script src="https://cdn.jsdelivr.net/gh/AllyXplore/liquid-gel-button@v1.1.3/gel-button.js"></script>
```

Each version is listed under [Releases](https://github.com/AllyXplore/liquid-gel-button/releases) with its changes; the same notes are in [CHANGELOG.md](CHANGELOG.md).

## Quick start

```html
<link rel="stylesheet" href="gel-button.css">
<script src="gel-button.js"></script>

<!-- Add data-gel to attach automatically -->
<button style="width:72px;height:72px;border-radius:50%;border:none;color:#fff"
        data-gel>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
    <path d="M12 5v14M5 12h14"/>
  </svg>
</button>
```

Or attach from script (with options):

```js
var btn = GelButton.attach(el, {
  maxStretch: 22,    // stretch reference length: how many pixels past the outline count as full stretch
  pressBoost: 0.05,  // press scale boost (0.05 = 5% larger)
  stretchMax: 0.25,  // maximum stretch ratio
  pullRate:   0.55,  // mapping factor for distance beyond the outline
  deadScale:  0.85,  // dead-zone radius factor (within 85% of the short-side radius it only wobbles)
  draggable:  true,  // false = fixed mode: only press glow and spring back
  springOmega: 13,   // spring frequency (higher = faster return)
  springZeta:  0.40, // release damping (lower = bouncier; 0.82 = one-stage return; 1 = no bounce)
  skin:       true   // false = skinless attach: only ring and deformation, host appearance untouched
});
```

## Two finishes and white depth

The default is "mist": a barely visible film that lets the background show through — right for containers that are already frosted (top bars, cards).
When the button stands alone on a busy background and needs presence, add the `gel-thick` class to switch to the light-absorbing "thick glass" finish (in the demo, the circle and square buttons are thick glass; the capsule and card buttons are default mist).

**White element depth is adjustable**: the white opacity of the ring highlight, inner shadow, volume layer and press glow is all scaled by the `--gel-white` variable — different background brightness calls for different button brightness. Lower it on light backgrounds, raise it on dark ones:

```css
/* Global tweak */
.gel-surface { --gel-white: 0.85; }   /* 15% dimmer white edge */

/* Tune a single button */
<button class="gel-thick" style="--gel-white: 1.3" data-gel>...</button>
```

`0` leaves only the dark outer line with no white highlight, `1` is the default, and values above `1` look brighter and glassier. The demo page has a live slider at the bottom.

On light themes the white film disappears against a white background, so the component uses the `--gel-tint` variable to change the film color, with a light-theme adaptation rule built in. When your light/dark logic differs from the host, override it yourself:

```css
/* Example: add a visible dark film in dark themes */
html[data-theme="dark"] .gel-surface {
  --gel-tint: rgba(255, 255, 255, 0.06);
}
```

## Changing icon / label / options at runtime

```js
btn.setIcon('<svg ...>...</svg>'); // any inline SVG string
btn.setLabel('Continue');          // replace the label
btn.setOption('stretchMax', 0.4);  // change any option at runtime
btn.destroy();                     // detach; the host is restored to its original state
```

Font size, color and weight of the label come from the host element's own CSS (`font-size`, `color`, etc.) — the component does not manage typography.

## Attribute mounting

| Attribute | Description |
|---|---|
| `data-gel` | Enable the gel effect |
| `data-gel-fixed` | Fixed mode: no drag deformation |
| `data-gel-skin="off"` | Skinless attach: only ring and deformation, host appearance untouched |
| `data-gel-stretch="22"` | Stretch reference length |
| `data-gel-boost="0.05"` | Press scale boost |
| `data-gel-stretch-max="0.25"` | Maximum stretch ratio |

## Events

```js
el.addEventListener('gel:tap', handler);         // tap
el.addEventListener('gel:pressstart', handler);  // press down
el.addEventListener('gel:pressend', handler);    // release
```

Events bubble, so you can listen on the host element directly.

## Used in production

**[Anultor](https://github.com/AllyXplore/Anultor)** — an Android AI assistant with a broad set of AI capabilities — uses Gel Button for its in-app buttons. It is one of the products built on this component.

## Notes

- The engine adds `overflow: hidden` to the host automatically (required to keep the inner glow from spilling). For elements that need dropdown layers, attach to an outer container instead.
- A `background` on the host covers the gel's light-absorbing base color.
- Requires `backdrop-filter`: Chrome / Edge 76+, Safari 9+ (prefixed), Firefox 103+. Unsupported browsers fall back to a translucent background color.

## Compatibility

Chrome 76+ · Edge 76+ · Safari 9+ · Firefox 103+ · Android WebView (Chromium version follows the system)

## Changelog

- 1.1.3: real two-stage bounce on release — the button returns to rest, overshoots slightly inward, then springs back (press and drag phases stay firmly damped); the ring is now a 0.5 px hairline of even width with no dark segment inside it, so a round button stays a true circle; removed the extra release impulse that made dragged buttons overshoot too far; guarded the frame time step against negative values. See [CHANGELOG.md](CHANGELOG.md).
- 1.1.2: fixed host content not being absorbed on the first `setLabel` / `setIcon` call (old and new content sat side by side and misaligned); the demo page now has an English / Chinese toggle (English by default, switch in the top-right corner).
- 1.1.1: added the `--gel-white` variable — white depth for the ring highlight, inner shadow, volume layer and press glow is now adjustable as a whole, so buttons can match backgrounds of different brightness; the demo page now has a live tuning panel at the bottom (drag a slider to preview, including finish switching) — try parameters without touching code.
- 1.1.0: added skinless attach (`skin:false` / `data-gel-skin="off"`, ring and deformation only); added the mist / thick-glass (`gel-thick`) finishes and the `--gel-tint` theme film variable; the ring is now symmetric top-to-bottom; fixed stretching breaking off when the mouse leaves the element (window fallback listeners while pressed); spring speed and viscosity exposed as options (`springOmega` / `springZeta`).
- 1.0.0: first public release.

## License

[MIT](LICENSE)
