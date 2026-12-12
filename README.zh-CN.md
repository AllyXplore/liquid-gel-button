# 胶体按钮 · Gel Button

[English](README.md) · **简体中文** · [日本語](README.ja.md) · [Español](README.es.md) · [한국어](README.ko.md)

磨砂胶体质感的网页按钮组件：静止时看起来只是一块普通磨砂玻璃，按住时接触点在**内部**提亮（光不外溢），拖动时像胶一样拉伸变形，松手是真正的两段回弹——先回到原位，再向内收过头一下，然后弹回来。**没有折射透镜效果**——它是胶体，不是镜片。演示页支持 English / 中文（右上角切换）。

<p align="center">
  <img src="assets/hero.png" width="300" alt="胶体按钮">
</p>

<table align="center">
  <tr>
    <td align="center"><img src="assets/gel-press.gif" width="180" alt="按压发光"></td>
    <td align="center"><img src="assets/gel-drag.gif" width="180" alt="拖拽拉伸"></td>
    <td align="center"><img src="assets/gel-release.gif" width="180" alt="松手回弹"></td>
  </tr>
  <tr>
    <td align="center"><sub>按压 — 接触点内部提亮</sub></td>
    <td align="center"><sub>拖拽 — 拉出轮廓才拉伸</sub></td>
    <td align="center"><sub>松手 — 两段回弹</sub></td>
  </tr>
</table>

## 为什么是胶体，而不是透镜

市面上的「液态玻璃」组件大多是**透镜**：把按钮背后的画面折射、放大、扭曲。这种效果到处都是。而这套设计语言里的另一半——用在按钮上的**磨砂胶体**——却很少有人做，因为它靠的是物理，而不是图像扭曲。

本项目做的就是后半件事：

- **不折射。** 表面是一层柔和的磨砂薄膜，「厚度」靠透过来的光变少来体现，而不是靠把背景扭曲成一张变形的画。
- **它是一块实体，不是一张贴图。** 按下时接触点从内部亮起，光跟着手指走，永远不会溢出轮廓。
- **它像物质一样形变。** 手指在轮廓内只会轻轻晃动，拉出轮廓才会拉伸，松手后带着真实的惯性回弹（见下方曲线）。
- **它始终是一个干净的形状。** 边线是一条粗细一致的发丝线，圆形按钮就是一个标准的圆，里面除了图标没有别的东西。

透镜效果可以另外叠加；单靠位移滤镜做不出这种形变、内部提亮和回弹。

灵感来自现代液态玻璃设计语言中的胶体按钮。本项目为独立原创实现，与苹果公司无隶属或授权关系。

## 特性

- 零依赖、无框架、无打包步骤，两个文件直接引入
- 任意形状：圆形 / 方形 / 胶囊 / 卡片，几何完全由宿主元素决定，描边自动跟随圆角
- 黑白发丝描边：0.5px 白色高光紧贴外缘，外侧再用 0.5px 深色细线收边，整圈线宽处处相等
- 两种质感：默认「薄雾」版（低模糊、几乎透明，适合已磨砂容器内）与 `gel-thick`「厚玻璃」版（吸光重模糊，适合花哨背景上的独立按钮）
- 死区拖拽：手指在元素轮廓内只轻微晃动，拉出轮廓后超出距离才映射为拉伸
- 两段回弹：松手先回到原位，再向内收过头一点，然后弹回来；按下与拖动阶段仍是高阻尼，跟手不晃；触摸与鼠标拖拽手感一致
- 轻量挂载模式（`skin: false`）：只叠描边与形变，宿主外观完全不动，适合嵌入已有 UI
- 图标、文字、参数全部可运行时更换；静止自动休眠不耗帧；遵循系统的减弱动态效果偏好
- 浅色主题自适应：通过 `--gel-tint` 变量换膜色

## 两段回弹

弹簧如果只是平滑地滑回原位，看起来是「滑回去」，不是「弹回去」。胶体按钮松手时用低阻尼释放，所以动作分成看得见的两段：

