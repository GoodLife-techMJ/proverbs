// 開場畫面：天亮以前，山上一座七根柱子的房子，書名刻在屋簷上，還看不清楚。點一下，柱子從左到右一根一根亮起來，門開了，光照出來，書名也亮了；章節清單出現時，書名移到旁邊
import { T, rig, camera, view, tween, tweenEnv, bg, onUpdate, lerp, flash, abortAll } from './engine.js';
import { refs, stage } from './world.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { Actor, fire, glow, later } from './kit.js';
import { cast } from './actors.js';
import { SKY } from './skies.js';
import { openGround } from './kingdom.js';
import { letterDots } from './ashheap.js';
import { houseOfWisdom } from './proverbstage.js';

const TITLE = BOOK.name, MIDDLE = 9; // 畫面的中間
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: MIDDLE, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ═════════ 智慧的房子 ═════════
const PREDAWN = { top: '#16245c', mid: '#5c4c8c', bot: '#f4ac80', fog: '#8c7088', key: '#ffd0a0', hemi: '#dccce4', hemiI: 1.05, keyI: 1.2, stars: 0.5, bloom: 0.44, vig: 0.42 };
const LETTER = { stone: new T.Color('#cfae80'), gold: new T.Color('#ffd878') };
// 書名：一個點一塊小石頭，亮起來的時候從石頭的顏色變成金色
function carvedTitle(text, x, y, z, unit) {
  const { dots } = letterDots([text]), box = new T.BoxGeometry(unit * 0.94, unit * 0.94, unit * 0.6), blocks = new T.InstancedMesh(box, new T.MeshBasicMaterial({ color: 0xffffff }), dots.length), place = new T.Object3D(), tone = new T.Color(); let left = Infinity, right = -Infinity;
  dots.forEach(([dx, dy], index) => { place.position.set(x + dx * unit, y + dy * unit, z); place.updateMatrix(); blocks.setMatrixAt(index, place.matrix); blocks.setColorAt(index, LETTER.stone); left = Math.min(left, dx); right = Math.max(right, dx); }); blocks.instanceMatrix.needsUpdate = true; blocks.frustumCulled = false; blocks.renderOrder = 3; stage.add(blocks);
  return { blocks, light(share) { dots.forEach(([dx], index) => { const reach = Math.min(1, Math.max(0, (share * 1.25 - (dx - left) / (right - left)) * 5)); blocks.setColorAt(index, tone.copy(LETTER.stone).lerp(LETTER.gold, reach)); }); blocks.instanceColor.needsUpdate = true; } };
}
export function openingScene() {
  start(); const tall = view.portrait, lift = tall ? (view.h < 680 ? 0.08 : 0) : view.h < 480 ? 0.13 : 0; // 螢幕矮的手機，畫面往上移，經文才不會蓋到人
  openGround({ ...SKY.deepnight, place: 'highland', stars: 1.7, hemiI: 0.6, keyI: 0.56 }, { mood: 'still', trees: [[-9, -6, 'oak'], [27, -6, 'olive']], grass: tall ? 260 : 460, hill: 0.8, flowers: 0.2, sun: null }); setMood('still'); refs.sky.u.moonOn.value = 0;
  spawn(MIDDLE - (tall ? 1.5 : 2.4), 1, { bounds: [0, 18, -3, 4] }); face('up'); input.lock = true; cam({ half: tall ? 5.2 : 9.6, dist: 10, pitch: 8, up: tall ? 4.6 : 3, ly: -lift });
  // 房子多大：量出地面到畫面上緣有多高、畫面有多寬，樓下是七根柱子，樓上那一層刻書名
  const { width, height } = letterDots([TITLE]), depth = -5, floor = 0.75, top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, heightAt = py => { let y = 6; for (let i = 0; i < 30; i++) { const now = spot(y, depth); y += (now.py - py) / now.u; } return y; };
  const ROOF = 284 / 16, LOWER = (25 + 90 + 45) / 16, UPPER_WIDE = ROOF * 0.84, NAME_WIDE = UPPER_WIDE * 0.7, nameHigh = NAME_WIDE * height / width, UPPER_HIGH = nameHigh + 1.9, room = heightAt(top + (tall ? 20 : 8) + lift * view.h) - floor, scale = Math.min(room / (LOWER + UPPER_HIGH), view.w * 0.95 / spot(5, depth).u / ROOF);
  const house = houseOfWisdom(MIDDLE, depth, { scale, lit: 0, floor }), roofTop = floor + LOWER * scale, titleWide = NAME_WIDE * scale, titleHigh = nameHigh * scale, unit = titleWide / width, middle = roofTop + UPPER_HIGH * scale * 0.46;
  const storey = new Actor('upperstorey:' + Math.round(UPPER_WIDE * 16) + 'x' + Math.round((UPPER_HIGH + 0.5) * 16), MIDDLE, depth - 0.06, { y: roofTop - 0.12 * scale, scale, sink: 0, shadow: false }), title = carvedTitle(TITLE, MIDDLE, middle, depth + 0.14, unit); house.parts.push(storey);
  const glowDoor = { k: 0 }, lady = cast('智慧', MIDDLE + (tall ? 0.1 : 0.2), { z: -0.9, face: 'down' }); lady.a.mesh.visible = false; glow(MIDDLE, 3.4, -3.4, () => 0.2 + glowDoor.k, { c: '#ffc070', dist: tall ? 11 : 16, k: tall ? 7 : 10 });
  fire(MIDDLE + (tall ? 2.6 : 4.2), -0.8, 0.8, 0.34, 1);
  onUpdate(dt => { if (R() < dt * 6) P().emit({ x: MIDDLE + (R() - 0.5) * (tall ? 9 : 19), y: 0.9 + R() * 3, z: -2 + R() * 3, vx: 0.2, vy: 0.16, life: 3.4, size: 0.045, color: R() < 0.5 ? '#ffe0a0' : '#b8c8ff', bright: 1, sw: 0.6 }); });
  house.parts.forEach(part => { part.mat.color.set('#a8a4c0'); }); dawn(1.6); later(1, () => play('wind')); let risen = false;
  const reveal = () => { if (risen) return; risen = true; const white = new T.Color('#ffffff'); house.pillars.forEach((_, index) => later(index * 0.24, () => { house.lightPillar(index, 0.5); play(index < 6 ? 'pop' : 'chime'); })); bg(tween(2.6, t => title.light(t), t => t)); bg(tween(3, t => house.parts.forEach(part => part.mat.color.lerp(white, t * 0.12)))); later(1.4, () => { house.open(0.8, 1.6); bg(tween(1.6, t => { glowDoor.k = t; })); play('light'); }); later(2, () => { lady.a.mesh.visible = true; bg(lady.a.birth(1.2)); }); bg(tweenEnv(PREDAWN, 3.8)); later(2.6, () => { play('bird'); setMood('psalm'); }); };
  return { reveal, enter: () => { reveal(); return dock(tall ? { y: middle, z: depth, w: titleWide * 1.3, h: titleHigh * 1.7 } : { y: floor + (LOWER + UPPER_HIGH) * scale / 2, z: depth, w: ROOF * scale * 1.04, h: (LOWER + UPPER_HIGH) * scale * 1.06 }, 1.9); } };
}
