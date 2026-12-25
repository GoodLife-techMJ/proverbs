// 箴言第二十四章：房屋因智慧建造；義人雖七次跌倒，仍必興起；懶惰人的田地
import { Actor, P2, R, T, bg, fly, later, onUpdate, petals, play, tween } from './kit.js';
import { CENTRE, at, collapse, fit, folk, heart, houseOfWisdom, lampOn, land, necklace, raise, role, sparks, thing, words } from './proverbstage.js';
import { cord, stirDust } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { growingVine, orbOfLight } from './psalmstories.js';
import { growUp } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, home, roofHouse } from './town.js';
import { lieDown } from './handy.js';
import { cheer, rainfall, royalHall, saulsCamp, strike } from './kingdom.js';
import { riverside } from './citadel.js';
import { dance } from './choir.js';
import { enthroned } from './persia.js';

async function aHouseBuiltByWisdom() {
  // 一磚一磚蓋起來的房子，牆站穩了；推開門，一間一間屋子裡擺滿書卷、布匹、油和糧食
  land('morning', 'buildsite', 'land', { hill: 0.8, grass: 420, trees: ['olive', 'olive'] }); const house = houseOfWisdom(at(1, 1.8), -4.2, { scale: fit(0.5, 0.76), built: 0 }), builder = role('智慧人', [-1.4, -2.2], { pose: 'side' }), wicked = shades([['man', at(-2.6, -4.4), -1.6, 'dim'], ['scoundrel', at(3.4, 6.6), -1.2, 'ash']]); await arrive(CENTRE, '走到正在蓋房子的地方', { up: [4, 3.2] });
  await tell(1, 2, { '不要嫉妒惡人': () => { wicked.forEach(person => person.face('up')); play('say6'); }, '圖謀強暴': () => { wicked.forEach(person => person.leave(1.4)); play('low'); } }, { hold: 0.8 });
  await tell(3, 3, { '智慧建造': () => { builder.named(); house.wallUp(1.4); }, '聰明立穩': () => { for (let i = 0; i < 7; i++) later(i * 0.28, () => house.raisePillar(i)); later(2.2, () => house.roofOn(1)); } }, { hold: 3 });
  const inside = await changeScene(() => { home({ hemiI: 0.96, keyI: 0.8 }, { centre: CENTRE, table: false, family: false, mood: 'psalm', door: 24, day: true, lamps: [CENTRE - 6] }); const goods = [['storeshelf', [-1.2, -3], -1.8, 0.66], ['clothroll:0', [0.4, -0.8], -1, 0.7], ['clothroll:1', [1.1, 0.4], -1, 0.7], ['oiljar', [1.9, 1.8], -1, 0.6], ['gemchest', [2.8, 3.2], -1.2, 0.7], ['bookroll', [0.8, 0], -0.4, 0.6], ['sack:1', [3.8, 5], -1, 0.7]].map(([art, spot, z, scale]) => thing(art, spot, z, { scale, hidden: true })); standBy(CENTRE); return { goods }; });
  await tell(4, 4, { '充滿各樣': () => { inside.goods.forEach((item, index) => later(index * 0.28, () => item.show(0.5))); }, '寶貴的財物': () => tune([0, 2, 4, 5, 7]) }, { endHold: 2.6 }); await close();
}

async function strengthUponStrength() {
  // 帳棚裡，許多謀士圍著地圖；城門口，愚昧人張開嘴，看看四周，又閉上了
  saulsCamp({ ...SKY.dawn, place: 'gilead' }, { tents: 4 }); const captain = folk(['officer', [1, 1.4], -0.8, 'iron'])[0], council = folk(['elder', [-0.6, -1], -0.7, 'wool'], ['judge', [2.4, 3.6], -0.7, 'teal'], ['scribe', [0.2, 0.2], -1.4, 'sky']), map = thing('spread', [0.8, 1.2], 0, { scale: 0.7 }); void map; council[0].face('side'); council[1].face('side', true); await arrive(CENTRE, '走進清早的軍營');
  await tell(5, 6, { '大有能力': () => { cheer([captain], CENTRE); play('drum'); }, '力上加力': () => { heart(captain, { power: 1.1 }).beat(); }, '謀士眾多': () => { council.forEach((person, index) => later(index * 0.4, () => words(person, [at(0.8, 1.2), 1.4, 0.2], 'good', { count: 12 }))); }, '人便得勝': 'horn' }, { hold: 0.9, endHold: 0.8 });
  const gate = await changeScene(() => { cityGate({ ...SKY.morning, place: 'hebron' }, { centre: CENTRE + fit(1.4, 3), elders: 3, mood: 'hold' }); const fool = role('愚昧人', [-0.4, -0.8], { pose: 'side' }), high = orbOfLight(at(1, 1.6), fit(8, 6.2), -4, { colour: 'gold', size: 0.6 }), schemer = shades([['scoundrel', at(-2.4, -4), -1.4, 'dim']])[0]; standBy(CENTRE, { up: [4.2, 3.4] }); return { fool, high, schemer }; });
  await tell(7, 9, { '智慧極高': () => { gate.high.show(1); play('star'); }, '非愚昧人': () => { gate.fool.named(); cheer([gate.fool], CENTRE); }, '不敢開口': () => { gate.fool.face('down'); play('breath'); }, '必稱為奸人': () => { gate.schemer.face('glum'); play('low'); }, '為人所憎惡': 'thunder' }, { hold: 1, endHold: 2 }); await close();
}