<img src="assets/bounce-curve.svg" width="680" alt="松手后按钮缩放随时间变化的曲线：旧曲线回到 100% 就停住；新曲线约 0.13 秒回到 100%，约 0.25 秒缩到 96.9%，约 0.4 秒弹回 100%">

默认参数下（`pressBoost` 0.05、`springOmega` 13、`springZeta` 0.40），按住时按钮放大 5%；松手后约 0.13 秒回到原尺寸，约 0.25 秒缩到 96.9%，约 0.4 秒弹回 100%。拖动后松手在位置上也是同样的运动：先冲过原位，再回来。

这个手感由 `springZeta` 控制：越小越弹，0.82 是旧版的一段回缩，1 表示完全不弹。

## 获取方式

拿到 `gel-button.css` 和 `gel-button.js` 两个文件即可使用，三种方式任选：

- **直接下载：** 打开 [发行版页面](https://github.com/AllyXplore/liquid-gel-button/releases)，下载最新版本的源码包，把两个文件复制进你的项目。
- **克隆仓库：** `git clone https://github.com/AllyXplore/liquid-gel-button.git`
- **静态资源站引用：** 指定版本号直接引用，不用下载：

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/AllyXplore/liquid-gel-button@v1.1.3/gel-button.css">
<script src="https://cdn.jsdelivr.net/gh/AllyXplore/liquid-gel-button@v1.1.3/gel-button.js"></script>
```

每个版本的改动都写在 [发行版页面](https://github.com/AllyXplore/liquid-gel-button/releases) 和 [CHANGELOG.md](CHANGELOG.md) 里。

## 快速上手

```html
<link rel="stylesheet" href="gel-button.css">
<script src="gel-button.js"></script>

<!-- 加 data-gel 即自动挂载 -->
<button style="width:72px;height:72px;border-radius:50%;border:none;color:#fff"
        data-gel>
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none"
       stroke="currentColor" stroke-width="1.9" stroke-linecap="round">
    <path d="M12 5v14M5 12h14"/>
  </svg>
</button>
```

或脚本挂载（可带参数）：

```js
var btn = GelButton.attach(el, {
  maxStretch: 22,    // 拉伸参考长度：拉出轮廓多少像素拉满
  pressBoost: 0.05,  // 按压放大幅度（0.05 = 放大 5%）
  stretchMax: 0.25,  // 拉伸上限比例
  pullRate:   0.55,  // 拉出轮廓后超出距离的映射系数
  deadScale:  0.85,  // 死区半径系数（元素短边半径的 85% 以内只轻晃）
  draggable:  true,  // false = 固定模式，只保留按压发光与回弹
  springOmega: 13,   // 回弹弹簧频率（越大回弹越快）
  springZeta:  0.40, // 松手回弹的阻尼比（越小越弹；0.82 = 只回缩不弹；1 = 完全不弹）
  skin:       true   // false = 轻量挂载：只叠描边与形变，宿主外观不动
});
```

## 两种质感与白色深度

默认是「薄雾」版：只留一层极淡的膜，靠背景透上来，适合放在已经磨砂的容器（顶栏、卡片）里。
独立放在花哨背景上、需要存在感时，给元素加 `gel-thick` 类切换成「厚玻璃」吸光版（演示页里圆、方两个按钮就是厚玻璃版，胶囊和卡片是默认薄雾版）。

**白色元素深度可调**：描边高光、内影、体积层、按压光斑的白色透明度全部由 `--gel-white` 变量缩放——不同亮度的背景适合不同亮度的按钮，亮背景调低、暗背景调高：

```css
/* 全局微调 */
.gel-surface { --gel-white: 0.85; }   /* 白边亮度降 15% */

/* 只调某个按钮 */
<button class="gel-thick" style="--gel-white: 1.3" data-gel>...</button>
```

取值 0 = 只剩外侧深色细线、没有白高光，1 = 标准，大于 1 更亮更「玻璃」。演示页底部有滑杆实时预览。

浅色主题下白膜在白色背景上会消失，组件用 `--gel-tint` 变量换膜色，默认带一条浅色主题适配规则；深浅色逻辑与宿主不同时，可自行覆盖：

```css
/* 例：暗色主题里给按钮加一层可见的暗膜 */
html[data-theme="dark"] .gel-surface {
  --gel-tint: rgba(255, 255, 255, 0.06);
}
```

## 动态改图标 / 文字 / 参数

```js
btn.setIcon('<svg ...>...</svg>'); // 传任意行内 SVG 字符串
btn.setLabel('继续');              // 换文字
btn.setOption('stretchMax', 0.4);  // 运行时改任意参数
btn.destroy();                     // 卸载，宿主恢复原样
```

文字的字号、颜色、字重就是宿主元素自己的 CSS（`font-size`、`color` 等），组件不托管排版。

## 属性挂载

| 属性 | 说明 |
|---|---|
| `data-gel` | 开启胶体效果 |
| `data-gel-fixed` | 固定模式，关闭拖拽形变 |
| `data-gel-skin="off"` | 轻量挂载：只叠描边与形变，宿主外观不动 |
| `data-gel-stretch="22"` | 拉伸参考长度 |
| `data-gel-boost="0.05"` | 按压放大幅度 |
| `data-gel-stretch-max="0.25"` | 拉伸上限比例 |

## 事件

```js
el.addEventListener('gel:tap', handler);         // 点按
el.addEventListener('gel:pressstart', handler);  // 按下
el.addEventListener('gel:pressend', handler);    // 松开
```

事件均冒泡，直接监听宿主元素即可接入业务逻辑。

## 实际应用

**[Anultor](https://github.com/AllyXplore/Anultor)** 是一款人工智能能力丰富的安卓 AI 助手，应用内的按钮就使用了胶体按钮。它是基于本组件的产品之一。

## 注意

- 引擎自动给宿主加 `overflow: hidden`（内部提亮不外溢的前提）。需要弹出下拉层的元素请挂在外层容器上。
- 宿主自带 `background` 会盖住胶体吸光底色。
- 依赖 `backdrop-filter`，Chrome / Edge 76+、Safari 9+（前缀）、Firefox 103+ 支持；不支持的浏览器退化为半透明底色。

## 兼容

Chrome 76+ · Edge 76+ · Safari 9+ · Firefox 103+ · Android WebView（Chromium 内核随系统）

## 更新记录

- 1.1.3：真正的两段回弹——松手先回到原位，再向内收过头一点，然后弹回来（按下与拖动阶段仍是高阻尼）；描边改为粗细一致的 0.5px 发丝线，描边内不再有深色段，圆形按钮始终是标准的圆；去掉拖动松手时的额外冲量，不再冲过原位太远；修正帧时间差为负时弹簧倒算的问题。详见 [CHANGELOG.md](CHANGELOG.md)。
- 1.1.2：修复 `setLabel` / `setIcon` 首次调用时宿主原有内容未被收编、新旧两份内容并排导致文字错位的问题；演示页新增中英文切换（默认英文，右上角切换）。
- 1.1.1：新增 `--gel-white` 变量——描边高光、内影、体积层、按压光斑的白色深度统一可调，不同亮度背景配不同亮度按钮；演示页底部新增实时调参面板（滑杆拖动即预览，含质感切换），不用改代码就能试参数。
- 1.1.0：新增轻量挂载（`skin:false` / `data-gel-skin="off"`，只叠描边与形变）；新增薄雾 / 厚玻璃（`gel-thick`）双质感与 `--gel-tint` 主题膜色变量；描边改为上下等量对称；修复鼠标拖出元素后拉伸断掉的问题（按下期间挂 window 兜底监听）；回弹快慢与粘性开放为参数（`springOmega` / `springZeta`）。
- 1.0.0：首个公开版本。

## 许可证

[MIT](LICENSE)
