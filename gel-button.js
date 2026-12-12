/* ============================================================
   胶体按钮引擎（gel-button.js）v1.1.3
   - 零依赖、无框架、单文件，挂 window._GelButton
   - 任意元素可挂载：圆形/方形/胶囊/卡片均可用，几何由宿主决定
   - 特性：磨砂无折射、按压微放大、接触点内部提亮（跟手不外溢）、
           死区拖拽（手指在元素内只轻晃，拉出轮廓才拉伸）、
           两段回弹（松手先回到原位，再收过头一下，然后弹回来）；
           按下与拖动阶段高阻尼跟手不晃；触摸与鼠标拖拽手感一致
   - 事件（冒泡）：gel:tap / gel:pressstart / gel:pressend
   ============================================================ */
(function () {
  'use strict';

  if (window._GelButton) return;

  var reduceMotion = false;
  try {
    reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch (e) {}

  /* ---------- 弹簧：质量-弹簧-阻尼单步积分 ---------- */
  function springStep(pos, vel, target, omega, zeta, dt) {
    var a = omega * omega * (target - pos) - 2 * zeta * omega * vel;
    vel += a * dt;
    pos += vel * dt;
    return [pos, vel];
  }
  function clampLen(x, y, max) {
    var l = Math.hypot(x, y);
    if (l <= max || l === 0) return [x, y];
    return [x / l * max, y / l * max];
  }
  function makeSpan(cls) {
    var s = document.createElement('span');
    s.className = cls;
    return s;
  }

  /* 按下 / 拖动阶段的阻尼比：高阻尼，形变跟手不晃；只有松手回原位
     才换成 springZeta 的低阻尼，出现"收过头再弹回来"的第二段。 */
  var FOLLOW_ZETA = 0.9;
  /* 松手收过头的放大倍率：按压放大 5%，回缩若只按 5% 的过冲比例算是
     0.6%，看不出来；乘上它之后回缩约 3%，两段回弹才看得见。 */
  var SQUASH_GAIN = 2.6;

  /* ============================================================
     GelButton：attach(el, opt) 创建，同一元素重复 attach 返回旧实例
     ============================================================ */
  function GelButton(el, opt) {
    if (el.__gelHandle) return el.__gelHandle;

    opt = opt || {};
    this.el = el;
    this.opts = {
      maxStretch: num(opt.maxStretch, 22),    // 拉伸参考长度：拉出轮廓这么远拉满
      pressBoost: num(opt.pressBoost, 0.05),  // 按压放大幅度
      deadScale:  num(opt.deadScale, 0.85),   // 死区半径 = 元素短边半径 × 该系数
      pullRate:   num(opt.pullRate, 0.55),    // 拉出轮廓后，超出距离的映射系数
      stretchMax: num(opt.stretchMax, 0.25),  // 拉伸上限（沿拖动方向的比例）
      draggable:  opt.draggable !== false,    // 是否允许拖拽形变
      springOmega: num(opt.springOmega, 13),  // 回弹弹簧频率（越大回弹越快）
      /* 回弹阻尼比：只管"松手回原位"这一段。越小越弹：
         0.82 只回缩不弹（过冲 1%，看不见）；0.40 是真正的两段回弹
         （回到原位 -> 收过头约 3% -> 再弹回来）。按下与拖动阶段不用它。 */
      springZeta:  num(opt.springZeta, 0.40),
      /* skin:false = 轻量挂载（gel-attached）：只叠描边与形变，
         底色/模糊/外发光/定位/尺寸全部沿用宿主自身，不再被胶体外观覆盖。
         仅在 attach 时生效，运行期不可切换。 */
      skin:       opt.skin !== false
    };

    /* 注入效果层 */
    this.glowEl = makeSpan('gel-glow');
    this.sheenEl = makeSpan('gel-sheen');
    this.ringEl = makeSpan('gel-ring');
    el.appendChild(this.sheenEl);
    el.appendChild(this.glowEl);
    el.appendChild(this.ringEl);
    el.classList.add(this.opts.skin ? 'gel-surface' : 'gel-attached');

    /* 弹簧状态 */
    this.ox = 0; this.oy = 0; this.vx = 0; this.vy = 0;
    this.glow = 0; this.vg = 0;
    this.state = 'idle';
    this.startX = 0; this.startY = 0;
    this.moved = false;
    this.downTime = 0;
    this.contactR = 38;

    this._onDown = this._onDown.bind(this);
    this._onMove = this._onMove.bind(this);
    this._onUp = this._onUp.bind(this);
    el.addEventListener('pointerdown', this._onDown);
    el.addEventListener('pointermove', this._onMove);
    el.addEventListener('pointerup', this._onUp);
    el.addEventListener('pointercancel', this._onUp);

    el.__gelHandle = this;
    return this;
  }

  function num(v, d) { var n = parseFloat(v); return isFinite(n) ? n : d; }

  /* ---------- 对外接口 ---------- */

  /* 换图标：html 为一段 SVG 字符串或任意行内内容 */
  GelButton.prototype.setIcon = function (html) {
    var c = this._contentEl();
    c.innerHTML = html || '';
    return this;
  };

  /* 换文字 */
  GelButton.prototype.setLabel = function (text) {
    var c = this._contentEl();
    c.textContent = text == null ? '' : text;
    return this;
  };

  /* 动态改参数：'maxStretch' / 'pressBoost' / 'stretchMax' / 'pullRate' /
     'deadScale' / 'draggable' / 'springOmega' / 'springZeta' */
  GelButton.prototype.setOption = function (key, value) {
    if (key in this.opts) this.opts[key] = value;
    return this;
  };

  GelButton.prototype._contentEl = function () {
    var c = this.el.querySelector(':scope > .gel-content');
    if (!c) {
      c = makeSpan('gel-content');
      /* 首次创建时把宿主里已有的内容（图标/文字节点）整体收编进来。
         不收编的话原内容会留在按钮上，setLabel/setIcon 之后
         新旧两份内容并排，表现为文字错位。 */
      var skip = [this.sheenEl, this.glowEl, this.ringEl];
      var kids = Array.prototype.slice.call(this.el.childNodes);
      for (var i = 0; i < kids.length; i++) {
        if (skip.indexOf(kids[i]) < 0) c.appendChild(kids[i]);
      }
      this.el.insertBefore(c, this.sheenEl);
    }
    return c;
  };

  /* 卸载：移除监听与注入的层，宿主恢复原样 */
  GelButton.prototype.destroy = function () {
    this.el.removeEventListener('pointerdown', this._onDown);
    this.el.removeEventListener('pointermove', this._onMove);
    this.el.removeEventListener('pointerup', this._onUp);
    this.el.removeEventListener('pointercancel', this._onUp);
    this._unbindWin();
    if (this.ringEl.parentNode) this.ringEl.parentNode.removeChild(this.ringEl);
    if (this.sheenEl.parentNode) this.sheenEl.parentNode.removeChild(this.sheenEl);
    if (this.glowEl.parentNode) this.glowEl.parentNode.removeChild(this.glowEl);
    var c = this.el.querySelector(':scope > .gel-content');
    if (c && c.parentNode) c.parentNode.removeChild(c);
    this.el.classList.remove('gel-surface');
    this.el.classList.remove('gel-attached');
    this.el.style.transform = '';
    delete this.el.__gelHandle;
  };

  /* ---------- 指针交互 ---------- */

  /* 发光斑跟随手指（约束在元素内部） */
  GelButton.prototype._trackGlow = function (clientX, clientY) {
    var r = this.el.getBoundingClientRect();
    var px = (clientX - r.left) / r.width;
    var py = (clientY - r.top) / r.height;
    px = Math.max(0.06, Math.min(0.94, px));
    py = Math.max(0.08, Math.min(0.92, py));
    this.glowEl.style.setProperty('--gx', (px * 100).toFixed(1) + '%');
    this.glowEl.style.setProperty('--gy', (py * 100).toFixed(1) + '%');
  };

  GelButton.prototype._onDown = function (e) {
    if (this.state !== 'idle') return;
    try { if (this.el.setPointerCapture) this.el.setPointerCapture(e.pointerId); } catch (err) {}
    this.state = 'pressed';
    this.startX = e.clientX; this.startY = e.clientY;
    this.downTime = performance.now();
    this.moved = false;
    var r0 = this.el.getBoundingClientRect();
    this.contactR = Math.min(r0.width, r0.height) / 2;
    this._trackGlow(e.clientX, e.clientY);
    /* 触摸有隐式指针捕获, 鼠标没有: 鼠标拖出元素后元素上的 pointermove/up 会断掉,
       表现为"拖动不拉伸, 松手才闪一下拉伸样式"。按下期间临时把移动/松手挂到
       window 上兜底, 让鼠标与触屏的拉伸手感完全一致。 */
    if (!this._winBound) {
      this._winBound = true;
      window.addEventListener('pointermove', this._onMove, true);
      window.addEventListener('pointerup', this._onUp, true);
      window.addEventListener('pointercancel', this._onUp, true);
    }
    this.el.dispatchEvent(new CustomEvent('gel:pressstart', { bubbles: true }));
    GelLoop.add(this);
  };

  GelButton.prototype._onMove = function (e) {
    if (this.state === 'idle') return;
    this._trackGlow(e.clientX, e.clientY);

    /* 固定模式（draggable=false）：只保留发光跟随，不做任何拖拽形变 */
    if (!this.opts.draggable) { this.tx = 0; this.ty = 0; return; }

    var dx = e.clientX - this.startX;
    var dy = e.clientY - this.startY;
    if (!this.moved && Math.hypot(dx, dy) > 5) this.moved = true;
    if (this.moved && this.opts.draggable) this.state = 'dragging';

    /* 死区：手指没拉出轮廓前只轻微晃动，超出部分才映射为拉伸 */
    var len = Math.hypot(dx, dy);
    if (len < 0.001) { this.tx = 0; this.ty = 0; return; }
    var nx = dx / len, ny = dy / len;
    var dead = this.contactR * this.opts.deadScale;
    var over = Math.max(0, len - dead);
    var wob = Math.min(len * 0.10, 5);
    var pull = Math.min(over * this.opts.pullRate, this.opts.maxStretch);
    var t = clampLen(nx * (wob + pull), ny * (wob + pull), this.opts.maxStretch + 6);
    this.tx = t[0]; this.ty = t[1];
  };

  GelButton.prototype._onUp = function (e) {
    if (this.state === 'idle') return;
    var dt = performance.now() - this.downTime;

    /* 松手不再额外补冲量：旧版阻尼太高弹不动，靠补一脚外力硬造弹感；
       现在回弹来自低阻尼本身，再补冲量会让按钮冲过原位太远，像橡皮。 */

    if (!this.moved && dt < 400) {
      this.el.dispatchEvent(new CustomEvent('gel:tap', { bubbles: true }));
    }

    this.el.dispatchEvent(new CustomEvent('gel:pressend', { bubbles: true }));
    this.state = 'idle';
    this.tx = 0; this.ty = 0;

    /* 收尾: 释放指针捕获并撤掉 window 兜底监听 */
    try {
      if (e && this.el.releasePointerCapture && this.el.hasPointerCapture &&
          this.el.hasPointerCapture(e.pointerId)) {
        this.el.releasePointerCapture(e.pointerId);
      }
    } catch (err) {}
    this._unbindWin();
  };

  /* 撤掉按下期间挂到 window 的兜底监听 */
  GelButton.prototype._unbindWin = function () {
    if (!this._winBound) return;
    this._winBound = false;
    window.removeEventListener('pointermove', this._onMove, true);
    window.removeEventListener('pointerup', this._onUp, true);
    window.removeEventListener('pointercancel', this._onUp, true);
  };

  /* ---------- 物理更新与渲染 ---------- */

  GelButton.prototype.update = function (dt) {
    /* 回到原位 = 松手之后（idle）。这一段用 springZeta：阻尼低，位移与缩放
       都会越过原位再收一下、再弹回来（两段回弹）。
       按下 / 拖动阶段用高阻尼，形变跟手不晃。 */
    var resting = this.state === 'idle';
    var zeta = reduceMotion ? 1 : (resting ? this.opts.springZeta : FOLLOW_ZETA);

    var r = springStep(this.ox, this.vx, this.tx || 0, this.opts.springOmega, zeta, dt);
    this.ox = r[0]; this.vx = r[1];
    r = springStep(this.oy, this.vy, this.ty || 0, this.opts.springOmega, zeta, dt);
    this.oy = r[0]; this.vy = r[1];

    /* 缩放由 glow 驱动：按下时快速放大，松手后与位移共用同一组回弹参数，
       所以"回到原位时收一下再弹回来"和位移的回弹是同一个节奏。 */
    var gTarget = resting ? 0 : 1;
    var gOmega = resting ? this.opts.springOmega : 20;
    var gZeta = reduceMotion ? 1 : (resting ? this.opts.springZeta : 0.9);
    r = springStep(this.glow, this.vg, gTarget, gOmega, gZeta, dt);
    this.glow = r[0]; this.vg = r[1];

    this.render();

    if (this.state === 'idle' &&
        Math.abs(this.ox) < 0.05 && Math.abs(this.oy) < 0.05 &&
        Math.abs(this.vx) < 0.05 && Math.abs(this.vy) < 0.05 &&
        Math.abs(this.glow) < 0.01 && Math.abs(this.vg) < 0.01) {
      this.ox = this.oy = this.vx = this.vy = 0;
      this.glow = 0;
      this.render();
      return false;
    }
    return true;
  };

  GelButton.prototype.render = function () {
    var d = Math.hypot(this.ox, this.oy);
    var stretch = Math.min(d / this.opts.maxStretch, 1) * this.opts.stretchMax;
    var angle = Math.atan2(this.oy, this.ox);

    /* glow 为负 = 松手后收过头的那一段，按 SQUASH_GAIN 放大回缩幅度 */
    var g = this.glow < 0 ? this.glow * SQUASH_GAIN : this.glow;
    var base = 1 + this.opts.pressBoost * g;
    var sAlong = (1 + stretch) * base;
    var sPerp = (1 - stretch * 0.50) * base;

    var mx = Math.max(-12, Math.min(12, this.ox * 0.4));
    var my = Math.max(-12, Math.min(12, this.oy * 0.4));

    var tr = 'translate3d(' + mx.toFixed(2) + 'px,' + my.toFixed(2) + 'px,0)';
    if (d > 0.3) {
      var deg = angle * 180 / Math.PI;
      tr += ' rotate(' + deg.toFixed(2) + 'deg)' +
            ' scale(' + sAlong.toFixed(4) + ',' + sPerp.toFixed(4) + ')' +
            ' rotate(' + (-deg).toFixed(2) + 'deg)';
    } else {
      tr += ' scale(' + base.toFixed(4) + ')';
    }
    this.el.style.transform = tr;
    this.glowEl.style.opacity = Math.max(0, this.glow * 0.95).toFixed(3);
  };

  /* ============================================================
     全局动画循环：所有实例共享，静止自动休眠
     ============================================================ */
  var GelLoop = {
    items: [],
    running: false,
    last: 0,
    add: function (g) {
      if (this.items.indexOf(g) < 0) this.items.push(g);
      if (!this.running) {
        this.running = true;
        this.last = performance.now();
        requestAnimationFrame(this.tick.bind(this));
      }
    },
    tick: function (now) {
      /* 时间差只认 0 ~ 1/30 秒：帧时间戳偶尔早于上一帧记录的时刻（差值为负），
         负步长会让弹簧倒着积分、凭空注入能量，回弹幅度变得忽大忽小。 */
      var dt = (now - this.last) / 1000;
      if (!(dt > 0)) dt = 1 / 60;
      if (dt > 1 / 30) dt = 1 / 30;
      this.last = now;
      for (var i = this.items.length - 1; i >= 0; i--) {
        if (!this.items[i].update(dt)) this.items.splice(i, 1);
      }
      this.running = this.items.length > 0;
      if (this.running) requestAnimationFrame(this.tick.bind(this));
    }
  };

  /* ============================================================
     对外入口：window._GelButton
     ============================================================ */

  /* 挂载单个元素，返回实例句柄 */
  function attach(el, opt) {
    if (!el || el.nodeType !== 1) return null;
    return new GelButton(el, opt);
  }

  /* 扫描容器内所有 [data-gel] 元素并挂载（重复执行安全） */
  function scan(root) {
    root = root || document;
    var list = root.querySelectorAll('[data-gel]');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      var opt = {
        maxStretch: parseFloat(el.getAttribute('data-gel-stretch')) || undefined,
        pressBoost: parseFloat(el.getAttribute('data-gel-boost')) || undefined,
        stretchMax: parseFloat(el.getAttribute('data-gel-stretch-max')) || undefined,
        draggable: el.getAttribute('data-gel-fixed') == null,
        skin: el.getAttribute('data-gel-skin') !== 'off'
      };
      attach(el, opt);
    }
  }

  window._GelButton = {
    version: '1.1.3',
    GelButton: GelButton,
    attach: attach,
    scan: scan
  };

  /* 自动扫描：带 data-gel 属性的元素自动挂载 */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { scan(); });
  } else {
    scan();
  }
})();
