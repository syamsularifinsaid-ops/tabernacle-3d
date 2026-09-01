/* Builds the whole 3D scene procedurally. Units: cubits.
   +X = east (entrance), +Z = south, +Y = up. */
window.TAB = window.TAB || {};

TAB.build = function (scene, T) {
  const world = { pick: [], byId: {}, flames: [], lights: {}, cloudSpheres: [] };

  /* ---------------- materials ---------------- */
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    gold: std({ color: 0xe6bc3f, metalness: 0.85, roughness: 0.32 }),
    goldFrame: std({ color: 0xd8ab33, metalness: 0.75, roughness: 0.42 }),
    bronze: std({ color: 0xa96a33, metalness: 0.8, roughness: 0.45 }),
    bronzeDark: std({ color: 0x6e4422, metalness: 0.7, roughness: 0.6 }),
    silver: std({ color: 0xd3d6dc, metalness: 0.92, roughness: 0.3 }),
    linen: std({ map: T.linen(), roughness: 0.95, metalness: 0, side: THREE.DoubleSide }),
    cherub: std({ map: T.embroidered(true, 1, 1), roughness: 0.9, side: THREE.DoubleSide }),
    screen: std({ map: T.embroidered(false, 1, 1), roughness: 0.9, side: THREE.DoubleSide }),
    gate: std({ map: T.embroidered(false, 4, 1), roughness: 0.9, side: THREE.DoubleSide }),
    goat: std({ map: T.goatHair(), roughness: 1, side: THREE.DoubleSide }),
    ram: std({ map: T.ramSkin(), roughness: 0.85, side: THREE.DoubleSide }),
    leather: std({ map: T.leather(), roughness: 0.9, side: THREE.DoubleSide }),
    sand: std({ map: T.sand(), roughness: 1, metalness: 0 }),
    wood: std({ map: T.wood(), roughness: 0.85 }),
    bread: std({ map: T.bread(), roughness: 0.9 }),
    ash: std({ color: 0x2b2522, roughness: 1 }),
    earth: std({ color: 0xb08d5c, roughness: 1 }),
    rock: std({ color: 0x8a7358, roughness: 1 }),
    tentDark: std({ color: 0x3b312b, roughness: 1 }),
    white: std({ color: 0xf5f0e6, roughness: 0.9 }),
    blue: std({ color: 0x1f3f8f, roughness: 0.8 }),
    skin: std({ color: 0x9a6a45, roughness: 0.8 }),
    ephod: std({ color: 0x7a3a86, roughness: 0.7, metalness: 0.2 }),
    cloud: std({ color: 0xffffff, emissive: 0x334455, emissiveIntensity: 0.25, transparent: true, opacity: 0.85, roughness: 1, depthWrite: false }),
    water: std({ map: T.water(), color: 0x9fbfc8, transparent: true, opacity: 0.85, roughness: 0.15, metalness: 0.3 }),
    ember: std({ color: 0xff4d00, emissive: 0xff3300, emissiveIntensity: 1.5 }),
  };
  M.sand.map.repeat.set(160, 160);
  // dedicated (un-shared) materials for things that fade in the cutaway
  M.goldSouth = M.goldFrame.clone();
  M.silverSouth = M.silver.clone();
  M.linenCover = M.cherub.clone();
  M.goatCover = M.goat.clone();
  M.ramCover = M.ram.clone();
  M.leatherCover = M.leather.clone();
  world.materials = M;

  /* ---------------- helpers ---------------- */
  function mesh(geo, mat, x, y, z, parent, opts) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    opts = opts || {};
    m.castShadow = opts.cast !== false;
    m.receiveShadow = opts.receive !== false;
    (parent || scene).add(m);
    return m;
  }
  function group(parent) { const g = new THREE.Group(); (parent || scene).add(g); return g; }
  function register(id, g) {
    world.byId[id] = g;
    g.traverse(o => { if (o.isMesh) { o.userData.id = id; world.pick.push(o); } });
  }

  function pillar(x, z, h, shaftMat, baseMat, parent, r) {
    const g = group(parent);
    r = r || 0.22;
    mesh(new THREE.BoxGeometry(0.9, 0.5, 0.9), baseMat, x, 0.25, z, g);
    mesh(new THREE.CylinderGeometry(r, r, h - 0.5, 10), shaftMat, x, 0.5 + (h - 0.5) / 2, z, g);
    mesh(new THREE.CylinderGeometry(r + 0.08, r + 0.08, 0.18, 10), M.silver, x, h - 0.09, z, g);
    return g;
  }

  /* ---------------- ground, sky, horizon ---------------- */
  const ground = mesh(new THREE.PlaneGeometry(1800, 1800), M.sand, 0, -0.01, 0, scene, { cast: false });
  ground.rotation.x = -Math.PI / 2;

  // sky dome
  const skyMat = new THREE.ShaderMaterial({
    uniforms: {
      topColor: { value: new THREE.Color(0x4a8fd6) },
      bottomColor: { value: new THREE.Color(0xf3dcb6) },
      offset: { value: 30 },
      exponent: { value: 0.55 }
    },
    vertexShader: `varying vec3 vWorldPosition;
      void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vWorldPosition = wp.xyz;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 topColor; uniform vec3 bottomColor; uniform float offset; uniform float exponent;
      varying vec3 vWorldPosition;
      void main(){ float h = normalize(vWorldPosition + vec3(0.0, offset, 0.0)).y;
      gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h,0.0), exponent), 0.0)), 1.0); }`,
    side: THREE.BackSide, fog: false, depthWrite: false
  });
  world.sky = new THREE.Mesh(new THREE.SphereGeometry(900, 32, 16), skyMat);
  scene.add(world.sky);

  // stars
  {
    const n = 1600, pos = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const th = Math.random() * Math.PI * 2, ph = Math.acos(Math.random() * 0.95);
      const r = 860;
      pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
      pos[i * 3 + 1] = r * Math.cos(ph) + 5;
      pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, fog: false, depthWrite: false });
    world.stars = new THREE.Points(g, m);
    scene.add(world.stars);
  }

  // distant mountains
  for (let i = 0; i < 18; i++) {
    const a = (i / 18) * Math.PI * 2 + Math.random() * 0.25;
    const d = 560 + Math.random() * 180;
    const r = 90 + Math.random() * 120, h = 35 + Math.random() * 90;
    const m = mesh(new THREE.ConeGeometry(r, h, 7), M.rock, Math.cos(a) * d, h / 2 - 2, Math.sin(a) * d, scene, { cast: false, receive: false });
    m.rotation.y = Math.random() * Math.PI;
  }

  // the camp of Israel: four clusters of tents around the sanctuary
  {
    const camp = group();
    const tentGeo = new THREE.ConeGeometry(3.2, 3.2, 5);
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    dirs.forEach(([dx, dz]) => {
      for (let i = 0; i < 70; i++) {
        const along = 125 + Math.random() * 120;
        const across = (Math.random() - 0.5) * 140;
        const x = dx * along + (dz ? across : 0);
        const z = dz * along + (dx ? across : 0);
        const t = mesh(tentGeo, M.tentDark, x, 1.6, z, camp, { cast: false, receive: false });
        t.rotation.y = Math.random() * Math.PI;
      }
    });
    // Levites camped close around the court
    for (let i = 0; i < 40; i++) {
      const side = Math.floor(Math.random() * 4);
      let x, z;
      if (side === 0) { x = 70 + Math.random() * 25; z = (Math.random() - 0.5) * 70; }
      else if (side === 1) { x = -70 - Math.random() * 25; z = (Math.random() - 0.5) * 70; }
      else if (side === 2) { z = 45 + Math.random() * 20; x = (Math.random() - 0.5) * 110; }
      else { z = -45 - Math.random() * 20; x = (Math.random() - 0.5) * 110; }
      const t = mesh(tentGeo, M.tentDark, x, 1.6, z, camp, { cast: false, receive: false });
      t.rotation.y = Math.random() * Math.PI;
    }
  }

  /* ---------------- lights ---------------- */
  const sun = new THREE.DirectionalLight(0xfff1dc, 2.0);
  sun.position.set(80, 130, 60);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 20; sun.shadow.camera.far = 400;
  sun.shadow.camera.left = -90; sun.shadow.camera.right = 90;
  sun.shadow.camera.top = 80; sun.shadow.camera.bottom = -80;
  sun.shadow.bias = -0.0008;
  scene.add(sun); scene.add(sun.target);
  const hemi = new THREE.HemisphereLight(0xcfe3ff, 0xb08a5a, 0.55);
  scene.add(hemi);
  const ambient = new THREE.AmbientLight(0x404860, 0.15);
  scene.add(ambient);
  world.lights.sun = sun; world.lights.hemi = hemi; world.lights.ambient = ambient;

  /* ---------------- courtyard ---------------- */
  {
    const court = group();
    const shaftGeo = null;
    // 60 pillars around the perimeter, 5 cubits apart
    const pts = [];
    for (let x = -50; x < 50; x += 5) pts.push([x, 25]);      // south
    for (let z = 25; z > -25; z -= 5) pts.push([50, z]);      // east
    for (let x = 50; x > -50; x -= 5) pts.push([x, -25]);     // north
    for (let z = -25; z < 25; z += 5) pts.push([-50, z]);     // west
    pts.forEach(([x, z]) => pillar(x, z, 5, M.bronze, M.bronzeDark, court, 0.2));

    // hangings
    const hang = (w, x, z, ry, mat) => {
      const m = mesh(new THREE.PlaneGeometry(w, 4.7), mat, x, 2.6, z, court);
      m.rotation.y = ry;
      return m;
    };
    M.linen.map.repeat.set(20, 1);
    hang(100, 0, 25, 0, M.linen);
    hang(100, 0, -25, 0, M.linen);
    hang(50, -50, 0, Math.PI / 2, M.linen);
    hang(15, 50, -17.5, Math.PI / 2, M.linen);
    hang(15, 50, 17.5, Math.PI / 2, M.linen);
    const gateScreen = hang(20, 50, 0, Math.PI / 2, M.gate);

    // cords and pegs
    const cordPts = [];
    pts.forEach(([x, z]) => {
      let ox = 0, oz = 0;
      if (Math.abs(z) === 25) oz = Math.sign(z) * 3.5;
      if (Math.abs(x) === 50) ox = Math.sign(x) * 3.5;
      if (ox && oz) { ox *= 0.8; oz *= 0.8; }
      cordPts.push(x, 4.9, z, x + ox, 0.2, z + oz);
    });
    const cg = new THREE.BufferGeometry();
    cg.setAttribute('position', new THREE.Float32BufferAttribute(cordPts, 3));
    court.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x9a8a68 })));

    register('court', court);
    const gateGroup = group();
    gateGroup.add(gateScreen);
    // move gate pillars to the gate group for picking
    register('gate', gateGroup);
  }

  /* ---------------- tent frames ---------------- */
  {
    const frames = group();
    const south = group(frames);   // faded in cutaway level 2
    const north = group(frames);
    const west = group(frames);
    world.southWall = south;

    const boardGeoX = new THREE.BoxGeometry(1.5, 10, 0.5);
    const boardGeoZ = new THREE.BoxGeometry(0.5, 10, 1.5);
    const cornerGeo = new THREE.BoxGeometry(0.5, 10, 1.0);
    const baseGeoX = new THREE.BoxGeometry(0.62, 0.5, 0.8);
    const baseGeoZ = new THREE.BoxGeometry(0.8, 0.5, 0.62);

    for (let i = 0; i < 20; i++) {
      const cx = -30 + 0.75 + i * 1.5;
      mesh(boardGeoX, M.goldSouth, cx, 5, 5.25, south);
      mesh(baseGeoX, M.silverSouth, cx - 0.375, 0.25, 5.25, south);
      mesh(baseGeoX, M.silverSouth, cx + 0.375, 0.25, 5.25, south);
      mesh(boardGeoX, M.goldFrame, cx, 5, -5.25, north);
      mesh(baseGeoX, M.silver, cx - 0.375, 0.25, -5.25, north);
      mesh(baseGeoX, M.silver, cx + 0.375, 0.25, -5.25, north);
    }
    for (let i = 0; i < 6; i++) {
      const cz = -4.5 + 0.75 + i * 1.5;
      mesh(boardGeoZ, M.goldFrame, -30.25, 5, cz, west);
      mesh(baseGeoZ, M.silver, -30.25, 0.25, cz - 0.375, west);
      mesh(baseGeoZ, M.silver, -30.25, 0.25, cz + 0.375, west);
    }
    mesh(cornerGeo, M.goldFrame, -30.25, 5, 5.0, west);
    mesh(cornerGeo, M.goldFrame, -30.25, 5, -5.0, west);
    mesh(baseGeoZ, M.silver, -30.25, 0.25, 5.0, west);
    mesh(baseGeoZ, M.silver, -30.25, 0.25, -5.0, west);

    // bars: five per wall, middle one runs end to end
    const barHeights = [[2, 'half'], [3.5, 'half'], [5, 'full'], [6.5, 'half'], [8, 'half']];
    barHeights.forEach(([y, kind]) => {
      if (kind === 'full') {
        const g = new THREE.CylinderGeometry(0.14, 0.14, 30.4, 8); g.rotateZ(Math.PI / 2);
        mesh(g, M.goldSouth, -15, y, 5.68, south);
        mesh(g, M.goldFrame, -15, y, -5.68, north);
        const gz = new THREE.CylinderGeometry(0.14, 0.14, 11.4, 8); gz.rotateX(Math.PI / 2);
        mesh(gz, M.goldFrame, -30.68, y, 0, west);
      } else {
        const g = new THREE.CylinderGeometry(0.14, 0.14, 14.6, 8); g.rotateZ(Math.PI / 2);
        [-22.5, -7.5].forEach(cx => {
          mesh(g, M.goldSouth, cx, y, 5.68, south);
          mesh(g, M.goldFrame, cx, y, -5.68, north);
        });
        const gz = new THREE.CylinderGeometry(0.14, 0.14, 5.3, 8); gz.rotateX(Math.PI / 2);
        [-2.85, 2.85].forEach(cz => mesh(gz, M.goldFrame, -30.68, y, cz, west));
      }
    });
    register('boards', frames);
  }

  /* ---------------- four coverings ---------------- */
  function covering(mat, dy, sideDrop, backDrop, frontFlap) {
    const g = group();
    const y = 10 + dy;
    const halfW = 5.5 + dy;
    const roof = mesh(new THREE.PlaneGeometry(31 + dy * 2, halfW * 2), mat, -15 - dy, y, 0, g);
    roof.rotation.x = -Math.PI / 2;
    const sideGeo = new THREE.PlaneGeometry(31 + dy * 2, sideDrop);
    const s1 = mesh(sideGeo, mat, -15 - dy, y - sideDrop / 2, halfW, g);
    const s2 = mesh(sideGeo, mat, -15 - dy, y - sideDrop / 2, -halfW, g);
    s2.rotation.y = Math.PI;
    const back = mesh(new THREE.PlaneGeometry(halfW * 2, backDrop), mat, -30.5 - dy * 2, y - backDrop / 2, 0, g);
    back.rotation.y = -Math.PI / 2;
    if (frontFlap) {
      const f = mesh(new THREE.PlaneGeometry(halfW * 2, frontFlap), mat, 0.5 + dy, y - frontFlap / 2, 0, g);
      f.rotation.y = Math.PI / 2;
    }
    g.userData.fadeMaterials = [mat];
    return g;
  }
  world.coverings = {
    linen: covering(M.linenCover, 0.03, 8.6, 10, 0),
    goat: covering(M.goatCover, 0.14, 9.7, 10.1, 2),
    ram: covering(M.ramCover, 0.26, 9.4, 10.2, 1.5),
    leather: covering(M.leatherCover, 0.38, 9.2, 10.3, 1.2)
  };
  M.linenCover.map = T.embroidered(true, 6, 3);
  world.coverings.linen.userData.fadeMaterials = [M.linenCover];
  const covGroup = group();
  Object.values(world.coverings).forEach(c => covGroup.add(c));
  register('coverings', covGroup);
  // the tent as a whole = coverings (exterior picks)
  world.byId.tent = covGroup;

  /* ---------------- door screen ---------------- */
  {
    const g = group();
    [-5, -2.5, 0, 2.5, 5].forEach(z => pillar(0, z, 10, M.gold, M.bronzeDark, g, 0.24));
    const s = mesh(new THREE.PlaneGeometry(10, 9.6), M.screen, 0.36, 5.1, 0, g);
    s.rotation.y = Math.PI / 2;
    register('screen', g);
  }

  /* ---------------- veil (two halves that can tear) ---------------- */
  {
    const g = group();
    [-3.75, -1.25, 1.25, 3.75].forEach(z => pillar(-20, z, 10, M.gold, M.silver, g, 0.24));

    function veilHalf(sign) {
      // sign = -1 : north half (z from -5 to 0), +1 : south half (z from 0 to 5)
      const cols = 10, rows = 30;
      const pos = [], uv = [], idx = [];
      for (let r = 0; r <= rows; r++) {
        for (let c = 0; c <= cols; c++) {
          const zi = c / cols;                       // 0 at outer pillar, 1 at inner (centre) edge
          const z = sign * (5 - zi * 5);
          const y = 0.15 + (r / rows) * 9.7;
          pos.push(-19.6, y, z);
          uv.push(sign > 0 ? (0.5 + zi * 0.5) : (0.5 - zi * 0.5), (r / rows) * 0.98);
        }
      }
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const a = r * (cols + 1) + c, b = a + 1, d = a + cols + 1, e = d + 1;
          idx.push(a, d, b, b, d, e);
        }
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
      geo.setIndex(idx);
      geo.computeVertexNormals();
      const m = new THREE.Mesh(geo, M.cherub);
      m.castShadow = true; m.receiveShadow = true;
      m.userData.orig = Float32Array.from(pos);
      m.userData.sign = sign;
      m.userData.cols = cols; m.userData.rows = rows;
      m.userData.jag = Array.from({ length: rows + 1 }, () => (Math.random() - 0.5));
      g.add(m);
      return m;
    }
    const left = veilHalf(-1), right = veilHalf(1);
    world.veil = {
      group: g, left, right, progress: 0,
      setTear(p) {
        this.progress = p;
        [left, right].forEach(m => {
          const a = m.geometry.attributes.position.array, o = m.userData.orig;
          const cols = m.userData.cols, rows = m.userData.rows, sign = m.userData.sign, jag = m.userData.jag;
          for (let r = 0; r <= rows; r++) {
            const yN = r / rows;                                 // 0 bottom, 1 top
            const q = Math.min(1, Math.max(0, (p * 1.45 - (1 - yN)) / 0.45)); // tear runs top → bottom
            for (let c = 0; c <= cols; c++) {
              const i = (r * (cols + 1) + c) * 3;
              const zi = c / cols;                               // 1 at the torn edge
              const pull = Math.pow(zi, 1.6) * q;
              a[i] = o[i] + Math.sin(yN * 14 + zi * 3) * 0.35 * pull * (sign > 0 ? 1 : -1) + pull * 0.5;
              a[i + 1] = o[i + 1] - pull * 0.35 * yN;
              a[i + 2] = o[i + 2] + sign * (pull * 2.4 + (c === cols ? jag[r] * 0.6 * q : 0));
            }
          }
          m.geometry.attributes.position.needsUpdate = true;
          m.geometry.computeVertexNormals();
        });
      }
    };
    register('veil', g);
  }

  /* ---------------- table of the bread of the Presence ---------------- */
  {
    const g = group();
    const X = -10, Z = -3;
    mesh(new THREE.BoxGeometry(2, 0.12, 1), M.gold, X, 1.44, Z, g);
    [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]].forEach(([dx, dz]) => {
      mesh(new THREE.BoxGeometry(0.14, 1.38, 0.14), M.gold, X + dx, 0.69, Z + dz, g);
    });
    // crown moulding around the top, and the handbreadth frame lower down
    const rim = (y, h, w, d) => {
      mesh(new THREE.BoxGeometry(w, h, 0.06), M.gold, X, y, Z - d / 2, g);
      mesh(new THREE.BoxGeometry(w, h, 0.06), M.gold, X, y, Z + d / 2, g);
      mesh(new THREE.BoxGeometry(0.06, h, d), M.gold, X - w / 2, y, Z, g);
      mesh(new THREE.BoxGeometry(0.06, h, d), M.gold, X + w / 2, y, Z, g);
    };
    rim(1.56, 0.14, 2.06, 1.06);
    rim(1.15, 0.25, 1.9, 0.9);
    // rings and poles
    [[-0.9, -0.5], [0.9, -0.5], [-0.9, 0.5], [0.9, 0.5]].forEach(([dx, dz]) => {
      const r = mesh(new THREE.TorusGeometry(0.08, 0.02, 8, 16), M.gold, X + dx, 1.28, Z + dz, g);
      r.rotation.y = Math.PI / 2;
    });
    const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 3.2, 8); poleGeo.rotateZ(Math.PI / 2);
    mesh(poleGeo, M.gold, X, 1.28, Z - 0.56, g);
    mesh(poleGeo, M.gold, X, 1.28, Z + 0.56, g);
    // twelve loaves in two rows of six
    const loaf = new THREE.BoxGeometry(0.72, 0.11, 0.42);
    [-0.5, 0.5].forEach(dx => {
      for (let i = 0; i < 6; i++) mesh(loaf, M.bread, X + dx, 1.56 + 0.055 + i * 0.11, Z, g);
    });
    // vessels
    mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.28, 10), M.gold, X - 0.85, 1.64, Z + 0.35, g);
    mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.28, 10), M.gold, X + 0.85, 1.64, Z - 0.35, g);
    mesh(new THREE.CylinderGeometry(0.1, 0.06, 0.08, 10), M.gold, X - 0.85, 1.54, Z - 0.35, g);
    mesh(new THREE.CylinderGeometry(0.1, 0.06, 0.08, 10), M.gold, X + 0.85, 1.54, Z + 0.35, g);
    register('table', g);
  }

  /* ---------------- golden lampstand ---------------- */
  {
    const g = group();
    const X = -10, Z = 3, TOP = 2.85;
    const lathe = (pts, x, y, z) => mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 20), M.gold, x, y, z, g);
    lathe([[0, 0], [0.55, 0], [0.5, 0.08], [0.25, 0.22], [0.12, 0.4], [0.1, 0.45]], X, 0, Z);
    mesh(new THREE.CylinderGeometry(0.07, 0.09, TOP - 0.4, 10), M.gold, X, 0.4 + (TOP - 0.4) / 2, Z, g);
    // knobs and flowers on the shaft
    [0.9, 1.35, 1.85, 2.35].forEach(y => {
      mesh(new THREE.SphereGeometry(0.14, 12, 10), M.gold, X, y, Z, g);
      lathe([[0.07, 0], [0.18, 0.1], [0.14, 0.14], [0.06, 0.12]], X, y + 0.15, Z);
    });
    const cup = (x, y, z) => {
      lathe([[0.04, 0], [0.06, 0.05], [0.16, 0.14], [0.2, 0.22], [0.16, 0.22], [0.12, 0.14], [0.04, 0.08]], x, y, z);
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flame(), transparent: true, depthWrite: false, color: 0xffffff }));
      s.position.set(x, y + 0.42, z);
      s.scale.set(0.22, 0.5, 1);
      s.userData.base = { x: 0.22, y: 0.5 };
      s.userData.phase = Math.random() * 10;
      g.add(s);
      world.flames.push(s);
    };
    cup(X, TOP, Z);
    for (let i = 1; i <= 3; i++) {
      const R = 0.5 * i;
      [-1, 1].forEach(side => {
        const pts = [];
        for (let k = 0; k <= 12; k++) {
          const ang = Math.PI - (k / 12) * (Math.PI / 2); // from straight-left (at shaft) to up
          pts.push(new THREE.Vector3(X + side * (R + R * Math.cos(ang)), TOP - R + R * Math.sin(ang), Z));
        }
        const curve = new THREE.CatmullRomCurve3(pts);
        mesh(new THREE.TubeGeometry(curve, 16, 0.06, 8, false), M.gold, 0, 0, 0, g);
        // knob midway along the branch
        const mid = curve.getPoint(0.5);
        mesh(new THREE.SphereGeometry(0.1, 10, 8), M.gold, mid.x, mid.y, mid.z, g);
        cup(X + side * R, TOP, Z);
      });
    }
    const light = new THREE.PointLight(0xffb45c, 1.3, 15, 2);
    light.position.set(X, TOP + 0.6, Z);
    g.add(light);
    world.lights.menorah = light;
    register('menorah', g);
  }

  /* ---------------- altar of incense ---------------- */
  {
    const g = group();
    const X = -18.6, Z = 0;
    mesh(new THREE.BoxGeometry(1, 2, 1), M.gold, X, 1, Z, g);
    mesh(new THREE.BoxGeometry(1.12, 0.1, 1.12), M.gold, X, 1.95, Z, g);
    [[-0.45, -0.45], [0.45, -0.45], [-0.45, 0.45], [0.45, 0.45]].forEach(([dx, dz]) => {
      const h = mesh(new THREE.ConeGeometry(0.09, 0.3, 8), M.gold, X + dx, 2.12, Z + dz, g);
      h.rotation.z = -dx * 0.6; h.rotation.x = dz * 0.6;
      const r = mesh(new THREE.TorusGeometry(0.07, 0.018, 8, 14), M.gold, X + dx * 1.15, 1.6, Z + dz, g);
      r.rotation.y = Math.PI / 2;
    });
    const poleGeo = new THREE.CylinderGeometry(0.04, 0.04, 2.6, 8); poleGeo.rotateZ(Math.PI / 2);
    mesh(poleGeo, M.gold, X, 1.6, Z - 0.56, g);
    mesh(poleGeo, M.gold, X, 1.6, Z + 0.56, g);
    mesh(new THREE.SphereGeometry(0.12, 10, 8), M.ember, X, 2.02, Z, g, { cast: false });
    const light = new THREE.PointLight(0xff8040, 0.5, 6, 2);
    light.position.set(X, 2.4, Z);
    g.add(light);
    world.lights.incense = light;
    world.incenseTop = new THREE.Vector3(X, 2.1, Z);
    register('incense', g);
  }

  /* ---------------- the Ark ---------------- */
  {
    const g = group();
    const X = -25, Z = 0;
    mesh(new THREE.BoxGeometry(2.5, 1.5, 1.5), M.gold, X, 0.75, Z, g);
    mesh(new THREE.BoxGeometry(2.62, 0.1, 1.62), M.gold, X, 1.5, Z, g);       // moulding
    mesh(new THREE.BoxGeometry(2.5, 0.14, 1.5), M.gold, X, 1.6, Z, g);        // mercy seat
    [[-1.2, -0.75], [1.2, -0.75], [-1.2, 0.75], [1.2, 0.75]].forEach(([dx, dz]) => {
      const r = mesh(new THREE.TorusGeometry(0.13, 0.03, 8, 16), M.gold, X + dx, 0.4, Z + dz * 1.05, g);
      r.rotation.y = Math.PI / 2;
    });
    const poleGeo = new THREE.CylinderGeometry(0.07, 0.07, 4.4, 10); poleGeo.rotateZ(Math.PI / 2);
    mesh(poleGeo, M.gold, X, 0.4, Z - 0.88, g);
    mesh(poleGeo, M.gold, X, 0.4, Z + 0.88, g);

    function cherub(dir) {
      // built facing +x, then rotated for the far end
      const c = new THREE.Group();
      mesh(new THREE.BoxGeometry(0.34, 0.22, 0.4), M.gold, 0, 0.11, 0, c);                 // kneeling lower body
      const torso = new THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(0.15, 0.34, 4, 10) : new THREE.CylinderGeometry(0.15, 0.15, 0.5, 10);
      mesh(torso, M.gold, 0.02, 0.5, 0, c);
      mesh(new THREE.SphereGeometry(0.13, 12, 10), M.gold, 0.06, 0.88, 0, c);
      [-1, 1].forEach(s => {
        const pivot = new THREE.Group();
        pivot.position.set(0, 0.62, s * 0.14);
        pivot.rotation.z = 0.95;            // raised
        pivot.rotation.y = -s * 0.28;       // spread slightly outward
        const wing = mesh(new THREE.SphereGeometry(1, 14, 10), M.gold, 0.6, 0, 0, pivot);
        wing.scale.set(0.62, 0.07, 0.24);
        c.add(pivot);
      });
      c.position.set(X + dir * -0.95, 1.67, Z);
      if (dir < 0) c.rotation.y = Math.PI;
      g.add(c);
    }
    cherub(1); cherub(-1);

    const light = new THREE.PointLight(0xfff0c8, 0.9, 12, 2);
    light.position.set(X, 5.5, Z);
    g.add(light);
    world.lights.ark = light;
    register('ark', g);
  }

  /* ---------------- bronze altar ---------------- */
  {
    const g = group();
    const X = 25, Z = 0;
    mesh(new THREE.BoxGeometry(5, 3, 5), M.bronze, X, 1.5, Z, g);
    mesh(new THREE.BoxGeometry(4.6, 0.08, 4.6), M.ash, X, 3.03, Z, g, { cast: false });
    // grating lines across the top
    for (let i = -2; i <= 2; i++) {
      mesh(new THREE.BoxGeometry(4.8, 0.08, 0.08), M.bronzeDark, X, 3.08, Z + i * 1.0, g, { cast: false });
      mesh(new THREE.BoxGeometry(0.08, 0.08, 4.8), M.bronzeDark, X + i * 1.0, 3.08, Z, g, { cast: false });
    }
    [[-2.3, -2.3], [2.3, -2.3], [-2.3, 2.3], [2.3, 2.3]].forEach(([dx, dz]) => {
      const h = mesh(new THREE.ConeGeometry(0.26, 0.8, 8), M.bronze, X + dx, 3.35, Z + dz, g);
      h.rotation.z = -Math.sign(dx) * 0.35; h.rotation.x = Math.sign(dz) * 0.35;
      const r = mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 16), M.bronze, X + dx, 1.9, Z + dz * 1.12, g);
      r.rotation.y = Math.PI / 2;
    });
    const poleGeo = new THREE.CylinderGeometry(0.1, 0.1, 7.5, 10); poleGeo.rotateZ(Math.PI / 2);
    mesh(poleGeo, M.bronze, X, 1.9, Z - 2.75, g);
    mesh(poleGeo, M.bronze, X, 1.9, Z + 2.75, g);
    // earthen ramp on the south side
    const shape = new THREE.Shape();
    shape.moveTo(2.5, 3); shape.lineTo(10.5, 0); shape.lineTo(2.5, 0); shape.lineTo(2.5, 3);
    const ramp = mesh(new THREE.ExtrudeGeometry(shape, { depth: 3, bevelEnabled: false }), M.earth, X + 1.5, 0, Z, g);
    ramp.rotation.y = -Math.PI / 2;
    // fire
    for (let i = 0; i < 6; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flame(), transparent: true, depthWrite: false }));
      const a = (i / 6) * Math.PI * 2;
      s.position.set(X + Math.cos(a) * 1.1, 3.9, Z + Math.sin(a) * 1.1);
      const sx = 1.1 + Math.random() * 0.5, sy = 2.0 + Math.random() * 0.8;
      s.scale.set(sx, sy, 1);
      s.userData.base = { x: sx, y: sy };
      s.userData.phase = Math.random() * 10;
      g.add(s);
      world.flames.push(s);
    }
    const light = new THREE.PointLight(0xff7a2a, 1.6, 26, 2);
    light.position.set(X, 4.6, Z);
    g.add(light);
    world.lights.fire = light;
    world.altarTop = new THREE.Vector3(X, 4.2, Z);
    register('altar', g);
  }

  /* ---------------- bronze basin ---------------- */
  {
    const g = group();
    const X = 10, Z = 0;
    const lathe = (pts, mat) => mesh(new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), 28), mat, X, 0, Z, g);
    lathe([[0, 0], [1.0, 0], [0.9, 0.12], [0.4, 0.35], [0.32, 0.9], [0.5, 1.0], [0.3, 1.05], [0.3, 1.2]], M.bronze);
    lathe([[0.3, 1.0], [1.3, 1.05], [1.55, 1.45], [1.6, 1.95], [1.5, 1.98], [1.42, 1.6], [1.15, 1.35], [0, 1.28]], M.bronze);
    const w = mesh(new THREE.CircleGeometry(1.44, 32), M.water, X, 1.86, Z, g, { cast: false });
    w.rotation.x = -Math.PI / 2;
    world.water = w;
    register('laver', g);
  }

  /* ---------------- priests (scale figures) ---------------- */
  {
    const g = group();
    function figure(x, z, ry, high) {
      const f = new THREE.Group();
      const robe = high ? M.blue : M.white;
      const bodyGeo = THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(0.38, 2.1, 4, 10) : new THREE.CylinderGeometry(0.38, 0.38, 2.8, 10);
      mesh(bodyGeo, robe, 0, 1.45, 0, f);
      mesh(new THREE.SphereGeometry(0.28, 12, 10), M.skin, 0, 3.18, 0, f);
      mesh(new THREE.SphereGeometry(0.3, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.white, 0, 3.2, 0, f); // cap / turban
      const armGeo = new THREE.CylinderGeometry(0.1, 0.1, 1.3, 8);
      const a1 = mesh(armGeo, robe, 0.45, 2.1, 0.1, f); a1.rotation.z = 0.25; a1.rotation.x = -0.5;
      const a2 = mesh(armGeo, robe, -0.45, 2.1, 0.1, f); a2.rotation.z = -0.25; a2.rotation.x = -0.5;
      mesh(new THREE.TorusGeometry(0.4, 0.05, 6, 16), high ? M.gold : M.blue, 0, 2.0, 0, f).rotation.x = Math.PI / 2; // sash
      if (high) {
        mesh(new THREE.BoxGeometry(0.5, 0.5, 0.12), M.ephod, 0, 2.45, 0.4, f);                 // breastpiece
        mesh(new THREE.BoxGeometry(0.42, 0.42, 0.06), M.gold, 0, 2.45, 0.47, f);               // gold setting
        mesh(new THREE.BoxGeometry(0.34, 0.1, 0.04), M.gold, 0, 3.32, 0.3, f);                 // "Holy to the LORD"
      }
      f.position.set(x, 0, z);
      f.rotation.y = ry;
      g.add(f);
    }
    figure(20.3, -2.6, Math.PI / 2 + 0.3, true);   // high priest, west of the altar, facing east
    figure(20.8, 3.2, 0.9, false);                  // priest beside him
    figure(26.0, 12.2, Math.PI, false);             // priest at the foot of the ramp
    figure(8.4, -2.6, 0.6, false);                  // behind the basin
    figure(3.2, 2.6, 1.4, false);                   // near the door
    world.figures = g;
    register('priests', g);
  }

  /* ---------------- the cloud of glory ---------------- */
  {
    const g = group();
    const geo = new THREE.SphereGeometry(1, 14, 12);
    for (let i = 0; i < 52; i++) {
      const y = 11 + Math.pow(Math.random(), 0.8) * 24;
      const spread = 5.5 - (y - 11) * 0.09 + Math.random() * 1.5;
      const a = Math.random() * Math.PI * 2;
      const rad = Math.random() * spread;
      const s = new THREE.Mesh(geo, M.cloud);
      s.position.set(-25 + Math.cos(a) * rad, y, Math.sin(a) * rad);
      const sc = 2.2 + Math.random() * 2.6 - (y - 11) * 0.03;
      s.scale.setScalar(Math.max(1.4, sc));
      s.userData.base = s.position.clone();
      s.userData.phase = Math.random() * 10;
      s.castShadow = false; s.receiveShadow = false;
      g.add(s);
      world.cloudSpheres.push(s);
    }
    const light = new THREE.PointLight(0xffa040, 0, 90, 2);
    light.position.set(-25, 16, 0);
    g.add(light);
    world.lights.cloud = light;
    world.cloud = g;
    register('cloud', g);
  }

  return world;
};
