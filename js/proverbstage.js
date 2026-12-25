// 箴言的舞臺：地方怎麼擺、東西怎麼出現、話怎麼從嘴裡說出去、兩種人怎麼對照；每一章最後，項鍊上亮起一顆珠子
import './proverbthings.js';
import { Actor, G, P2, R, T, bg, fly, glint, glow, later, lerp, onUpdate, people, play, tween, vanish } from './kit.js';
import { P } from './stagecraft.js';
import { S } from './story.js';
import { SKY } from './skies.js';
import { stirDust, way } from './psalmland.js';
import { cast } from './actors.js';
import { village } from './town.js';
import { openGround } from './kingdom.js';
import { farLights } from './battle.js';

export const CENTRE = 10.4;
// 直的手機比較窄：第一個數字給手機，第二個給寬的畫面
export const fit = (phone, wide) => P2() ? phone : wide;
export const at = (phone, wide = phone) => CENTRE + fit(phone, wide);
const place = spot => Array.isArray(spot) ? at(...spot) : CENTRE + spot;

// 一顆一顆的小光點、水珠、火星
export const sparks = () => P();

// ── 地方 ──
export const skyOf = (name, more = {}) => ({ ...SKY[name], ...more });
// 空曠的地方：trees 是兩邊和後面的樹（或石頭），從左到右
export function land(sky, where, mood = 'still', { hill = 0.9, grass = 460, flowers = 0.3, trees = ['olive', 'olive'], stars, ...options } = {}) {
  const spots = trees.length > 2 ? [[-10, -6], [2.4, -7], [19, -7.2], [29, -6]] : [[-10, -6], [29, -6]]; return openGround({ ...SKY[sky], place: where, ...(stars === undefined ? {} : { stars }) }, { mood, hill, grass, flowers, sun: null, trees: trees.map((kind, index) => [...spots[index], kind]), ...options });
}
// 市場：房子前面一排攤子
export function market(sky, where, mood = 'city', { stalls = [0, 1, 2, 3], clear = 0, ...options } = {}) {
  const homes = village({ ...SKY[sky], place: where }, { start: CENTRE - 14, well: null, mood, spacing: 5.4, ...options }), spots = fit([-3.7, 3.7], [-7.6, -3.8, 3.8, 7.6]); homes.stalls = spots.map((dx, index) => new Actor('marketstall:' + stalls[index % stalls.length], CENTRE + dx + clear, -2.7, { scale: fit(0.5, 0.62) })); return homes;
}

// 一條路：points 是路上的幾個點 [x, z]，中間會順順地彎過去
export function road(points, options) {
  const last = points.length - 1, near = index => points[Math.min(last, Math.max(0, index))]; return way(t => { const step = Math.min(last - 1e-6, t * last), index = Math.floor(step), u = step - index, [a, b, c, d] = [near(index - 1), near(index), near(index + 1), near(index + 2)]; return [0, 1].map(axis => 0.5 * (2 * b[axis] + (c[axis] - a[axis]) * u + (2 * a[axis] - 5 * b[axis] + 4 * c[axis] - d[axis]) * u * u + (3 * b[axis] - a[axis] - 3 * c[axis] + d[axis]) * u ** 3)); }, options);
}

