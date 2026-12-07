// Written by make_kara.py from art/kara-scene.js: edit the template, not the copies.
// torii, awake, as the game draws it: its trace mask lights up in a band running upwards (model.frag's
// trace: length 7.0 blocks, speed 1.0); a turning core turns in place (EnergyLook.CORE_SPIN_AWAKE,
// BeaconsClient's core bob); energy beams ripple (EnergyBeam, BeaconsClient.beamPoints); a torii's opening shows the owner's portal.
(window.SCENES = window.SCENES || {})['art/torii/scene'] = {
  tracePainted: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADACAYAAAD7hGbWAAAEXUlEQVR4nO3cMWwTMRSAYRd1YkEsjGWjJ5CqLqgrY5eSoTtCVOqAGJA6ZCuC7YZKDBUDEhVi75CyMLIiFoSElLIlY7curEGvOTeue0kuOTv3rvd/ErqmtM6d/Ww/3zk1BgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAALET76btBsnJ/YF/L1/I9UxNJdu4byZa6c14u+oPdfm/J/bq1boJdzEayNXjy4PG176cn+5fvGeO9YpQfrQFs9Jz/+33x+vvfn0FPJPUqI2QPs8Hzo/vVHo0WhRogP1J6pk5DULffW5LjndtrRlMPuFU0+u0/+706zQGWNILtBRoqv3ADSMTIicvw407GoZxnw1osEvUSMG7QaAmgwnNAbEnWsFJZoecYCR533NcS/TM3gHTh4VC0NghZQV0nw4oxt9ixX7jZloaGqPwE3OHAbVQZlq42zM1U6ALdydePIKk8N5L8sVVDlCVZFmSvQ1MWVEjeCtJWtH+cJ1NqZxOkzbSkwmJM9hqVnoTtsGGjyc1oZpkn0ojR6E/wmnrArXnTxNArYWF7gYm4BpBr6fz6ZLRYDj3O2olTXttFzzRpFoluRNryQp6fUWh5nguwXdntHW7Fu6/LZEGh5aWiaLjKJ6G8HiBDV+ghSCs1tyLSbPxvUgpaOAtahHaWAck43YTIhxIq54BzL7PCghrAatIcoCLC2vQANLoHxObejNP2QAYVa0QEJM6qWtvGLDULsUWR2xyqb0ePe4r14uVKoQJXN59PjKrY5eeRsV82EtgGCL21Mvi9oLwI6exOL6zz8W2hN41dvi/vuYSG4WfizbhZV6GzLp5il+/y76zK69b6jopGmHg39Kz/p9BF31t5NNeFnEUuv8jeINUNcPDqeOo4fffh/BdzELl8axT9w01ftdodLeO1vYD05Or/nX77XHoi65Qs308x3Yc57lHrrgg1D2RCGlZ07/Ioho006gFqN+eG3m4iUfzs9XGw8k+9XiFl2xRzXPaTN+FriP6F9IDW7puoZXVzKtdWfN6QdFHO+o6aRijVAEcf+mbvcPIk6VeQVErRLSdHXvkypPg5vZvduNyfs+cwOu4bLWo1B3x5v21WN69nMO5Oane9YBs676NJ/qZi1Q0wbhEkGcye2S59EkmJ8v0e5n+ac3TsXUk/NVR+oQaw42WevcPta0PGrFqRy/dTVRv5tegB004wPSk3lqaRy3dp/JD2xAaI/WB8kQ/eu94aQGiI/rENkJdVuGQyk3x+3nsqscuv02fEGiNRutWlEU/EEuePddi5QMutCFSsEWNgwrYUlOoB4yYwNs9WMAm7H8RDRX8xCxV/ShIAcCMslR37mZwDTMJ+JU96yuTyf29aOZiwDgiV37NOmE0j7oZqRgNUjAbQshIOtdJlxTwb0lAAaC6eiNVBXmZDthMG64CK8UQMAAAAAAAAAAAAAAAAAGBulP883YgRVcKo2wAAAABJRU5ErkJggg==',  // inline: images loaded from file:// pages are blocked for WebGL
  traceOriginal: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAADACAYAAAD7hGbWAAAEcklEQVR4nO3cv1ITQRzA8Y0ygtKYGSkcqMhg4ai1TSh8AO14BV/Ajvo6n4ROH8CCNNbIWMCECsYCZlJFxYkT5xducdnchUtul/wu9/00IRE2d7u//e2fu9MYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwJzqrL4fJ/Y2hfS8/y2emIpL02PeWWuqOeanoL+7+PW24P3dMM9jJ7C21hk+XH4193u5/u/7OGN8Vo/xoDWCj53h4OXr/4/Jn0ANpe5URsofZ4NkZdK++Y2DUKNQAGiKlbAqSRpDXrcayqVwPcHOnjSKJUA0nMEtP6CzrOfZ7RX5JIkYqXtKPOxiHcpymtVgk6iVg3LSmZRJReAyILUkbVior9Bgz6rVO3tcS/aLQgbjpJisdaZekuV+4sy0NDTH3A3DTgRv1kpbcqe+iKnSCbtT7EeQPxn5u1RBlSToLsudRuVlQ1hzar2jbEBLF7kxplh5wnA7KoXpA5dcBk9hKs9HkzmimGUjbEaPRH+Ar1wOypomhV8K2J7g9KCTbC5pPNofG9M3nX6umMuuAaaLMnqi8L1qR7TQS5dX+Tej1hlT8VeXrUjgFuRViu3JWvvYboswsKKQPvT9jKQjQuQ7YGXRHG2d1WAeo2Ypop+OAVHyM/Sat1DRAJ50BuT1g3seEGlCRYzuRV8Io2ABWndKPigjr0ANQ6x4Qm7sZp+2CDBCfO6jLRRn/Av1C7IZWxc6g23j7sG/UroTzIqO5Xmz//MXR14l5NXb5WST328uR0gC9i5OGUdIDMrci9n/3xj/sZnzmedfaKPSlscv3ZV2X0DIA5+4FTbsKnXbxFLt8l7+zKhdm5IqYhkaYuBl39upNoZNeP/gy04mcRS4/996gX3ouyExsgJPu+a15urky+8mcRC4/t7dV6a4IydfXJ3B0898On70uPZDtlyzfTS8y0LoXc9zXSt8VUTVbaUW7165v9IKB4ptzQ99uIlH8/eQ8WPmHXq+QsvMePbKzn6wBX0P030kP+NQ9jVrWbkbl2orPSkny+fZKU00jlGqA3lnfNFuTB0m/gqRSit5y0vPKl5Tiz+nd2Y3L/T17DNfH0g8XFLUaA55vrhlz1B37/P3joRmtbtM5vtwDJGxDZz2apOUJn6UyiyCZwWyatdIHkZQofxTVF//fS0Ps5kW+woc0bm0Amy+zbLbWxlLGtLYjl+9PVW3kV6IH3HqAB+W+vB25fJfGh7QnNkDsC+N3eeF911sDCA3Rn9sAWbMKlwxmMp+f9SbX2OVX6Rmx2kiU3upSiytiifOfddixQMtWBOasFjkw4bYUlOoBeQMYN8/e4V7Qx+aD0avdc9E6q1jYBrAVDwVPSQIAFkKjbO5nKhpgEPYr2a/UvEr2/+62cjBhM04qK0SFhSqnLmqxG6oZDTBnNICWlXColS4r5ukwDQWA+uKKWBVkzWyY7YTBOmDOuCIGAAAAAAAAAAAAAAAAADAL5R/2v4NUlij0YAAAAABJRU5ErkJggg==',
  extras: {"spin": false, "bob": 0, "beams": [], "portal": {"from": [-24.0, 0.0], "to": [24.0, 64.0], "pixels": [144, 192]}},

  build(THREE, scene) {
    const UNITS_PER_BLOCK = 16;
    const updates = [];
    const repaints = [];
    this.addTrace(THREE, scene, updates, repaints);
    if (this.extras.spin) this.addSpin(scene, updates);
    for (const beam of this.extras.beams) this.addBeam(THREE, scene, beam, UNITS_PER_BLOCK, updates, repaints);
    if (this.extras.portal) this.addPortal(THREE, scene, this.extras.portal, updates, repaints);
    return {
      update: time => updates.forEach(update => update(time)),
      setOriginal: original => repaints.forEach(repaint => repaint(original)),
    };
  },

  pixel(THREE, url) {
    const texture = new THREE.TextureLoader().load(url);
    texture.magFilter = texture.minFilter = THREE.NearestFilter;
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  },

  addTrace(THREE, scene, updates, repaints) {
    const BAND_LENGTH = 7.0;  // blocks
    const BAND_SPEED = 1.0;
    const INTENSITY = 1.0;
    const traces = {painted: this.pixel(THREE, this.tracePainted), original: this.pixel(THREE, this.traceOriginal)};
    const material = new THREE.ShaderMaterial({
      uniforms: {trace: {value: traces.painted}, time: {value: 0}},
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -1,
      vertexShader: `
        varying vec2 vUv;
        varying float vHeight;
        void main() {
          vUv = uv;
          vec4 world = modelMatrix * vec4(position, 1.0);
          vHeight = (floor(world.y) + 0.5) / 16.0;  // snapped to texture pixels, as fxSnap
          gl_Position = projectionMatrix * viewMatrix * world;
        }`,
      fragmentShader: `
        uniform sampler2D trace;
        uniform float time;
        varying vec2 vUv;
        varying float vHeight;
        void main() {
          vec4 colour = texture2D(trace, vUv);
          float phase = vHeight / ${BAND_LENGTH.toFixed(3)} - time * ${BAND_SPEED.toFixed(3)};
          float band = pow(0.5 + 0.5 * cos(6.2831853 * phase), 4.0);
          float light = colour.a * band * ${INTENSITY.toFixed(3)};
          if (light < 0.01) discard;
          gl_FragColor = vec4(colour.rgb, min(light, 1.0));
          #include <colorspace_fragment>
        }`,
    });
    const meshes = [];
    scene.traverse(object => { if (object.isMesh && object.geometry.attributes.uv && !object.userData.extra) meshes.push(object); });
    for (const mesh of meshes) {
      const overlay = new THREE.Mesh(mesh.geometry, material);
      overlay.userData.extra = true;
      mesh.add(overlay);
    }
    updates.push(time => { material.uniforms.time.value = time; });
    repaints.push(original => { material.uniforms.trace.value = original ? traces.original : traces.painted; });
  },

  addSpin(scene, updates) {
    const SPIN_AWAKE = 0.9;  // radians a second
    const BOB_SPEED = 1.3;
    const core = scene.getObjectByName('spin');
    if (!core) return;
    const restY = core.position.y;
    const bob = this.extras.bob * 16;
    updates.push(time => {
      core.rotation.y = time * SPIN_AWAKE;
      core.position.y = restY + Math.sin(time * BOB_SPEED) * bob;
    });
  },

  // A soft band rippling along its length (two crossed ribbons, bright in the middle fading to its edges).
  addBeam(THREE, scene, beam, unitsPerBlock, updates, repaints) {
    const from = new THREE.Vector3(...beam.from);
    const to = new THREE.Vector3(...beam.to);
    const along = to.clone().sub(from);
    const length = along.length() / unitsPerBlock;  // blocks
    const pieces = Math.max(16, Math.round(length * 4));
    const direction = along.clone().normalize();
    const side = new THREE.Vector3(0, 1, 0).cross(direction);
    if (side.lengthSq() < 1e-6) side.set(1, 0, 0);
    side.normalize();
    const up = direction.clone().cross(side).normalize();
    const half = beam.width * unitsPerBlock / 2;
    const ribbons = [side, up];
    const positions = new Float32Array(ribbons.length * (pieces + 1) * 2 * 3);
    const across = [];
    const indices = [];
    for (let r = 0; r < ribbons.length; r++) {
      const base = r * (pieces + 1) * 2;
      for (let i = 0; i <= pieces; i++) {
        across.push(-1, 1);
        if (i < pieces) {
          const a = base + i * 2;
          indices.push(a, a + 2, a + 1, a + 1, a + 2, a + 3);
        }
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('across', new THREE.Float32BufferAttribute(across, 1));
    geometry.setIndex(indices);
    const colours = {painted: new THREE.Color(beam.painted), original: new THREE.Color(beam.colour)};
    const material = new THREE.ShaderMaterial({
      uniforms: {colour: {value: colours.painted}},
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `
        attribute float across;
        varying float vAcross;
        void main() {
          vAcross = across;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `
        uniform vec3 colour;
        varying float vAcross;
        void main() {
          float soft = 1.0 - vAcross * vAcross;
          gl_FragColor = vec4(colour * soft * 0.9, 1.0);
          #include <colorspace_fragment>
        }`,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.userData.extra = true;
    scene.add(mesh);
    const point = new THREE.Vector3();
    updates.push(time => {
      let k = 0;
      for (const ribbon of ribbons) {
        for (let i = 0; i <= pieces; i++) {
          const f = i / pieces;
          const phase = f * length * beam.waves * Math.PI * 2 - time * beam.flow;
          const ends = beam.waves < 0.5 ? Math.min(1, f * length / 3) : Math.sin(f * Math.PI);  // a sky beam settles at its foot; a link at both ends
          point.copy(from).addScaledVector(along, f)
            .addScaledVector(side, Math.sin(phase) * beam.swing * unitsPerBlock * ends)
            .addScaledVector(up, Math.cos(phase * 0.8) * beam.swing * unitsPerBlock * ends);
          for (const sign of [-1, 1]) {
            positions[k++] = point.x + ribbon.x * half * sign;
            positions[k++] = point.y + ribbon.y * half * sign;
            positions[k++] = point.z + ribbon.z * half * sign;
          }
        }
      }
      geometry.attributes.position.needsUpdate = true;
    });
    repaints.push(original => { material.uniforms.colour.value = original ? colours.original : colours.painted; });
  },

  // The torii's portal: the owner's prototype (Downloads/torii_portal_pixel_art.html, P3) built in real depth. Its twelve
  // layers are planes behind the opening, as far back as the prototype's perspective puts them, seen by the viewer's own
  // camera through a stencil cut to the opening (as the game's ToriiView draws the far side), always on the side away from the eye.
  addPortal(THREE, scene, portal, updates, repaints) {
    const LAYERS = 12;
    const DEPTH = 0.22;  // how far back each step of the prototype's depth sits (its units: half the opening's height): shallow, so the far layers still show at 45 degrees (the owner's call)
    const width = portal.to[0] - portal.from[0];
    const height = portal.to[1] - portal.from[1];
    const unit = height / 2;  // the prototype's unit in model units
    const centre = new THREE.Vector3(portal.from[0] + width / 2, portal.from[1] + height / 2, 0);

    const opening = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({
      side: THREE.DoubleSide, colorWrite: false, depthWrite: false,
      stencilWrite: true, stencilRef: 1, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp,
    }));
    opening.position.copy(centre);
    opening.renderOrder = 10;  // after the gate, whose stones in front of it keep their place
    opening.userData.extra = true;
    scene.add(opening);

    const far = new THREE.Group();  // the far side: its layers, flipped to the side away from the eye
    far.position.copy(centre);
    scene.add(far);
    const uniforms = {t: {value: 0}, m: {value: 1}, painted: {value: true}, res: {value: new THREE.Vector2(...portal.pixels)}};
    const common = {
      transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
      blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      stencilWrite: true, stencilRef: 1, stencilFunc: THREE.EqualStencilFunc,
      vertexShader: `
        varying vec2 vX;
        void main() {
          vX = position.xy / ${unit.toFixed(3)};
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
    };
    const header = `uniform float t;uniform int m;uniform bool painted;uniform vec2 res;uniform float fi;uniform float k;uniform float z;varying vec2 vX;
      float h(vec2 c){return fract(sin(dot(c,vec2(12.9898,78.233)))*43758.5453);}
float n(vec2 x){vec2 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
vec3 hue(float x){return clamp(abs(fract(x+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
vec3 pal(float k){vec3 a=vec3(1.,.12,.15),b=vec3(1.,.15,.7),c=vec3(.55,.15,1.),d=vec3(.12,.3,1.);
return k<.33?mix(a,b,k/.33):k<.66?mix(b,c,(k-.33)/.33):mix(c,d,(k-.66)/.34);}
vec3 star(vec2 q,float fi,float k,float px){vec2 s=q*2.2;vec2 cl=floor(s);float pick=h(cl+fi*13.);if(pick<.925)return vec3(0.);
float tw=pow(.5+.5*sin(t*(2.5+pick*3.)+pick*60.),3.);vec2 g=floor((fract(s)-.5)*px+.5);float ax=abs(g.x),ay=abs(g.y);
float len=1.+floor(tw*px*.3);float sp=0.;
if(ax==0.&&ay<=len)sp=1.-ay/(len+1.);if(ay==0.&&ax<=len)sp=max(sp,1.-ax/(len+1.));
if(m>=1&&ax==ay&&ax<=floor(len*.5))sp=max(sp,.7-ax/(len+1.));
float core=ax+ay==0.?1.:0.;vec3 tint=normalize(mix(hue(h(cl*1.7)),pal(clamp(k+.15,0.,1.)),.4)+.05)*1.2;
return vec3(1.)*core*1.6+tint*sp*1.8*(.4+.6*tw);}

      vec3 filtered(vec3 c) {  // the site's filter: the whole cool ramp by brightness, its lights lifted so the depth reads
        if (!painted) return c;
        float l = pow(clamp(dot(c, vec3(.299, .587, .114)) * 1.6, 0., 1.), .7);
        vec3 r[6]; r[0] = vec3(40., 30., 31.); r[1] = vec3(55., 40., 77.); r[2] = vec3(119., 78., 130.); r[3] = vec3(139., 104., 154.); r[4] = vec3(185., 154., 208.); r[5] = vec3(234., 226., 213.);
        int i = int(clamp(l * 6., 0., 5.));
        vec3 out_ = r[0];
        for (int j = 0; j < 6; j++) { if (j == i) out_ = r[j]; }
        return out_ / 255.;
      }
      vec2 pixelX() { float density = res.y / 2.; return (floor(vX * density) + .5) / density; }  // the prototype's pixels, on each layer`;
    const layerShader = header + `
      void main() {
        vec2 X = pixelX();
        float spx = res.x / 72. * 14.;
        vec2 o = X;  // where it sits on the opening, seen straight on (the prototype's p: the layers are shallow)
        float rr = length(o * vec2(1. / .75, 1.));
        float inner = mix(.82, .05, pow(k, .8));
        float mask = step(inner + .08, rr + .1 * n(o * 6. + fi));
        mat2 R = rot(t * .035 * (1. + fi * .25) + fi);
        vec2 q = R * (X * z);  // the prototype's own scale for this layer
        vec3 col = vec3(0.);
        float alpha = 0.;
        float v = n(q * 3. + vec2(fi * 3., 0.)) + .3 * n(q * 7. - fi + t * .1);
        float a = step(.64, v) * .55 * mask;
        float band = .5 + .5 * cos((fi - 1.) * 2.0944);
        vec3 c = pal(k);
        c = mix(c, vec3(.75, .05, .12), band * band * .25 * (1. - k));
        c *= .9 / sqrt(z);
        c += pal(fract(k + .3)) * .15 * step(.85, v);
        col = c; alpha = a;
        if (fi >= 3.) {
          vec3 s = star(q, fi, k, spx);
          float w = dot(s, vec3(.33));
          if (w > 0.) { col = mix(col, s / sqrt(z), step(alpha, .01)) ; alpha = max(alpha, min(w, 1.) * .6); }
        }
        if (alpha <= 0.) discard;
        col = filtered(floor(col * 6. + .5) / 6.);
        gl_FragColor = vec4(col * alpha, alpha);
      }`;
    const backShader = header + `
      void main() {
        vec2 X = pixelX();
        float r = length(X);
        vec3 col = vec3(.02, .01, .07) + vec3(.05, .02, .12) * (1. - r);
        gl_FragColor = vec4(filtered(floor(col * 6. + .5) / 6.), 1.);
      }`;
    const materials = [];
    for (let i = LAYERS; i >= 0; i--) {  // the deepest first: each nearer layer lays over it
      const back = i === LAYERS;
      const z = 1 + Math.min(i, LAYERS - 1) * 0.5 + (back ? 0.25 : 0);
      const layerUniforms = {...uniforms, fi: {value: i}, k: {value: Math.min(i, LAYERS - 1) / (LAYERS - 1)}, z: {value: z}};
      const material = new THREE.ShaderMaterial({...common, uniforms: layerUniforms, fragmentShader: back ? backShader : layerShader});
      const size = 3;  // wide enough to fill the opening seen from the side
      const layer = new THREE.Mesh(new THREE.PlaneGeometry(1.5 * size * unit, 2 * size * unit), material);
      layer.position.z = -DEPTH * (z - 1) * unit;
      layer.renderOrder = 20 + (LAYERS - i);
      layer.frustumCulled = false;
      layer.userData.extra = true;
      far.add(layer);
      materials.push(material);
    }
    const eye = new THREE.Vector3();
    opening.onBeforeRender = (renderer, scene, camera) => {
      eye.copy(camera.position);
      opening.worldToLocal(eye);
      far.scale.z = eye.z >= 0 ? 1 : -1;  // the far side lies beyond the opening from wherever it is seen
    };
    updates.push(time => materials.forEach(material => { material.uniforms.t.value = time; }));
    repaints.push(original => materials.forEach(material => { material.uniforms.painted.value = !original; }));
  },
};
