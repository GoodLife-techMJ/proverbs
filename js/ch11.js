// 箴言第十一章：公平的法碼；城因正直人祝福便高舉；有施散的，卻更增添
import { Actor, Beast, P2, R, bg, fly, glint, later, onUpdate, petals, play, tween } from './kit.js';
import { CENTRE, at, collapse, fit, folk, heart, land, market, necklace, role, sides, sparks, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, streamTree, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { orbOfLight } from './psalmstories.js';
import { growUp, treesRejoice } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, farTown, village } from './town.js';
import { cheer } from './kingdom.js';
import { cedarHall, riverside } from './citadel.js';
import { quake } from './battle.js';

async function honestScales() {
  // 市場上兩個攤子：一個攤子的天平歪著，一個攤子的天平平平的。官來看，把歪的那一個收走
  market('gold', 'salem', 'city', { stalls: [3, 0, 1, 2] }); const cheat = role('富足人', [-1.8, -2.8], { z: -1.4 }), honest = role('義人', [2, 3], { z: -1.4 }), bent = thing('balance:1', [-0.8, -1.4], -0.9, { scale: fit(0.26, 0.32) }), level = thing('balance:0', [1, 1.6], -0.9, { scale: fit(0.26, 0.32) }), buyer = folk(['woman', [0.1, 0.1], -0.4, 'rose'])[0], pair = sides([cheat, bent], [honest, level]); await arrive(CENTRE, '走進市場');
  await tell(1, 3, { '詭詐的天平': () => { pair.turn(0); buyer.face('side', true); play('creak'); bent.setArt('balance:2'); later(0.6, () => bent.setArt('balance:1')); }, '公平的法碼': () => { pair.turn(1); bg(walkTo(buyer, at(1, 1.6), -0.3).then(() => buyer.face('up'))); play('chime'); glint(level.p.x, 2.6, -0.4, '#ffe2a0', 24); }, '驕傲來': () => { pair.turn(0); cheat.face('up'); play('say6'); }, '羞恥也來': () => { cheat.face('bow'); play('low'); }, '謙遜人': () => { pair.turn(1); honest.named(); honest.face('down'); }, '必引導自己': () => { play('light'); heart(honest).beat(); }, '必毀滅自己': () => { pair.turn(0); collapse(bent, 0.9); } }, { hold: 0.9, endHold: 2 }); await close();
}