// ── 人和東西 ──
// 一群人：[長相, 站的位置（一個數字，或 [手機, 寬畫面]）, 深度, 衣服, 大小]
export function folk(...list) { const group = people(list.map(([kind, spot, z = -0.7, garb = 'ochre', size = 1]) => [kind, place(spot), z, garb, size])); group.forEach(person => { person.appear = (seconds = 1) => bg(person.a.birth(seconds)); person.leave = (seconds = 1) => bg(vanish(person, seconds)); }); return group; }
// 箴言裡常出現的人
export const role = (name, spot, { pose = 'down', left = false, z = -0.6, ...options } = {}) => { const person = cast(name, place(spot), { z, ...options }); person.face(pose, left); return person; };
// 一樣東西：.show() 出現、.hide() 收起來、.to(x, y, 秒) 移過去、.tip(角度, 秒) 傾斜、.size(倍數, 秒) 變大變小
export function thing(name, spot, z = -0.8, { scale = 1, y, hidden = false, shadow = false, glow: lit = 0, ...options } = {}) {
  const item = new Actor(name, place(spot), z, { scale: Array.isArray(scale) ? fit(...scale) : scale, shadow, ...(y === undefined ? {} : { y, sink: 0 }), ...(hidden ? { birth: 0.001 } : {}), ...options }); item.u.uLit.value = lit;
  item.show = (seconds = 0.9, sound = 'pop') => { if (sound) play(sound); glint(item.p.x, item.p.y + item.h * 0.5, z + 0.2, '#ffe2a0', 14); return bg(item.birth(seconds)); }; item.hide = (seconds = 0.8) => bg(tween(seconds, t => { item.u.uBirth.value = Math.max(0.001, 1 - t); }));
  item.to = (x, height, seconds = 1.2) => { const from = { x: item.p.x, y: item.p.y }; return bg(tween(seconds, t => { const ease = t * t * (3 - 2 * t); item.p.x = lerp(from.x, x, ease); item.p.y = lerp(from.y, height ?? from.y, ease); })); };
  item.tip = (angle, seconds = 0.8) => { const from = item.mesh.rotation.z; return bg(tween(seconds, t => { item.mesh.rotation.z = lerp(from, angle, t); })); }; item.size = (times, seconds = 0.8) => { const from = item.mesh.scale.x; return bg(tween(seconds, t => { const now = lerp(from, times, t); item.mesh.scale.set(now, now, 1); })); }; return item;
}
// 錢財：一堆金子，.to(0–5) 變多變少
export function wealth(spot, z = -0.9, { stage = 0, scale = 0.62 } = {}) { const heap = thing('goldheap:' + Math.max(1, stage), spot, z, { scale }); heap.mesh.visible = stage > 0; heap.stage = stage; heap.to = next => { const less = next < heap.stage; heap.stage = next; heap.mesh.visible = next > 0; if (next > 0) heap.setArt('goldheap:' + next); play(less ? 'creak' : 'pop'); glint(heap.p.x, 1.3, z + 0.2, less ? '#a89c8c' : '#ffd868', 20); }; return heap; }
// 金錢從一個人飛到另一個人手裡
export const pay = (from, to, count = 5, art = 'goldlump') => { for (let i = 0; i < count; i++) later(i * 0.14, () => { const coin = new Actor(art, from.p.x, -0.3, { y: 1.7, scale: 0.28, sink: 0, shadow: false }); play('pop'); bg(fly(coin, () => [to.p.x, 1.7, -0.3], 0.7, 1.1).then(() => coin.remove())); }); };

