# Gel Button

**English** · [简体中文](README.zh-CN.md) · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

A frosted gel button for the web: at rest it looks like plain frosted glass, but when pressed the contact point brightens *from inside* (no light spills out), dragging past its outline stretches it like gel, and releasing snaps it back with a damped spring. **No lens / refraction effects** — it is gel, not glass optics. The demo page supports English / 中文 (top-right toggle).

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
    <td align="center"><sub>Release — viscous spring back</sub></td>
  </tr>
</table>

Inspired by the gel buttons of the modern liquid-glass design language. This is an independent original implementation, not affiliated with or endorsed by Apple.

## Features

- Zero dependencies, no framework, no build step — drop in two files
- Any shape: circle / square / capsule / card; geometry comes entirely from the host element, and the ring follows its corner radius
- Black-and-white ring: white highlight on the top edge, white reflection plus a dark segment on the bottom edge, a thin dark line closing the outer edge — top and bottom segments are symmetric
- Two finishes: default "mist" (low blur, nearly transparent — for containers that are already frosted) and `gel-thick` "thick glass" (light-absorbing heavy blur — for standalone buttons on busy backgrounds)
- Dead-zone drag: the finger only wobbles slightly inside the outline; stretching maps only to the distance travelled beyond it
- Near critically damped spring on release — a viscous gel feel; touch and mouse drag behave the same
- Skinless attach mode (`skin: false`): overlays only the ring and deformation, leaving the host's appearance untouched — good for embedding into existing UI
- Icon, label and every parameter replaceable at runtime; sleeps automatically at rest (no frames burned); respects the system's reduced-motion preference
- Adapts to light themes through the `--gel-tint` variable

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
  springZeta:  0.82, // damping ratio (higher = more viscous, less bouncy)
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

`0` leaves only the dark segment of the ring with no white highlight, `1` is the default, and values above `1` look brighter and glassier. The demo page has a live slider at the bottom.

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

## Notes

- The engine adds `overflow: hidden` to the host automatically (required to keep the inner glow from spilling). For elements that need dropdown layers, attach to an outer container instead.
- A `background` on the host covers the gel's light-absorbing base color.
- Requires `backdrop-filter`: Chrome / Edge 76+, Safari 9+ (prefixed), Firefox 103+. Unsupported browsers fall back to a translucent background color.

## Compatibility

Chrome 76+ · Edge 76+ · Safari 9+ · Firefox 103+ · Android WebView (Chromium version follows the system)

## Changelog

- 1.1.2: fixed host content not being absorbed on the first `setLabel` / `setIcon` call (old and new content sat side by side and misaligned); the demo page now has an English / Chinese toggle (English by default, switch in the top-right corner).
- 1.1.1: added the `--gel-white` variable — white depth for the ring highlight, inner shadow, volume layer and press glow is now adjustable as a whole, so buttons can match backgrounds of different brightness; the demo page now has a live tuning panel at the bottom (drag a slider to preview, including finish switching) — try parameters without touching code.
- 1.1.0: added skinless attach (`skin:false` / `data-gel-skin="off"`, ring and deformation only); added the mist / thick-glass (`gel-thick`) finishes and the `--gel-tint` theme film variable; the ring is now symmetric top-to-bottom; fixed stretching breaking off when the mouse leaves the element (window fallback listeners while pressed); spring speed and viscosity exposed as options (`springOmega` / `springZeta`).
- 1.0.0: first public release.

## License

[MIT](LICENSE)
