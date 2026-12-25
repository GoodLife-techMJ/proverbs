// 箴言第十四章：智慧婦人建立家室；心中安靜是肉體的生命；公義使邦國高舉
import { Beast, G, P2, R, bg, glint, later, play, tween } from './kit.js';
import { CENTRE, at, collapse, fit, folk, heart, land, necklace, raise, road, role, sides, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { gush, poses, shades, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, roofHouse, village } from './town.js';
import { head } from './handy.js';
import { cheer } from './kingdom.js';
import { cedarPorch, lampFor, riverside } from './citadel.js';
import { dance } from './choir.js';
import { persianHall } from './persia.js';
import { farLights, quake } from './battle.js';

async function sheBuildsHerHouse() {
  // 兩塊相鄰的地：她把門擺好、把牆抹平，房子越來越像家；另一邊的人把自己的牆一塊一塊拆下來。後面有一頭牛，槽裡髒髒的，倉裡滿滿的
  land('morning', 'hebron', 'land', { grass: 520, flowers: 0.6, trees: ['olive', 'olive'] }); const good = roofHouse(at(2.5, 4.4), { scale: fit(0.62, 0.82) }), bad = roofHouse(at(-1.8, -3.6), { scale: fit(0.62, 0.82) }), wise = role('才德的婦人', [1.4, 2.2], { pose: 'side' }), foolish = folk(['woman', [-0.6, -1.4], -0.9, 'saffron'])[0]; good.mesh.scale.y = 0.05; foolish.face('side', true); await arrive(CENTRE, '走到兩塊相鄰的地');
  await tell(1, 3, { '建立家室': () => { bg(raise(good, 2.4)); play('clang'); wise.face('dig'); }, '親手拆毀': () => { foolish.face('dig'); collapse(bad, 1.6); }, '敬畏耶和華': () => { wise.face('pray'); play('light'); }, '卻藐視他': 'say6', '杖責打己身': () => { foolish.face('glum'); play('low'); }, '必保守自己': 'chime' }, { hold: 1 });
  const barn = await changeScene(() => { land('noon', 'dryfarm', 'land', { grass: 380, trees: ['poplar', 'olive', 'poplar', 'olive'] }); const ox = new Beast('ox', at(0.6, 1), -0.8, { s: 0.94 }), trough = thing('trough', [2.2, 3.4], -0.6, { scale: 0.8 }), farmer = role('殷勤人', [-0.9, -1.2], { pose: 'side' }), sheaves = (P2() ? [3, 3.8] : [5, 6, 7]).map(dx => thing('sheaf', dx, -1.2, { scale: 0.7, hidden: true })), liar = shades([['scoundrel', at(-2.4, -4), -1.4, 'dim']])[0]; ox.t = 999; void trough; standBy(CENTRE); return { ox, farmer, sheaves, liar }; });
  await tell(4, 5, { '槽頭乾淨': 'breath', '憑牛力': () => { barn.ox.a.anim = true; const from = barn.ox.p.x; bg(tween(2, t => { barn.ox.p.x = from + t * 0.9; }).then(() => { barn.ox.a.anim = false; })); play('step'); barn.sheaves.forEach((bundle, index) => later(0.6 + index * 0.4, () => bundle.show(0.5))); }, '不說謊話': () => { barn.farmer.face('up'); play('chime'); }, '吐出謊言': () => { words(barn.liar, [at(-5, -8), 2, -1], 'false'); } }, { hold: 0.9, endHold: 2 }); await close();
}

async function lookingForWisdom() {
  // 藏書的廊子裡，褻慢人翻了一架又一架，甚麼都找不著；聰明人伸手，書就亮了
  cedarPorch({ ...SKY.gold }, { centre: CENTRE, mood: 'hold' }); const shelves = [thing('storeshelf', [-1.8, -3.4], -1.8, { scale: fit(0.5, 0.66) }), thing('storeshelf', [2.6, 4.4], -1.8, { scale: fit(0.5, 0.66) })], scoffer = role('褻慢人', [-1, -1.8], { pose: 'up' }), wise = role('智慧人', [1.6, 2.6], { pose: 'up' }), fool = role('愚昧人', [0.4, 0.4], { z: -1.2 }), pair = sides([scoffer], [wise]); void shelves; await arrive(CENTRE, '走進放書的廊下');
  await tell(6, 7, { '褻慢人尋智慧': () => { pair.turn(0); scoffer.named(); bg(walkTo(scoffer, at(-2.6, -4.4), -0.6, true).then(() => scoffer.face('up'))); play('creak'); }, '卻尋不著': () => { scoffer.face('glum'); play('low'); }, '易得知識': () => { pair.turn(1); const scroll = thing('openscroll', [1.7, 2.8], 0, { y: 2.3, scale: 0.6, hidden: true, glow: 0.3 }); scroll.show(0.8, 'light'); }, '不見他嘴中': () => { words(fool, [at(-1), 1, 0.4], 'many'); } }, { hold: 0.9 });
  await tell(8, 9, { '明白己道': () => { wise.face('side'); heart(wise, { power: 0.9 }).beat(); }, '乃是詭詐': 'say3', '以為戲耍': () => { fool.face('up'); play('say6'); }, '互相喜悅': () => { const friend = role('朋友', [8, 13], { speed: 3 }); bg(walkTo(friend, at(2.8, 4), -0.6, true)); play('step'); later(1.6, () => { wise.face('side'); play('heart'); tune([0, 2, 4, 5]); }); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function theHeartKnowsItsOwnBitterness() {
  // 熱鬧的筵席，大家都在笑，只有她心裡那一點光是藍色的。散了以後，她一個人走到屋頂上；山邊有一條看起來很直的路，走到最後是懸崖
  persianHall({ centre: CENTRE, throne: 40, pillars: [at(-3.4, -6.8), at(3.4, 6.8)], mood: 'pipe' }); thing('longtable', [1.4, 2.2], -1.7, { scale: fit(0.66, 0.86) }); const guests = folk(['merchant', [2.6, 4], -0.7, 'purple'], ['prince', [1.4, 1.8], -0.6, 'crimson'], ...(P2() ? [] : [['lady', 5.6, -0.7, 'saffron']])), lonely = folk(['maid', [-0.8, -1.2], -0.8, 'teal'])[0], core = heart(lonely, { colour: 'blue', power: 0.8 }); poses(guests, 'sit'); lonely.face('down'); await arrive(CENTRE, '走進熱鬧的筵席');
  await tell(10, 11, { '自己知道': () => { core.beat(); play('low'); }, '外人無干': () => { dance(guests, 0.14); tune([4, 5, 7, 5, 4]); }, '必傾倒': 'crash', '必興盛': 'chime' }, { hold: 1.1, endHold: 1 });
  const cliff = await changeScene(() => { land('gold', 'moabhighland', 'still', { hill: 1.2, grass: 240, trees: ['acacia', 'rock:1'] }); const fine = road([[at(-8, -14), 0.6], [at(-1, -2), 0.3], [at(2, 3.4), 0.2], [at(3.2, 5.6), 0]], { wide: fit(0.9, 1.3) }), walker = folk(['man', [-1.6, -2.6], 0.1, 'clay'])[0], gap = crackInGround(at(3, 5.4), 0.1, { scale: fit(0.6, 0.9) }); walker.sp = 1; walker.face('side'); standBy(CENTRE); return { fine, walker, gap }; });
  await tell(12, 13, { '人以為正': () => { bg(cliff.fine.lit(0.6, 1.6)); bg(walkTo(cliff.walker, at(1.6, 3), 0.1)); play('step'); }, '死亡之路': () => { cliff.gap.open(1.4); quake(0.1, 1); stirDust(at(3, 5.4), 40, 3); later(1, () => cliff.walker.face('down')); skyTo('dusk', 3); }, '人在喜笑中': () => { play('say6'); }, '就生愁苦': () => { cliff.walker.face('glum'); play('low'); } }, { hold: 1.4, endHold: 2.2 }); await close();
}

async function stepByStep() {
  // 夜裡的沼地，通達人拿著燈，先試一塊石頭再踏上去；愚妄人大步往前跑，腳陷在泥裡
  riverside({ ...SKY.deepnight, stars: 1, place: 'jabbok' }, { mood: 'hold', wide: 9, near: 1.5, place: 'jabbok', reeds: 14, grass: 160 }); const careful = role('智慧人', [-1.6, -2.6], { z: 0.2, pose: 'side', speed: 0.9 }), rash = role('愚昧人', [-2.8, -4.4], { z: -0.4, pose: 'side', speed: 4 }), stones = (P2() ? [-0.6, 0.6, 1.8, 3] : [-1.4, 0.2, 1.8, 3.4, 5]).map((dx, index) => thing('rock:' + (1 + index % 4), dx, 0.1, { scale: 0.3 })), mud = thing('mudpit', [1.4, 2.4], -0.6, { scale: fit(0.6, 0.8) }); void stones; void mud; lampFor(careful); await arrive(CENTRE, '走進夜裡的沼地', { lane: 1.6, up: [4, 3.3], pitch: 12 });
  await tell(14, 16, { '得以知足': 'chime', '是話都信': () => { rash.face('up'); play('say3'); }, '步步謹慎': () => { careful.named(); bg(walkTo(careful, at(0.2, 0.6), 0.2)); play('step'); }, '遠離惡事': () => { careful.face('up'); }, '狂傲自恃': () => { bg(walkTo(rash, at(1.4, 2.4), -0.5).then(() => { play('splash'); rash.face('glum'); stirDust(rash.p.x, 20, 1.6); })); play('step'); } }, { hold: 0.9, endHold: 1 });
  const door = await changeScene(() => { village({ ...SKY.dawn, place: 'bethel' }, { start: CENTRE - 14, well: null, mood: 'psalm' }); const good = role('義人', [1.4, 2.2], { z: -1.2 }), wise = role('智慧人', [0, 0.2], { z: -0.8 }), fool = role('愚昧人', [-1.6, -2.8], { z: -0.8 }), bowing = shades([['man', at(2.8, 4.2), -0.6, 'dim'], ['scoundrel', at(3.8, 5.6), -0.8, 'ash']]); bowing.forEach(person => person.face('side', true)); standBy(CENTRE); return { good, wise, fool, bowing }; });
  await tell(17, 19, { '輕易發怒': () => { door.fool.named(); words(door.fool, [at(-4, -7), 2, 0], 'harsh'); }, '得愚昧為產業': 'low', '得知識為冠冕': () => { head(door.wise, 'garland', { scale: 0.62, dy: 1.78 }); play('chime'); glint(door.wise.p.x, 2.7, 0, '#ffd868', 24); }, '壞人俯伏': () => { door.bowing[0].face('bow'); play('thud'); }, '義人門口': () => { door.bowing[1].face('bow'); door.good.face('side'); play('horn'); } }, { hold: 0.9, endHold: 2 }); await close();
}

async function mercyToTheNeighbour() {
  // 富足人的門前站滿了朋友，隔壁的窮人坐在地上沒有人理。有一個人走過去，坐在他旁邊，把餅掰開
  village({ ...SKY.gold, place: 'jezreel' }, { start: CENTRE - 14, well: null, mood: 'city' }); const rich = role('富足人', [3, 4.6], { z: -1.2 }), friends = folk(['prince', [2.2, 3.4], -0.8, 'plum'], ['lady', [3.8, 5.8], -0.8, 'saffron'], ...(P2() ? [] : [['merchant', 7, -1, 'teal']])), poor = role('窮乏人', [-0.8, -1], { pose: 'sit' }), kind = role('義人', [8, 14], { speed: 3 }); poses(friends, 'side', index => index > 0); await arrive(CENTRE, '走到兩家的門前');
  await tell(20, 21, { '連鄰舍也恨他': () => { poor.named(); play('low'); }, '朋友最多': () => { rich.named(); dance(friends, 0.12); play('pop'); }, '這人有罪': 'thunder', '憐憫貧窮的': () => { bg(walkTo(kind, at(0.4, 0.5), -0.5, true).then(() => { kind.face('sit', true); thing('bread', [-0.2, -0.2], 0, { scale: 0.7, hidden: true }).show(0.6); play('heart'); poor.face('side'); })); play('step'); } }, { hold: 1.6 });
  await tell(22, 25, { '走入迷途': 'low', '慈愛和誠實': () => { const light = heaven(at(-0.2), { z: -1, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); }, '都有益處': 'dig', '乃致窮乏': 'say6', '自己的冠冕': 'chime', '終是愚昧': 'thud', '救人性命': () => { play('horn'); kind.face('up'); }, '施行詭詐': 'say3' }, { hold: 0.7, endHold: 2 }); await close();
}

async function aPlaceOfRefuge() {
  // 山上一座堅固的臺，孩子們跑進去；井裡的水從臺腳流出來。遠遠的平原上，許多人跟著王走
  land('dusk', 'gilead', 'psalm', { hill: 1.1, grass: 460, trees: ['oak', 'oak', 'oak', 'oak'], stars: 0.4 }); const tower = thing('strongtower', [1.8, 3], -3, { scale: fit(0.42, 0.5) }), parent = role('義人', [0.8, 1.2], { z: -1.2 }), children = folk(['boy', [-8, -13], -0.4, 'sky', 0.74], ['girl', [-9, -14], -0.6, 'rose', 0.7]), water = gush(at(0.3, 0.4), -0.6, { y: 1.2, strength: 0.5 }); void tower; children.forEach(child => { child.sp = 4; }); await arrive(CENTRE, '走到山上的臺');
  await tell(26, 27, { '大有倚靠': () => { parent.face('pray'); play('light'); }, '避難所': () => { children.forEach((child, index) => bg(walkTo(child, at(1.6 + index * 0.7, 2.6 + index), -1.8).then(() => child.face('down')))); play('step'); play('horn'); }, '生命的泉源': () => { bg(water.open(1, 1.4)); play('splash'); }, '死亡的網羅': () => { const trap = thing('noose', [-1.6, -2.4], 0.2, { scale: 0.9 }); later(1, () => { play('crack'); trap.hide(0.8); }); } }, { hold: 1, endHold: 1 });
  const plain = await changeScene(() => { land('morning', 'ephraimhills', 'city', { grass: 520, trees: ['olive', 'oak', 'olive', 'oak'] }); const king = role('國王', [1.6, 2.6], { pose: 'side' }), crowd = israelites(fit(5, 9), at(-4, -8), { z: -1.2, spacing: fit(0.9, 0.95) }), calm = role('智慧人', [3.4, 5.2], { z: -1.6, pose: 'sit' }), angry = role('愚昧人', [2.6, 4], { z: 0.3, pose: 'side' }); crowd.forEach(person => person.face('side')); standBy(CENTRE); return { king, crowd, calm, angry }; });
  await tell(28, 30, { '在乎民多': () => { plain.king.named(); cheer(plain.crowd, CENTRE); play('horn'); }, '在乎民少': () => { plain.crowd.filter((_, index) => index % 2).forEach(person => bg(walkTo(person, person.p.x - 12, person.p.z, true))); play('low'); }, '大有聰明': () => { plain.calm.named(); play('breath'); }, '大顯愚妄': () => words(plain.angry, plain.calm, 'harsh'), '肉體的生命': () => { heart(plain.calm, { colour: 'green', power: 1 }).beat(); tune([0, 2, 4]); }, '骨中的朽爛': 'low' }, { hold: 0.9, endHold: 2 }); await close();
}

async function righteousnessExaltsANation() {
  // 王從位上下來，把手伸給坐在地上的人；整座城的燈一起亮，城好像被舉起來
  cityGate({ ...SKY.dusk, place: 'salem', stars: 0.4 }, { centre: CENTRE + fit(1.6, 3.2), elders: 2, mood: 'psalm', extras: false }); const king = role('國王', [1.4, 2.2], { pose: 'side', left: true }), poor = role('窮乏人', [-0.4, -0.6], { pose: 'sit' }), servant = folk(['counsellor', [2.8, 4], -0.8, 'turquoise'])[0], light = heaven(at(1.6, 3.2), { z: -7, rest: 0.001, width: 3 }), lamps = farLights(120); await arrive(CENTRE, '走到傍晚的城門');
  await tell(31, 32, { '辱沒造他的主': () => { play('low'); poor.face('glum'); }, '尊敬主': () => { bg(walkTo(king, at(0.5, 0.6), -0.6, true).then(() => { king.face('side', true); poor.face('side'); play('heart'); })); play('step'); king.named(); }, '必被推倒': 'crash', '有所投靠': 'light' }, { hold: 1 });
  await tell(33, 35, { '聰明人心中': () => { heart(servant, { power: 0.9 }).beat(); }, '顯而易見': 'say6', '使邦國高舉': () => { bg(light.to(0.5, 2.4)); play('rise'); for (let i = 0; i < 90; i++) lamps.add(at(1.6, 3.2) + (R() - 0.5) * fit(9, 18), 2.4 + R() * 3, -4.6, '#ffd070', G.time + R() * 2, 0.16); tune([0, 2, 4, 5, 7]); }, '人民的羞辱': 'low', '蒙王恩惠': () => { king.face('side'); servant.face('bow'); }, '遭其震怒': () => { play('drum'); later(0.8, () => necklace(14)); } }, { hold: 1.1, endHold: 5 }); await close(1.8);
}

export const SCENES = [sheBuildsHerHouse, lookingForWisdom, theHeartKnowsItsOwnBitterness, stepByStep, mercyToTheNeighbour, aPlaceOfRefuge, righteousnessExaltsANation];
