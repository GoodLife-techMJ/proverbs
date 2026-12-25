// 箴言第三章：慈愛和誠實，刻在你心版上；他必指引你的路；她是生命樹
import { G, P2, R, bg, flash, flock, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, heart, lampOn, land, necklace, road, role, sides, sparks, thing, wealth, words } from './proverbstage.js';
import { stirDust, streamTree } from './psalmland.js';
import { layOn, nightRoom, shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { orbOfLight } from './psalmstories.js';
import { lightsAround, skyCurtain } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { home, roofHouse, village } from './town.js';
import { grainField } from './land.js';
import { head } from './handy.js';
import { cheer } from './kingdom.js';
import { lampFor, riverside } from './citadel.js';
import { farLights, quake } from './battle.js';

async function engravedOnYourHeart() {
  // 夜裡，父親在石匠的桌子旁邊刻字；字一個一個亮起來，刻在他的心版上，頸項上也繫了一條帶子
  home({ hemiI: 0.8, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'strings', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 5] }); const father = role('父親', [-1, -1.4], { pose: 'side' }), son = role('兒子', [1.1, 1.4], { pose: 'side', left: true }), tablet = thing('hearttablet:0', [0.05, 0], -1.2, { y: fit(3.6, 3), scale: fit(0.7, 0.9), hidden: true }); await arrive(CENTRE, '走進點著燈的家');
  await tell(1, 2, { '不要忘記': () => { father.named(); words(father, son); }, '謹守我的誡命': () => { tablet.show(1.2, 'light'); }, '長久的日子': () => { tune([0, 2, 4, 5]); glint(tablet.p.x, tablet.p.y + 1, -1, '#ffe2a0', 20); } }, { hold: 0.9 });
  await tell(3, 4, { '繫在你頸項上': () => { holding(son, 'goldnecklace', { dx: 0, dy: 0.86, scale: 0.4 }); play('chime'); glint(son.p.x, 1.8, 0, '#ffd868', 24); }, '刻在你心版上': () => { for (let i = 0; i < 4; i++) later(i * 0.4, () => { play('clang'); glint(tablet.p.x, tablet.p.y + 1.2, -1, '#ffe2a0', 12); }); later(1.7, () => { tablet.setArt('hearttablet:1'); tablet.u.uLit.value = 0.4; play('light'); }); }, '蒙恩寵': () => { son.face('up'); play('heart'); tablet.to(son.p.x, 1.4, 1.6); tablet.size(0.3, 1.6); later(1.6, () => { tablet.hide(0.4); const lit = heart(son); lit.beat(); }); } }, { hold: 1.8, endHold: 2.6 }); await close();
}

async function heWillDirectYourPaths() {
  // 霧裡看不見路。他把手裡的燈舉起來，不再自己猜；霧散開，路一直鋪到遠遠的山。後來倉房滿了，酒醡也滿了
  land('mist', 'highland', 'still', { hill: 1.2, grass: 420, trees: ['oak', 'rock:2', 'oak', 'oak'] }); const son = role('兒子', [-0.6, -0.8], { z: 0.1, pose: 'side' }), path = road([[at(-8, -14), 1.2], [at(-2.6, -4), 0.8], [at(0.8, 1.4), -0.4], [at(2.8, 4.8), -2.2], [at(1.6, 6.6), -5.4]], { wide: fit(0.8, 1.1), shown: 0.32 }); lampFor(son, { strength: 0.6 }); await arrive(CENTRE, '走進山上的霧裡');
  await tell(5, 6, { '專心仰賴': () => { son.face('up'); play('breath'); }, '自己的聰明': () => { son.face('glum'); play('wind'); }, '認定他': () => { son.face('pray'); play('light'); skyTo('dawn', 4); }, '指引你的路': () => { bg(path.unroll(1, 3.4)); bg(path.lit(0.7, 3)); play('rise'); son.face('side'); tune([0, 2, 4, 7]); } }, { hold: 1 });
  await tell(7, 8, { '敬畏耶和華': () => { bg(walkTo(son, at(0.8, 1.2), -0.3).then(() => son.face('up'))); play('step'); }, '醫治': () => { play('chime'); lightsAround(son, { count: 6, colour: 'green', size: 0.18 }).show(); }, '滋潤': 'rain' }, { hold: 1, endHold: 1.2 });
  const barn = await changeScene(() => { land('gold', 'goodland', 'land', { grass: 520, trees: ['olive', 'olive'] }); const store = thing('granary', [3, 5], -2.4, { scale: fit(0.8, 1) }), press = thing('winepress', [-1.9, -3], -1.8, { scale: fit(0.7, 0.9) }), man = role('義人', [0.2, 0.4], { pose: 'up' }), first = thing('basketwide', [0.8, 1.2], -0.1, { scale: 0.8 }), sheaves = (P2() ? [2, 2.8, 3.6] : [3, 4, 5, 6, 7]).map((dx, index) => { const bundle = thing('sheaf', dx, -0.7 - index % 2 * 0.4, { scale: 0.72, hidden: true }); return bundle; }); standBy(CENTRE); return { store, press, man, first, sheaves }; });
  await tell(9, 10, { '初熟的土產': () => { cheer([barn.man], CENTRE); barn.first.to(barn.first.p.x, 2.2, 1.6); const light = heaven(at(0.8, 1.2), { z: -0.4, rest: 0.001, width: 0.8 }); bg(light.to(0.45, 2)); play('light'); }, '充滿有餘': () => { barn.sheaves.forEach((bundle, index) => later(index * 0.25, () => bundle.show(0.5))); }, '新酒盈溢': () => { play('pop'); for (let i = 0; i < 26; i++) later(i * 0.08, () => sparks().emit({ x: barn.press.p.x + (R() - 0.5) * 1.2, y: 1.6, z: -1.2, vx: (R() - 0.5) * 0.8, vy: 1.4, g: 4, life: 1, size: 0.09, color: '#8c2c5c', bright: 1.2 })); tune([0, 2, 4, 5, 7]); } }, { hold: 1.6, endHold: 2.4 }); await close();
}

