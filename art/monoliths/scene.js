// Written by make_kara.py from art/kara-scene.js: edit the template, not the copies.
// monoliths, awake, as the game draws it: its trace mask lights up in a band running upwards (model.frag's
// trace: length 5.0 blocks, speed 0.6); a turning core turns in place (EnergyLook.CORE_SPIN_AWAKE,
// BeaconsClient's core bob); energy beams ripple (EnergyBeam, BeaconsClient.beamPoints); a torii's opening shows the owner's portal.
(window.SCENES = window.SCENES || {})['art/monoliths/scene'] = {
  tracePainted: 'data:image/png;base64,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',  // inline: images loaded from file:// pages are blocked for WebGL
  traceOriginal: 'data:image/png;base64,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',
  extras: {"spin": false, "bob": 0, "beams": [{"from": [0.0, 40.0, -37.39999999999999], "to": [32.389350101538, 40.0, -18.700000000000003], "width": 0.1, "colour": "#FF6622", "painted": "#a06e50", "swing": 0.08, "waves": 0.7, "flow": 3.0}, {"from": [32.389350101538, 40.0, -18.700000000000003], "to": [32.38935010153801, 40.0, 18.69999999999999], "width": 0.1, "colour": "#9B4DFF", "painted": "#774e82", "swing": 0.08, "waves": 0.7, "flow": 3.0}, {"from": [32.38935010153801, 40.0, 18.69999999999999], "to": [4.440892098500626e-15, 40.0, 37.39999999999999], "width": 0.1, "colour": "#66FF99", "painted": "#b99ad0", "swing": 0.08, "waves": 0.7, "flow": 3.0}, {"from": [4.440892098500626e-15, 40.0, 37.39999999999999], "to": [-32.38935010153799, 40.0, 18.700000000000017], "width": 0.1, "colour": "#BBCCFF", "painted": "#b99ad0", "swing": 0.08, "waves": 0.7, "flow": 3.0}, {"from": [-32.38935010153799, 40.0, 18.700000000000017], "to": [-32.389350101538, 40.0, -18.700000000000003], "width": 0.1, "colour": "#FFDD55", "painted": "#d9b8a0", "swing": 0.08, "waves": 0.7, "flow": 3.0}, {"from": [-32.389350101538, 40.0, -18.700000000000003], "to": [0.0, 40.0, -37.39999999999999], "width": 0.1, "colour": "#44AAFF", "painted": "#8b689a", "swing": 0.08, "waves": 0.7, "flow": 3.0}], "portal": null},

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
    const BAND_LENGTH = 5.0;  // blocks
    const BAND_SPEED = 0.6;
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

  // The torii's portal: the owner's shader (a starry tunnel at the game's pixels), its layers shifting with the eye.
  addPortal(THREE, scene, portal, updates, repaints) {
    const width = portal.to[0] - portal.from[0];
    const height = portal.to[1] - portal.from[1];
    const material = new THREE.ShaderMaterial({
      uniforms: {t: {value: 0}, m: {value: 1}, cam: {value: new THREE.Vector2()}, res: {value: new THREE.Vector2(...portal.pixels)}, painted: {value: true}},
      side: THREE.DoubleSide,
      vertexShader: `
        varying vec2 vPortal;
        void main() {
          vPortal = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }`,
      fragmentShader: `precision highp float;varying vec2 vPortal;uniform bool painted;uniform float t;uniform int m;uniform vec2 cam;uniform vec2 res;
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
void main(){vec2 px=floor(vPortal*res)+.5;vec2 p=(px/res*2.-1.)*vec2(.75,1.);float spx=res.x/72.*14.;
vec3 col=vec3(0.);float acc=0.;const int L=12;
for(int i=0;i<L;i++){float fi=float(i);float z=1.+fi*.5;float k=fi/float(L-1);
vec2 o=p+cam*(1.-1./z)*.35;float rr=length(o*vec2(1./.75,1.));
float inner=mix(.82,.05,pow(k,.8));float mask=step(inner+.08,rr+.1*n(o*6.+fi));
mat2 R=rot(t*.035*(1.+fi*.25)+fi);vec2 q=R*(p*z+cam*(z-1.)*.35);
if(i>=3){vec3 s=star(q,fi,k,spx);float w=dot(s,vec3(.33));if(w>0.){col+=s/sqrt(z)*(1.-acc);acc+=min(w,1.)*(1.-acc)*.6;}}
float v=n(q*3.+vec2(fi*3.,0.))+.3*n(q*7.-fi+t*.1);
float a=step(.64,v)*.55*mask;
float band=.5+.5*cos((fi-1.)*2.0944);vec3 c=pal(k);c=mix(c,vec3(.75,.05,.12),band*band*.25*(1.-k));
c*=.9/sqrt(z);c+=pal(fract(k+.3))*.15*step(.85,v);
col+=c*a*(1.-acc);acc+=a*(1.-acc);if(acc>.98)break;}
float r=length(p);col+=(vec3(.02,.01,.07)+vec3(.05,.02,.12)*(1.-r))*(1.-acc);
col=floor(col*6.+.5)/6.;if(painted){float l=dot(col,vec3(.299,.587,.114));vec3 r[5];r[0]=vec3(40.,30.,31.);r[1]=vec3(55.,40.,77.);r[2]=vec3(119.,78.,130.);r[3]=vec3(139.,104.,154.);r[4]=vec3(185.,154.,208.);int i=int(clamp(l*5.,0.,4.));for(int k=0;k<5;k++){if(k==i)col=r[k]/255.;}}gl_FragColor=vec4(col,1.);}`,
    });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material);
    sheet.position.set(portal.from[0] + width / 2, portal.from[1] + height / 2, 0);
    sheet.userData.extra = true;
    const eye = new THREE.Vector3();
    sheet.onBeforeRender = (renderer, scene, camera) => {  // where the eye stands against the opening drives the parallax
      eye.copy(camera.position);
      sheet.worldToLocal(eye);
      const depth = Math.max(Math.abs(eye.z), 1);
      material.uniforms.cam.value.set(THREE.MathUtils.clamp(-eye.x / depth, -1, 1), THREE.MathUtils.clamp(-eye.y / depth, -1, 1));  // the eye's opposite: the far layers slide against it, as through a window
    };
    scene.add(sheet);
    updates.push(time => { material.uniforms.t.value = time; });
    repaints.push(original => { material.uniforms.painted.value = !original; });
  },
};