// ── 話和心 ──
// 說出去的話是一串小光點：好話是金的、藍的，傷人的話是暗紅的
const WORDS = { good: ['#ffe08a', '#fff4c8'], kind: ['#a8e8ff', '#e0f8ff'], harsh: ['#d83c2c', '#7c1c24'], false: ['#8c5cb0', '#3c2450'], many: ['#c8b8a8', '#8c8078'] };
export function words(from, to, tone = 'good', { count = 26, seconds = 1.5, high = 0.7 } = {}) {
  const [bright, soft] = WORDS[tone], target = () => to.p ? { x: to.p.x, y: to.p.y + 1.1, z: to.p.z + 0.3 } : { x: to[0], y: to[1], z: to[2] ?? 0 }; play({ good: 'say2', kind: 'chime', harsh: 'say5', false: 'say3', many: 'say6' }[tone]);
  for (let i = 0; i < count; i++) later(i * 0.05, () => { const end = target(), life = seconds * (0.8 + R() * 0.3), x = from.p.x, y = from.p.y + 1.72; sparks().emit({ x, y, z: from.p.z + 0.35, vx: (end.x - x) / life, vy: (end.y - y) / life + high * 1.6 * life / 2 + (R() - 0.5) * 0.4, vz: (end.z - from.p.z) / life * 0.5, g: high * 1.6, life, size: 0.07 + R() * 0.04, color: i % 3 ? bright : soft, bright: tone === 'harsh' || tone === 'false' ? 1.1 : 1.5 }); });
}
// 心裡的光：跟著人走。.to(亮度) 變亮變暗、.colour(顏色名)
export function heart(person, { colour = 'gold', size = 0.24, power = 1 } = {}) {
  const light = new Actor('lightorb:' + colour, person.p.x, person.p.z + 0.3, { y: 1.5, scale: size, sink: 0, shadow: false, birth: 0.001 }); light.u.uLit.value = 1; const state = { k: power, beat: 0 }; onUpdate(dt => { state.beat = Math.max(0, state.beat - dt); light.p.set(person.p.x, person.p.y + 0.82, person.p.z + 0.3); const size2 = state.k * (1 + Math.sin(G.time * 2.4) * 0.06 + state.beat * 0.6); light.mesh.scale.set(size2, size2, 1); light.mesh.visible = state.k > 0.03 && person.a.mesh.visible; }); bg(light.birth(0.8));
  return { light, to(value, seconds = 1) { const from = state.k; return bg(tween(seconds, t => { state.k = lerp(from, value, t); })); }, beat() { state.beat = 0.5; play('heart'); }, colour(name) { light.setArt('lightorb:' + name); glint(person.p.x, 1.6, 0.4, '#ffe2a0', 12); } };
}
// 兩種人對照：說到哪一邊，那一邊就亮，另一邊暗下來。.turn(0)、.turn(1)、.both()
const NIGHTED = new T.Color('#8c84a4'), DAY = new T.Color('#ffffff');
export function sides(...groups) {
  const actors = groups.map(group => [group].flat(3).filter(Boolean).map(item => item.a || item)), shade = (list, colour, seconds) => list.forEach(actor => { const from = actor.mat.color.clone(); bg(tween(seconds, t => actor.mat.color.copy(from).lerp(colour, t))); });
  return { turn(which, seconds = 0.7) { actors.forEach((list, index) => shade(list, index === which ? DAY : NIGHTED, seconds)); }, both(seconds = 0.7) { actors.forEach(list => shade(list, DAY, seconds)); } };
}

// ── 房子和燈 ──
export const collapse = (actor, seconds = 1.1, lean = 0.12) => { play('crash'); stirDust(actor.p.x, 40, actor.w || 3); return bg(tween(seconds, t => { const fall = t * t; actor.mesh.scale.y = 1 - fall * 0.8; actor.mesh.rotation.z = fall * lean; actor.mesh.scale.x = 1 + fall * 0.16; })); };
export const raise = (actor, seconds = 1.6) => { play('rise'); actor.mesh.visible = true; return bg(tween(seconds, t => { actor.mesh.scale.y = 0.04 + 0.96 * t; }, t => 1 - (1 - t) ** 3)); };
// 燈臺上的一盞燈：.out() 熄滅、.light() 點亮
export function lampOn(spot, z = -1, { lit = true, scale = 0.74, main = true } = {}) {
  const x = place(spot), stand = new Actor('lampstool', x, z, { scale }), lamp = new Actor(lit ? 'oillamp:lit' : 'oillamp', x, z + 0.06, { y: 0.75 + stand.h - 0.1, scale: 0.62, sink: 0, shadow: false }), state = { k: lit ? 1 : 0 }; if (main) glow(x, 2.6, z + 1, () => state.k, { c: '#ffbe6c', dist: 11, k: 13 });
  const turn = (value, art, sound) => { play(sound); const from = state.k; lamp.setArt(art); return bg(tween(0.8, t => { state.k = lerp(from, value, t); })); };
  return { x, lamp, stand, out() { for (let i = 0; i < 16; i++) later(i * 0.05, () => sparks().emit({ x, y: lamp.p.y + 0.4, z: z + 0.1, vx: (R() - 0.5) * 0.2, vy: 0.7, life: 1.4, size: 0.1, color: '#8c8490', bright: 0.6 })); return turn(0, 'oillamp', 'breath'); }, light() { glint(x, lamp.p.y + 0.4, z + 0.2, '#ffd070', 20); return turn(1, 'oillamp:lit', 'fire'); } };
}

