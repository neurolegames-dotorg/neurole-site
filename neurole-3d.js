/* The 3D nervous system used by the Neurole game.
   Model adapted from Z-Anatomy (CC BY-SA 4.0) and BodyParts3D, (c) The Database Center for Life Science. */
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MeshoptDecoder} from 'three/addons/libs/meshopt_decoder.module.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';

const TISSUE = {                      // color, color in the creases, how many surface vessels
  cortex:['#cc9583','#5a2220',1], wm:['#efdccb','#b48f7c',.1], cerebellum:['#bd7c6c','#4d1d1b',.5], brainstem:['#e2c4ab','#8a5647',.3], tract:['#eeddc6','#b9967f',0],
  nuclei:['#b98379','#6c3d3a',.1], vent:['#7fa3b5','#3f6377',0], choroid:['#b5404a','#6b1d27',0], cord:['#e2cba9','#a98a72',.2], cordtract:['#e0c98f','#a98a52',0], cordgrey:['#b98379','#6c3d3a',0],
  cranial:['#dba94f','#8d6325',0], spinal:['#d3a455','#8d6830',0], autonomic:['#c98845','#83531f',0], artery:['#b3202c','#5b0c14',0], vein:['#4b5c93','#262f55',0],
  eye:['#f1ece6','#b9a79c',.3], iris:['#4c7180','#22363f',0], retina:['#1c0c0e','#100607',0], dura:['#d9c3b4','#9a7d6c',.4]
};
const CEREBRUM = ['Frontal lobe','Parietal lobe','Temporal lobe','Occipital lobe','Limbic lobe','Insula and operculum','Sulci between lobes','White matter'];
const DEEP = ['Commissures and tracts','Deep grey matter','Ventricles'], STEM = ['Brainstem'], CB = ['Cerebellum'];
const BRAIN = [...CEREBRUM, ...DEEP, ...STEM, ...CB];
const BODY = ['Spinal cord','Brachial plexus (arm)','Lumbosacral plexus (leg)','Spinal roots and trunk nerves','Autonomic nerves'];
/* on: solid parts, ghost: see-through parts, dir: where the camera sits, fit: what fills the frame ('part' = the answer, wide = how much space around it) */
const VIEWS = {
  lat:{on:BRAIN, dir:[1,.12,.22]}, latx:{on:BRAIN, dir:[1,.3,.1], through:true, side:'left'},
  med:{on:BRAIN, dir:[-1,.12,.18], half:true}, medx:{on:BRAIN, dir:[-1,.12,.02], half:true, through:true},
  inf:{on:[...CEREBRUM,...DEEP], dir:[0,-1,.12]}, sup:{on:BRAIN, dir:[0,1,-.3]}, post:{on:BRAIN, dir:[.75,.45,-1]},
  deep:{on:[], ghost:BRAIN, dir:[.85,.28,.75], fit:[...DEEP,...STEM], wide:1.22}, near:{on:STEM, ghost:BRAIN, dir:[.9,.12,.7], fit:STEM, through:true},
  stem:{on:STEM, ghost:CB, dir:[.35,-.05,1], fit:STEM}, stemx:{on:STEM, ghost:CB, dir:[.5,-.05,1], fit:STEM, through:true}, back:{on:STEM, ghost:DEEP, dir:[.35,.5,-1], fit:STEM, through:true},
  cbt:{on:[...STEM,...CB], dir:[.5,.35,-1], fit:CB}, cbb:{on:[...STEM,...CB], dir:[.3,-.85,.1], fit:CB}, cbx:{on:[...STEM,...CB], dir:[.7,-.35,.7], fit:CB},
  cn:{on:['Brainstem','Eyes'], ghost:[...BRAIN,'Cranial nerves'], dir:[.8,-.12,.85], fit:['Brainstem','Eyes'], wide:1.15, through:true, fat:.006}, cnlong:{on:['Brainstem','Eyes'], ghost:[...BRAIN,'Cranial nerves','Spinal cord'], dir:[.5,.05,1], fit:'part', wide:1.08, through:true, fat:.02},
  art:{on:['Arteries of the brain'], ghost:BRAIN, dir:[0,-1,.45], wide:.86, through:true, fat:.009},
  body:{on:[...BODY,...CEREBRUM,...CB,...STEM], dir:[.2,0,1], fit:'part', wide:1.25, through:true, fat:.02}, arm:{on:['Brachial plexus (arm)','Spinal cord'], dir:[.15,0,1], fit:'part', wide:1.2, side:'left', through:true, fat:.018},
  leg:{on:['Lumbosacral plexus (leg)','Spinal cord'], dir:[.45,0,-1], fit:'part', wide:1.2, side:'left', through:true, fat:.018}, legf:{on:['Lumbosacral plexus (leg)','Spinal cord'], dir:[.3,0,1], fit:'part', wide:1.2, side:'left', through:true, fat:.018}
};
/* The view control steps through these sides */
const ANGLES = {Left:[1,.06,.02], Front:[0,.04,1], Right:[-1,.06,.02], Back:[0,.08,-1], Top:[0,1,-.02], Under:[0,-1,.02]};
/* Cross-sections uses three of those sides, named the way a scan is read */
const PLANES = {Side:'Left', Front:'Front', Top:'Top'};
/* Find it: what else is solid and can be clicked, on top of what the view already shows */
const SOLID = {'Deep brain':[...DEEP,...STEM], 'Cranial nerves':['Cranial nerves'], 'Brain arteries':[], 'Body nerves':[]};
const THIN = new Set(['cranial','spinal','autonomic','artery']);      // hard to hit exactly, so a near miss counts
/* colors of the cut face */
const CUT = {cortex:'vec3(.52,.27,.23)', wm:'vec3(.80,.68,.57)', cerebellum:'vec3(.47,.22,.18)', brainstem:'vec3(.70,.52,.40)', tract:'vec3(.84,.74,.62)', nuclei:'vec3(.44,.20,.18)', vent:'vec3(.13,.24,.31)', choroid:'vec3(.40,.07,.09)'};
const FACE = {pick:'vec3(.05,.19,.95)', right:'vec3(.05,.48,.19)'};
const NOISE = `varying vec3 vP; uniform vec3 uDeep; uniform float uVein;
  float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
  float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float vessel(vec3 p,float w){vec3 q=p+1.1*vec3(n3(p*.7),n3(p*.7+9.),n3(p*.7+23.));return 1.-smoothstep(0.,w,abs(n3(q)-.5));}`;