async function asAFatherCorrectsHisSon() {
  // 兒子扶犁，犁溝歪了。父親走過來，手放在他手上，再走一遍，這一次是直的
  grainField({ ...SKY.morning, place: 'fields' }, { wheat: [[-10, CENTRE - 9], [CENTRE + 10, 40]], mood: 'land' }); const lines = furrows(CENTRE, { rows: 4 }), plough = thing('plough', [0.7, 1], -0.3, { scale: 0.9 }), son = role('兒子', [-0.3, -0.3], { pose: 'side', z: -0.4 }), father = role('父親', [3.6, 5.4], { pose: 'side', left: true }); void lines; await arrive(CENTRE, '走進正在耕種的田');
  await tell(11, 12, { '我兒': () => { son.named(); plough.tip(0.14, 0.6); play('creak'); }, '不可輕看': () => { son.face('glum'); }, '所愛的': () => { bg(walkTo(father, at(-1.1, -1.3), -0.5).then(() => father.face('side'))); play('step'); }, '正如父親': () => { father.named(); words(father, son, 'kind'); plough.tip(0, 0.8); play('heart'); }, '所喜愛的兒子': () => { [son, father].forEach(person => { person.sp = 1.1; bg(walkTo(person, person.p.x + 2, person.p.z)); }); plough.to(plough.p.x + 2, undefined, 1.9); play('dig'); stirDust(at(1.6), 20, 2); tune([0, 2, 4]); } }, { hold: 1.8, endHold: 2.8 }); await close();
}

async function treeOfLife() {
  // 銀子、精金、珍珠擺在左邊，她站在右邊；他選了她。她碰一碰地，長出一棵會發光的樹
  land('gold', 'eden', 'light', { grass: 760, flowers: 1.2, trees: ['apple', 'fig', 'apple', 'olive'] }); const son = role('兒子', [-0.4, -0.6], { pose: 'side', left: true }), wisdom = role('智慧', [1.2, 1.8], { pose: 'side', left: true }), silver = thing('silverbowl', [-2.6, -4], -0.6, { scale: 0.8 }), gold = wealth([-1.7, -2.8], -1, { stage: 3 }), chest = thing('gemchest', [-3.4, -5.2], -1, { scale: 0.7 }), tree = streamTree(at(3, 5), -2.2, { stage: 1, scale: fit(0.7, 1) }); lightsAround(wisdom, { count: 7, size: 0.18 }).show(); await arrive(CENTRE, '走進有智慧的園子');
  await tell(13, 15, { '得智慧': () => wisdom.named(3), '勝過得銀子': () => { glint(silver.p.x, 1.6, 0, '#e8f0ff', 16); play('chime'); }, '強如精金': () => { glint(gold.p.x, 1.6, 0, '#ffd868', 16); play('pop'); }, '寶貴': () => { glint(chest.p.x, 1.6, 0, '#ffb0c0', 16); }, '不足與比較': () => { son.face('side'); bg(walkTo(son, at(0.2, 0.6), -0.5)); play('step'); [silver, gold, chest].forEach(item => bg(tween(1.4, t => item.mat.color.setScalar(1 - t * 0.4)))); } }, { hold: 0.8 });
  await tell(16, 18, { '長壽': () => { const orb = orbOfLight(at(0.7, 1.1), 2, 0, { colour: 'green', size: 0.4 }); orb.show(); play('light'); }, '富貴': () => { const orb = orbOfLight(at(1.8, 2.6), 2, 0, { colour: 'gold', size: 0.4 }); orb.show(); play('light'); }, '全是平安': () => { flock('dove', 5, { y: 6, z: -8 }); play('bird'); }, '作生命樹': () => { bg(tree.grow(4)); play('rise'); for (let i = 0; i < 24; i++) later(0.8 + i * 0.12, () => glint(at(3, 5) + (R() - 0.5) * 3, 3 + R() * 3, -1.6, '#fff0a0', 3)); tune([0, 2, 4, 5, 7, 9]); }, '俱各有福': () => { petals(30, CENTRE, 16); wisdom.face('down'); son.face('up'); } }, { hold: 2, endHold: 2.8 }); await close();
}