// ── 蹲下來看螞蟻：一隻接一隻，扛著麥子回家 ──
export function antLine(count, from, to, { z = -0.6, speed = 1.3, scale = 0.8, load = true } = {}) {
  const span = to - from, line = Array.from({ length: count }, (_, index) => { const ant = new Actor('ant:' + (load ? 2 : 0), from + span * index / count, z - index % 3 * 0.34, { scale, shadow: false }); ant.flip = span < 0; ant.pace = 0.9 + (index * 0.37 % 1) * 0.25; return ant; }), state = { k: 1 };
  onUpdate(dt => line.forEach((ant, index) => { ant.p.x += Math.sign(span) * speed * ant.pace * dt * state.k; if ((ant.p.x - to) * Math.sign(span) > 0) ant.p.x = from; const step = state.k ? Math.floor(G.time * 9 + index) % 2 : 0; ant.setArt('ant:' + ((load ? 2 : 0) + step)); ant.u.uFlip.value = span < 0 ? 1 : 0; })); line.stop = () => { state.k = 0; }; line.go = () => { state.k = 1; }; return line;
}

// ── 智慧的房子，七根柱子（9:1）：built 是一開始已經蓋好的程度（0 地基、1 全部） ──
export function houseOfWisdom(x, z = -5, { scale = 1, built = 1, lit = 0, floor = 0.75 } = {}) {
  const unit = scale / 16, top = floor + 25 * unit, make = (art, dx, dz, y, seen) => { const part = new Actor(art, x + dx * unit, z + dz, { y, scale, sink: 0, shadow: false }); part.mesh.visible = seen; return part; };
  const base = make('wisebase', 0, 0, floor, true), wall = make('wisewall:0', 0, -0.7, top, !!built), bright = make('wisewall:1', 0, -0.68, top, true), pillars = Array.from({ length: 7 }, (_, index) => make('wisepillar', (index - 3) * 36, 0.06 + (index % 2) * 0.01, top, !!built)), roof = make('wiseroof', 0, 0.1, top + 90 * unit, !!built), door = { k: lit }; bright.u.uLit.value = 0.9; bright.mat.transparent = true;
  onUpdate(() => { bright.mat.opacity = door.k; bright.mesh.visible = door.k > 0.02; }); if (built) bright.mesh.visible = lit > 0;
  const raisePillar = index => { const pillar = pillars[index]; pillar.mesh.visible = true; play('thud'); glint(pillar.p.x, top + 0.4, z + 0.3, '#ffe2a0', 16); return bg(tween(0.8, t => { pillar.mesh.scale.y = 0.03 + 0.97 * t; }, t => 1 - (1 - t) ** 3)); };
  return { x, z, base, wall, pillars, roof, top, unit, parts: [base, wall, ...pillars, roof], raisePillar, wallUp(seconds = 1.6) { wall.mesh.visible = true; play('rise'); return bg(tween(seconds, t => { wall.mesh.scale.y = 0.03 + 0.97 * t; }, t => 1 - (1 - t) ** 3)); }, roofOn(seconds = 1.2) { roof.mesh.visible = true; const home = top + 90 * unit; return bg(tween(seconds, t => { roof.p.y = home + (1 - t) * 3; }, t => t * t).then(() => { play('thud'); glint(x, home, z + 0.3, '#ffe2a0', 40); })); }, open(value = 1, seconds = 1.6) { play('light'); const from = door.k; return bg(tween(seconds, t => { door.k = lerp(from, value, t); })); }, lightPillar(index, power = 0.5) { const pillar = pillars[index], from = pillar.u.uLit.value; glint(pillar.p.x, top + 45 * unit, z + 0.4, '#ffe2a0', 18); return bg(tween(0.6, t => { pillar.u.uLit.value = lerp(from, power, t); })); } };
}

