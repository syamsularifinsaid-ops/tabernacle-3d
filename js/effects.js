/* Animation and atmosphere: smoke, flames, cloud, water, day/night. */
window.TAB = window.TAB || {};

TAB.effects = {
  create(world, scene, renderer, T) {
    const particleTex = T.softParticle();

    /* ---------- simple GPU-point smoke ---------- */
    function Smoke(origin, o) {
      this.origin = origin;
      this.count = o.count;
      this.o = o;
      const pos = new Float32Array(this.count * 3);
      const size = new Float32Array(this.count);
      const alpha = new Float32Array(this.count);
      this.age = new Float32Array(this.count);
      this.life = new Float32Array(this.count);
      this.vel = new Float32Array(this.count * 3);
      for (let i = 0; i < this.count; i++) {
        this.respawn(i, pos);
        this.age[i] = Math.random() * this.life[i];   // stagger
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      g.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
      g.setAttribute('aAlpha', new THREE.BufferAttribute(alpha, 1));
      const m = new THREE.ShaderMaterial({
        uniforms: { map: { value: particleTex }, color: { value: new THREE.Color(o.color) } },
        vertexShader: `attribute float aSize; attribute float aAlpha; varying float vA;
          void main(){ vA = aAlpha; vec4 mv = modelViewMatrix * vec4(position,1.0);
          gl_PointSize = aSize * (420.0 / -mv.z); gl_Position = projectionMatrix * mv; }`,
        fragmentShader: `uniform sampler2D map; uniform vec3 color; varying float vA;
          void main(){ vec4 t = texture2D(map, gl_PointCoord); gl_FragColor = vec4(color, t.a * vA); }`,
        transparent: true, depthWrite: false, fog: false
      });
      this.points = new THREE.Points(g, m);
      this.points.frustumCulled = false;
      scene.add(this.points);
    }
    Smoke.prototype.respawn = function (i, posArr) {
      const o = this.o;
      const p = posArr || this.points.geometry.attributes.position.array;
      p[i * 3] = this.origin.x + (Math.random() - 0.5) * o.spread;
      p[i * 3 + 1] = this.origin.y;
      p[i * 3 + 2] = this.origin.z + (Math.random() - 0.5) * o.spread;
      this.vel[i * 3] = (Math.random() - 0.5) * o.drift + o.wind;
      this.vel[i * 3 + 1] = o.rise * (0.7 + Math.random() * 0.6);
      this.vel[i * 3 + 2] = (Math.random() - 0.5) * o.drift;
      this.age[i] = 0;
      this.life[i] = o.life * (0.6 + Math.random() * 0.8);
    };
    Smoke.prototype.update = function (dt) {
      const p = this.points.geometry.attributes.position.array;
      const s = this.points.geometry.attributes.aSize.array;
      const a = this.points.geometry.attributes.aAlpha.array;
      for (let i = 0; i < this.count; i++) {
        this.age[i] += dt;
        if (this.age[i] > this.life[i]) this.respawn(i);
        const k = this.age[i] / this.life[i];
        p[i * 3] += this.vel[i * 3] * dt;
        p[i * 3 + 1] += this.vel[i * 3 + 1] * dt;
        p[i * 3 + 2] += this.vel[i * 3 + 2] * dt;
        s[i] = this.o.size * (0.4 + k * 1.4);
        a[i] = Math.sin(Math.PI * k) * this.o.alpha * (1 - k * 0.4);
      }
      this.points.geometry.attributes.position.needsUpdate = true;
      this.points.geometry.attributes.aSize.needsUpdate = true;
      this.points.geometry.attributes.aAlpha.needsUpdate = true;
    };

    const altarSmoke = new Smoke(world.altarTop, { count: 90, life: 7, rise: 1.6, spread: 2.2, drift: 0.5, wind: 0.35, size: 3.2, alpha: 0.28, color: 0x9a9088 });
    const incenseSmoke = new Smoke(world.incenseTop, { count: 40, life: 5, rise: 0.6, spread: 0.3, drift: 0.12, wind: 0.02, size: 0.9, alpha: 0.22, color: 0xd8d0e8 });
    const dust = new Smoke(new THREE.Vector3(0, 0.3, 0), { count: 60, life: 12, rise: 0.15, spread: 160, drift: 1.2, wind: 0.8, size: 2.5, alpha: 0.05, color: 0xe8d8b0 });

    /* ---------- day / night ---------- */
    const day = {
      sun: new THREE.Color(0xfff1dc), skyTop: new THREE.Color(0x4a8fd6), skyBot: new THREE.Color(0xf3dcb6),
      fog: new THREE.Color(0xe8d3ad), cloud: new THREE.Color(0xffffff), cloudEm: new THREE.Color(0x334455)
    };
    const night = {
      sun: new THREE.Color(0x8fa8ff), skyTop: new THREE.Color(0x050916), skyBot: new THREE.Color(0x1a2140),
      fog: new THREE.Color(0x141a2c), cloud: new THREE.Color(0xffa050), cloudEm: new THREE.Color(0xff5a00)
    };
    let n = 0, nTarget = 0;
    const tmp = new THREE.Color();
    const lerp = (a, b, t) => a + (b - a) * t;

    function applyNight() {
      const L = world.lights;
      L.sun.intensity = lerp(2.0, 0.12, n);
      L.sun.color.copy(tmp.copy(day.sun).lerp(night.sun, n));
      L.hemi.intensity = lerp(0.55, 0.08, n);
      L.ambient.intensity = lerp(0.15, 0.22, n);
      world.sky.material.uniforms.topColor.value.copy(tmp.copy(day.skyTop).lerp(night.skyTop, n));
      world.sky.material.uniforms.bottomColor.value.copy(tmp.copy(day.skyBot).lerp(night.skyBot, n));
      if (scene.fog) scene.fog.color.copy(tmp.copy(day.fog).lerp(night.fog, n));
      world.stars.material.opacity = n * 0.95;
      const cm = world.materials.cloud;
      cm.color.copy(day.cloud);
      cm.emissive.copy(day.cloudEm);
      cm.emissiveIntensity = 0.25;
      cm.opacity = 0.85 * (1 - n);
      for (const sphere of world.cloudSpheres) sphere.visible = n < 0.995;
      world.firePillar.visible = n > 0.005;
      world.firePillarMaterial.uniforms.uNight.value = n;
      renderer.toneMappingExposure = lerp(1.05, 0.9, n);
    }

    /* ---------- per-frame update ---------- */
    let elapsed = 0;
    function update(dt) {
      elapsed += dt;
      const t = elapsed;
      world.firePillarMaterial.uniforms.uTime.value = t;

      // ease toward day/night target
      if (Math.abs(n - nTarget) > 0.0005) {
        n += (nTarget - n) * Math.min(1, dt * 1.4);
        if (Math.abs(n - nTarget) < 0.0005) n = nTarget;
        applyNight();
      }

      // flames
      for (let i = 0; i < world.flames.length; i++) {
        const f = world.flames[i];
        if (f.userData.baseY === undefined) f.userData.baseY = f.position.y;
        const k = t * 9 + f.userData.phase;
        const fl = 0.86 + 0.12 * Math.sin(k) + 0.08 * Math.sin(k * 2.31 + 1.3);
        f.scale.x = f.userData.base.x * (0.88 + 0.12 * Math.sin(k * 1.71 + 0.5));
        f.scale.y = f.userData.base.y * fl;
        f.position.y = f.userData.baseY + (fl - 0.9) * 0.3 * f.userData.base.y;
      }
      const L = world.lights;
      L.fire.intensity = 1.6 * (0.85 + 0.2 * Math.sin(t * 7.3) + 0.1 * Math.sin(t * 13.1));
      L.menorah.intensity = (1.3 + n * 0.5) * (0.92 + 0.08 * Math.sin(t * 5.1));
      L.incense.intensity = 0.5 * (0.8 + 0.2 * Math.sin(t * 3.7));
      L.cloud.intensity = n * (11.0 + 2.1 * Math.sin(t * 3.2) + 1.3 * Math.sin(t * 7.7));

      // cloud drift
      for (let i = 0; i < world.cloudSpheres.length; i++) {
        const s = world.cloudSpheres[i], b = s.userData.base, ph = s.userData.phase;
        s.position.set(
          b.x + Math.sin(t * 0.21 + ph * 1.3) * 0.7,
          b.y + Math.sin(t * 0.35 + ph) * 0.5,
          b.z + Math.cos(t * 0.26 + ph) * 0.7
        );
      }

      // water shimmer
      const wm = world.water.material.map;
      wm.offset.x += dt * 0.02; wm.offset.y += dt * 0.013;

      altarSmoke.update(dt);
      incenseSmoke.update(dt);
      dust.update(dt);
    }

    function setNight(on) { nTarget = on ? 1 : 0; }
    function isNight() { return nTarget === 1; }

    applyNight();
    return { update, setNight, isNight };
  }
};
