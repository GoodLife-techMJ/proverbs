// 箴言第十九章：憐憫貧窮的，就是借給耶和華；王的恩典如草上的甘露
import { Beast, G, R, bg, glint, later, onUpdate, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, market, necklace, role, sparks, thing, wealth, words } from './proverbstage.js';
import { breathe, stirDust, sunrise } from './psalmland.js';
import { poses, skyTo, tune, wideWater } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { near } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { home, roofHouse } from './town.js';
import { lieDown } from './handy.js';
import { dance } from './choir.js';
import { enthroned } from './persia.js';
import { lineOfLight } from './wonders.js';
import { farLights, quake } from './battle.js';

async function manyFriendsOneMan() {
  // 街上，一個人撒錢，身邊圍滿朋友；錢袋空了，人就走光。旁邊的窮人把自己的一塊餅分成兩半
  market('noon', 'jezreel', 'city', { stalls: [2, 3, 0, 1] }); const rich = role('富足人', [1.2, 1.8], {}), poor = role('窮乏人', [-1.4, -2.2], { pose: 'sit' }), purse = wealth([1.9, 2.8], -0.2, { stage: 3, scale: 0.44 }), crowd = folk(['prince', [0.3, 0.6], -0.8, 'plum'], ['lady', [2.7, 4], -0.8, 'saffron'], ['youth', [3.6, 5.2], -0.6, 'moss']), hasty = folk(['man', [-8, -13], 0.3, 'clay'])[0]; hasty.sp = 5; await arrive(CENTRE, '走進中午的街上');
  await tell(1, 3, { '行為純正': () => { poor.named(); heart(poor, { power: 0.9 }).beat(); }, '富足人。': () => { rich.named(); play('say6'); }, '腳步急快': () => { bg(walkTo(hasty, at(-0.3, -0.4), 0.3).then(() => { hasty.face('bow'); play('thud'); stirDust(hasty.p.x, 24, 1.6); })); play('step'); }, '抱怨耶和華': () => { later(0.4, () => { hasty.face('up'); play('low'); }); } }, { hold: 0.8 });
  await tell(4, 6, { '朋友增多': () => { dance(crowd, 0.14); play('pop'); }, '朋友遠離': () => { purse.to(0); crowd.forEach((person, index) => later(index * 0.3, () => bg(walkTo(person, person.p.x + (index ? 9 : -10), person.p.z, !index)))); play('step'); }, '不能逃脫': 'low', '求他的恩情': () => { rich.face('glum'); play('breath'); } }, { hold: 0.9, endHold: 1.8 }); await close();
}

async function forsakenByHisBrothers() {
  // 傍晚的路上，他追在後面說話，前面的人頭也不回。天黑以後，只有一點光陪他坐著
  land('dusk', 'steppe', 'grief', { hill: 0.8, grass: 300, trees: ['acacia', 'rock:2', 'acacia', 'rock:1'], stars: 0.3 }); const poor = role('窮乏人', [-1.4, -2.2], { pose: 'side', speed: 1.4 }), kin = folk(['man', [1, 1.6], -0.6, 'clay'], ['youth', [2, 3], -0.8, 'moss']), inner = orbOfLight(at(0.4, 0.6), 1.9, 0, { colour: 'gold', size: 0.34 }); poses(kin, 'side'); await arrive(CENTRE, '走上傍晚的路');
  await tell(7, 9, { '弟兄都恨他': 'low', '他用言語追隨': () => { bg(walkTo(poor, at(-0.2, -0.2), -0.5)); words(poor, kin[0], 'kind', { count: 12 }); play('step'); }, '他們卻走了': () => { kin.forEach(person => { person.sp = 3; bg(walkTo(person, person.p.x + 13, person.p.z)); }); skyTo('night', 4, { stars: 1.6 }); later(1.4, () => poor.face('sit')); }, '愛惜生命': () => { inner.show(1.2); play('light'); poor.face('up'); }, '必得好處': () => { tune([0, 2, 4]); }, '也必滅亡': 'low' }, { hold: 1.1, endHold: 2.4 }); await close();
}

