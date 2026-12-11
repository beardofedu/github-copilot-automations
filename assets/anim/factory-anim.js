/* Animated factory scenes: clean plates plus SVG sprites, glows, and parallax.
   Falls back to the original static art when JavaScript is off or reduced motion is on. */
(() => {
  const SCENES = {"hero":{"w":1536,"h":1024,"plate":"assets/anim/hero-plate.jpg","belts":[{"d":"M299 467 L729 690","items":["doc","doc","doc"],"dur":9,"size":46},{"d":"M280 800 L560 660","items":["ticket","ticket"],"dur":7,"size":44},{"d":"M747 561 L1009 420","items":["code","code","code"],"dur":8,"size":44},{"d":"M745 712 L1030 880","items":["code","code","code"],"dur":8,"size":44},{"d":"M766 346 L934 430","items":["ticket","ticket"],"dur":6,"size":40},{"d":"M878 1018 L1177 897","items":["code","code"],"dur":7,"size":44}],"drones":[{"d":"M120 160 C 400 60, 700 260, 1000 140 S 1350 300, 1500 220","sprite":"bot-crate","dur":16,"size":78},{"d":"M1450 640 C 1150 560, 900 760, 600 600 S 200 700, 60 560","sprite":"bot-doc","dur":18,"size":74},{"d":"M420 960 C 600 820, 820 980, 1000 780 S 1300 700, 1400 520","sprite":"bot-code","dur":14,"size":74},{"d":"M200 360 C 420 300, 520 480, 760 420 S 1100 300, 1250 380","sprite":"bot-ticket","dur":20,"size":70}],"glows":[{"x":1400,"y":300,"r":60,"c":"#2de2d0"},{"x":980,"y":430,"r":50,"c":"#a46bff"},{"x":590,"y":330,"r":45,"c":"#ff9a1f"},{"x":290,"y":440,"r":45,"c":"#2de2d0"}],"smoke":[{"x":665,"y":20},{"x":1455,"y":60},{"x":228,"y":60}]},"tech-tree":{"w":1536,"h":1024,"plate":"assets/anim/tech-tree-plate.jpg","belts":[{"d":"M295 803 L494 705","items":["doc","ticket"],"dur":6,"size":38},{"d":"M722 619 L848 553","items":["crate"],"dur":4,"size":38},{"d":"M881 376 A 212 63 0 1 1 880.9 376","items":["crate","cube","crate","cube"],"dur":12,"size":36},{"d":"M1061 391 L1201 317","items":["crate","cube"],"dur":5,"size":36},{"d":"M1268 324 L1334 405","items":["cube"],"dur":3.5,"size":32},{"d":"M1327 302 L1415 376","items":["code"],"dur":4,"size":32},{"d":"M1400 287 L1489 332","items":["code"],"dur":3.5,"size":32}],"drones":[{"d":"M1253 72 A 230 90 0 1 1 1252.9 72","sprite":"quad-orange","dur":14,"size":70},{"d":"M1253 252 A 230 90 0 1 0 1252.9 252","sprite":"quad-purple","dur":17,"size":66},{"d":"M1060 120 A 120 50 0 1 1 1059.9 120","sprite":"quad-empty","dur":9,"size":56}],"glows":[{"x":877,"y":380,"r":70,"c":"#2de2d0"},{"x":1253,"y":170,"r":70,"c":"#2de2d0"},{"x":232,"y":760,"r":45,"c":"#2de2d0"}],"smoke":[]},"main-base":{"w":1024,"h":1024,"plate":"assets/anim/main-base-plate.jpg","belts":[{"d":"M225 465 L535 873","items":["paper","paper","paper","paper"],"dur":10,"size":54},{"d":"M465 423 L761 810","items":["blue-blocks","orange-blocks","blue-blocks","orange-blocks"],"dur":10,"size":50},{"d":"M732 465 L958 732","items":["crate-cyan","crate-cyan","crate-green"],"dur":9,"size":54}],"drones":[],"glows":[{"x":530,"y":880,"r":55,"c":"#4ade80"},{"x":760,"y":820,"r":55,"c":"#4ade80"},{"x":950,"y":740,"r":55,"c":"#4ade80"},{"x":295,"y":205,"r":110,"c":"#2de2d0"}],"smoke":[]},"automation-machine":{"w":1024,"h":1024,"plate":"assets/anim/automation-machine-plate.jpg","belts":[{"d":"M662 618 L1070 862","items":["crate","tag","envelope","crate","tag","envelope"],"dur":12,"size":60}],"drones":[],"glows":[{"x":470,"y":190,"r":110,"c":"#2de2d0"},{"x":545,"y":571,"r":45,"c":"#ff9a1f"},{"x":740,"y":602,"r":35,"c":"#2de2d0"}],"smoke":[],"blinks":[{"x":60,"y":120,"c":"#ffc24a"},{"x":62,"y":146,"c":"#ffc24a"}]},"control-room":{"w":1024,"h":1024,"plate":"assets/control-room.jpg","belts":[],"drones":[{"d":"M300 120 C 450 60, 650 160, 820 90 S 960 140, 1020 80","sprite":"quad-empty","dur":15,"size":44},{"d":"M1000 260 C 850 330, 700 220, 560 280","sprite":"quad-orange","dur":12,"size":40}],"glows":[{"x":525,"y":500,"r":200,"c":"#5aa7ff"},{"x":890,"y":880,"r":50,"c":"#a46bff"}],"blinks":[{"x":130,"y":142},{"x":130,"y":184},{"x":140,"y":227},{"x":150,"y":269},{"x":150,"y":305},{"x":130,"y":340},{"x":130,"y":383}],"smoke":[{"x":752,"y":30},{"x":1000,"y":60}]},"mega-factory":{"w":1536,"h":1024,"plate":"assets/anim/mega-factory-plate.jpg","belts":[{"d":"M0 410 L270 410","items":["cube","cube","cube"],"dur":4,"size":30},{"d":"M300 400 L360 232 L690 232 L780 360 L840 410 L1000 410 L1140 410","items":["cube","cube"],"dur":9,"size":30},{"d":"M300 410 L360 350 L670 350 L760 420 L840 410","items":["cube","cube"],"dur":7,"size":30},{"d":"M300 420 L360 470 L670 470 L770 560 L830 590 L1000 590 L1150 590","items":["cube","cube"],"dur":9,"size":30},{"d":"M300 430 L360 586 L690 586 L760 680 L830 590","items":["cube","cube"],"dur":8,"size":30},{"d":"M1270 395 L1430 345","items":["crate-cyan","crate-cyan"],"dur":5,"size":38}],"drones":[],"glows":[{"x":1215,"y":340,"r":30,"c":"#ff5c5c","blink":true},{"x":1215,"y":372,"r":30,"c":"#4ade80","blink":true,"phase":1},{"x":930,"y":410,"r":55,"c":"#2de2d0"},{"x":920,"y":590,"r":55,"c":"#a46bff"}],"smoke":[]},"safety":{"w":1024,"h":1024,"plate":"assets/anim/safety-plate.jpg","belts":[{"d":"M-40 300 L250 432","items":["crate-cyan","crate-cyan"],"dur":7,"size":70,"fadeEnd":true}],"drones":[],"glows":[{"x":552,"y":440,"r":90,"c":"#4ade80"},{"x":372,"y":115,"r":50,"c":"#2de2d0"},{"x":950,"y":270,"r":40,"c":"#4ade80"}],"blinks":[{"x":152,"y":52,"c":"#ff9a1f"},{"x":45,"y":610,"c":"#ff9a1f"},{"x":265,"y":862,"c":"#ff9a1f"},{"x":952,"y":455,"c":"#ff9a1f"}],"smoke":[]}};
  const NS = 'http://www.w3.org/2000/svg';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const KEY = 'factory-motion';
  const el = (tag, attrs = {}, parent) => {
    const n = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (parent) parent.appendChild(n);
    return n;
  };
  const sprite = name => `assets/sprites/${name}.png`;
  const live = [];

  function motion(target, d, dur, begin, rotate) {
    el('animateMotion', { path: d, dur: dur + 's', begin: begin + 's', repeatCount: 'indefinite', ...(rotate ? { rotate } : {}) }, target);
  }

  function build(host, key) {
    const s = SCENES[key];
    const img = host.querySelector('img');
    const svg = el('svg', { viewBox: `0 0 ${s.w} ${s.h}`, preserveAspectRatio: host.matches('.hero') ? 'xMidYMid slice' : 'none', class: 'scene-fx', 'aria-hidden': 'true' });
    const defs = el('defs', {}, svg);
    const colors = [...new Set([...(s.glows || []), ...(s.blinks || [])].map(g => g.c || '#ff9a1f'))];
    colors.forEach((c, i) => {
      const g = el('radialGradient', { id: `${key}-g${i}` }, defs);
      el('stop', { offset: '0', 'stop-color': c, 'stop-opacity': '.85' }, g);
      el('stop', { offset: '1', 'stop-color': c, 'stop-opacity': '0' }, g);
    });
    const grad = c => `url(#${key}-g${colors.indexOf(c || '#ff9a1f')})`;

    const glowLayer = el('g', { class: 'fx-glow' }, svg);
    (s.glows || []).forEach((g, i) => {
      const c = el('circle', { cx: g.x, cy: g.y, r: g.r, fill: grad(g.c), class: g.blink ? 'blink' : 'pulse' }, glowLayer);
      c.style.animationDelay = (g.blink ? (g.phase || 0) * 1.2 : i * 0.7) + 's';
    });
    (s.blinks || []).forEach((b, i) => {
      const c = el('circle', { cx: b.x, cy: b.y, r: 16, fill: grad(b.c), class: 'blink' }, glowLayer);
      c.style.animationDelay = (i * 0.37) % 2 + 's';
    });

    const belts = el('g', { class: 'fx-belts' }, svg);
    (s.belts || []).forEach(b => {
      b.items.forEach((name, i) => {
        const begin = -(i * b.dur) / b.items.length;
        const g = el('g', {}, belts);
        el('image', { href: sprite(name), width: b.size, height: b.size, x: -b.size / 2, y: -b.size * 0.75 }, g);
        motion(g, b.d, b.dur, begin);
        el('animate', { attributeName: 'opacity', values: '0;1;1;0', keyTimes: b.fadeEnd ? '0;.1;.8;1' : '0;.08;.92;1', dur: b.dur + 's', begin: begin + 's', repeatCount: 'indefinite' }, g);
      });
    });

    const air = el('g', { class: 'fx-air' }, svg);
    (s.drones || []).forEach((dr, i) => {
      const g = el('g', {}, air);
      const bob = el('g', {}, g);
      el('image', { href: sprite(dr.sprite), width: dr.size, height: dr.size, x: -dr.size / 2, y: -dr.size / 2 }, bob);
      el('animateTransform', { attributeName: 'transform', type: 'translate', values: '0 0;0 -8;0 0', dur: (1.6 + i * 0.3) + 's', repeatCount: 'indefinite' }, bob);
      motion(g, dr.d, dr.dur, -i * 3.1);
    });

    const fore = el('g', { class: 'fx-fore' }, svg);
    (s.smoke || []).forEach((p, i) => {
      for (let k = 0; k < 3; k++) {
        const c = el('circle', { cx: p.x, cy: p.y, r: 14, class: 'smoke' }, fore);
        c.style.animationDelay = (k * 1.4 + i * 0.5) + 's';
      }
    });
    for (let k = 0; k < 10; k++) {
      const c = el('circle', { cx: (k * 0.37 % 1) * s.w, cy: ((k * 0.61 + 0.2) % 1) * s.h, r: 2.5 + (k % 3), class: 'spark' }, fore);
      c.style.animationDelay = (k * 0.9) + 's';
    }

    img.after(svg);
    const original = img.getAttribute('src');
    const swap = new Image();
    swap.onload = () => {
      if (!host.classList.contains('animated')) return;
      img.loading = 'eager';
      img.src = s.plate;
    };
    swap.src = s.plate;
    host.classList.add('animated');
    live.push({ host, img, svg, air, fore, original, plate: s.plate, visible: true });
  }

  function teardown() {
    for (const s of live) { s.svg.remove(); s.img.loading = 'eager'; s.img.src = s.original; s.img.style.transform = ''; s.host.classList.remove('animated'); }
    live.length = 0;
  }

  let ticking = false;
  function parallax() {
    ticking = false;
    const vh = window.innerHeight;
    for (const s of live) {
      if (!s.visible) continue;
      const r = s.host.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
      s.img.style.transform = s.svg.style.transform = `scale(1.06) translateY(${p * 14}px)`;
      s.air.setAttribute('transform', `translate(0 ${p * -40})`);
      s.fore.setAttribute('transform', `translate(0 ${p * -80})`);
    }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(parallax); } };

  const io = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
    for (const e of entries) {
      const s = live.find(x => x.host === e.target);
      if (!s) continue;
      s.visible = e.isIntersecting;
      e.isIntersecting ? s.svg.unpauseAnimations() : s.svg.pauseAnimations();
      s.svg.classList.toggle('paused', !e.isIntersecting);
    }
  }, { rootMargin: '200px' });

  function start() {
    if (live.length) return;
    document.querySelectorAll('[data-scene]').forEach(h => SCENES[h.dataset.scene] && build(h, h.dataset.scene));
    live.forEach(s => io && io.observe(s.host));
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    parallax();
  }
  function stop() {
    if (io) live.forEach(s => io.unobserve(s.host));
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    teardown();
  }

  const wanted = () => !reduce.matches && localStorage.getItem(KEY) !== 'off';
  const btn = document.getElementById('motion-toggle');
  function sync() {
    wanted() ? start() : stop();
    if (btn) { btn.setAttribute('aria-pressed', String(live.length > 0)); btn.textContent = live.length ? '⏸ MOTION' : '▶ MOTION'; }
  }
  if (btn) btn.addEventListener('click', () => { localStorage.setItem(KEY, live.length ? 'off' : 'on'); if (!live.length && reduce.matches) start(); else sync(); btn.setAttribute('aria-pressed', String(live.length > 0)); btn.textContent = live.length ? '⏸ MOTION' : '▶ MOTION'; });
  reduce.addEventListener?.('change', sync);
  sync();
})();
