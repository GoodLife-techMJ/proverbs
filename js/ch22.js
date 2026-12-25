// 箴言第二十二章：教養孩童，使他走當行的道；先祖所立的地界，你不可挪移
import { Actor, Beast, bg, fly, glint, later, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, lampOn, land, market, necklace, road, role, thing, wealth, words } from './proverbstage.js';
import { chaffWind } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cityGate, home, village } from './town.js';
import { cedarHall, riverside } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { enthroned } from './persia.js';
import { quake } from './battle.js';

async function richAndPoorMeet() {
  // 窄窄的橋上，富戶和窮人面對面。兩個人的影子在水裡一模一樣；富戶退了一步，讓他先過
  riverside({ ...SKY.morning, place: 'jordanbank' }, { mood: 'rest', wide: 8, near: 1.5, place: 'jordanbank', reeds: 10, grass: 420 }); const bridge = thing('planks', [0.6, 0.8], -0.6, { scale: fit(1, 1.3) }), rich = role('富足人', [2.6, 4.2], { z: -0.1, pose: 'side', left: true }), poor = role('窮乏人', [-1.2, -1.8], { z: -0.1, pose: 'side' }), purse = wealth([3.4, 5.4], -0.2, { stage: 2, scale: 0.4 }), crown = orbOfLight(at(-1.2, -1.8), 3, -0.2, { colour: 'gold', size: 0.36 }); void bridge; void purse; await arrive(CENTRE, '走到窄窄的橋邊', { lane: 1.6, up: [4, 3.3], pitch: 12 });
  await tell(1, 2, { '美名勝過': () => { poor.named(); crown.show(1); play('chime'); }, '在世相遇': () => { bg(walkTo(rich, at(1.3, 1.7), -0.1, true)); bg(walkTo(poor, at(-0.1, -0.1), -0.1)); play('step'); }, '耶和華所造': () => { const light = heaven(at(0.6, 0.8), { z: -0.8, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); poses([rich, poor], 'up'); } }, { hold: 1.2 });
  await tell(3, 4, { '見禍藏躲': () => { skyTo('storm', 1.4); play('thunder'); bg(walkTo(rich, at(2.4, 3.6), -0.1).then(() => rich.face('side', true))); }, '前往受害': () => { const fool = role('愚昧人', [-8, -13], { z: 0.4, speed: 5 }); bg(walkTo(fool, at(8, 13), 0.4)); play('step'); }, '心存謙卑': () => { skyTo('morning', 2); rich.face('bow'); poor.face('side'); play('heart'); }, '為賞賜': () => { bg(walkTo(poor, at(1.4, 2), -0.1)); tune([0, 2, 4, 5]); } }, { hold: 1.1, endHold: 2.4 }); await close();
}

async function theWayHeShouldGo() {
  // 父親牽著小小孩走在路上。走幾步，他長成少年；再走幾步，成了大人；最後是白頭髮的老人，走的還是同一條路
  land('dawn', 'ephraimhills', 'psalm', { hill: 1.1, grass: 560, flowers: 0.7, trees: ['olive', 'oak', 'olive', 'oak'], stars: 0.4 }); const lane = road([[at(-8, -14), 0.6], [at(-1, -2), 0.3], [at(2, 3.4), 0.3], [at(9, 16), 0]], { wide: fit(0.9, 1.2) }), thorns = [thing('thornhedge:2', [2.4, 4.6], -1.9, { scale: fit(0.44, 0.6) }), thing('huntnet:0', [0, 0], -1.6, { scale: 0.5 })], father = role('父親', [-1.9, -2.8], { z: 0, pose: 'side', speed: 1.1 }); void thorns; const ages = [['boy', 'sky', 0.56], ['boy', 'sky', 0.8], ['youth', 'sky', 1], ['man', 'sky', 1], ['elder', 'sky', 1]].map(([kind, garb, size], index) => { const person = folk([kind, [-1.2, -1.8], 0.1, garb, size])[0]; person.a.mesh.visible = index === 0; person.sp = 1.1; person.face('side'); return person; }); const grow = index => { const before = ages[index - 1], now = ages[index]; now.p.x = before.p.x; now.to = before.to; before.a.mesh.visible = false; now.a.mesh.visible = true; glint(now.p.x, 1.6, 0.3, '#ffe2a0', 16); play('pop'); }; await arrive(CENTRE, '走上天亮的路');
  await tell(5, 5, { '荊棘和網羅': 'creak', '必要遠離': () => { father.named(); play('step'); } }, { hold: 0.8 });
  await tell(6, 6, { '教養孩童': () => { bg(lane.lit(0.6, 3)); ages.forEach(person => { person.to = { x: at(3.2, 5.4), z: 0.1 }; }); bg(walkTo(father, at(-0.6, -0.4), 0).then(() => father.face('up'))); later(0.6, () => play('step')); }, '走當行的道': () => grow(1), '就是到老': () => { grow(2); later(0.8, () => grow(3)); later(1.6, () => { grow(4); skyTo('gold', 3); }); }, '也不偏離': () => { play('light'); tune([0, 2, 4, 5, 7]); } }, { endHold: 3.4 }); await close();
}

async function aGenerousEye() {
  // 債主坐在帳本後面；種壞種子的人收到一陣風暴。她把自己的午餐分成兩份，光就停在她臉上
  market('gold', 'dothan', 'city', { stalls: [3, 2, 1, 0] }); const lender = role('富足人', [2.6, 4], { z: -0.8, pose: 'sit' }), debtor = folk(['man', [1.4, 2.4], -0.6, 'clay'])[0], kind = role('才德的婦人', [-0.8, -1.2], { pose: 'side', left: true }), poor = folk(['boy', [-1.8, -2.6], -0.5, 'dim', 0.74])[0]; debtor.face('bow'); poor.face('side'); await arrive(CENTRE, '走進傍晚的市集');
  await tell(7, 9, { '債主的僕人': () => { play('clang'); debtor.face('bow'); }, '必收災禍': () => { chaffWind(CENTRE, { seconds: 1.8, rate: 40 }); play('wind'); }, '也必廢掉': 'crack', '眼目慈善': () => { kind.named(); play('heart'); }, '食物分給窮人': () => { const gift = new Actor('bread', kind.p.x, -0.2, { y: 1.6, scale: 0.5, sink: 0, shadow: false }); bg(fly(gift, () => [poor.p.x, 1.4, -0.2], 0.8, 0.8).then(() => gift.remove())); play('pop'); const light = heaven(at(-1.2, -1.8), { z: -0.8, rest: 0.001, width: 1 }); bg(light.to(0.55, 2)); play('light'); } }, { hold: 1 });
  const scoffer = role('褻慢人', [0.4, 0.8], { z: -1, hidden: true });
  await tell(10, 12, { '趕出褻慢人': () => { scoffer.appear(0.4); scoffer.sp = 3.4; bg(walkTo(scoffer, at(9, 14), -0.2)); play('step'); }, '也必止息': () => { play('breath'); debtor.face('up'); }, '與他為友': () => { play('horn'); tune([0, 2, 4, 5]); }, '眷顧聰明人': 'star', '奸詐人的言語': 'crash' }, { hold: 0.9, endHold: 2.2 }); await close();
}

async function thereIsALionOutside() {
  // 懶惰人躲在門後面，指著外面說有獅子。牆上好大一個影子，張著嘴；走近一看，是一隻小羊在打呵欠
  village({ ...SKY.noon, place: 'dan' }, { start: CENTRE - 14, well: null, mood: 'pipe' }); const lazy = role('懶惰人', [1.8, 3], { z: -1.6 }), lamb = new Beast('sheep', at(-0.8, -1.2), 0.2, { s: 0.6 }), shadow = new Actor('beast:lion', at(-0.2, -0.4), -3.2, { y: 0.75, scale: fit(1.5, 2), shadow: false, birth: 0.001 }); lamb.t = 999; shadow.mat.color.set('#1c1410'); lazy.face('side', true); await arrive(CENTRE, '走到懶惰人的門口');
  await tell(13, 13, { '懶惰人說': () => { lazy.named(); play('say5'); }, '有獅子': () => { bg(shadow.birth(0.8)); play('roar'); quake(0.06, 0.8); bg(walkTo(lazy, at(2.4, 3.8), -2.2).then(() => lazy.face('side', true))); }, '必被殺': () => { later(0.8, () => { bg(tween(1, t => { shadow.u.uBirth.value = Math.max(0.001, 1 - t); })); play('sheep'); lamb.a.anim = true; const from = lamb.p.x; bg(tween(1.6, t => { lamb.p.x = from + t * 1.2; }).then(() => { lamb.a.anim = false; })); }); } }, { hold: 2.8 });
  await tell(14, 16, { '口為深坑': 'low', '孩童的心': () => { const child = folk(['boy', [-7, -11], 0.6, 'sky', 0.72])[0], father = role('父親', [-8, -12.4], { z: 0.4, speed: 2.4 }); bg(walkTo(child, at(-0.4, -0.4), 0.6).then(() => child.face('up'))); bg(walkTo(father, at(-1.6, -2.2), 0.4).then(() => father.face('side'))); play('step'); }, '遠遠趕除': 'heart', '都必缺乏': 'low' }, { hold: 1, endHold: 2.2 }); await close();
}

async function wordsOfTheWise() {
  // 夜裡的書房，老人把話一句一句寫下來，交給坐在對面的年輕人；字從紙上浮起來，亮在他們中間
  cedarHall({ throne: 60, mood: 'strings' }); const wise = role('智慧人', [1.5, 2.2], { pose: 'side', left: true }), young = role('兒子', [-0.8, -1.2], { pose: 'side' }), desk = thing('writingtable', [0.5, 0.7], -0.4, { scale: 0.74 }), scroll = thing('openscroll', [0.4, 0.5], -1.4, { y: fit(3.2, 2.8), scale: fit(0.8, 1), hidden: true, glow: 0.3 }); void desk; lampOn([2.9, 4.4], -1.2); await arrive(CENTRE, '走進夜裡的書房');
  await tell(17, 19, { '側耳聽受': () => { wise.named(); words(wise, young); }, '嘴上咬定': () => { young.face('up'); play('say1'); }, '倚靠耶和華': () => { poses([wise, young], 'pray'); play('light'); } }, { hold: 0.9 });
  await tell(20, 21, { '寫給你嗎': () => { wise.face('side', true); young.face('side'); play('scribble'); scroll.show(1.2, 'light'); }, '真言的實理': () => { glint(scroll.p.x, scroll.p.y + 1, -1.2, '#ffe2a0', 40); }, '回覆那打發': () => { holding(young, 'bookroll', { dx: 0.46, dy: 0.5, scale: 0.44 }); young.face('up'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2, endHold: 2.6 }); await close();
}

async function doNotRobThePoor() {
  // 城門口，影子伸手去拿窮人的袋子；光落在窮人頭上，影子的手縮回去。生氣的人從火堆旁邊走過，他拉住自己的弟弟
  cityGate({ ...SKY.morning, place: 'shephelah' }, { centre: CENTRE + fit(1.2, 2.8), elders: 1, mood: 'hold', extras: false }); const poor = role('窮乏人', [0.2, 0.4], {}), bag = thing('sack:1', [0.9, 1.2], -0.3, { scale: 0.5 }), robber = shades([['merchant', at(2.4, 3.4), -0.6, 'plum']])[0], light = heaven(at(0.2, 0.4), { z: -1, rest: 0.001, width: 1 }); robber.face('side', true); await arrive(CENTRE, '走到城門口');
  await tell(22, 23, { '搶奪他的物': () => { bg(walkTo(robber, at(1.5, 2), -0.5, true)); bag.to(at(1.3, 1.7), undefined, 0.8); play('step'); }, '欺壓困苦人': () => { poor.face('glum'); play('low'); }, '為他辨屈': () => { bg(light.to(0.6, 1.4)); play('light'); play('horn'); bag.to(at(0.7, 0.9), undefined, 0.8); poor.face('up'); }, '那人的命': () => { bg(walkTo(robber, at(9, 14), -0.5)); play('thunder'); } }, { hold: 1.1 });
  const angry = role('愚昧人', [-7, -11], { speed: 3.6 }), friend = role('兒子', [-1.6, -2.4], { pose: 'side', left: true, hidden: true }); friend.appear(0.4);
  await tell(24, 25, { '好生氣的人': () => { bg(walkTo(angry, at(-2.6, -3.8), -0.4).then(() => words(angry, [at(4), 2, 0], 'harsh'))); play('step'); }, '不可與他來往': () => { bg(walkTo(friend, at(-0.8, -1), -0.5).then(() => friend.face('side'))); play('breath'); }, '陷在網羅裡': () => { thing('noose', [-2.6, -3.8], 0, { scale: 0.9 }); play('creak'); angry.face('glum'); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function theAncientLandmark() {
  // 有人連床都被搬走了。田界的老石頭上長了青苔，誰也不去動它。最後，做事勤快的人被請進王宮
  home({ hemiI: 0.8, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'pipe', door: 22, day: true, lamps: [CENTRE - 6] }); const bed = thing('cot', [1.4, 1.8], -1, { scale: 0.9 }), man = folk(['man', [0.2, 0.2], -0.5, 'moss'])[0], takers = shades([['merchant', at(3.2, 4.6), -0.8, 'plum']]); man.face('side'); takers[0].face('side', true); await arrive(CENTRE, '走進只剩一張床的家');
  await tell(26, 27, { '擊掌': 'clang', '你睡臥的床': () => { bed.to(at(9, 14), undefined, 2.6); bg(walkTo(takers[0], at(10, 15), -0.8)); play('creak'); man.face('glum'); } }, { hold: 1.2, endHold: 0.8 });
  const border = await changeScene(() => { land('gold', 'ephrath', 'rest', { grass: 520, flowers: 0.6, trees: ['olive', 'olive', 'olive', 'fig'] }); const stone = thing('landmark', [0.6, 0.8], -0.6, { scale: 1 }), family = folk(['elder', [-0.8, -1.2], -0.6, 'wool'], ['boy', [-1.7, -2.4], -0.4, 'sky', 0.72]); poses(family, 'side'); standBy(CENTRE); return { stone, family }; });
  await tell(28, 28, { '先祖所立': () => { glint(border.stone.p.x, 1.6, -0.2, '#ffe2a0', 24); play('chime'); words(border.family[0], border.family[1]); }, '不可挪移': () => { play('thud'); } }, { endHold: 0.8 });
  const palace = await changeScene(() => { ivoryHouse({ centre: CENTRE, throne: at(2, 3.4), mood: 'psalm' }); const king = role('國王', [2, 3.4], { z: -2 }), worker = role('殷勤人', [-6, -11], { z: -0.7, speed: 2.4 }); enthroned(king, king.p.x, -2); standBy(CENTRE); return { king, worker }; });
  await tell(29, 29, { '辦事殷勤': () => { bg(walkTo(palace.worker, at(0.4, 0.8), -0.8).then(() => { palace.worker.face('side'); palace.worker.named(); })); play('step'); }, '君王面前': () => { play('horn'); palace.king.named(); }, '下賤人面前': () => { later(0.4, () => { necklace(22); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1, endHold: 5 }); await close(1.8);
}

export const SCENES = [richAndPoorMeet, theWayHeShouldGo, aGenerousEye, thereIsALionOutside, wordsOfTheWise, doNotRobThePoor, theAncientLandmark];