async function rescueThoseBeingTakenAway() {
  // 下大雨的河邊，水把一個人沖走。大家都說沒看見；有一個人跳下岸，抓住他的手，拉上來
  riverside({ ...SKY.storm, place: 'jabbok' }, { mood: 'flood', wide: 9, near: 1.5, place: 'jabbok', reeds: 6, grass: 260 }); const rain = rainfall(), drowning = folk(['youth', [-3.6, -6], -2.6, 'clay'])[0], hero = role('義人', [0.2, 0.2], { pose: 'side', speed: 4 }), idle = folk(['merchant', [2.4, 3.8], -0.6, 'plum'], ['lady', [3.4, 5.2], -0.7, 'saffron']); rain.fall(0.8, 0.2); poses(idle, 'up'); drowning.face('side'); drowning.p.y = -0.6; onUpdate(() => { if (!drowning.saved) drowning.p.y = -0.4; }); await arrive(CENTRE, '走到漲水的河邊', { lane: 1.6, up: [4, 3.3], pitch: 12 });
  await tell(10, 11, { '患難之日': () => { play('thunder'); strike(at(6, 10)); }, '力量就微小': () => { idle.forEach(person => person.face('down')); }, '拉到死地': () => { play('splash'); const from = drowning.p.x; bg(tween(3.4, t => { drowning.p.x = from + (at(0.8, 1) - from) * t; }, t => t)); }, '你要解救': () => { play('horn'); hero.named(); bg(walkTo(hero, at(0.8, 0.9), -1.1).then(() => hero.face('up'))); }, '你須攔阻': () => { later(0.4, () => { const line = cord(() => [hero.p.x, 1.6, -1], () => [drowning.p.x, 1, -2.4], { slack: 0.2 }); later(1, () => { drowning.saved = true; play('bigsplash'); bg(tween(0.8, t => { drowning.p.z = -2.6 + t * 1.9; drowning.p.y = -0.4 + t * 1.15; }).then(() => { drowning.p.y = 0.75; drowning.face('sit'); play('heart'); line.fall?.(); })); }); }); } }, { hold: 1.8 });
  await tell(12, 12, { '我未曾知道': () => { idle.forEach(person => person.face('up')); play('say3'); }, '衡量人心': () => { rain.fall(0.2, 2); const light = heaven(CENTRE, { z: -2, rest: 0.001, width: 2.4 }); bg(light.to(0.5, 2)); play('light'); }, '保守你命': () => { idle.forEach(person => person.face('bow')); }, '報應各人': 'low' }, { endHold: 2.4 }); await close();
}