async function likeDewOnTheGrass() {
  // 王座後面，獅子的影子大大地張開嘴；王笑了，影子不見了，天亮的草地上滿滿都是露水。另一間屋子，屋頂一滴一滴漏個不停
  land('dusk', 'pasture', 'hold', { grass: 760, flowers: 0.4, trees: ['oak', 'olive', 'oak', 'oak'], stars: 0.3 }); thing('throne', [1.8, 3], -1.9, { scale: 0.8 }); const king = role('國王', [1.8, 3], { z: -1.6 }), subject = role('智慧人', [-0.8, -1.2], { pose: 'bow' }), beast = new Beast('lion', at(1.8, 3), -3.2, { s: fit(1.7, 2.1), flip: true }), dew = farLights(260); enthroned(king, king.p.x, -1.6); beast.t = 999; beast.a.mat.color.set('#1c1410'); beast.a.mesh.visible = false; beast.a.u.uBirth.value = 0.001; for (let i = 0; i < 200; i++) dew.add(CENTRE + (R() - 0.5) * fit(11, 24), 0.95 + R() * 0.4, -3 + R() * 5, i % 3 ? '#d8f0ff' : '#ffffff', 0, 0.11); dew.u.k.value = 0; await arrive(CENTRE, '走到王坐著的草地');
  await tell(10, 11, { '宴樂度日': 'say6', '不輕易發怒': () => { king.named(); play('breath'); }, '自己的榮耀': 'chime' }, { hold: 0.8 });
  await tell(12, 12, { '王的忿怒': () => { skyTo('storm', 1); }, '獅子吼叫': () => { beast.a.mesh.visible = true; bg(beast.a.birth(0.6)); play('roar'); quake(0.12, 1); }, '他的恩典': () => { bg(tween(1, t => { beast.a.u.uBirth.value = Math.max(0.001, 1 - t); })); skyTo('dawn', 1.6); }, '草上的甘露': () => { beast.a.mesh.visible = false; bg(tween(1.6, t => { dew.u.k.value = t; })); play('chime'); subject.face('up'); bg(sunrise(3)); tune([0, 2, 4, 7]); } }, { endHold: 2 });
  const leak = await changeScene(() => { home({ hemiI: 0.6, keyI: 0.5 }, { centre: CENTRE, table: false, family: false, mood: 'rain', door: 22, day: false, lamps: [CENTRE - 5] }); const father = role('父親', [-1, -1.6], { pose: 'glum' }), son = role('愚昧人', [3, 4.8], { z: -1 }), bowls = [0.8, 2].map((dx, index) => thing(index ? 'clayjar' : 'basin', [dx, dx * 1.3], -0.4, { scale: 0.5 })), roof = { on: true }; onUpdate(dt => { if (roof.on && R() < dt * 7) { const x = bowls[R() < 0.5 ? 0 : 1].p.x; sparks().emit({ x: x + (R() - 0.5) * 0.2, y: fit(6.4, 5), z: -0.3, vy: 0, g: 9, life: 1, size: 0.09, color: '#a8d8ff', bright: 1.3 }); if (R() < 0.4) play('splash'); } }); const wife = folk(['mother', [1.4, 2.2], -1, 'teal'])[0]; standBy(CENTRE); return { father, son, wife, roof }; });
  await tell(13, 14, { '父親的禍患': () => { leak.son.face('up'); play('say6'); }, '連連滴漏': () => { play('rain'); leak.father.face('up'); }, '祖宗所遺留': () => { leak.roof.on = false; }, '耶和華所賜的': () => { leak.wife.face('side', true); leak.father.face('side'); const light = heaven(at(0.4, 0.6), { z: -1.2, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); tune([0, 2, 4, 5]); } }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function lendingToTheLord() {
  // 懶惰的人睡著了，碗是空的。路邊，她把餅放在窮人手裡，一點光就從餅上飛起來，飛到天上變成一顆星
  land('dusk', 'bethlehem', 'psalm', { hill: 1, grass: 460, trees: ['olive', 'olive', 'olive', 'fig'], stars: 0.5 }); const lazy = role('懶惰人', [-2, -3.4], { z: -1 }), giver = role('才德的婦人', [0.4, 0.4], { pose: 'side' }), poor = folk(['widow', [1.6, 2], -0.6, 'dim'], ['boy', [2.4, 3], -0.5, 'dim', 0.7]), basket = holding(giver, 'basketwide', { dx: 0.3, dy: 0.4, scale: 0.4 }), star = orbOfLight(at(1.3, 1.6), 1.8, 0, { colour: 'gold', size: 0.3 }); void basket; lieDown(lazy); poses(poor, 'side', true); await arrive(CENTRE, '走到傍晚的路邊');
  await tell(15, 16, { '使人沉睡': () => { play('breath'); }, '必受飢餓': 'low', '保全生命': 'chime', '必致死亡': 'wind' }, { hold: 0.8 });
  await tell(17, 17, { '憐憫貧窮的': () => { thing('bread', [1.1, 1.3], -0.1, { y: 1.5, scale: 0.5, hidden: true }).show(0.6); play('heart'); }, '借給耶和華': () => { star.show(0.6); star.go(at(0.6, 1), fit(8.4, 6), 3); play('light'); poor.forEach(person => person.face('up')); }, '必償還': () => { later(0.6, () => { star.burst(60); skyTo('night', 3, { stars: 2 }); petals(26, CENTRE, 14, ['#ffe8b0', '#fff8e0', '#ffd890']); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.6 });
  await tell(18, 18, { '趁有指望': () => { const father = role('父親', [-0.8, -1.4], { z: -1.2, hidden: true }); father.appear(1); father.face('side'); play('say2'); }, '任他死亡': 'heart' }, { endHold: 2 }); await close();
}

async function thePlanThatStands() {
  // 他在沙上畫了一張又一張的圖，海浪一來就抹掉；石頭上那一條線，浪怎麼打都還在
  wideWater({ ...SKY.gold }, { mood: 'sea', near: -1.2 }); const planner = role('兒子', [0.2, 0.4], { z: 1.5, pose: 'dig' }), rock = thing('highrock:1', [2.6, 4.6], 1.1, { scale: fit(0.2, 0.26) }), drawings = farLights(120); [[-1.4, -2], [-0.4, -0.4], [1.2, 1.8]].forEach(([near, far]) => { for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; drawings.add(at(near, far) + Math.cos(a) * 0.5, 0.84, 2.2 + Math.sin(a) * 0.24, '#8c6030', G.time, 0.12); } }); await arrive(CENTRE, '走到海邊的沙地', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(19, 20, { '必受刑罰': 'thunder', '必須再救': 'splash', '你要聽勸教': () => { planner.face('up'); play('say2'); }, '終久有智慧': 'chime' }, { hold: 0.8 });
  await tell(21, 23, { '人心多有計謀': () => { planner.face('dig'); play('scribble'); }, '才能立定': () => { play('bigsplash'); for (let i = 0; i < 60; i++) later(i * 0.02, () => sparks().emit({ x: CENTRE + (R() - 0.5) * fit(9, 18), y: 0.9, z: 1.4, vy: 1.6 + R(), vz: 0.6, g: 5, life: 1, size: 0.1, color: '#f0fcff', bright: 1.1 })); bg(tween(1, t => { drawings.u.k.value = 1 - t; })); later(1, () => { lineOfLight([[rock.p.x - 1.2, 1.6], [rock.p.x + 1.2, 1.6]], { z: 1.3, seconds: 1, size: 0.16 }); play('light'); planner.face('side'); }); }, '令人愛慕': 'heart', '恆久知足': () => { planner.face('sit'); tune([0, 2, 4, 5, 7]); }, '不遭禍患': 'breath' }, { hold: 1.4, endHold: 2.4 }); await close();
}

async function handInTheDish() {
  // 懶惰人坐在桌前，手放在盤子裡，頭一點一點地睡著了。門外，被趕出去的父母站著；兒子聽見勸教，開門請他們進來
  home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'pipe', door: 22, day: true, lamps: [CENTRE - 6] }); const lazy = role('懶惰人', [0.8, 1], { pose: 'sit' }), dish = thing('greens', [1.3, 1.6], -0.2, { scale: 0.6 }), watcher = folk(['girl', [-1, -1.6], -0.6, 'rose', 0.72])[0]; watcher.face('side'); await arrive(CENTRE, '走進吃飯的屋裡');
  await tell(24, 25, { '懶惰人': () => { lazy.named(); }, '在盤子裡': () => { glint(dish.p.x, 1.4, 0, '#c8f0b0', 10); play('pop'); }, '他也不肯': () => { breathe(lazy.a, 0.06); play('breath'); watcher.face('up'); }, '必長見識': 'drum', '明白知識': 'chime' }, { hold: 1.2, endHold: 0.8 });
  const outside = await changeScene(() => { land('dusk', 'hebron', 'strings', { grass: 420, trees: ['olive', 'olive'], stars: 0.4 }); roofHouse(at(2.6, 4.4), { scale: fit(0.8, 1) }); const parents = folk(['elder', [-0.9, -1.4], -0.5, 'wool'], ['widow', [-0.1, -0.4], -0.6, 'teal']), son = folk(['man', [2.4, 4.2], -2, 'clay'])[0], guide = role('智慧人', [-2, -3.2], { z: -1.4, pose: 'side' }), lamp = lampOn([1.4, 2.6], -1.8, { lit: false }); poses(parents, 'glum'); standBy(CENTRE); return { parents, son, guide, lamp }; });
  await tell(26, 29, { '貽羞致辱': () => { play('low'); outside.son.face('up'); }, '聽了教訓': () => { words(outside.guide, outside.son); outside.son.face('down'); }, '戲笑公平': 'say6', '愚昧人的背': () => { outside.lamp.light(); bg(walkTo(outside.son, at(0.8, 0.8), -0.6, true).then(() => { outside.son.face('bow'); outside.parents.forEach(person => person.face('side')); play('heart'); })); play('step'); later(1.6, () => { necklace(19); tune([0, 2, 4, 5]); }); } }, { hold: 1, endHold: 5 }); await close(1.8);
}

export const SCENES = [manyFriendsOneMan, forsakenByHisBrothers, likeDewOnTheGrass, lendingToTheLord, thePlanThatStands, handInTheDish];
