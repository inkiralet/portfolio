// Written by make_kara.py from art/kara-scene.js: edit the template, not the copies.
// altar, awake, as the game draws it: its trace mask lights up in a band running upwards (model.frag's
// trace: length 3.0 blocks, speed 1.0); a turning core turns in place (EnergyLook.CORE_SPIN_AWAKE,
// BeaconsClient's core bob); energy beams ripple (EnergyBeam, BeaconsClient.beamPoints); a torii's opening shows the owner's portal.
(window.SCENES = window.SCENES || {})['art/altar/scene'] = {
  tracePainted: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAB4CAYAAAC0CXGGAAAEKElEQVR4nO2aMUscQRTH5+SqNDYpQgrt5CoJgYtNCJJGkKhNvoFwpEslKRIsQlLIVelE8BukUYPkmiCSJhGSQwiInRYSxCZNmhQX/uv9j+fczOzsuLcivB8se+zOm31v3nszb0aNqZjGxGQPV1n9jZkKab/YyBRferCcJNuYmOy9WnzbuzEDPu7tmPE70+bu/XulydZMhcjQOTo9KfRtn2ylHgDL869Lla37rEWcbnU3Bxb7nslOV9ZbwVGFPEIhhSWPrNcDe8cHmcVUEPFH5O+Ls99mc/d9duUB45/PLqTob3yyNV/Gw9o/fw+HPEDjvh3tZM9oENrGxDVliuaAT9bpAYzm7FTT9WoQQhIoHzM1XncaNQ7ZWzML+TzgTWL+RnggXM5Pf2XPfn7+lz2faz3IQujDmy3z8t1SlFLoi3G8st4KNR1iprHQc8nWfR9iCD19tmjmWpfZ/+TxfHaXM8+XT9sDGWNOgkog1C7Oms4wzAODODvV7Nmydd+H9o55Pxg8x2gf/vju/AATPo8U5QG87ZJ1GuBTjKEiPUADYzxwnRAav4ZsabAgS6lG2x5ZbxJjlLFIoXjCCosk4nQJV9orMdquba8GkxhtAPo4Ol0tZIBP1htCWAuyBap7GUKXSd10dsK2o4r/kKzTAI6qrD0Q69IDbIeRwTOZ7D5SFrA8WafLGWcyXBhCRIYQ66C8dcCO36V+/3JQ+JwDhv4Rwr5FsNKVGIPA9QUKLwtP296VI47ckrIy1yrdD0ABKMhd1Wa/irUVg2FoI9uiDd6n7OYUJUDlSYx77ObHJYuiTj6vNImhuG+jFFmNDj2v1ABOjTGrtg0PtOgJbyNcbMTFA886G11nB+zYvrtgMTayo8W17dWaXCQwUvwYdmC4s6S1Fc0r5OSeIrWk6Gx0w0eL9kvEnO3u6YePhhSOGX2AvrCDSynqZhoLPZdsrcxN900cLV4hdiR9Gw7mUEgJHg6kcO6QHSqnoYCsN2QV6opdhhI3NCEDWLzBkKIeaPfPhQoTmrakspyleHcBxfE+VZlOniwa2I1CBgTn5JKn0UaMrGuuDylpG4orNEKI4VQPnHtkr0yjOPOxG4SWfk6pXOpxcfPtg0czKcz11yKvAdi64ZIFU+wGInbmwkKWSieQX1eUkMqE3F00FEaRA/UYYbkflchTCxjD8PGVFftfd7PDYYRq0dO1/RhZjDwUSZ5zc5Ieo8cTtpS+2w69btXfB1yMhcpp+RvwN8sGtuG7mGKOV1Fm+tN07n5AKmorLF3IGcGWGdV+oOGRG9qRSQVQA0Ex1jmc96E85mS0lUeKMR5IZdwjW2kOSANjN0BlyJYGwyClXAc3/s8eDIWYk+yyZRVFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRFURRzK/kPalMQtH9Tjy4AAAAASUVORK5CYII=',  // inline: images loaded from file:// pages are blocked for WebGL
  traceOriginal: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAB4CAYAAAC0CXGGAAAFZ0lEQVR4nO2awWscVRzHfyOJYrph2RhtQpZK2rSYzaELBiIKKhFiqEGwggeD9CIUeujBQ0D/AA85eBAJFKSg0ouHCLLIttBqPZQWImwOTcGsRsuWbLFmXbpJ20QY+b7d33Rm9s3s7MtmJPD7wPDezLzf7O+93+/93u+9hChmMtkpG1envvcExcj4JwWl+M7ER0aymeyUffR03tP5LoqRO8VlomOzNPTMQMdkuyhGUr9eUOVWo+yEbKwuBHpOzHdUtkvXEL4GP+2+8Zm6XylcsvBsoGeRylsnPc/cH136NGuFKYBvwhVSBsrvBMgGWqBWuat6zAo+2PnSeeeuV/8u09YPc+pqBQZkaOS4gfoUKKu1AJSuFJc9Sj3d/SFZfTkaoEVaq254Plw5Nuv4aBjKakRGIXQlQFZrASieSB3UfohdyA2UjxIadxtGSSMb6rOdxr2AYUTJUN4tGziJuX743jzlSlmr/L6tntU2ttTzkfwBNYnPvHqRFn5+M5JScDXHjwuX2lJ+8L2v7B6NrLYDUDrVWC8mTh6n3Of1+uRKXdHzj847bW9cW3ZkVihcKbhaNXXQiW7tsP7tKStxOm/7ZbVz4Pf+OaqUiX75d47yi3UFwfcD33mU98tEwUR5AGvrZFuuxEqxUr3+dvkdoqe8FkBHqT+aBXbjQpVdyHYMTshMstHxAFmtC6ERBJD5cfgaHruthN+Y2XY+wu24bSslsOiZhtFqgGzgSoy1AKsxL2bDyT5CKgG49LfdK/8Pkw1ciQFWYwarL1bjwb6cs5ihnRoZjEqEDpiMfCtZbQd41BMaofXSjKdd8sS8KpFkrVP0UXQnjDuuxJGVhUURdjFISBKDLBDrSozFiFMUKNTTsLTKMhvpCCvqHvHVc9OWWxb3/8t+AApAwWRjV7XVyGL9iqFjaONuizZ4z/eCsB8ZHrtt84JoKks+Yp3EWEewIJqwdvOQpZONtQOD6VzTnjoqSGFQ6qzggHwGF2KuenDosio/GC/YxelNVb9AP3k+gHcs6y51cDK2Z0eLq+emLfciMdx7VP1o74GE2oHh2ZHREY/ieMeyUX4QO7gXu8zOhr44a9v8u9oO+EcPPuc3d//z9ZOZb5YenwFNvlxrOfoAewbs4LBRapeZdMHWyVqd3HS3Yjffz0SRZfP4zRSFj9/6yz7zWrHJxH4l+HDAhLJGtikbhRLJRNK5x6xfu7+q6pPpCXqhu76xuL9Z87hStValhasjVlgHeCuKjrRrgeujJbOOh4UtdJbrHKW41AHF8d5UmaJG1mMB/vF7f1bopVtpNUIPx34kuqn/4CtXS7TQqHOU4jIIPhhol0x2ytbJNrkQFPDH+iBUSL1Vr7MMnnHn/VzJXFQHY2qAKN1WB4JkPWEUL/0mCjojdYdUMEuvW7i+fu5hqCJqFA0Z0VjX0wGMHC4ows+e7X08ocPgycuTOwgcjplS1MyvLr8SiCpctvogLMZw+zA5Ppo0mQOTAbLaTT2nBwxyo9HSu8790HZRlb8t1UteBxBKYYGgTuzFHGgKi1AEFxkSFnYRSTDHTJO565rwu6/+PqDD40KcjOFMBsfZSNJwoIXNBIdKTHCMxD9/VGn6wZhqc+Vawjn2CMtKkcwxrQ6Cdckc1/H3isA5wGcwqLPycKnS3Tt0ZLNfxX1EKhUR8s2yGISgTniO4Bsn3lFhWb/lmnZk7pQYORB8GspjYnLch/KIyYhW7j/4RUmnTTkcIBvrHOBtob2xTXA76oBsrHtinKu6z1bb4XLuSUsnG/u/GmCH53a7uGQFQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAEQRAE2pf8B722HzWp3ZMzAAAAAElFTkSuQmCC',
  extras: {"spin": true, "bob": 0, "beams": [], "portal": null},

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
    const BAND_LENGTH = 3.0;  // blocks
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