// ── 項上的金鍊（1:9）：走完一章，亮一顆；三十一章，三十一顆 ──
export function necklace(chapter = S.ch?.num || 1, { wide = fit(8.8, 17), top = fit(8.7, 6.4), sag = fit(0.9, 1.3), z = -3.2, total = 31, y, x = CENTRE, scale = fit(0.4, 0.62) } = {}) {
  const chain = farLights(260), high = y ?? top, spotOf = t => [x - wide / 2 + t * wide, high - Math.sin(t * Math.PI) * sag]; for (let i = 0; i <= 200; i++) { const [px, py] = spotOf(i / 200); chain.add(px, py, z, '#f0b848', G.time + i * 0.004, 0.09); }
  const beads = Array.from({ length: total }, (_, index) => { const [px, py] = spotOf((index + 0.5) / total), bead = new Actor(index < chapter - 1 ? 'gembead:' + index % 6 : 'gembead:dim', px, z + 0.05, { y: py - 0.72 * scale, scale, sink: 0, shadow: false, birth: 0.001 }); bead.u.uLit.value = index < chapter - 1 ? 0.6 : 0.1; later(index * 0.02, () => bg(bead.birth(0.6))); return bead; });
  later(1.1, () => { const bead = beads[chapter - 1]; if (!bead) return; bead.setArt('gembead:' + (chapter - 1) % 6); bead.u.uLit.value = 0.9; glint(bead.p.x, bead.p.y + 0.3, z + 0.3, '#ffe2a0', 40); play('chime'); bg(tween(0.9, t => { const k = 1 + Math.sin(t * Math.PI) * 1.4; bead.mesh.scale.set(k, k, 1); })); }); return { beads, chain };
}
// 三十一顆都亮了：整條項鍊從天上落下來，戴在她身上（31:30）
export function wearNecklace(chain, person, seconds = 3) {
  const from = chain.beads.map(bead => ({ x: bead.p.x, y: bead.p.y, z: bead.p.z, k: bead.mesh.scale.x })); play('light'); bg(tween(seconds, t => { chain.chain.u.k.value = 1 - t; }));
  return bg(tween(seconds, t => { const ease = t * t * (3 - 2 * t); chain.beads.forEach((bead, index) => { const u = (index + 0.5) / chain.beads.length, x = person.p.x + (u - 0.5) * 0.62, y = person.p.y + 1.12 - Math.sin(u * Math.PI) * 0.24, start = from[index]; bead.p.set(lerp(start.x, x, ease), lerp(start.y, y, ease) + Math.sin(ease * Math.PI) * 0.5, lerp(start.z, person.p.z + 0.2, ease)); const size = lerp(start.k, 0.16, ease); bead.mesh.scale.set(size, size, 1); }); }).then(() => { play('chime'); glint(person.p.x, person.p.y + 1.2, person.p.z + 0.4, '#ffe2a0', 60); chain.beads.forEach(bead => { bead.mesh.visible = false; }); const worn = new Actor('goldnecklace', person.p.x, person.p.z + 0.12, { y: person.p.y + 0.86, scale: 0.42, sink: 0, shadow: false }); worn.u.uLit.value = 0.6; onUpdate(() => { worn.p.set(person.p.x, person.p.y + 0.86, person.p.z + 0.12); }); }));
}
