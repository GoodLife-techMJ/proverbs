// 箴言第二章：尋找智慧，如尋找銀子；智慧保守你的腳，走正直的路
import { P2, bg, glint, later, petals, play } from './kit.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, necklace, road, role, thing, words } from './proverbstage.js';
import { shieldOfLight, stirDust } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { growUp, wither } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { roofHouse } from './town.js';
import { lampFor } from './citadel.js';
import { theMine } from './wonders.js';
import { quake } from './battle.js';

async function searchLikeSilver() {
  // 他拿著燈，在山裡的礦坑往前挖，一下一下，石頭後面透出光來
  theMine({ start: CENTRE - 14, end: CENTRE + 22, mood: 'hold', seams: [['silver', at(1.6, 2.2), -2.2], ['gold', at(3.4, 6), -2.2]] }); const son = role('兒子', [0.6, 0.8], { pose: 'side' }); lampFor(son); await arrive(CENTRE, '走進山裡的礦坑');
  await tell(1, 3, { '領受我的言語': () => { son.named(); play('say1'); }, '側耳聽智慧': () => { son.face('up'); play('breath'); glint(at(2, 2.6), 3, -1.6, '#ffe2a0', 12); }, '揚聲求聰明': () => { play('say4'); words(son, [at(2.4, 3.4), 3.4, -1.5]); } }, { hold: 0.8 });
  const dig = times => { for (let i = 0; i < times; i++) later(i * 0.6, () => { son.face('dig'); play('clang'); glint(at(1.4, 1.8), 1.8, -0.8, '#e0e8f4', 14); }); };
  await tell(4, 5, { '如尋找銀子': () => dig(3), '隱藏的珍寶': () => { dig(3); later(1.4, () => quake(0.08, 0.6)); }, '你就明白': () => { son.face('up'); play('crash'); stirDust(at(1.6, 2.2), 40, 2); const light = heaven(at(1.6, 2.4), { z: -1.4, rest: 0.001, width: 1 }); bg(light.to(0.9, 2)); play('light'); }, '得以認識': () => { son.face('pray'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function shieldForTheUpright() {
  // 山路上，光從天上下來，到他面前變成一面盾；路一段一段亮起來
  land('morning', 'highland', 'psalm', { hill: 1.2, grass: 520, trees: ['oak', 'rock:1', 'oak', 'oak'] }); const son = role('兒子', [-0.4, -0.6], { z: 0, pose: 'up' }), path = road([[at(-8, -14), 1.2], [at(-3, -4), 0.7], [at(1, 1.6), -0.6], [at(3, 5.6), -2.4], [at(2.4, 8), -5]], { wide: fit(0.8, 1.1), shown: 0.3 }), shield = shieldOfLight(son, { size: fit(2.4, 3), daylight: true }); await arrive(CENTRE, '走上山路');
  await tell(6, 8, { '耶和華賜人智慧': () => { const light = heaven(son.p.x, { z: -0.6, rest: 0.001, width: 0.9 }); bg(light.to(0.5, 2)); play('light'); }, '由他口而出': 'breath', '作盾牌': () => { bg(shield.to(1, 1)); play('clang'); }, '公平人的路': () => { bg(path.unroll(1, 3)); play('rise'); }, '護庇': 'chime' }, { hold: 1 });
  const inner = heart(son, { power: 0.01 });
  await tell(9, 11, { '你也必明白': () => { bg(path.lit(0.8, 2)); play('star'); }, '必入你心': () => { inner.to(1, 1.4); inner.beat(); }, '謀略必護衛你': () => { shield.glance(); play('chime'); }, '聰明必保守你': () => { bg(walkTo(son, at(1, 1.6), -0.5).then(() => son.face('up'))); play('step'); tune([0, 2, 4]); } }, { hold: 1.4, endHold: 2.2 }); await close();
}

async function theDarkWay() {
  // 岔路口：直的路亮著，彎的路暗著，影子走在彎路上。後來只看見一扇開著的門，路在門後面一直往下
  land('dusk', 'nod', 'grief', { hill: 1, grass: 160, flowers: 0, trees: ['bush', 'rock:2'], stars: 0.4 }); const son = role('兒子', [-1.2, -1.6], { z: 0.3, pose: 'side' }), bright = road([[at(-8, -14), 1.3], [at(-2, -3), 0.8], [at(-0.4, 0), -1.4], [at(0.2, 1), -6]], { wide: fit(0.7, 1), shown: 1 }), crooked = road([[at(-0.6, -1), 0.6], [at(1.6, 2.6), 0.9], [at(2.2, 4), -0.5], [at(3.6, 6), 0.2], [at(3.2, 7.6), -1.6], [at(6, 12), -2]], { wide: fit(0.6, 0.8), shown: 1, colour: '#4c3c48' }), walkers = shades((P2() ? [1.6, 2.8, 3.8] : [2.6, 4.4, 6.2, 7.8]).map((dx, index) => [['man', 'scoundrel', 'merchant', 'man'][index], CENTRE + dx, -0.2 - index % 2 * 0.6, ['dim', 'ash'][index % 2]])); poses(walkers, 'side'); void crooked; await arrive(CENTRE, '走到岔路口');
  await tell(12, 15, { '脫離惡道': () => { bg(bright.lit(0.8, 1.6)); play('light'); son.face('up'); }, '說乖謬話': () => words(walkers[0], son, 'false'), '捨棄正直的路': () => { skyTo('night', 4); play('low'); }, '黑暗的道': () => { walkers.forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + 3, person.p.z + 0.4)); }); play('step'); }, '歡喜作惡': 'say6', '他們的路上偏僻': () => { walkers.forEach(person => { bg(walkTo(person, person.p.x + 4, person.p.z - 1)); }); play('wind'); } }, { hold: 0.8, endHold: 1 });
  const house = await changeScene(() => { land('deepnight', 'nodcity', 'night', { hill: 0.6, grass: 60, flowers: 0, trees: ['rock:1', 'rock:2'] }); roofHouse(at(1.6, 2.6), { scale: 1 }); const lamp = lampOn([0, 0.4], -1.4), figure = shades([['lady', at(1.4, 2.4), -1.7, 'plum']])[0], son2 = role('兒子', [-2.2, -3.2], { pose: 'side' }), down = road([[at(1.4, 2.4), -1.2], [at(2.6, 4.6), 0], [at(3.8, 7), 0.8], [at(7, 13), 1.6]], { wide: 0.8, shown: 0, colour: '#2c2434' }); figure.face('down'); standBy(CENTRE); return { lamp, figure, son: son2, down }; });
  await tell(16, 19, { '油嘴滑舌': () => { words(house.figure, house.son, 'false'); }, '幼年的配偶': () => { house.lamp.out(); play('breath'); }, '她的家陷入': () => { bg(house.down.unroll(1, 3)); play('low'); }, '不得轉回': () => { play('creak'); house.figure.leave(1.6); }, '生命的路': () => { house.son.face('side', true); bg(walkTo(house.son, at(-8, -12), -0.5, true)); play('step'); } }, { hold: 1.2, endHold: 1.6 }); await close();
}

async function dwellInTheLand() {
  // 義人蓋房子、種樹，孩子在旁邊跑；田邊的荊棘被連根拔起來
  land('gold', 'goodland', 'land', { grass: 680, flowers: 0.8, trees: ['olive', 'fig', 'olive', 'oak'] }); const house = roofHouse(at(2.2, 4.4), { scale: 1 }), man = role('義人', [-0.8, -1.2], { pose: 'side' }), wife = folk(['mother', [0.6, 0.8], -0.7, 'teal'])[0], child = folk(['boy', [1.6, 2], -0.4, 'sky', 0.7])[0], tree = thing('tree:olive:2', [-2.2, -3.2], -1.6, { scale: 0.8, hidden: true }), weeds = [thing('thornbush', [3.6, 6.8], -0.4, { scale: 0.7 }), thing('thistle', [2.8, 5.8], -0.2, { scale: 0.7 })]; void house; await arrive(CENTRE, '走進有人安居的地方');
  await tell(20, 22, { '行善人的道': () => { man.named(); play('step'); bg(walkTo(man, at(-1.6, -2.4), -0.6).then(() => man.face('dig'))); }, '在世上居住': () => { bg(growUp(tree, 2)); tree.show(0.6); wife.face('side', true); }, '在地上存留': () => { bg(walkTo(child, at(-0.4, -0.6), -0.3)); play('heart'); petals(20, CENTRE, 14); }, '惡人必然剪除': () => { bg(wither(weeds[0], 1.4)); play('low'); }, '必然拔出': () => { weeds.forEach((weed, index) => later(index * 0.4, () => { play('dig'); stirDust(weed.p.x, 16, 1); weed.to(weed.p.x + 0.4, 1.8, 0.5); weed.hide(1.2); })); later(1.4, () => { tune([0, 2, 4, 5, 7]); necklace(2); }); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [searchLikeSilver, shieldForTheUpright, theDarkWay, dwellInTheLand];
