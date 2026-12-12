/* =====================================================================
   BUREAU — scène 3D du vieux poste de Lily
   Reprend les modèles bakés du portfolio (ordinateur, bureau, décor),
   sans rien du contenu du portfolio. Une fois la caméra sur l'écran,
   un bureau informatique (DOM) s'ouvre avec les trois fichiers.
   Three.js est chargé à la demande depuis jsDelivr (version figée).
   Si le chargement échoue, le bureau s'ouvre quand même en 2D.
===================================================================== */
const Bureau = (() => {
  const CDN = 'https://cdn.jsdelivr.net/npm/three@0.137.5/';
  const SCRIPTS = [CDN + 'build/three.min.js', CDN + 'examples/js/loaders/GLTFLoader.js'];
  const A = 'assets/3d/';

  const SCREEN = { w: 1280, h: 1024 };
  const SCREEN_POS = [0, 950, 255];
  const SCREEN_TILT = -3 * Math.PI / 180;
  const KEY_START = { pos: [-35000, 35000, 35000], look: [0, -5000, 0] };
  const KEY_IDLE = { pos: [-20000, 12000, 20000], look: [0, -1000, 0] };

  let T = null;
  let loadPromise = null;
  let assets = null;
  let failed = false;

  let renderer, scene, camera, raycaster, screenMesh, screenCtx, screenTex, computerGroup;
  let camPos, camLook, tween = null, running = false, rafId = 0;
  let mode = 'off';
  let lastBlink = 0, blinkOn = true;

  let opened = new Set();
  let exitResolve = null;

  const $ = (id) => document.getElementById(id);
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));

  /* ---------- chargement ---------- */
  function loadScript(src){
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.onload = res;
      s.onerror = () => rej(new Error('échec : ' + src));
      document.head.appendChild(s);
    });
  }

  function preload(){
    if (loadPromise) return loadPromise;
    loadPromise = (async () => {
      try {
        if (!window.THREE) await loadScript(SCRIPTS[0]);
        if (!window.THREE.GLTFLoader) await loadScript(SCRIPTS[1]);
        T = window.THREE;
        const gl = new T.GLTFLoader();
        const tl = new T.TextureLoader();
        const gltf = (u) => new Promise((res, rej) => gl.load(u, res, undefined, rej));
        const tex = (u) => new Promise((res, rej) => tl.load(u, res, undefined, rej));
        const all = Promise.all([
          gltf(A + 'computer_setup.glb'), tex(A + 'computer.jpg'),
          gltf(A + 'environment.glb'),    tex(A + 'environment.jpg'),
          gltf(A + 'decor.glb'),          tex(A + 'decor.jpg'),
          tex(A + 'smudges.jpg'),         tex(A + 'shadow-compressed.png')
        ]);
        const timeout = new Promise((_, rej) => setTimeout(() => rej(new Error('délai dépassé')), 30000));
        const r = await Promise.race([all, timeout]);
        assets = { cg: r[0], ct: r[1], eg: r[2], et: r[3], dg: r[4], dt: r[5], smudge: r[6], shadow: r[7] };
      } catch (e) {
        console.warn('[bureau] 3D indisponible, bascule en 2D :', e);
        failed = true;
      }
    })();
    return loadPromise;
  }

  /* ---------- scène ---------- */
  function buildScene(){
    const holder = $('bureauGL');
    renderer = new T.WebGLRenderer({ antialias: true });
    renderer.outputEncoding = T.sRGBEncoding;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x050403, 1);
    holder.innerHTML = '';
    holder.appendChild(renderer.domElement);
    const maxAniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    scene = new T.Scene();

    [[assets.cg, assets.ct], [assets.eg, assets.et], [assets.dg, assets.dt]].forEach(([g, t]) => {
      t.flipY = false;
      t.encoding = T.sRGBEncoding;
      t.anisotropy = maxAniso;
      const mat = new T.MeshBasicMaterial({ map: t });
      g.scene.traverse((c) => {
        if (c.isMesh){ c.scale.set(900, 900, 900); c.material = mat; }
      });
      scene.add(g.scene);
    });
    computerGroup = assets.cg.scene;

    /* écran : texture dessinée, une invite qui clignote */
    const cv = document.createElement('canvas');
    cv.width = 640; cv.height = 512;
    screenCtx = cv.getContext('2d');
    screenTex = new T.CanvasTexture(cv);
    screenTex.encoding = T.sRGBEncoding;
    screenMesh = new T.Mesh(
      new T.PlaneGeometry(SCREEN.w, SCREEN.h),
      new T.MeshBasicMaterial({ map: screenTex, side: T.DoubleSide })
    );
    screenMesh.position.set(SCREEN_POS[0], SCREEN_POS[1], SCREEN_POS[2]);
    screenMesh.rotation.x = SCREEN_TILT;
    scene.add(screenMesh);
    drawScreen();

    /* caisson autour de l'écran + calques de verre (smudges, ombre intérieure) */
    const depth = 96;
    const wallMat = new T.MeshBasicMaterial({ color: 0x48493f, side: T.DoubleSide });
    const sp = new T.Vector3(...SCREEN_POS);
    const walls = [
      { w: depth, h: SCREEN.h, off: [-SCREEN.w / 2, 0, depth / 2], rot: [0, Math.PI / 2, 0] },
      { w: depth, h: SCREEN.h, off: [ SCREEN.w / 2, 0, depth / 2], rot: [0, Math.PI / 2, 0] },
      { w: SCREEN.w, h: depth, off: [0,  SCREEN.h / 2, depth / 2], rot: [Math.PI / 2, 0, 0] },
      { w: SCREEN.w, h: depth, off: [0, -SCREEN.h / 2, depth / 2], rot: [Math.PI / 2, 0, 0] }
    ];
    walls.forEach((w) => {
      const m = new T.Mesh(new T.PlaneGeometry(w.w, w.h), wallMat);
      m.position.copy(sp).add(new T.Vector3(...w.off));
      m.rotation.set(...w.rot);
      scene.add(m);
    });
    const layer = (tex, blending, opacity, offset) => {
      const m = new T.Mesh(
        new T.PlaneGeometry(SCREEN.w, SCREEN.h),
        new T.MeshBasicMaterial({ map: tex, blending, opacity, transparent: true, side: T.DoubleSide })
      );
      m.position.copy(sp).add(new T.Vector3(0, 0, offset));
      m.rotation.x = SCREEN_TILT;
      scene.add(m);
    };
    assets.shadow.encoding = T.sRGBEncoding;
    assets.smudge.encoding = T.sRGBEncoding;
    layer(assets.shadow, T.NormalBlending, 1, 20);
    layer(assets.smudge, T.AdditiveBlending, 0.12, depth);

    camera = new T.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 10, 900000);
    camPos = new T.Vector3(...KEY_START.pos);
    camLook = new T.Vector3(...KEY_START.look);
    raycaster = new T.Raycaster();

    renderer.domElement.addEventListener('pointerup', onTap);
    window.addEventListener('resize', onResize);
  }

  function drawScreen(){
    if (!screenCtx) return;
    const c = screenCtx, w = 640, h = 512;
    c.fillStyle = '#1d2e2f';
    c.fillRect(0, 0, w, h);
    c.fillStyle = 'rgba(0,0,0,0.18)';
    for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 2);
    c.fillStyle = '#7fb59a';
    c.font = '22px monospace';
    c.fillText('session restée ouverte', 40, 70);
    c.font = '34px monospace';
    c.fillText('> ' + (blinkOn ? '_' : ' '), 40, 130);
    screenTex.needsUpdate = true;
  }

  function onResize(){
    if (!renderer) return;
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    if (mode === 'monitor' && !tween){
      const k = monitorKey();
      camPos.set(...k.pos);
    }
  }

  /* distance caméra pour cadrer l'écran entier, en portrait comme en paysage */
  function monitorKey(){
    const aspect = window.innerWidth / window.innerHeight;
    const tanHalf = Math.tan((35 / 2) * Math.PI / 180);
    const margin = 1.1;
    const dH = (SCREEN.h * margin / 2) / tanHalf;
    const dW = (SCREEN.w * margin / 2) / (tanHalf * aspect);
    const d = Math.max(dH, dW);
    return { pos: [0, SCREEN_POS[1], SCREEN_POS[2] + d], look: [SCREEN_POS[0], SCREEN_POS[1], SCREEN_POS[2]] };
  }

  /* ---------- caméra ---------- */
  const easeOut = (k) => 1 - Math.pow(1 - k, 4);
  const easeInOut = (k) => k < 0.5 ? 16 * k * k * k * k * k : 1 - Math.pow(-2 * k + 2, 5) / 2;

  function tweenTo(key, ms, ease){
    return new Promise((res) => {
      tween = {
        t0: performance.now(), ms, ease,
        fp: camPos.clone(), fl: camLook.clone(),
        tp: new T.Vector3(...key.pos), tl: new T.Vector3(...key.look),
        res
      };
    });
  }

  function frame(now){
    if (!running) return;
    rafId = requestAnimationFrame(frame);

    if (tween){
      const k = Math.min(1, (now - tween.t0) / tween.ms);
      const e = tween.ease(k);
      camPos.lerpVectors(tween.fp, tween.tp, e);
      camLook.lerpVectors(tween.fl, tween.tl, e);
      if (k >= 1){ const r = tween.res; tween = null; r(); }
    }

    if (now - lastBlink > 650){ lastBlink = now; blinkOn = !blinkOn; drawScreen(); }

    camera.position.copy(camPos);
    if (mode === 'idle'){
      camera.position.x += Math.sin(now * 0.00035) * 450;
      camera.position.y += Math.cos(now * 0.00028) * 220;
    }
    camera.lookAt(camLook);
    renderer.render(scene, camera);

    if (!$('bureauBoot').classList.contains('hidden')) placeBoot();
  }

  function startLoop(){ if (running) return; running = true; rafId = requestAnimationFrame(frame); }
  function stopLoop(){ running = false; cancelAnimationFrame(rafId); }

  /* rectangle de l'écran dans la fenêtre, pour poser l'amorce de texte dessus */
  function screenRect(){
    camera.updateMatrixWorld(true);
    const W = window.innerWidth, H = window.innerHeight;
    let minX = 1e9, minY = 1e9, maxX = -1e9, maxY = -1e9;
    [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(([sx, sy]) => {
      const v = new T.Vector3(sx * SCREEN.w / 2, sy * SCREEN.h / 2, 0)
        .applyEuler(screenMesh.rotation).add(screenMesh.position).project(camera);
      const x = (v.x * 0.5 + 0.5) * W, y = (-v.y * 0.5 + 0.5) * H;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x);
      minY = Math.min(minY, y); maxY = Math.max(maxY, y);
    });
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  function placeBoot(){
    const r = screenRect();
    const b = $('bureauBoot');
    b.style.left = r.x + 'px'; b.style.top = r.y + 'px';
    b.style.width = r.w + 'px'; b.style.height = r.h + 'px';
    b.style.fontSize = Math.max(11, r.h * 0.05) + 'px';
  }

  function onTap(e){
    if (mode !== 'idle') return;
    const rect = renderer.domElement.getBoundingClientRect();
    const ndc = new T.Vector2(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(ndc, camera);
    const hits = raycaster.intersectObjects([screenMesh, computerGroup], true);
    if (hits.length) goMonitor();
    else {
      const h = $('bureauHint');
      h.classList.remove('nudge'); void h.offsetWidth; h.classList.add('nudge');
    }
  }

  async function goMonitor(){
    if (mode !== 'idle') return;
    mode = 'toMonitor';
    $('bureauHint').classList.add('hidden');
    try { ensureAudio(); tone(70, 1.4, 'sine', 0.05); } catch (e) {}
    await tweenTo(monitorKey(), 2200, easeInOut);
    mode = 'monitor';
    await bootScreen();
    showDesk(true);
  }

  async function bootScreen(){
    const b = $('bureauBoot');
    b.innerHTML = '';
    placeBoot();
    b.classList.remove('hidden');
    const lines = ['session restée ouverte', 'trois éléments sur le bureau'];
    for (const l of lines){
      const p = document.createElement('p');
      b.appendChild(p);
      for (const ch of l){ p.textContent += ch; await sleep(28); }
      await sleep(450);
    }
    await sleep(500);
  }

  /* ---------- bureau (DOM) ---------- */
  const FILES = {
    memo: { title: 'memo_vocal_0007', build: buildMemo },
    note: { title: 'residence_secours.txt', build: buildNote },
    mars: { title: 'sauvegarde_mars', build: buildMars }
  };

  function showDesk(crt){
    const desk = $('bureauDesk');
    desk.classList.remove('hidden');
    if (crt){ desk.classList.remove('crtOn'); void desk.offsetWidth; desk.classList.add('crtOn'); }
    $('bureauBoot').classList.add('hidden');
    updateExitBtn();
    setTimeout(() => { if (mode === 'monitor') stopLoop(); }, 900);
  }

  function updateExitBtn(){
    const b = $('deskExit');
    const n = opened.size;
    if (n >= 3){
      b.disabled = false;
      b.textContent = '↩ revenir au téléphone';
    } else {
      b.disabled = true;
      b.textContent = 'revenir au téléphone (' + n + '/3)';
    }
  }

  function openFile(key){
    const f = FILES[key];
    if (!f) return;
    $('winTitle').textContent = f.title;
    const body = $('winBody');
    body.innerHTML = '';
    f.build(body);
    $('deskWindow').classList.remove('hidden');
    body.scrollTop = 0;
    opened.add(key);
    updateExitBtn();
    try { ensureAudio(); tone(520, 0.08, 'square', 0.015); } catch (e) {}
  }

  function closeWindow(){ $('deskWindow').classList.add('hidden'); }

  function el(tag, cls, txt){
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  function buildMemo(body){
    const wave = el('div', 'wave');
    for (let i = 0; i < 36; i++){
      const s = el('span');
      s.style.height = (14 + Math.abs(Math.sin(i * 1.7) * 26) + (i % 5) * 3) + '%';
      wave.appendChild(s);
    }
    const btn = el('button', 'winBtn', '▶ écouter');
    btn.addEventListener('click', () => {
      wave.classList.add('playing');
      btn.disabled = true;
      let n = 0;
      const iv = setInterval(() => {
        try { tone(140 + Math.random() * 60, 0.09, 'sawtooth', 0.008); } catch (e) {}
        if (++n > 22){ clearInterval(iv); wave.classList.remove('playing'); btn.disabled = false; btn.textContent = '↺ réécouter'; }
      }, 180);
    });
    body.appendChild(wave);
    body.appendChild(btn);
    body.appendChild(el('div', 'lbl', 'transcription'));
    body.appendChild(el('div', 'quoteBlock', PREUVES.audioTranscript));
  }

  function buildNote(body){
    body.appendChild(el('div', 'txtFile', PREUVES.note));
  }

  function buildMars(body){
    const list = el('div', 'dirList');
    const detail = el('div', 'dirDetail hidden');
    body.appendChild(list);
    body.appendChild(detail);

    const showList = () => { detail.classList.add('hidden'); list.classList.remove('hidden'); };
    const showDetail = (title, node) => {
      detail.innerHTML = '';
      const back = el('button', 'winBtn small', '‹ dossier');
      back.addEventListener('click', showList);
      detail.appendChild(back);
      detail.appendChild(el('div', 'lbl', title));
      detail.appendChild(node);
      list.classList.add('hidden'); detail.classList.remove('hidden');
    };

    const rows = [
      { name: 'homme_veste.jpg', kind: 'image', open: () => {
          const w = el('div');
          const img = document.createElement('img');
          img.src = PREUVES.photoImg; img.alt = ''; img.className = 'deskImg';
          w.appendChild(img);
          w.appendChild(el('div', 'quoteBlock', PREUVES.photoDesc));
          showDetail('homme_veste.jpg', w);
      } },
      { name: 'notes_mars.txt', kind: 'texte', open: () => {
          const w = el('div', 'txtFile');
          JOURNAL.filter(n => /mars$/.test(n.date) && !n.locked).forEach((n) => {
            const p = el('p');
            const b = el('b', null, n.date + ' — ');
            p.appendChild(b); p.appendChild(document.createTextNode(n.text));
            w.appendChild(p);
          });
          showDetail('notes_mars.txt', w);
      } }
    ];
    rows.forEach((r) => {
      const b = el('button', 'dirRow');
      b.appendChild(el('span', 'dirName', r.name));
      b.appendChild(el('span', 'dirKind', r.kind));
      b.addEventListener('click', r.open);
      list.appendChild(b);
    });
  }

  /* ---------- entrée / sortie ---------- */
  async function enter(){
    const phone = $('phone');
    const root = $('bureau');
    const fade = $('bureauFade');
    opened = new Set();
    mode = 'off';
    $('bureauDesk').classList.add('hidden');
    $('bureauBoot').classList.add('hidden');
    $('bureauHint').classList.add('hidden');
    closeWindow();

    /* l'écran du téléphone s'assombrit */
    phone.classList.add('dimOut');
    try { ensureAudio(); tone(60, 2.4, 'sine', 0.06); } catch (e) {}
    const loading = preload();
    await sleep(1700);

    root.classList.remove('hidden');
    fade.style.transition = 'none'; fade.style.opacity = '1';
    phone.classList.add('hidden');
    await sleep(500);
    await loading;

    if (failed){
      /* repli : bureau 2D, sans la pièce */
      showDesk(true);
      fade.style.transition = 'opacity 1.2s ease'; fade.style.opacity = '0';
    } else {
      if (!renderer) buildScene();
      camPos.set(...KEY_START.pos); camLook.set(...KEY_START.look);
      mode = 'approach';
      startLoop();
      fade.style.transition = 'opacity 1.6s ease'; fade.style.opacity = '0';
      await tweenTo(KEY_IDLE, 3200, easeOut);
      mode = 'idle';
      $('bureauHint').classList.remove('hidden');
    }

    await new Promise((res) => { exitResolve = res; });

    /* retour */
    fade.style.transition = 'opacity 0.9s ease'; fade.style.opacity = '1';
    await sleep(1000);
    stopLoop();
    root.classList.add('hidden');
    $('bureauDesk').classList.add('hidden');
    closeWindow();
    mode = 'off';
    phone.classList.remove('hidden');
    void phone.offsetWidth;
    phone.classList.remove('dimOut');
  }

  function leave(){
    if (opened.size < 3 || !exitResolve) return;
    const r = exitResolve; exitResolve = null; r();
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.deskIcon').forEach((b) => b.addEventListener('click', () => openFile(b.dataset.file)));
    $('winClose').addEventListener('click', closeWindow);
    $('deskExit').addEventListener('click', leave);
    $('bureauHint').addEventListener('click', () => { if (mode === 'idle') goMonitor(); });
  });

  return { preload, enter };
})();