async function eatHoneyMySon() {
  // 樹洞裡的蜂房，金黃的蜜滴在孩子手心。他嘗了一口，整個人亮起來；父親說，智慧也是這樣
  land('gold', 'orchard', 'rest', { grass: 700, flowers: 1.2, trees: ['oak', 'apple', 'oak', 'oak'] }); const tree = thing('tree:oak:3', [1.8, 2.6], -1.6, { scale: fit(0.8, 1) }), comb = thing('honeycomb', [1.4, 2], -0.8, { y: 2.6, scale: 0.56 }), child = folk(['boy', [0.4, 0.8], -0.4, 'sky', 0.8])[0], father = role('父親', [-0.8, -0.8], { pose: 'side' }); void tree; child.face('side'); await arrive(CENTRE, '走到有蜂房的樹下');
  await tell(13, 14, { '你要吃蜜': () => { play('bees'); }, '蜂房下滴': () => { for (let i = 0; i < 24; i++) later(i * 0.1, () => sparks().emit({ x: comb.p.x - 0.3 + (R() - 0.5) * 0.4, y: comb.p.y, z: -0.5, vy: -0.4, g: 2, life: 1.3, size: 0.11, color: '#ffc040', bright: 1.3 })); child.face('up'); }, '便覺甘甜': () => { dance([child], 0.3); play('chime'); }, '得了智慧': () => { words(father, child); heart(child, { power: 1.1 }).beat(); }, '必有善報': 'light', '不致斷絕': () => { petals(22, CENTRE, 14); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function sevenTimesHeRises() {
  // 山路上他跌倒，又站起來；七顆星一顆一顆亮。對面的人滑了一跤，他沒有笑，伸出手去。遠處，惡人的燈滅了
  land('night', 'zagros', 'strings', { hill: 1.3, grass: 180, flowers: 0, trees: ['rock:1', 'rock:3', 'rock:2', 'acacia'], stars: 0.8 }); const good = role('義人', [-1.6, -2.6], { pose: 'side', speed: 1.4 }), marks = Array.from({ length: 7 }, (_, index) => orbOfLight(at(-2.4 + index * 0.8, -4 + index * 1.34), fit(6.6, 5) + Math.sin(index / 6 * Math.PI) * 0.6, -4, { colour: 'gold', size: fit(0.32, 0.42) })), lurker = shades([['scoundrel', at(3.2, 5.4), -1.4, 'dim']])[0]; lurker.face('side', true); await arrive(CENTRE, '走上夜裡的山路', { up: [4.2, 3.4] });
  await tell(15, 16, { '不要埋伏': 'low', '安居之所': 'heart', '七次跌倒': () => { let step = 0; const stumble = () => { if (step >= 7) return; const index = step++; good.face('bow'); play('thud'); stirDust(good.p.x, 10, 1); later(0.42, () => { good.face('up'); marks[index].show(0.4); play('chime'); later(0.34, stumble); }); }; stumble(); }, '仍必興起': () => { play('horn'); }, '禍患傾倒': () => { later(1.4, () => { lurker.face('bow'); play('crash'); }); } }, { hold: 4 });
  const rival = shades([['man', at(1.4, 2.2), -0.5, 'dim']])[0]; rival.face('side', true);
  await tell(17, 18, { '你仇敵跌倒': () => { rival.face('bow'); play('thud'); stirDust(rival.p.x, 14, 1); }, '不要快樂': () => { good.face('side'); play('breath'); }, '就不喜悅': 'low', '轉過來': () => { bg(walkTo(good, at(0.5, 1.2), -0.5).then(() => { good.face('side'); bg(tween(1.4, t => { rival.a.mat.color.lerp(new T.Color('#ffffff'), t * 0.2); })); rival.face('side', true); play('heart'); })); play('step'); } }, { hold: 1.4 });
  const lamp = lampOn([3.4, 5.6], -1.8);
  await tell(19, 20, { '心懷不平': 'breath', '也必熄滅': () => { lamp.out(); } }, { hold: 0.9, endHold: 2.4 }); await close();
}

async function prepareYourWorkOutside() {
  // 審判的人不看面子。田裡的活先做好，木頭石頭先排整齊，最後才蓋房子；他還把一塊餅給了從前欺負他的人
  royalHall({ throne: at(2.2, 3.6), mood: 'city' }); const king = role('國王', [2.2, 3.6], { z: -2 }), judge = folk(['judge', [0.6, 0.8], -0.9, 'wool'])[0], pair = folk(['prince', [-0.8, -1], -0.6, 'plum'], ['man', [-1.8, -2.4], -0.7, 'clay']); enthroned(king, king.p.x, -2); poses(pair, 'side'); judge.face('side', true); await arrive(CENTRE, '走進審判的地方');
  await tell(21, 26, { '敬畏耶和華': () => { poses(pair, 'bow'); play('horn'); }, '忽然而起': 'thunder', '看人情面': () => { judge.face('side', true); play('say3'); }, '你是義人': () => { words(judge, pair[0], 'false'); play('low'); }, '必得喜悅': () => { words(judge, pair[0], 'good'); pair[0].face('glum'); }, '臨到他': () => { const light = heaven(judge.p.x, { z: -1.2, rest: 0.001, width: 0.9 }); bg(light.to(0.5, 2)); play('light'); }, '與人親嘴': 'heart' }, { hold: 0.7, endHold: 0.8 });
  const site = await changeScene(() => { land('morning', 'fields', 'land', { grass: 300, trees: ['poplar', 'olive', 'poplar', 'olive'] }); const worker = role('殷勤人', [-0.8, -1.2], { pose: 'dig' }), goods = [thing('planks', [0.6, 0.8], -0.8, { scale: 0.7, hidden: true }), thing('sheaf', [-2, -3], -0.7, { scale: 0.7, hidden: true })], house = roofHouse(at(2.6, 4.6), { scale: fit(0.66, 0.86) }), old = shades([['man', at(-3, -5), -0.4, 'dim']])[0]; house.mesh.scale.y = 0.05; standBy(CENTRE); return { worker, goods, house, old }; });
  await tell(27, 29, { '預備工料': () => { site.worker.named(); site.goods[0].show(0.6); play('clang'); }, '辦理整齊': () => { site.goods[1].show(0.6); }, '建造房屋': () => { bg(raise(site.house, 2.4)); tune([0, 2, 4, 5]); }, '欺騙人': 'low', '人怎樣待我': () => { bg(walkTo(site.old, at(-1.9, -2.6), -0.4).then(() => site.old.face('side'))); play('step'); }, '報復他': () => { site.worker.face('side', true); const gift = new Actor('bread', site.worker.p.x, -0.2, { y: 1.6, scale: 0.46, sink: 0, shadow: false }); bg(fly(gift, () => [site.old.p.x, 1.4, -0.2], 0.8, 0.7).then(() => gift.remove())); play('heart'); } }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function theSluggardsVineyard() {
  // 荊棘長滿了葡萄園，石牆塌了一半，那個人還在屋簷下睡。旅人站在外面看了很久，天慢慢黑下來
  land('gold', 'vineland', 'grief', { hill: 0.9, grass: 420, trees: ['olive', 'olive'] }); const walls = (P2() ? [-1.8, 3.4] : [-3.4, 2.4, 6.4]).map(dx => thing('rubblewall', dx, -0.8, { scale: fit(0.6, 0.76) })), weeds = (P2() ? [-0.8, 0.8, 2] : [-1.6, 0.6, 3.6, 5.6]).map((dx, index) => thing('thornhedge:' + (1 + index), dx, -1.6, { scale: fit(0.5, 0.62) })), nettles = (P2() ? [0, 1.6, 2.8] : [-0.6, 1.8, 3, 4.8]).map((dx, index) => thing(index % 2 ? 'thistle' : 'thornbush', dx, -0.5 - index % 2 * 0.3, { scale: 0.6, hidden: true })), vine = growingVine(at(1.8, 2.8), -2.6, { stage: 3, scale: fit(0.5, 0.7) }), lazy = role('懶惰人', [2.8, 4.6], { z: -2 }); void walls; void weeds; void vine; lieDown(lazy); const robber = shades([['officer', at(9, 14), -0.4, 'iron']])[0]; await arrive(CENTRE, '走過一片葡萄園');
  await tell(30, 32, { '懶惰人的田地': () => { lazy.named(3); play('breath'); }, '荊棘長滿': () => { nettles.forEach((weed, index) => later(index * 0.3, () => { weed.show(0.6, index ? null : 'crackle'); bg(growUp(weed, 1)); })); }, '石牆也坍塌': () => { collapse(walls[walls.length - 1], 1.2, 0.05); }, '留心思想': () => { play('low'); }, '領了訓誨': 'chime' }, { hold: 1.2 });
  await tell(33, 34, { '再睡片時': () => { skyTo('dusk', 4); play('breath'); }, '躺臥片時': () => { skyTo('night', 4, { stars: 1.4 }); }, '強盜速來': () => { robber.sp = 1.4; bg(walkTo(robber, at(3.4, 5.6), -0.8, true)); play('step'); }, '拿兵器的人': () => { play('clang'); later(0.8, () => necklace(24)); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [aHouseBuiltByWisdom, strengthUponStrength, rescueThoseBeingTakenAway, eatHoneyMySon, sevenTimesHeRises, prepareYourWorkOutside, theSluggardsVineyard];