export async function createBrain(stage, onProgress, onTurn = () => {}, onTap = () => {}){
  const renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = .86;
  stage.prepend(renderer.domElement);
  const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, .02, 200);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .45;
  const key = new THREE.DirectionalLight('#fff1e4', 2.5), rim = new THREE.DirectionalLight('#ffffff', .7), low = new THREE.DirectionalLight('#dfe8ff', .5);
  key.position.set(-1.2,1.8,1.2); rim.position.set(2.2,.8,-1.6); low.position.set(1.5,-1,1); camera.add(key, rim, low); scene.add(camera);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.enableDamping = true; orbit.dampingFactor = .1; orbit.minDistance = .2; orbit.maxDistance = 40; orbit.enablePan = false;
  let dirty = true, fly = null, state = null; orbit.addEventListener('change', () => dirty = true); renderer.domElement.addEventListener('pointerdown', () => fly = null); orbit.addEventListener('start', () => state && !matchMedia('(pointer:none)').matches && (state.held = true)); orbit.addEventListener('change', () => { if(state && state.held && !fly && state.angle){ state.angle = null; onTurn(); } }); orbit.addEventListener('end', () => state && (state.held = false));

  const mats = {}, plane = new THREE.Plane(); renderer.localClippingEnabled = true;
  function material(cls, mode, v3 = {}){
    const flat = mode.endsWith('-cut'); if(flat) mode = mode.slice(0, -4);      // '-cut': the answer is sliced too
    const lit = mode === 'pick' || mode === 'right' || mode === 'miss', thru = lit && !flat && mode !== 'miss' && v3.through, fat = flat ? 0 : lit ? v3.fat || 0 : cls === 'spinal' || cls === 'autonomic' ? .006 : v3.find && THIN.has(cls) ? .004 : 0, pale = mode === '' && cls === 'artery', cut = mode === 'cut' || flat;
    const k = [cls, mode, thru, fat, flat].join(); if(mats[k]) return mats[k];
    const [c, d, v] = TISSUE[cls];
    if(mode === 'ghost') return mats[k] = new THREE.MeshBasicMaterial({color:'#7a5a66', transparent:true, opacity:cls === 'cortex' ? .035 : cls === 'cranial' || cls === 'spinal' ? .3 : .045, depthWrite:false});
    const m = new THREE.MeshPhysicalMaterial({color:mode === 'pick' ? '#2457e6' : mode === 'right' ? '#1f9d57' : mode === 'miss' ? '#c8402f' : pale ? '#d98c88' : c, roughness:.43, clearcoat:v > .3 ? .8 : .35, clearcoatRoughness:.22, side:THREE.DoubleSide, vertexColors:true});
    if(cut) m.clippingPlanes = [plane];
    if(lit){ m.emissive.set(m.color); m.emissiveIntensity = .35; }
    m.onBeforeCompile = s => {
      s.uniforms.uDeep = {value:new THREE.Color(lit ? ({pick:'#0d2a80', right:'#0d5a30', miss:'#6b1a12'})[mode] : d)}; s.uniforms.uVein = {value:lit ? 0 : v};
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>', `#include <begin_vertex>\ntransformed += objectNormal*${fat.toFixed(4)}/length(modelMatrix[0].xyz);\nvP=(modelMatrix*vec4(transformed,1.)).xyz;`)
        .replace('#include <project_vertex>', '#include <project_vertex>' + (thru ? '\ngl_Position.z = gl_Position.z*.08 - .92*gl_Position.w;' : ''));
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + NOISE)
        .replace('#include <color_fragment>', `float ao = vColor.r; diffuseColor.rgb *= .88 + .24*(n3(vP*16.)*.6 + n3(vP*47.)*.4);
          diffuseColor.rgb = mix(uDeep, diffuseColor.rgb, smoothstep(.02,.8,ao));
          if(uVein > .05) diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.42,.035,.05), clamp(vessel(vP*5.5,.022)*.75 + vessel(vP*17.+4.,.035)*.38, 0., .8)*uVein*smoothstep(.15,.6,ao));`)
        .replace('#include <opaque_fragment>', '#include <opaque_fragment>' + (cut ? `\nif(!gl_FrontFacing) gl_FragColor = vec4(${flat ? FACE[mode] : CUT[cls] || CUT.nuclei}*(.93+.1*n3(vP*30.)), 1.);` : ''))
        .replace('#include <aomap_fragment>', `float occ = mix(.28,1.,vColor.r); reflectedLight.indirectDiffuse *= occ; reflectedLight.directDiffuse *= mix(.55,1.,vColor.r); reflectedLight.indirectSpecular *= occ; reflectedLight.directSpecular *= occ;
          #ifdef USE_CLEARCOAT
            clearcoatSpecularIndirect *= occ; clearcoatSpecularDirect *= occ;
          #endif`);
    };
    m.customProgramCacheKey = () => 'n' + thru + fat + (cut ? flat ? mode : cls : '');
    return mats[k] = m;
  }

  /* load, reporting real progress */
  const partsReq = fetch('/nervous-system-parts.json').then(r => r.json());
  const res = await fetch('/nervous-system.glb'); if(!res.ok) throw Error('model ' + res.status);
  const rd = res.body.getReader(), all = []; let n = 0;
  for(;;){ const {done, value} = await rd.read(); if(done) break; all.push(value); n += value.length; onProgress(Math.min(1, n/7188288)); }
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(await new Blob(all).arrayBuffer(), '');
  scene.add(gltf.scene); scene.updateMatrixWorld(true);
  const parts = await partsReq, by = {}; gltf.scene.traverse(o => { if(o.isMesh) by[o.name] = o; });
  for(const p of parts){ p.mesh = by['p'+p.id]; p.box = new THREE.Box3().setFromObject(p.mesh); }

  const isPick = (p, q, v) => q.parts.includes(p.name) && (!v.side || !p.side || p.side === v.side);
  /* Find it must not frame the answer itself, that would give it away */
  const findFit = v => v.fit === 'part' ? v.on.filter(r => !CEREBRUM.includes(r) && r !== 'Cerebellum') : v.fit || (v.ghost || v.on).filter(r => BRAIN.includes(r));
  function frame(now){
    orbit.enableDamping = false; orbit.update(); orbit.enableDamping = true;      // stop any leftover spin first
    const {q, v, half, game} = state, box = new THREE.Box3(), all = game === 'slice' || game === 'rest', find = game === 'find' && !state.right, whole = state.angle && v.fit && v.fit !== 'part' && (state.cut || (v.ghost || []).includes('Frontal lobe')), fit = whole || all ? BRAIN : find ? findFit(v) : v.fit || (v.ghost || v.on).filter(r => BRAIN.includes(r));
    for(const p of parts) if(fit === 'part' ? isPick(p, q, v) : fit.includes(p.region) && !(half && p.side === 'right')) box.union(p.box);
    if(v.fit && fit !== 'part' && !all && !find) for(const p of parts) if(isPick(p, q, v) && q.area !== 'Cranial nerves') box.union(p.box);
    const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3()), d = new THREE.Vector3(...(ANGLES[state.angle] || v.dir)).normalize();
    const right = new THREE.Vector3(0,1,0).cross(d).normalize(), up = d.clone().cross(right), span = a => Math.abs(a.x)*s.x + Math.abs(a.y)*s.y + Math.abs(a.z)*s.z;
    const t = Math.tan(camera.fov*Math.PI/360), r = Math.max(span(up), span(right)/camera.aspect, fit === 'part' ? 1.9 : .5)/2/t*(v.wide || 1.04) + span(d)*.25;
    const to = c.clone().addScaledVector(d, r); dirty = true;
    if(now || matchMedia('(prefers-reduced-motion:reduce)').matches){ camera.position.copy(to); orbit.target.copy(c); fly = null; }
    else fly = {t:0, a:camera.position.clone(), b:to, c:orbit.target.clone(), d:c};
  }
  /* Depth: a flat cut moves in from the side you are looking at, like scrolling through a scan. The highlighted part is never cut. */
  const whole = new THREE.Box3(); for(const p of parts) if(BRAIN.includes(p.region)) whole.union(p.box);
  function slice(t){
    if(t > 0 && !state.axis){
      const d = state.angle ? new THREE.Vector3(...ANGLES[state.angle]) : camera.position.clone().sub(orbit.target), a = [d.x, d.y, d.z].map(Math.abs), k = a.indexOf(Math.max(...a));
      state.axis = new THREE.Vector3().setComponent(k, Math.sign(d.getComponent(k)));
    }
    if(state.game === 'slice') t = Math.max(t, .002);
    const was = state.cut; state.cut = t; if(!t) state.axis = null;
    else { const x = state.axis, hi = Math.max(whole.min.dot(x), whole.max.dot(x)), lo = Math.min(whole.min.dot(x), whole.max.dot(x)); plane.normal.copy(x).negate(); plane.constant = hi - t*.96*(hi-lo); }
    !was !== !t ? paint() : dirty = true;
  }
  function paint(){
    const {q, v, half, right, cut, game, only, missed} = state, sliced = game === 'slice', find = game === 'find' && !right, more = (find && SOLID[q.area] || []).filter(r => r !== 'Ventricles' || parts.some(p => p.region === r && q.parts.includes(p.name))),      // the ventricles hide their neighbors
       style = find ? {...v, find:true} : v;
    for(const p of parts){
      const hit = !find && isPick(p, q, v), miss = find && missed.has(p.name), solid = (cut || sliced) && BRAIN.includes(p.region), faded = only && !only.has(p.name) && !solid;
      const on = solid || !faded && (v.on.includes(p.region) || more.includes(p.region) && canName(p)) , gh = !solid && !on && (faded || (v.ghost || []).includes(p.region));
      p.mesh.visible = (hit || on || gh) && !(half && !cut && p.side === 'right');
      p.live = p.mesh.visible && !gh;                                           // what a click can land on
      p.mesh.material = material(p.cls, hit ? (right ? 'right' : 'pick') + (sliced ? '-cut' : '') : solid ? 'cut' : miss && on ? 'miss' : on ? '' : 'ghost', style); p.mesh.renderOrder = !hit && gh ? 1 : 0;
    }
    dirty = true;
  }
  /* game: 'name' lights up the answer, 'find' hides it, 'slice' cuts the brain through it, 'rest' shows a plain brain */
  function show(q, now, game = 'name'){
    const v = VIEWS[game === 'rest' ? 'lat' : q.view]; state = {q:game === 'rest' ? {parts:[], area:''} : q, v, game, half:v.half, angle:null, axis:null, cut:0, right:false, only:null, missed:new Set()};
    if(game === 'slice') return plane3(bestPlane(q), now);
    paint(); frame(now);
  }
  /* ---- Cross-sections: cut through the middle of the answer, in any of three directions ---- */
  const AXIS = {Side:0, Front:2, Top:1};
  const mine = q => parts.filter(p => q.parts.includes(p.name) && p.side !== 'right');
  /* how big the answer is where a flat cut crosses it: the area inside the outline the cut leaves on the mesh */
  function crossing(q, k, at){
    const u = (k+1)%3, w = (k+2)%3, v = [0,1,2].map(() => new THREE.Vector3()); let sum = 0;
    for(const p of mine(q)){
      const g = p.mesh.geometry, pos = g.attributes.position, ix = g.index, M = p.mesh.matrixWorld, n = ix ? ix.count : pos.count, d = new Float32Array(pos.count*3); let part = 0;
      for(let i = 0; i < pos.count; i++) v[0].fromBufferAttribute(pos, i).applyMatrix4(M).toArray(d, i*3);
      for(let i = 0; i < n; i += 3){
        let from = null, to = null;
        for(let e = 0; e < 3; e++){ const a = (ix ? ix.getX(i+e) : i+e)*3, b = (ix ? ix.getX(i+(e+1)%3) : i+(e+1)%3)*3, x = d[a+k]-at, y = d[b+k]-at; if(x < 0 === y < 0) continue; const t = x/(x-y), pt = [d[a+u]+(d[b+u]-d[a+u])*t, d[a+w]+(d[b+w]-d[a+w])*t]; x < 0 ? from = pt : to = pt; }
        if(from && to) part += from[0]*to[1]-from[1]*to[0];
      }
      sum += Math.abs(part)/2;
    }
    return sum;
  }
  const cuts = new Map();
  function cutsFor(q){                                                           // the best place to cut in each direction, worked out once
    if(cuts.has(q)) return cuts.get(q); const out = {}, box = new THREE.Box3(); mine(q).forEach(p => box.union(p.box));
    for(const n in AXIS){ const k = AXIS[n], lo = box.min.getComponent(k), hi = box.max.getComponent(k); out[n] = [.25,.4,.5,.6,.75].map(f => { const at = lo+(hi-lo)*f; return {at, area:crossing(q, k, at)}; }).reduce((a, b) => b.area > a.area*1.05 ? b : a); }
    cuts.set(q, out); return out;
  }
  function bestPlane(q){                                                         // the direction that shows the most of it. Front and top cuts show both sides at once
    const c = cutsFor(q), pair = parts.some(p => q.parts.includes(p.name) && p.side === 'right'), seen = n => c[n].area*(pair && n !== 'Side' ? 2 : 1);
    return Object.keys(c).reduce((a, b) => seen(b) > seen(a) ? b : a);
  }
  function plane3(name, now){
    const k = AXIS[name], sign = Math.sign(ANGLES[PLANES[name]][k]), at = cutsFor(state.q)[name].at*sign, ends = [whole.min.getComponent(k)*sign, whole.max.getComponent(k)*sign], hi = Math.max(...ends), lo = Math.min(...ends);
    state.angle = PLANES[name]; state.plane = name; state.half = false; state.axis = null; state.cut = 0;
    slice(Math.min(1, Math.max(.01, (hi-at)/(hi-lo)/.96))); paint(); frame(now);
  }
  /* ---- Find it: what is under the pointer ---- */
  let named = new Set(); const canName = p => named.has(p.name) || STEM.includes(p.region) || p.region === 'Cranial nerves';
  const ray = new THREE.Raycaster();
  function hitAt(x, y){
    const r = renderer.domElement.getBoundingClientRect(); camera.updateMatrixWorld(); ray.setFromCamera(new THREE.Vector2((x-r.left)/r.width*2-1, 1-(y-r.top)/r.height*2), camera);
    for(const h of ray.intersectObjects(parts.filter(p => p.live).map(p => p.mesh), false)){ const p = parts.find(p => p.mesh === h.object); if(!(state.cut && BRAIN.includes(p.region) && plane.distanceToPoint(h.point) < 0)) return p; }
    return null;
  }
  function pickAt(x, y){
    const c = hitAt(x, y); if(c && (THIN.has(c.cls) || c.cls.startsWith('cord') || state.q.parts.includes(c.name)) || !state.q.parts.length || !/nerves|arteries/.test(state.q.area)) return c;
    for(const d of [4, 8, 12]){ const near = [...Array(8).keys()].map(k => hitAt(x+d*Math.cos(k*Math.PI/4), y+d*Math.sin(k*Math.PI/4))).filter(p => p && THIN.has(p.cls)); if(near.length) return near.find(p => state.q.parts.includes(p.name)) || near[0]; }
    return c;
  }
  let press = null; renderer.domElement.addEventListener('pointerdown', e => press = e.isPrimary ? {x:e.clientX, y:e.clientY, t:e.timeStamp} : null);
  renderer.domElement.addEventListener('pointerup', e => { if(press && e.isPrimary && Math.hypot(e.clientX-press.x, e.clientY-press.y) < 7 && e.timeStamp-press.t < 600) onTap(e.clientX, e.clientY); press = null; });
  function missed(name){ state.missed.add(name); paint(); }
  function narrow(names){ state.only = new Set(names); paint(); }
  function confirm(){ state.right = true; state.only = null; paint(); if(state.game === 'find') frame(); }
  function look(angle){ const t = state.cut; state.angle = angle; state.half = false; state.axis = null; state.cut = 0; if(t) slice(t); paint(); frame(); }
  const now = () => ({body:state.q.area === 'Body nerves', angle:state.angle, plane:state.angle && state.plane, cut:state.cut});
  function reset(){ const {q, right, game, only, missed} = state; show(q, false, game); Object.assign(state, {right, only, missed}); paint(); }
  function size(){ const w = stage.clientWidth, h = stage.clientHeight; if(!w || !h) return; renderer.setSize(w, h); camera.aspect = w/h; camera.updateProjectionMatrix(); if(state){ frame(true); orbit.update(); renderer.render(scene, camera); } dirty = true; }      // draw at once, resizing clears the picture
  new ResizeObserver(size).observe(stage); size();
  (function loop(){
    requestAnimationFrame(loop);
    if(fly){ fly.t = Math.min(1, fly.t + .03); const k = 1-(1-fly.t)**3; camera.position.lerpVectors(fly.a, fly.b, k); orbit.target.lerpVectors(fly.c, fly.d, k); if(fly.t === 1) fly = null; dirty = true; }
    orbit.update(); if(dirty){ dirty = false; renderer.render(scene, camera); }
  })();
  return {show, confirm, look, slice, now, reset, pickAt, missed, narrow, cutAlong:n => plane3(n), know:names => named = new Set(names), canvas:renderer.domElement, planes:Object.keys(PLANES), angles:Object.keys(ANGLES), names:new Set(parts.map(p => p.name))};
}
