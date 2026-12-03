/* Main application: renderer, camera, interaction, tour, UI. */
(function () {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));
  const A = TAB.audio;

  const SHORT = {
    court: '성막의 뜰', gate: '뜰의 문', altar: '놋 제단', laver: '놋 물두멍', priests: '제사장들',
    tent: '성막', boards: '널빤지', screen: '장막 문', table: '보여 주는 빵을 놓는 상', menorah: '금 등잔대',
    incense: '향 제단', veil: '휘장', ark: '언약궤', cloud: '구름기둥'
  };

  const state = {
    cutaway: 0, labels: true, figures: true, metric: true,
    selected: null, tourIndex: -1, playing: false, autoTimer: null,
    peelTimers: [], tearActive: false, started: false, hover: null
  };

  let renderer, scene, camera, controls, world, fx, T;
  const clock = new THREE.Clock();
  const tweens = [];
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();
  let mouseMoved = false;
  const labels = [];

  /* =============================== tweens =============================== */
  const ease = {
    inOutCubic: t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
    inOutQuad: t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2,
    outCubic: t => 1 - Math.pow(1 - t, 3),
    linear: t => t
  };
  function animate(from, to, dur, onUpdate, onComplete, easing) {
    const tw = { from, to, dur, t: 0, onUpdate, onComplete, easing: easing || ease.inOutCubic, done: false };
    tweens.push(tw);
    if (dur <= 0) { tw.t = 1; onUpdate(to, 1); tw.done = true; if (onComplete) onComplete(); }
    return tw;
  }
  function updateTweens(dt) {
    for (let i = tweens.length - 1; i >= 0; i--) {
      const tw = tweens[i];
      if (tw.done) { tweens.splice(i, 1); continue; }
      tw.t = Math.min(1, tw.t + dt / tw.dur);
      const k = tw.easing(tw.t);
      const v = {};
      for (const key in tw.from) v[key] = tw.from[key] + (tw.to[key] - tw.from[key]) * k;
      tw.onUpdate(v, k);
      if (tw.t >= 1) { tw.done = true; tweens.splice(i, 1); if (tw.onComplete) tw.onComplete(); }
    }
  }

  let flight = null;
  function flyTo(pos, target, dur, onArrive) {
    if (flight) flight.done = true;
    const from = {
      px: camera.position.x, py: camera.position.y, pz: camera.position.z,
      tx: controls.target.x, ty: controls.target.y, tz: controls.target.z
    };
    const to = { px: pos[0], py: pos[1], pz: pos[2], tx: target[0], ty: target[1], tz: target[2] };
    controls.enabled = false;
    flight = animate(from, to, dur, v => {
      camera.position.set(v.px, v.py, v.pz);
      controls.target.set(v.tx, v.ty, v.tz);
    }, () => { controls.enabled = true; flight = null; if (onArrive) onArrive(); });
  }

  /* =============================== fading groups =============================== */
  function collectMaterials(g) {
    const set = new Set();
    g.traverse(o => { if (o.isMesh && o.material) set.add(o.material); });
    return Array.from(set);
  }
  function fadeGroup(g, target, dur) {
    const mats = collectMaterials(g);
    if (g.userData.fadeTween) g.userData.fadeTween.done = true;
    const start = mats.length ? mats[0].opacity : 1;
    if (target > 0) g.visible = true;
    if (Math.abs(start - target) < 0.001 && g.visible === (target > 0)) return;
    mats.forEach(m => { m.transparent = true; m.depthWrite = false; m.needsUpdate = true; });
    g.userData.fadeTween = animate({ o: start }, { o: target }, dur, v => {
      mats.forEach(m => { m.opacity = v.o; });
    }, () => {
      if (target <= 0) g.visible = false;
      else mats.forEach(m => { m.transparent = false; m.depthWrite = true; m.opacity = 1; m.needsUpdate = true; });
    }, ease.inOutQuad);
  }

  /* Shift the camera's view so the target sits in the middle of the part of the
     canvas not covered by the sidebar / info panel. */
  function updateViewOffset() {
    if (!camera) return;
    const W = window.innerWidth, H = window.innerHeight;
    const wide = W >= 900;
    const sidebarOpen = wide ? true : $('#sidebar').classList.contains('open');
    const panelOpen = $('#panel').classList.contains('open');
    const left = sidebarOpen && wide ? $('#sidebar').offsetWidth : 0;
    const right = panelOpen && wide ? $('#panel').offsetWidth : 0;
    const top = $('#topbar').offsetHeight;
    const bottom = panelOpen && !wide ? $('#panel').offsetHeight : 0;
    const x = (right - left) / 2, y = (bottom - top) / 2;
    if (Math.abs(x) < 1 && Math.abs(y) < 1) camera.clearViewOffset();
    else camera.setViewOffset(W, H, x, y, W, H);
  }

  const CUTAWAY_NAMES = ['전체 성막', '골격만', '내부 보기'];
  function setCutaway(level, instant) {
    state.cutaway = level;
    const dur = instant ? 0 : 1.0;
    Object.values(world.coverings).forEach(c => fadeGroup(c, level < 1 ? 1 : 0, dur));
    fadeGroup(world.southWall, level < 2 ? 1 : 0, dur);
    $('#btn-cutaway .val').textContent = CUTAWAY_NAMES[level];
  }

  /* =============================== peel demo (coverings stop) =============================== */
  function clearPeel() {
    state.peelTimers.forEach(clearTimeout);
    state.peelTimers = [];
    const s = $('#peel-status'); if (s) s.remove();
  }
  function startPeel() {
    clearPeel();
    setCutaway(0);
    const seq = [
      ['leather', '넷째 겹 제거: 오소리 가죽'],
      ['ram', '셋째 겹 제거: 붉게 물들인 숫양 가죽'],
      ['goat', '둘째 겹 제거: 염소 털 앙장'],
      ['linen', '첫째 겹 제거: 그룹들을 수놓은 아마 실 앙장']
    ];
    const status = document.createElement('div');
    status.id = 'peel-status';
    status.textContent = '성막을 보십시오. 네 겹의 덮개가 차례대로 제거됩니다…';
    $('#panel-body').prepend(status);
    seq.forEach(([key, text], i) => {
      state.peelTimers.push(setTimeout(() => {
        fadeGroup(world.coverings[key], 0, 1.4);
        status.textContent = text;
        A.cue('whoosh');
      }, 2500 + i * 2600));
    });
    state.peelTimers.push(setTimeout(() => {
      status.textContent = '네 겹의 덮개가 모두 제거되었습니다. 은 밑받침 위에 금을 입힌 널빤지들이 서 있습니다. 보기 버튼으로 덮개를 복원할 수 있습니다.';
      state.cutaway = 1;
      $('#btn-cutaway .val').textContent = CUTAWAY_NAMES[1];
    }, 2500 + seq.length * 2600));
  }

  /* =============================== the torn veil =============================== */
  let tearTween = null;
  function startTear() {
    state.tearActive = true;
    if (tearTween) tearTween.done = true;
    const L = world.lights.ark;
    tearTween = animate({ p: world.veil.progress, li: L.intensity }, { p: 1, li: 5 }, 3.4, v => {
      world.veil.setTear(v.p);
      L.intensity = v.li;
      L.distance = 12 + v.p * 10;
    }, null, ease.inOutQuad);
  }
  function restoreVeil() {
    if (!state.tearActive && world.veil.progress === 0) return;
    state.tearActive = false;
    if (tearTween) tearTween.done = true;
    const L = world.lights.ark;
    tearTween = animate({ p: world.veil.progress, li: L.intensity }, { p: 0, li: 0.9 }, 1.4, v => {
      world.veil.setTear(v.p);
      L.intensity = v.li; L.distance = 12;
    }, null, ease.inOutQuad);
  }

  /* =============================== selection & panel =============================== */
  function fmtDims(d) {
    if (d.text) return d.text;
    const c = d.c;
    const conv = state.metric
      ? c.map(v => +(v * TAB.CUBIT_M).toFixed(v * TAB.CUBIT_M >= 10 ? 0 : 1)).join(' × ') + ' 미터'
      : c.map(v => +(v * TAB.CUBIT_FT).toFixed(v * TAB.CUBIT_FT >= 10 ? 0 : 1)).join(' × ') + ' 피트';
    return `${c.join(' × ')} 큐빗 <span class="conv">(${conv})</span>`;
  }

  function renderPanel(id) {
    const d = TAB.ELEMENTS[id];
    const idx = TAB.TOUR.indexOf(id);
    const body = $('#panel-body');
    let html = '';
    html += `<div class="eyebrow">${idx >= 0 ? `전체 ${TAB.TOUR.length}단계 중 ${idx + 1}단계` : ''}</div>`;
    html += `<h2>${d.name}</h2>`;
    if (d.hebrew) html += `<div class="hebrew">${d.hebrew}</div>`;
    html += `<div class="ref">${d.refHtml}</div>`;
    html += `<p class="summary">${d.summary}</p>`;
    d.details.forEach(p => { html += `<p>${p}</p>`; });
    if (d.dims && d.dims.length) {
      html += '<table class="dims">';
      d.dims.forEach(x => { html += `<tr><th>${x.label}</th><td>${fmtDims(x)}</td></tr>`; });
      html += '</table>';
    }
    if (d.materials) html += `<div class="materials"><span>재료</span> ${d.materials}</div>`;
    if (d.christ) html += `<div class="christ"><h3>${id === 'veil-torn' ? '다음 관람' : '그리스도와 관련된 연구'}</h3><p>${d.christ}</p></div>`;
    if (d.fact) html += `<div class="fact"><h3>참고 사항</h3><p>${d.fact}</p></div>`;
    if (d.campNav && d.campNav.length) {
      html += '<div class="camp-navigation"><h3>진영 탐색</h3><div class="camp-nav-buttons">';
      d.campNav.forEach(k => {
        const item=TAB.ELEMENTS[k];
        html += '<button type="button" data-camp-id="'+k+'">'+(item.campShort||item.name)+'</button>';
      });
      html += '</div></div>';
    }
    html += d.versesHtml;
    body.innerHTML = html;
    body.querySelectorAll('[data-camp-id]').forEach(button=>{
      button.addEventListener('click',()=>select(button.dataset.campId));
    });
    body.scrollTop = 0;
    $('#panel').classList.add('open');
    updateViewOffset();
    $('#btn-panel-prev').disabled = idx <= 0;
    $('#btn-panel-next').disabled = idx < 0 || idx >= TAB.TOUR.length - 1;
  }

  function leaveCurrent() {
    clearPeel();
    if (state.selected === 'veil-torn') restoreVeil();
    clearTimeout(state.autoTimer);
    setProgress(0, 0);
  }

  function select(id, opts) {
    opts = opts || {};
    const d = TAB.ELEMENTS[id];
    if (!d) return;
    leaveCurrent();
    state.selected = id;
    state.tourIndex = TAB.TOUR.indexOf(id);
    if (!opts.keepPlaying) { state.playing = false; updatePlayButton(); }

    setCutaway(d.cutaway);
    if (scene.fog) {
      scene.fog.near=d.campKind ? 950 : 380;
      scene.fog.far=d.campKind ? 1700 : 1100;
    }
    const dist = camera.position.distanceTo(new THREE.Vector3(d.camera.pos[0], d.camera.pos[1], d.camera.pos[2]));
    const dur = opts.dur || Math.min(4.2, Math.max(1.6, 1.1 + dist / 55));
    if (dist > 6) A.cue('whoosh');
    flyTo(d.camera.pos, d.camera.target, dur, () => {
      A.cue(d.cue || 'chime');
      if (d.tear) startTear();
    });
    renderPanel(id);
    if (d.peel) startPeel();
    $$('#sidebar button[data-id]').forEach(b => b.classList.toggle('active', b.dataset.id === id));
    labels.forEach(l => l.el.classList.toggle('active', l.id === id));
    updateTourLabel();
    if (state.playing) scheduleAdvance(dur);
  }

  /* =============================== tour =============================== */
  function updateTourLabel() {
    const i = state.tourIndex;
    $('#tour-label').textContent = i >= 0 ? `${i + 1} / ${TAB.TOUR.length}` : '– / ' + TAB.TOUR.length;
  }
  function updatePlayButton() {
    $('#btn-play').innerHTML = state.playing ? '&#10074;&#10074;' : '&#9654;';
    $('#btn-play').title = state.playing ? '안내 관람 일시정지 (스페이스바)' : '안내 관람 재생 (스페이스바)';
    $('#tour').classList.toggle('playing', state.playing);
  }
  function setProgress(seconds, to) {
    const bar = $('#tour-progress span');
    bar.style.transition = 'none';
    bar.style.width = seconds ? '0%' : '0%';
    if (seconds) {
      requestAnimationFrame(() => {
        bar.style.transition = `width ${seconds}s linear`;
        bar.style.width = to + '%';
      });
    }
  }
  function scheduleAdvance(flightDur) {
    clearTimeout(state.autoTimer);
    const id = state.selected;
    const d = TAB.ELEMENTS[id];
    const read = id === 'veil-torn' ? 45 : id === 'coverings' ? 26 : 22;
    const total = flightDur + read;
    setProgress(total, 100);
    state.autoTimer = setTimeout(() => {
      if (!state.playing) return;
      if (state.tourIndex < TAB.TOUR.length - 1) tourStep(1);
      else { state.playing = false; updatePlayButton(); setProgress(0, 0); }
    }, total * 1000);
  }
  function tourStep(dir) {
    let i = state.tourIndex + dir;
    if (i < 0) i = 0;
    if (i > TAB.TOUR.length - 1) i = TAB.TOUR.length - 1;
    if (i === state.tourIndex && state.selected) return;
    select(TAB.TOUR[i], { keepPlaying: true });
  }
  function togglePlay() {
    state.playing = !state.playing;
    updatePlayButton();
    if (state.playing) {
      if (state.tourIndex < 0 || state.tourIndex >= TAB.TOUR.length - 1) select(TAB.TOUR[0], { keepPlaying: true });
      else scheduleAdvance(0.5);
    } else { clearTimeout(state.autoTimer); setProgress(0, 0); }
  }

  /* =============================== labels =============================== */
  function buildLabels() {
    const layer = $('#labels');
    for (const id in TAB.ELEMENTS) {
      const d = TAB.ELEMENTS[id];
      if (!d.label || !(SHORT[id]||d.campShort)) continue;
      const el = document.createElement('div');
      el.className = 'label'+(d.campKind?' camp-label camp-'+d.campKind:'');
      el.dataset.labelId=id;
      el.textContent = SHORT[id]||d.campShort;
      if(d.campKind)el.title=d.name;
      el.addEventListener('click', (e) => { e.stopPropagation(); A.cue('click'); select(id); });
      layer.appendChild(el);
      labels.push({ id, el, pos: new THREE.Vector3(d.label[0], d.label[1], d.label[2]), need: d.cutaway, campKind:d.campKind, campDir:d.campDir });
    }
  }
  const v3 = new THREE.Vector3();
  function updateLabels() {
    const w = renderer.domElement.clientWidth, h = renderer.domElement.clientHeight;
    const camDist = camera.position.distanceTo(controls.target);
    for (let i = 0; i < labels.length; i++) {
      const l = labels[i];
      let show = state.labels && state.cutaway >= l.need;
      if (l.id === 'priests' && !state.figures) show = false;
      const selected=TAB.ELEMENTS[state.selected];
      const inCamp=selected && selected.campKind;
      if(l.campKind){
        // Wide study view shows all four directions and distinct tribal zones.
        // A directional/tribal close-up shows only labels for its own direction.
        show=state.labels && state.cutaway===0 && !!(inCamp || camDist>=150);
        if(inCamp && selected.campDir && selected.campDir!==l.campDir)show=false;
        if(!inCamp && camDist<290 && l.campKind==='direction')show=false;
      }else if(inCamp && camDist>135)show=false;
      // the Ark is hidden behind the veil unless the camera is inside the Most Holy Place or the veil is torn
      if (l.id === 'ark' && camera.position.x > -19.8 && !state.tearActive) show = false;
      if (show) {
        v3.copy(l.pos).project(camera);
        if (v3.z > 1 || v3.z < -1 || v3.x < -1.1 || v3.x > 1.1 || v3.y < -1.1 || v3.y > 1.1) show = false;
        else {
          const dist = camera.position.distanceTo(l.pos);
          if (dist > (l.campKind ? 1100 : 260)) show = false;
          else {
            l.el.style.transform = `translate(-50%,-100%) translate(${(v3.x * 0.5 + 0.5) * w}px, ${(-v3.y * 0.5 + 0.5) * h}px)`;
            l.el.style.opacity = l.campKind ? 1 : Math.min(1, Math.max(0.35, 1.3 - dist / 200)) * (camDist < 9 && l.id !== state.selected ? 0.5 : 1);
          }
        }
      }
      l.el.style.display = show ? 'block' : 'none';
    }
  }

  /* =============================== picking =============================== */
  function isVisible(o) {
    let p = o;
    while (p) { if (p.visible === false) return false; p = p.parent; }
    if (o.material && o.material.transparent && o.material.opacity < 0.35) return false;
    return true;
  }
  function pickAt(nx, ny) {
    mouse.set(nx, ny);
    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObjects(world.pick, false);
    for (let i = 0; i < hits.length; i++) {
      const o = hits[i].object;
      if (!o.userData.id) continue;
      if (!isVisible(o)) continue;
      if (o.userData.id === 'priests' && !state.figures) continue;
      return o.userData.id;
    }
    return null;
  }

  /* =============================== UI wiring =============================== */
  function buildSidebar() {
    const sb = $('#sidebar-list');
    TAB.GROUPS.forEach(g => {
      const sec = document.createElement('div');
      sec.className = 'group';
      sec.innerHTML = `<h4>${g.name}</h4>`;
      g.items.forEach(id => {
        const d = TAB.ELEMENTS[id];
        const b = document.createElement('button');
        b.dataset.id = id;
        const n = TAB.TOUR.indexOf(id) + 1;
        b.innerHTML = `<span class="num">${n || "·"}</span><span>${d.name}</span>`;
        b.addEventListener('click', () => { A.cue('click'); select(id); if (window.innerWidth < 900) $('#sidebar').classList.remove('open'); });
        sec.appendChild(b);
      });
      sb.appendChild(sec);
    });
  }

  function buildHelp() {
    const t = $('#help-table');
    TAB.HELP.forEach(([k, v]) => { t.innerHTML += `<tr><th>${k}</th><td>${v}</td></tr>`; });
  }

  function setNight(on) {
    fx.setNight(on);
    $('#btn-night').classList.toggle('on', on);
    $('#btn-night .val').textContent = on ? '밤' : '낮';
    const pillarName = on ? '불기둥' : '구름기둥';
    SHORT.cloud = pillarName;
    TAB.ELEMENTS.cloud.name = pillarName;
    const sidebarName = $('#sidebar button[data-id="cloud"] span:last-child');
    if (sidebarName) sidebarName.textContent = pillarName;
    labels.filter(l => l.id === 'cloud').forEach(l => { l.el.textContent = pillarName; });
    if (state.selected === 'cloud') {
      const panelTitle = $('#panel-body h2');
      if (panelTitle) panelTitle.textContent = pillarName;
    }
    if (state.hover === 'cloud') $('#tooltip').textContent = pillarName;
    A.cue('click');
  }

  function wireUI() {
    $('#btn-play').addEventListener('click', () => { A.cue('click'); togglePlay(); });
    $('#btn-prev').addEventListener('click', () => { A.cue('click'); tourStep(-1); });
    $('#btn-next').addEventListener('click', () => { A.cue('click'); tourStep(1); });
    $('#btn-panel-prev').addEventListener('click', () => { A.cue('click'); tourStep(-1); });
    $('#btn-panel-next').addEventListener('click', () => { A.cue('click'); tourStep(1); });
    $('#btn-panel-close').addEventListener('click', () => { A.cue('click'); $('#panel').classList.remove('open'); updateViewOffset(); });

    $('#btn-night').addEventListener('click', () => setNight(!fx.isNight()));
    $('#btn-cutaway').addEventListener('click', () => { A.cue('click'); clearPeel(); setCutaway((state.cutaway + 1) % 3); });
    $('#btn-labels').addEventListener('click', () => {
      state.labels = !state.labels; $('#btn-labels').classList.toggle('on', state.labels); A.cue('click');
    });
    $('#btn-figures').addEventListener('click', () => {
      state.figures = !state.figures; world.figures.visible = state.figures;
      $('#btn-figures').classList.toggle('on', state.figures); A.cue('click');
    });
    $('#btn-units').addEventListener('click', () => {
      state.metric = !state.metric; $('#btn-units .val').textContent = state.metric ? '미터' : '피트'; A.cue('click');
      if (state.selected) renderPanel(state.selected);
    });
    $('#btn-sound').addEventListener('click', () => {
      const m = !A.isMuted(); A.setMuted(m);
      $('#btn-sound').classList.toggle('off', m);
      $('#btn-sound').innerHTML = m ? '&#128263;' : '&#128266;';
    });
    $('#vol').addEventListener('input', (e) => A.setMusicVolume(parseFloat(e.target.value)));
    $('#btn-help').addEventListener('click', () => { A.cue('click'); $('#help').classList.add('open'); });
    $('#btn-help-close').addEventListener('click', () => { A.cue('click'); $('#help').classList.remove('open'); });
    $('#help').addEventListener('click', (e) => { if (e.target.id === 'help') $('#help').classList.remove('open'); });
    $('#btn-sidebar').addEventListener('click', () => { A.cue('click'); $('#sidebar').classList.toggle('open'); updateViewOffset(); });

    $('#btn-begin').addEventListener('click', () => begin(true));
    $('#btn-explore').addEventListener('click', () => begin(false));

    window.addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT') return;
      switch (e.key) {
        case 'ArrowRight': tourStep(1); break;
        case 'ArrowLeft': tourStep(-1); break;
        case ' ': e.preventDefault(); if (state.started) togglePlay(); break;
        case 'n': case 'N': setNight(!fx.isNight()); break;
        case 'c': case 'C': clearPeel(); setCutaway((state.cutaway + 1) % 3); break;
        case 'l': case 'L': $('#btn-labels').click(); break;
        case 'm': case 'M': $('#btn-sound').click(); break;
        case 'Escape': $('#panel').classList.remove('open'); $('#help').classList.remove('open'); updateViewOffset(); break;
        case '?': $('#help').classList.toggle('open'); break;
      }
    });

    // pointer: hover tooltip + click select (distinguished from drag)
    const canvas = renderer.domElement;
    let downX = 0, downY = 0, downT = 0;
    canvas.addEventListener('pointerdown', (e) => { downX = e.clientX; downY = e.clientY; downT = performance.now(); });
    canvas.addEventListener('pointerup', (e) => {
      const dx = e.clientX - downX, dy = e.clientY - downY;
      if (dx * dx + dy * dy < 36 && performance.now() - downT < 400) {
        const id = pickAt((e.clientX / canvas.clientWidth) * 2 - 1, -(e.clientY / canvas.clientHeight) * 2 + 1);
        if (id) { A.cue('click'); select(id === 'tent' && state.cutaway > 0 ? 'boards' : id); }
      }
    });
    canvas.addEventListener('pointermove', (e) => {
      mouse.set((e.clientX / canvas.clientWidth) * 2 - 1, -(e.clientY / canvas.clientHeight) * 2 + 1);
      mouseMoved = true;
      const tip = $('#tooltip');
      tip.style.left = (e.clientX + 14) + 'px';
      tip.style.top = (e.clientY + 14) + 'px';
    });
    canvas.addEventListener('pointerleave', () => { $('#tooltip').style.display = 'none'; canvas.style.cursor = ''; });
  }

  function updateHover() {
    if (!mouseMoved || flight) return;
    mouseMoved = false;
    const id = pickAt(mouse.x, mouse.y);
    const tip = $('#tooltip');
    if (id && id !== state.hover) A.cue('click');
    state.hover = id;
    if (id) {
      const d = TAB.ELEMENTS[id === 'tent' && state.cutaway > 0 ? 'boards' : id];
      tip.textContent = d.name;
      tip.style.display = 'block';
      renderer.domElement.style.cursor = 'pointer';
    } else {
      tip.style.display = 'none';
      renderer.domElement.style.cursor = '';
    }
  }

  function updateCompass() {
    const fx_ = controls.target.x - camera.position.x, fz = controls.target.z - camera.position.z;
    const heading = Math.atan2(fx_, -fz);
    $('#compass-rose').style.transform = `rotate(${-heading}rad)`;
  }

  function updateProximityAudio() {
    if (!A.ready()) return;
    const p = camera.position;
    const dFire = Math.hypot(p.x - 25, p.y - 3, p.z);
    const dWater = Math.hypot(p.x - 10, p.y - 1.5, p.z);
    A.setProximity('fire', Math.max(0, Math.min(1, 1 - (dFire - 6) / 34)));
    A.setProximity('water', Math.max(0, Math.min(1, 1 - (dWater - 3) / 14)));
  }

  /* =============================== begin =============================== */
  function begin(tour) {
    A.init();
    state.started = true;
    $('#splash').classList.add('hide');
    setTimeout(() => { $('#splash').style.display = 'none'; }, 900);
    if (tour) { A.cue('shofar'); }
    setTimeout(() => A.startMusic(), tour ? 1800 : 300);
    setTimeout(() => {
      select('overview', { dur: 5.5, keepPlaying: tour });
      if (tour) { state.playing = true; updatePlayButton(); scheduleAdvance(5.5); }
    }, tour ? 900 : 200);
  }

  /* =============================== init =============================== */
  function init() {
    if (!window.THREE || !THREE.OrbitControls) {
      $('#splash .card').innerHTML = '<h1>3D 라이브러리를 불러올 수 없습니다</h1><p>vendor/three.min.js 파일이 없으며 인터넷 연결로도 가져오지 못했습니다.</p>';
      return;
    }
    T = TAB.textures;
    if (THREE.ColorManagement) THREE.ColorManagement.legacyMode = false;
    renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    $('#app').appendChild(renderer.domElement);

    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0xe8d3ad, 380, 1100);

    camera = new THREE.PerspectiveCamera(48, window.innerWidth / window.innerHeight, 0.1, 2500);
    camera.position.set(240, 150, 270);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI / 2 - 0.02;
    controls.minDistance = 2.5;
    controls.maxDistance = 900;
    controls.target.set(0, 2, 0);
    controls.enableKeys = false;

    world = TAB.build(scene, T);
    // colour textures are sRGB
    scene.traverse(o => {
      if (o.isMesh && o.material && o.material.map && !o.material.isShaderMaterial) {
        o.material.map.encoding = THREE.sRGBEncoding; o.material.map.needsUpdate = true;
      }
    });
    fx = TAB.effects.create(world, scene, renderer, T);

    buildSidebar();
    buildLabels();
    buildHelp();
    wireUI();
    updateTourLabel();
    updatePlayButton();
    $('#btn-cutaway .val').textContent = CUTAWAY_NAMES[0];

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      updateViewOffset();
    });
    updateViewOffset();

    // gentle idle drift before the user begins
    let idle = true;
    $('#btn-begin').addEventListener('click', () => { idle = false; });
    $('#btn-explore').addEventListener('click', () => { idle = false; });

    let idleAngle = 0;
    function frame(dt) {
      if (idle) {
        idleAngle += dt * 0.05;
        camera.position.set(Math.cos(idleAngle) * 300, 140, Math.sin(idleAngle) * 300);
        controls.target.set(0, 2, 0);
      }
      updateTweens(dt);
      controls.update();
      camera.updateMatrixWorld(); // project labels using this frame's camera
      fx.update(dt);
      updateLabels();
      updateHover();
      updateCompass();
      updateProximityAudio();
      renderer.render(scene, camera);
    }
    function loop() {
      requestAnimationFrame(loop);
      frame(Math.min(0.05, clock.getDelta()));
    }
    loop();
    $('#splash').classList.add('ready');

    // small debugging surface (used by automated checks; harmless otherwise)
    TAB.app = { frame, select, setCutaway, setNight, tourStep, state, get camera() { return camera; }, get world() { return world; } };
  }

  window.addEventListener('DOMContentLoaded', init);
})();
