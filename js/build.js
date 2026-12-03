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


  /* Numbers 2–3: 12 outer tribal sectors, four inner family sectors.
     600 outer tents proportional to the census; 40 symbolic inner tents.
     Their exact historical count, spacing and shape are not recorded.
     +X east, +Z south. Instanced meshes: 16 draw calls instead of 320. */
  {
    const camp = group();
    const tentGeo = new THREE.ConeGeometry(3.2,3.2,5);
    const tentMaterial = M.tentDark.clone();
    tentMaterial.color.set(0xffffff);
    const baseColors = [0x3b312b,0x49392d,0x534232,0x40372e,0x624a37];
    const dummy=new THREE.Object3D();
    const color=new THREE.Color();
    world.camp=camp; world.campZones={};
    world.byId['camp-overview']=camp;
    for (const z of TAB.CAMP_ZONES) {
      const tents=new THREE.InstancedMesh(tentGeo,tentMaterial,z.count);
      tents.castShadow=false; tents.receiveShadow=false;
      tents.userData.id=z.id; tents.userData.zone=z;
      tents.name=z.id;
      // Deterministic small variation: clear lanes without a modern grid appearance.
      let seed=2166136261;
      for(const ch of z.id)seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
      function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
      for(let i=0;i<z.count;i++){
        const row=Math.floor(i/z.cols),col=i%z.cols;
        const r=z.radial+row*z.pitch+(rand()-.5)*1.4;
        const cross=z.across+(col-(z.cols-1)/2)*z.pitch+(rand()-.5)*1.3;
        const x=z.dx*r+(z.dz?cross:0);
        const y=0;
        const zz=z.dz*r+(z.dx?cross:0);
        const scale=.91+rand()*.16;
        dummy.position.set(x,1.6*scale+y,zz);
        dummy.rotation.set(0,rand()*Math.PI*2,0);
        dummy.scale.set(scale,scale,scale);
        dummy.updateMatrix();tents.setMatrixAt(i,dummy.matrix);
        color.set(baseColors[Math.floor(rand()*baseColors.length)]);
        tents.setColorAt(i,color);
      }
      tents.instanceMatrix.needsUpdate=true;
      if(tents.instanceColor)tents.instanceColor.needsUpdate=true;
      // r147 raycasts instanced meshes individually; they remain selectable.
      tents.frustumCulled=false;
      camp.add(tents);world.pick.push(tents);
      world.byId[z.id]=tents;world.campZones[z.id]=tents;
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


  /* ---------------- outer covering: guyed leather and ancient bronze stakes ----------------
     Exodus 35:18; 38:20 establish cords and bronze pegs. Their spacing, attachment
     positions and slight outward drape are illustrative reconstruction, not specified dimensions.
     The inner three layers and structural frame remain unchanged.
     All geometry is procedural, with three merged mesh draws for ties and pegs. */
  function guyedLeather(g, mat, dy, sideDrop, backDrop) {
    const top = 10 + dy, halfW = 5.5 + dy;
    const rear = -30.5 - dy * 2, front = 0.5;
    const clamp = (v) => Math.max(0, Math.min(1, v));
    const sideFlare = d => 1.7 * Math.pow(clamp(d / sideDrop), 1.28);
    const backFlare = d => 1.35 * Math.pow(clamp(d / backDrop), 1.28);
    const wave = (u, v, n) => 0.13 * Math.sin(u * Math.PI * 2 * n) * Math.sin(Math.PI * v);
    const sidePoint = (sign, u, v) => {
      const depth = sideDrop * v;
      const x = THREE.MathUtils.lerp(rear - backFlare(depth), front, u);
      const lift = 0.16 * Math.pow(v, 7) * Math.pow(Math.sin(u * Math.PI * 7), 2);
      return new THREE.Vector3(x, top - depth + lift,
        sign * (halfW + sideFlare(depth) + wave(u,v,7)));
    };
    const backPoint = (u, v) => {
      const depth = backDrop * v;
      const z = THREE.MathUtils.lerp(-halfW-sideFlare(depth), halfW+sideFlare(depth),u);
      const lift = 0.10 * Math.pow(v,7) * Math.pow(Math.sin(u*Math.PI*3),2);
      return new THREE.Vector3(rear-backFlare(depth)-wave(u,v,3),top-depth+lift,z);
    };
    function drape(fn, nx) {
      const geo = new THREE.PlaneGeometry(1, 1, nx, 18);
      const a = geo.attributes.position, uv = geo.attributes.uv;
      for (let i=0;i<a.count;i++) {
        const p=fn(uv.getX(i),1-uv.getY(i));
        a.setXYZ(i,p.x,p.y,p.z);
      }
      a.needsUpdate=true; geo.computeVertexNormals(); geo.computeBoundingSphere();
      mesh(geo,mat,0,0,0,g);
    }
    drape((u,v)=>sidePoint(1,u,v),56);
    drape((u,v)=>sidePoint(-1,1-u,v),56);
    drape(backPoint,24);

    const tying=group(g); tying.name='Tabernacle guy ropes and bronze stakes';
    const fiber = new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.97,metalness:0});
    const bronze = new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.78,metalness:0.46});
    const leatherTab = new THREE.MeshStandardMaterial({color:0x594234,roughness:0.95,metalness:0});
    const parts={rope:[],peg:[],tab:[]};
    const up=new THREE.Vector3(0,1,0), forward=new THREE.Vector3(0,0,1);
    const meta=[];
    function add(kind, geo, pos, q, color, shade) {
      if(q)geo.applyQuaternion(q);
      if(pos)geo.translate(pos.x,pos.y,pos.z);
      if(color){
        const a=geo.attributes.position, c=new Float32Array(a.count*3);
        for(let i=0;i<a.count;i++){
          const k=shade ? shade(i,a) : 1;
          c[i*3]=color.r*k; c[i*3+1]=color.g*k; c[i*3+2]=color.b*k;
        }
        geo.setAttribute('color',new THREE.BufferAttribute(c,3));
      }
      parts[kind].push(geo);
    }
    const ropeColor=new THREE.Color(0x8d7047);
    const pegColor=new THREE.Color(0x98633c);
    const braid=(i)=>0.83+0.17*Math.sin(i*1.23)+0.10*Math.cos(i*0.47);
    const hammer=(i)=>0.88+0.12*Math.sin(i*2.39);
    function tie(start, direction, reach, seed) {
      const outward=direction.clone().normalize();
      const ground=new THREE.Vector3(start.x+outward.x*reach,0,start.z+outward.z*reach);
      // A hammered, tapered bronze peg leans away from the pull; its lower part
      // is buried, rather than floating on the surface.
      const axis=outward.clone().multiplyScalar(0.25).add(up).normalize();
      const pegQ=new THREE.Quaternion().setFromUnitVectors(up,axis);
      const tip=ground.clone().addScaledVector(axis,-0.34);
      const head=ground.clone().addScaledVector(axis,0.35);
      const center=tip.clone().lerp(head,0.5);
      add('peg',new THREE.CylinderGeometry(0.058,0.027,0.69,6,1),center,pegQ,pegColor,hammer);
      add('peg',new THREE.CylinderGeometry(0.085,0.062,0.075,7,1),head,pegQ,pegColor,hammer);
      const tiePoint=ground.clone().addScaledVector(axis,0.225);
      const normalQ=new THREE.Quaternion().setFromUnitVectors(forward,axis);
      add('rope',new THREE.TorusGeometry(0.078,0.023,5,10),tiePoint,normalQ,ropeColor,braid);
      add('rope',new THREE.TorusGeometry(0.078,0.023,5,10),tiePoint.clone().addScaledVector(axis,-0.045),normalQ,ropeColor,braid);

      // Small stitched-looking leather reinforcement and a dark fiber knot,
      // with no steel hardware or modern camping fittings.
      const faceQ=new THREE.Quaternion().setFromUnitVectors(forward,outward);
      const attach=start.clone().addScaledVector(outward,0.045);
      add('tab',new THREE.BoxGeometry(0.22,0.30,0.055),attach,faceQ);
      const knot=attach.clone().addScaledVector(outward,0.045);
      add('rope',new THREE.SphereGeometry(0.073,7,5),knot,null,ropeColor,braid);
      const end=tiePoint.clone().addScaledVector(outward,-0.06);
      const mid=knot.clone().lerp(end,0.5);
      mid.y-=0.075+0.035*Math.sin(seed*1.7);
      const curve=new THREE.CatmullRomCurve3([knot,mid,end]);
      add('rope',new THREE.TubeGeometry(curve,14,0.037,6,false),null,null,ropeColor,braid);
      meta.push({start:knot.toArray(),end:end.toArray(),ground:ground.toArray()});
    }

    // Two staggered courses of guy ropes on each long side, plus the rear.
    // Both rows remain clear of the east entrance.
    for(const sign of [-1,1]){
      const out=new THREE.Vector3(0,0,sign);
      for(let i=0;i<7;i++){
        const u=(i+0.60)/7.25;
        tie(sidePoint(sign,u,0.36+0.018*Math.sin(i*2.1)),out,7.25+0.16*Math.cos(i*1.7),i+sign);
        tie(sidePoint(sign,u+0.027,0.79+0.024*Math.cos(i*1.8)),out,3.65+0.13*Math.sin(i*1.9),i+10+sign);
      }
    }
    for(let i=0;i<3;i++){
      const u=(i+0.62)/3.25, out=new THREE.Vector3(-1,0,0);
      tie(backPoint(u,0.33),out,7.0,i+20);
      tie(backPoint(u+0.045,0.74),out,3.4,i+24);
    }

    // Merge static buffers into three draw calls, not one mesh per rope/peg.
    function finish(kind, material) {
      const pp=[],nn=[],cc=[];
      for(const src of parts[kind]){
        const geo=src.index?src.toNonIndexed():src;
        const p=geo.attributes.position.array,n=geo.attributes.normal.array;
        for(let i=0;i<p.length;i++){pp.push(p[i]);nn.push(n[i]);}
        if(geo.attributes.color)for(const c of geo.attributes.color.array)cc.push(c);
        if(geo!==src)geo.dispose();src.dispose();
      }
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.Float32BufferAttribute(pp,3));
      geo.setAttribute('normal',new THREE.Float32BufferAttribute(nn,3));
      if(cc.length)geo.setAttribute('color',new THREE.Float32BufferAttribute(cc,3));
      geo.computeBoundingSphere();
      const m=mesh(geo,material,0,0,0,tying,{cast:false,receive:true});
      m.name=kind;
    }
    finish('rope',fiber);finish('peg',bronze);finish('tab',leatherTab);
    tying.userData.ties=meta;
    world.tentGuying=tying;
  }

  /* ---------------- four coverings ---------------- */
  function covering(mat, dy, sideDrop, backDrop, frontFlap) {
    const g = group();
    const y = 10 + dy;
    const halfW = 5.5 + dy;
    const roof = mesh(new THREE.PlaneGeometry(31 + dy * 2, halfW * 2), mat, -15 - dy, y, 0, g);
    roof.rotation.x = -Math.PI / 2;
    if (mat === M.leatherCover) {
      guyedLeather(g, mat, dy, sideDrop, backDrop);
    } else {
      const sideGeo = new THREE.PlaneGeometry(31 + dy * 2, sideDrop);
      mesh(sideGeo, mat, -15 - dy, y - sideDrop / 2, halfW, g);
      const s2 = mesh(sideGeo, mat, -15 - dy, y - sideDrop / 2, -halfW, g);
      s2.rotation.y = Math.PI;
      const back = mesh(new THREE.PlaneGeometry(halfW * 2, backDrop), mat, -30.5 - dy * 2, y - backDrop / 2, 0, g);
      back.rotation.y = -Math.PI / 2;
    }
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

    // Night-time fire pillar: animated fire silhouette on three crossed planes.
    // The fire is a separate object; the daylight cloud remains unchanged.
    const firePillar = new THREE.Group();
    firePillar.position.set(-25, 26.5, 0);
    firePillar.visible = false;
    g.add(firePillar);
    const flameMaterial = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uNight: { value: 0 } },
      vertexShader: "varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
      fragmentShader: [
        "varying vec2 vUv; uniform float uTime; uniform float uNight;",
        "float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}",
        "float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}",
        "void main(){",
        "float y=vUv.y; float x=vUv.x*2.0-1.0; float t=uTime;",
        "float flow=noise(vec2(x*4.6,y*7.5-t*3.3));",
        "float fine=noise(vec2(x*11.0+flow*2.0,y*18.0-t*5.4));",
        "float detail=noise(vec2(x*24.0,y*36.0-t*7.5));",
        "float sway=0.13*sin(y*8.0-t*3.4)+0.11*sin(y*18.0-t*4.7);",
        "float width=(0.87*pow(max(0.0,1.0-y),0.43)+0.05)*(0.76+0.42*flow);",
        "float edge=abs(x-sway)+0.27*(fine-0.45)+0.09*(detail-0.5);",
        "float envelope=1.0-smoothstep(width*0.60,width,edge);",
        "float tongueX=(x-sway)*9.0+flow*3.0;",
        "float tongueHeight=0.62+0.37*noise(vec2(tongueX,t*1.65));",
        "float tip=1.0-smoothstep(tongueHeight,min(1.02,tongueHeight+0.13),y);",
        "float streak=0.53+0.47*smoothstep(0.20,0.76,flow*0.65+fine*0.35);",
        "float base=smoothstep(0.0,0.045,y);",
        "float flame=envelope*tip*base*streak;",
        "float glow=(1.0-smoothstep(width*0.55,width*1.24,edge))*tip*base*0.19;",
        "float a=clamp((flame+glow)*uNight,0.0,1.0);",
        "float heat=clamp((1.0-edge/max(width,0.001))*0.82+flow*0.44+fine*0.11-y*0.34,0.0,1.0);",
        "vec3 col=mix(vec3(1.0,0.055,0.004),vec3(1.0,0.45,0.018),smoothstep(0.02,0.45,heat));",
        "col=mix(col,vec3(1.0,0.91,0.25),smoothstep(0.35,0.79,heat));",
        "col=mix(col,vec3(1.0,1.0,0.84),smoothstep(0.72,0.98,heat));",
        "if(a<0.012)discard; gl_FragColor=vec4(col,a);",
        "}"
      ].join("\n"),
      transparent: true, depthWrite: false, side: THREE.DoubleSide, toneMapped: false
    });
    const flameGeo = new THREE.PlaneGeometry(19, 35);
    for (let i = 0; i < 3; i++) {
      const flame = new THREE.Mesh(flameGeo, flameMaterial);
      flame.rotation.y = i * Math.PI / 3;
      flame.castShadow = false;
      flame.receiveShadow = false;
      firePillar.add(flame);
    }
    world.firePillar = firePillar;
    world.firePillarMaterial = flameMaterial;
    const light = new THREE.PointLight(0xffa040, 0, 90, 2);
    light.position.set(-25, 16, 0);
    g.add(light);
    world.lights.cloud = light;
    world.cloud = g;
    register('cloud', g);
  }

  return world;
};