async function deliveredFromTrouble() {
  // 山谷裡的繩橋：正直人走過去，光在前面引路；後面追來的影子踩空了，自己的箱子也留在原地
  riverside({ ...SKY.dusk, place: 'jabbok', stars: 0.2 }, { mood: 'hold', wide: 9, near: 1.5, place: 'jabbok', reeds: 6, grass: 200 }); const good = role('義人', [-1.6, -2.4], { z: 0.1, pose: 'side' }), chest = thing('gemchest', [-0.6, -0.8], -0.6, { scale: 0.6 }), chasers = shades([['man', at(-7, -12), -0.2, 'dim'], ['scoundrel', at(-8.2, -13.6), -0.4, 'ash']]), guide = orbOfLight(at(0.2, 0.4), 2.4, 0, { colour: 'gold', size: 0.4 }); void chest; await arrive(CENTRE, '走進山谷', { lane: 1.6, up: [4, 3.3], pitch: 12 });
  await tell(4, 6, { '發怒的日子': () => { skyTo('storm', 2.4); play('thunder'); quake(0.1, 0.8); }, '惟有公義': () => { guide.show(); play('light'); good.face('up'); }, '必指引他的路': () => { guide.go(at(3, 5), 2.6, 3); bg(walkTo(good, at(2.4, 4.2), 0.1)); play('step'); }, '自己的惡跌倒': () => { chasers.forEach((person, index) => bg(walkTo(person, at(-0.4 - index, -0.6 - index * 1.2), person.p.z).then(() => { person.face('bow'); play('thud'); stirDust(person.p.x, 18, 1.4); }))); }, '必拯救自己': 'chime', '自己的罪孽中': () => { thing('noose', [-0.4, -0.6], 0.1, { scale: 0.9 }); play('creak'); } }, { hold: 0.9 });
  await tell(7, 8, { '他的指望': () => { chasers.forEach((person, index) => later(index * 0.4, () => person.leave(1.4))); play('low'); }, '脫離患難': () => { skyTo('dawn', 4); good.face('up'); guide.burst(40); tune([0, 2, 4, 7]); } }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function aCityLiftedUp() {
  // 整座城因為祝福的話，一點一點亮起來、高起來；城門邊，有人把聽到的事到處說，有人閉口不說；桌子旁邊，許多謀士一起想辦法
  cityGate({ ...SKY.morning, place: 'salem' }, { centre: CENTRE + fit(1.4, 3), elders: 3, mood: 'city' }); const good = role('義人', [-1.4, -2.2], { pose: 'side' }), gossip = folk(['merchant', [0.4, 0.4], -0.5, 'plum'], ['man', [2.9, 4.6], -0.5, 'clay']), town = farTown(at(-1, -2), -15, { scale: 0.52, seed: 4 }), light = heaven(at(1.4, 3), { z: -7, rest: 0.001, width: 2.6 }); void town; poses(gossip, 'side'); gossip[1].face('side', true); await arrive(CENTRE, '走到城門口');
  await tell(9, 11, { '用口敗壞': () => words(gossip[0], gossip[1], 'harsh'), '知識得救': 'chime', '合城喜樂': () => { cheer([good, gossip[1]], CENTRE); petals(30, CENTRE, 18); tune([0, 2, 4, 5]); }, '便高舉': () => { bg(light.to(0.5, 2)); play('rise'); quake(0.05, 1.6); words(good, [at(1.4, 3), 5, -3], 'good', { count: 40 }); }, '就傾覆': () => { bg(light.to(0.05, 1)); play('crash'); stirDust(at(1.4, 3), 60, 9); } }, { hold: 0.9 });
  await tell(12, 13, { '藐視鄰舍': () => { gossip[0].face('side', true); play('say6'); }, '靜默不言': () => { good.face('down'); play('breath'); }, '洩漏密事': () => { words(gossip[0], gossip[1], 'many', { count: 50 }); }, '遮隱事情': () => { good.face('side'); heart(good, { power: 0.8 }).beat(); } }, { hold: 0.9, endHold: 1 });
  const table = await changeScene(() => { cedarHall({ throne: at(3, 5), mood: 'hold' }); const council = folk(['judge', [-1.4, -2.4], -1, 'wool'], ['counsellor', [-0.2, -0.8], -1.2, 'turquoise'], ['elder', [1, 0.8], -1.2, 'ochre'], ['scribe', [2.1, 2.4], -1, 'sky']), map = thing('spread', [0.3, 0], -0.2, { scale: fit(0.7, 0.9) }); void map; poses(council, 'side', index => index > 1); standBy(CENTRE); return { council }; });
  await tell(14, 14, { '民就敗落': 'low', '謀士多': () => { table.council.forEach((person, index) => later(index * 0.4, () => words(person, [at(0.3, 0), 1.6, 0], 'good', { count: 12 }))); }, '便安居': () => { poses(table.council, 'up'); tune([0, 2, 4, 5, 7]); } }, { endHold: 2.4 }); await close();
}

async function sowingRighteousness() {
  // 田邊：不替外人擊掌的人安心種地；有恩德的婦人把衣服給人；一顆一顆撒下去的種子，後來真的長起來了
  land('morning', 'dryfarm', 'land', { grass: 60, flowers: 0, trees: ['olive', 'poplar', 'olive', 'poplar'] }); furrows(CENTRE, { rows: 4 }); const sower = role('義人', [-0.4, -0.6], { z: -0.3, pose: 'side' }), gracious = folk(['mother', [2, 3], -0.8, 'rose'])[0], poor = role('窮乏人', [3.2, 4.6], { pose: 'side', left: true }), pledge = shades([['merchant', at(-2, -3.4), -1.3, 'plum']])[0]; gracious.face('side'); pledge.face('side'); await arrive(CENTRE, '走到田邊');
  await tell(15, 17, { '必受虧損': () => { play('clang'); }, '卻得安穩': () => { pledge.leave(1.2); sower.named(); }, '得尊榮': () => { const cloak = thing('mantle', [2.6, 3.8], -0.4, { y: 1.4, scale: 0.6, hidden: true }); cloak.show(0.6); later(0.8, () => { cloak.to(at(3.2, 4.6), 1.4, 0.8); poor.face('down'); }); play('heart'); }, '善待自己': () => { heart(gracious, { power: 0.9 }).beat(); }, '擾害己身': 'low' }, { hold: 0.8 });
  const sprouts = (P2() ? [-2.8, -1.6, 0.6, 1.8, 3] : [-4.6, -3, -1.6, 1, 2.4, 4, 5.6]).map((dx, index) => thing('sprout', dx, 0.3 + index % 2 * 0.4, { scale: 1.1, hidden: true }));
  await tell(18, 21, { '虛浮的工價': 'wind', '撒義種的': () => { for (let i = 0; i < 40; i++) later(i * 0.05, () => sparks().emit({ x: sower.p.x + 0.4, y: 1.9, z: -0.1, vx: 1 + R() * 3 - 1.6, vy: 1, g: 4, life: 1.1, size: 0.07, color: '#f0d080', bright: 1.2 })); play('pop'); }, '實在的果效': () => { sprouts.forEach((sprout, index) => later(index * 0.2, () => { sprout.show(0.6, index ? null : 'rise'); bg(growUp(sprout, 1)); })); }, '必得生命': 'chime', '他所喜悅': () => { const light = heaven(sower.p.x, { z: -1, rest: 0.001, width: 1 }); bg(light.to(0.45, 2)); play('light'); }, '必得拯救': () => { const child = folk(['boy', [-8, -12], -0.2, 'sky', 0.74])[0]; child.sp = 4; bg(walkTo(child, at(-1.3, -1.6), -0.2).then(() => child.face('side'))); play('step'); } }, { hold: 0.8, endHold: 2.4 }); await close();
}

async function goldRingInASnout() {
  // 泥坑邊的豬戴著一個金環，走一步，沾一身泥。看的孩子都笑了
  land('noon', 'dryfarm', 'pipe', { grass: 260, flowers: 0.1, trees: ['bush', 'olive'] }); const pool = thing('mudpit', [1.4, 2.2], -0.8, { scale: fit(0.7, 0.9) }), pig = new Beast('pig', at(0.4, 0.8), -0.5, { s: 1.1 }); pig.t = 999; void pool; const ring = new Actor('nosering', pig.p.x + 1, -0.3, { y: 1.1, scale: 0.5, sink: 0, shadow: false }); ring.u.uLit.value = 0.4; onUpdate(() => { ring.p.set(pig.p.x + (pig.a.flip ? -1 : 1) * pig.a.w * 0.44, pig.p.y + pig.a.h * 0.3, pig.p.z + 0.1); }); const watchers = folk(['boy', [-1.6, -2.2], -0.6, 'sky', 0.74], ['girl', [3.4, 5.2], -0.6, 'rose', 0.7]); poses(watchers, 'side', index => index > 0); await arrive(CENTRE, '走到農家的泥坑邊');
  await tell(22, 23, { '美貌而無見識': 'say6', '如同金環': () => { glint(ring.p.x, ring.p.y + 0.2, 0, '#ffd868', 26); play('chime'); }, '豬鼻上': () => { pig.a.anim = true; const from = pig.p.x; bg(tween(2, t => { pig.p.x = from + t * fit(1, 1.4); }).then(() => { pig.a.anim = false; play('splash'); stirDust(pig.p.x, 14, 2); })); watchers.forEach(child => child.face('up')); }, '盡得好處': () => { watchers.forEach(child => child.face('down')); play('heart'); }, '致干忿怒': 'low' }, { hold: 1.4, endHold: 2 }); await close();
}

async function scatterAndIncrease() {
  // 倉門打開，他把糧食一袋一袋給人，袋子反而越來越多；對面的人把門鎖住，自己的倉卻空了
  village({ ...SKY.gold, place: 'goodland' }, { start: CENTRE - 14, well: null, mood: 'rest' }); const giver = role('義人', [0.6, 0.8], { pose: 'side', left: true }), sacks = [1.6, 2.3, 3, 3.7].map((dx, index) => thing('sack:1', [dx, dx + 1.2 + index * 0.2], -0.8 - index % 2 * 0.3, { scale: 0.66, hidden: index > 0 })), takers = folk(['widow', [-1, -1.4], -0.5, 'dim'], ['man', [-2, -2.8], -0.8, 'clay'], ['boy', [-2.9, -3.9], -0.4, 'moss', 0.72]); poses(takers, 'side'); await arrive(CENTRE, '走到打開的倉房');
  await tell(24, 25, { '有施散的': () => { giver.named(); takers.forEach((person, index) => later(index * 0.5, () => { const gift = new Actor('bread', giver.p.x, -0.3, { y: 1.6, scale: 0.5, sink: 0, shadow: false }); bg(fly(gift, () => [person.p.x, 1.4, -0.3], 0.8, 1).then(() => gift.remove())); play('pop'); })); }, '卻更增添': () => { sacks.slice(1).forEach((sack, index) => later(index * 0.4, () => sack.show(0.6))); }, '反致窮乏': 'creak', '必得滋潤': () => { play('rain'); takers.forEach(person => person.face('up')); tune([0, 2, 4, 5]); } }, { hold: 1 });
  const barns = await changeScene(() => { land('noon', 'dryfarm', 'hold', { grass: 220, trees: ['olive', 'olive'] }); const shut = thing('granary', [3, 5], -2, { scale: fit(0.7, 0.9) }), open = thing('granary', [-1.6, -3.4], -2, { scale: fit(0.7, 0.9) }), miser = role('富足人', [2, 3.4], { pose: 'side' }), seller = role('義人', [-0.4, -1.6], { pose: 'side' }), buyers = folk(['woman', [0.8, 0], -0.5, 'rose'], ['man', [1.6, 1], -0.9, 'clay']); poses(buyers, 'side', true); const tree = thing('tree:olive:2', [0.6, 0.8], -2.6, { scale: 0.7 }); standBy(CENTRE); return { shut, open, miser, seller, buyers, tree, pair: sides([miser, shut], [seller, open]) }; });
  await tell(26, 28, { '屯糧不賣': () => { barns.pair.turn(0); words(barns.buyers[1], barns.miser, 'harsh'); play('thud'); }, '為他祝福': () => { barns.pair.turn(1); words(barns.buyers[0], barns.seller, 'good'); play('heart'); }, '就求得恩惠': 'chime', '必臨到他身': 'low', '必跌倒': () => { barns.pair.turn(0); barns.miser.face('bow'); play('thud'); stirDust(barns.miser.p.x, 16, 1); }, '如青葉': () => { barns.pair.turn(1); treesRejoice([barns.tree], 4); petals(24, CENTRE, 14, ['#a8d878', '#d8f0a0', '#88c060']); tune([0, 2, 4, 7]); } }, { hold: 0.9, endHold: 2.4 }); await close();
}

async function fruitOfTheRighteous() {
  // 一個人伸手抓到的只有風；另一個人種的果子，長成一棵樹，樹下坐滿了人
  land('dawn', 'orchard', 'psalm', { grass: 700, flowers: 1, trees: ['apple', 'fig', 'apple', 'apple'], stars: 0.3 }); const tree = streamTree(at(1.6, 2.6), -1.9, { stage: 1, scale: fit(0.76, 1) }), good = role('義人', [0, 0], { pose: 'side' }), empty = role('愚昧人', [-1.8, -2.8], { pose: 'glum' }), friends = folk(['maid', [8, 13], -0.4, 'rose'], ['youth', [9, 14], -0.6, 'moss'], ['elder', [10, 15.2], -0.5, 'wool']); await arrive(CENTRE, '走進天剛亮的果園');
  await tell(29, 31, { '承受清風': () => { chaffWind(CENTRE, { seconds: 2, rate: 30 }); play('wind'); cheer([empty], CENTRE); }, '慧心人的僕人': () => { empty.face('bow'); }, '就是生命樹': () => { bg(tree.grow(4)); play('rise'); bg(sunrise(5)); }, '必能得人': () => { friends.forEach((person, index) => bg(walkTo(person, at(1 + index * 1, 1.6 + index * 1.3), person.p.z, true).then(() => person.face('sit', true)))); play('step'); }, '尚且受報': () => { play('chime'); later(1.4, () => { necklace(11); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [honestScales, deliveredFromTrouble, aCityLiftedUp, sowingRighteousness, goldRingInASnout, scatterAndIncrease, fruitOfTheRighteous];