async function heFoundedTheEarth() {
  // 沒有人的地方：大地立起來，天鋪開，深淵裂開，最後整片天空滴下甘露
  riverside({ ...SKY.deepnight, stars: 1.6, place: 'opensea' }, { mood: 'light', wide: 60, near: -1.2, place: 'opensea', reeds: 0, grass: 80 }); const mountain = thing('mountain:tabor', [0.6, 1.6], -12, { scale: fit(0.9, 1.3), y: -5 }), curtain = skyCurtain(CENTRE, { power: 0.01 }); await arrive(CENTRE, '走到世界的邊上', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(19, 20, { '智慧立地': () => { mountain.to(mountain.p.x, 0.2, 3); play('rumble'); quake(0.1, 2); }, '聰明定天': () => { bg(tween(3, t => { curtain.uniforms.power.value = 0.01 + 0.5 * t; })); play('light'); skyTo('dawn', 6, { stars: 0.5 }); }, '深淵裂開': () => { play('crash'); for (let i = 0; i < 40; i++) later(i * 0.05, () => sparks().emit({ x: CENTRE + (R() - 0.5) * 8, y: 0.3, z: -5, vx: (R() - 0.5), vy: 3 + R() * 2, g: 6, life: 1.4, size: 0.12, color: '#e8f8ff', bright: 1.2 })); }, '滴下甘露': () => { play('rain'); const dew = farLights(200); for (let i = 0; i < 150; i++) dew.add(CENTRE + (R() - 0.5) * fit(12, 26), 0.9 + R() * 0.6, -2 + R() * 4, i % 3 ? '#cfe8ff' : '#ffffff', G.time + R() * 4, 0.12); tune([0, 2, 4, 7, 9]); } }, { hold: 2.4, endHold: 3 }); await close();
}

async function sweetSleep() {
  // 白天他在山路上走，腳沒有碰到石頭；晚上他躺下就睡著了。窗外打雷，屋裡的光一直在
  land('morning', 'gilead', 'psalm', { hill: 1.1, grass: 520, trees: ['oak', 'rock:1', 'oak', 'oak'] }); const son = role('兒子', [-1.8, -2.6], { z: -0.2, pose: 'side' }), stones = (P2() ? [-1.2, 0.8, 2.4] : [-2, 0.6, 3, 5.6]).map((dx, index) => thing('rock:' + (1 + index % 4), dx, 0.1, { scale: 0.34 })); holding(son, 'goldnecklace', { dx: 0, dy: 0.86, scale: 0.4 }); son.sp = 1.4; await arrive(CENTRE, '走上有石頭的路');
  await tell(21, 23, { '謹守真智慧': () => { play('chime'); }, '頸項的美飾': () => glint(son.p.x, 1.8, 0.2, '#ffd868', 22), '坦然行路': () => { bg(walkTo(son, at(2.2, 3.8), -0.2).then(() => son.face('up'))); play('step'); }, '不致碰腳': () => { stones.forEach((stone, index) => later(index * 0.4, () => { stone.to(stone.p.x, undefined, 0.4); bg(tween(0.6, t => { stone.p.z = 0.1 + t * 1.3; })); play('thud'); })); } }, { hold: 1 });
  const room = await changeScene(() => { const inside = nightRoom(CENTRE, { mood: 'rest', bright: 16 }), sleeper = role('兒子', [1.4, 1.4], {}); layOn(sleeper, inside.cot); const guard = heaven(at(1.4, 1.4), { z: -1.2, rest: 0.12, width: 0.8 }); standBy(CENTRE); return { ...inside, sleeper, guard }; });
  await tell(24, 26, { '必不懼怕': 'breath', '睡得香甜': () => { tune([7, 5, 4, 2, 0]); play('harp'); }, '忽然來的驚恐': () => { play('thunder'); quake(0.1, 0.8); flash.white = 0.4; bg(tween(0.8, t => { flash.white = 0.4 * (1 - t); })); }, '不要恐懼': 'low', '是你所倚靠的': () => { bg(room.guard.to(0.5, 2)); play('light'); }, '不陷入網羅': () => { const trap = thing('noose', [-1.6, -2.4], 0.2, { scale: 0.9 }); later(1, () => { play('crack'); trap.hide(0.8); }); } }, { hold: 1.4, endHold: 2.8 }); await close();
}

async function toYourNeighbour() {
  // 鄰舍來敲門借糧，他馬上就給。強暴的人坐車過去，他不羨慕；兩間房子，一間有光，一間慢慢暗下來
  village({ ...SKY.morning, place: 'hebron' }, { start: CENTRE - 14, well: null, mood: 'rest' }); const man = role('義人', [0.4, 0.6], { pose: 'side', left: true }), neighbour = role('鄰舍', [-6, -9], { speed: 3 }), sack = thing('sack:1', [1.2, 1.6], -0.4, { scale: 0.72 }); await arrive(CENTRE, '走到鄰舍的門口');
  await tell(27, 28, { '行善的力量': () => { neighbour.named(); bg(walkTo(neighbour, at(-1.1, -1.4), -0.6).then(() => neighbour.face('side'))); play('step'); }, '應得的人': () => { sack.to(at(-0.4, -0.5), undefined, 1.2); play('pop'); }, '明天再來': () => { play('say3'); man.face('down'); later(1, () => { man.face('side', true); words(man, neighbour, 'kind'); neighbour.face('up'); play('heart'); }); } }, { hold: 1 });
  await tell(29, 32, { '附近安居': () => { neighbour.face('side'); }, '設計害他': 'low', '無故與他相爭': () => { [man, neighbour].forEach(person => person.face('down')); }, '強暴的人': () => { const rider = shades([['prince', at(-9, -13), 0.4, 'plum']])[0]; rider.sp = 5; bg(walkTo(rider, at(10, 16), 0.4)); play('rumble'); stirDust(CENTRE, 40, 8); }, '乖僻人': 'wind', '他所親密': () => { const light = heaven(man.p.x, { z: -1, rest: 0.001, width: 0.8 }); bg(light.to(0.4, 2)); play('light'); } }, { hold: 0.8, endHold: 1 });
  const night = await changeScene(() => { land('dusk', 'hebron', 'night', { grass: 420, stars: 0.4, trees: ['olive', 'olive'] }); const bad = roofHouse(at(-2.7, -5), { scale: fit(0.72, 0.9) }), good = roofHouse(at(2.7, 5), { scale: fit(0.72, 0.9) }), lamps = [lampOn([-1.4, -3], -1.6, { main: false }), lampOn([1.4, 3], -1.6)], proud = role('褻慢人', [-2.6, -4.6], { z: -0.8 }), humble = role('義人', [2.4, 4.4], { z: -0.8, pose: 'pray' }); standBy(CENTRE); return { bad, good, lamps, proud, humble, pair: sides([proud], [humble]) }; });
  await tell(33, 35, { '惡人的家庭': () => { night.pair.turn(0); night.lamps[0].out(); }, '義人的居所': () => { night.pair.turn(1); const light = heaven(at(2.4, 4.4), { z: -1.4, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); }, '譏誚那好譏誚': () => { night.pair.turn(0); night.proud.face('glum'); play('say6'); }, '謙卑的人': () => { night.pair.turn(1); play('heart'); }, '承受尊榮': () => { head(night.humble, 'garland', { scale: 0.62, dy: 1.78 }); night.humble.face('up'); play('horn'); }, '成為羞辱': () => { night.proud.face('bow'); later(1, () => { necklace(3); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [engravedOnYourHeart, heWillDirectYourPaths, asAFatherCorrectsHisSon, treeOfLife, heFoundedTheEarth, sweetSleep, toYourNeighbour];
