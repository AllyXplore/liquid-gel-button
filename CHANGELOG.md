# Changelog

All notable changes to Gel Button are documented here. Each entry is also published as a GitHub Release.

## 1.1.3 — 2026-12-12

中文摘要：松手改为真正的两段回弹（回到原位 → 向内收过头 → 弹回来）；描边改为粗细一致的 0.5px 发丝线；去掉拖动松手的额外冲量；修正帧时间差为负时的弹簧计算。

### Added

- Two-stage bounce on release. The button returns to rest, overshoots slightly inward (to about 96.9% of its size with the default parameters) and then springs back. The press and drag phases remain firmly damped, so the button still tracks the finger without wobbling.
- `springZeta` now controls the release bounce. Its default is `0.40`; `0.82` reproduces the old one-stage return and `1` removes the bounce.
- `CHANGELOG.md` and a version tag (`v1.1.3`). Each release can be fetched from the Releases page or referenced from a CDN by tag.

### Changed

- The ring is now a 0.5 px hairline of constant width. The dark segment that used to sit inside the ring is gone; the dark edge is a single 0.5 px outer line. Round buttons keep a true circular outline.

### Fixed

- Dragged buttons no longer overshoot far past their origin on release. The extra release impulse from earlier versions has been removed; the bounce now comes from the spring itself.
- The frame time step is clamped to the range 0 to 1/30 s. A negative time step could integrate the spring backwards and make the bounce vary in strength.

## 1.1.2 — 2026-12-12

### Fixed

- Host content is absorbed on the first `setLabel` / `setIcon` call. Previously the old and new content could sit side by side and misalign the label.

### Added

- The demo page has an English / Chinese toggle (English by default, switch in the top-right corner).

## 1.1.1 — 2026-12-12

### Added

- `--gel-white` variable: white depth for the ring highlight, inner shadow, volume layer and press glow, adjustable as a whole.
- Live tuning panel at the bottom of the demo page.

## 1.1.0 — 2026-12-12

### Added

- Skinless attach mode (`skin: false` / `data-gel-skin="off"`): ring and deformation only.
- Mist / thick-glass finishes (`gel-thick`) and the `--gel-tint` theme film variable.
- `springOmega` and `springZeta` options.

### Changed

- The ring is symmetric top to bottom.

### Fixed

- Stretching no longer breaks off when the mouse leaves the element while pressed.

## 1.0.0 — 2026-12-12

- First public release.
