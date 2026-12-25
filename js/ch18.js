// 箴言第十八章：人口中的言語如同深水；耶和華的名是堅固臺；有一朋友比弟兄更親密
import { G, R, bg, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, market, necklace, role, thing, wealth, words } from './proverbstage.js';
import { poses, skyTo, tune, wideWater } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { bonfire, cityGate, roofHouse } from './town.js';
import { head } from './handy.js';
import { rainfall } from './kingdom.js';
import { farLights, quake } from './battle.js';

async function deepWaters() {
  // 一個人離開大家，自己走到湖邊。湖水很深，星星沉在裡面；智慧的泉源從岸上流進來，水面亮了
  wideWater({ ...SKY.night, stars: 1.4 }, { mood: 'night', near: -1.2 }); const loner = role('褻慢人', [1.4, 2.4], { z: 1.4, pose: 'side' }), depth = farLights(140); await arrive(CENTRE, '走到很深的湖邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(1, 3, { '獨自尋求': () => { loner.named(); loner.face('up'); play('low'); }, '顯露心意': 'say6', '辱罵同到': () => { words(loner, [at(6, 11), 2, 0], 'harsh'); } }, { hold: 0.9 });
  await tell(4, 5, { '如同深水': () => { for (let i = 0; i < 90; i++) depth.add(CENTRE + (R() - 0.5) * fit(9, 18), 0.1 - R() * 0.3, -2 - R() * 7, i % 3 ? '#4c8cf0' : '#a0d0ff', G.time + R() * 2, 0.2); play('splash'); }, '湧流的河水': () => { const stream = farLights(200); for (let i = 0; i < 160; i++) { const t = i / 160; stream.add(CENTRE - fit(5, 9) + t * fit(9, 17), 0.3 + Math.sin(t * 7) * 0.12, -1.6 - t * 3 + (R() - 0.5) * 0.5, i % 2 ? '#ffe8a0' : '#c8f0ff', G.time + t * 2.6, 0.2); } play('splash'); tune([0, 2, 4, 5, 7]); }, '都為不善': 'low' }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function aFoolsLips() {
  // 愚昧人一張嘴，話變成一張網，自己走進去了；傳舌的人端著小點心，一口一口餵給聽的人
  market('noon', 'laish', 'pipe', { stalls: [0, 3, 1, 2] }); const fool = role('愚昧人', [0.2, 0.2], { pose: 'side' }), gossip = folk(['merchant', [2.6, 4], -0.5, 'plum'], ['woman', [3.7, 5.4], -0.5, 'rose']), net = thing('huntnet:1', [-1.4, -2.2], -1.2, { scale: fit(0.46, 0.6), hidden: true }), waster = role('懶惰人', [-2.6, -4.4], { z: -0.4, pose: 'sit' }); gossip[0].face('side'); gossip[1].face('side', true); await arrive(CENTRE, '走進中午的市場');
  await tell(6, 7, { '張嘴啟爭端': () => { fool.named(); words(fool, [at(4), 2, 0], 'harsh', { count: 50 }); }, '招鞭打': 'drum', '自取敗壞': 'low', '生命的網羅': () => { net.show(0.8, 'creak'); fool.face('side', true); bg(walkTo(fool, at(-1.4, -2.2), -0.9, true).then(() => fool.face('glum'))); play('step'); } }, { hold: 1.1 });
  await tell(8, 9, { '如同美食': () => { const plate = thing('raisincakes', [3.1, 4.7], -0.2, { y: 1.5, scale: 0.4, hidden: true }); plate.show(0.5); }, '人的心腹': () => { words(gossip[0], gossip[1], 'false'); }, '做工懈怠': () => { waster.named(); play('breath'); }, '為弟兄': 'thud' }, { hold: 1, endHold: 2 }); await close();
}

async function theNameOfTheLord() {
  // 夜裡的平原起了暴風。山上一座臺，燈亮著，他跑進去，門關上，安靜了；對面的人把金子堆成一道牆，風一吹就散
  land('storm', 'gilead', 'war', { hill: 1.2, grass: 300, trees: ['oak', 'rock:2'] }); const tower = thing('strongtower', [2.2, 3.8], -2.8, { scale: fit(0.5, 0.6) }), runner = role('義人', [-1.6, -2.4], { pose: 'side', speed: 4 }), rich = role('富足人', [-0.4, -0.8], { z: -1.8 }), wall = wealth([0.6, 0.6], -1.6, { stage: 5, scale: 0.7 }), light = heaven(at(2.2, 3.8), { z: -3.4, rest: 0.2, width: 1.4 }), rain = rainfall(); rain.fall(0.7, 0.2); void tower; await arrive(CENTRE, '走進暴風裡');
  await tell(10, 10, { '堅固臺': () => { bg(light.to(0.7, 1.6)); play('horn'); glint(at(2.2, 3.8), 5, -2.4, '#ffe2a0', 40); }, '奔入便得安穩': () => { runner.named(); bg(walkTo(runner, at(2.2, 3.8), -1.9).then(() => { runner.face('down'); play('thud'); heart(runner, { power: 0.9 }); })); play('step'); } }, { hold: 1.8 });
  await tell(11, 12, { '富足人的財物': () => { rich.named(); play('clang'); }, '猶如高牆': () => { play('wind'); quake(0.1, 1.2); later(0.6, () => wall.to(3)); later(1.2, () => wall.to(1)); later(1.8, () => wall.to(0)); }, '人心驕傲': 'low', '必有謙卑': () => { bg(rain.fall(0, 2)); skyTo('dawn', 3); runner.face('pray'); play('light'); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function hearBothSides() {
  // 城門口審事情：第一個人說得很有道理，大家點頭；第二個人走進來，拿出一樣東西，事情就翻過來了
  cityGate({ ...SKY.morning, place: 'bethlehem' }, { centre: CENTRE + fit(1.2, 2.6), elders: 3, mood: 'hold' }); const judge = role('智慧人', [0.8, 1.2], { z: -1 }), first = folk(['merchant', [-1, -1.6], -0.5, 'plum'])[0], second = role('鄰舍', [8, 13], { speed: 3 }), hasty = role('愚昧人', [-2.4, -4], { z: -1 }), scale = thing('balance:0', [2.4, 3.6], -1.2, { scale: fit(0.26, 0.32) }); first.face('side'); await arrive(CENTRE, '走到審事情的城門口');
  await tell(13, 15, { '先回答的': () => { hasty.named(); words(hasty, judge, 'many'); }, '愚昧和羞辱': () => { hasty.face('glum'); play('thud'); }, '心能忍耐': 'breath', '誰能承當': 'low', '聰明人的心': () => { heart(judge, { power: 0.9 }).beat(); }, '求知識': () => { judge.named(); judge.face('side', true); } }, { hold: 0.7 });
  await tell(16, 18, { '為他開路': () => { const gift = thing('goldvessel', [-0.4, -0.8], 0, { scale: 0.5, hidden: true }); gift.show(0.6); later(2.4, () => gift.hide(0.6)); }, '似乎有理': () => { words(first, judge); scale.setArt('balance:1'); play('creak'); }, '鄰舍來到': () => { bg(walkTo(second, at(2, 2.8), -0.5, true).then(() => { second.face('side', true); words(second, judge, 'kind'); })); play('step'); judge.face('side'); }, '察出實情': () => { later(0.6, () => { scale.setArt('balance:2'); play('clang'); first.face('glum'); }); }, '止息爭競': () => { scale.setArt('balance:0'); play('pop'); tune([0, 2, 4]); } }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function harderThanAStrongCity() {
  // 兩個弟兄隔著一道上了門閂的門，一個在裡面，一個在外面。果子在樹上，生死在一句話裡；門閂慢慢抽開
  land('dusk', 'jabbok', 'strings', { hill: 0.9, grass: 420, trees: ['olive', 'olive'], stars: 0.4 }); const gate = thing('greatgate', [0.7, 1], -2.2, { scale: fit(0.42, 0.52) }), leaves = thing('doorleaf', [0.7, 1], -1.9, { scale: fit(0.62, 0.76) }), inside = folk(['man', [2.4, 3.6], -0.6, 'moss'])[0], outside = folk(['man', [-0.8, -1.4], -0.6, 'clay'])[0], tree = thing('tree:apple:1', [4, 6.8], -2.4, { scale: fit(0.6, 0.8) }); void gate; void tree; inside.face('side'); outside.face('side', true); await arrive(CENTRE, '走到關著的門前');
  await tell(19, 21, { '弟兄結怨': () => { play('thud'); }, '堅寨的門閂': () => { play('clang'); glint(at(0.7, 1), 2.2, -1.6, '#c8a878', 16); }, '所結的果子': () => { play('pop'); glint(at(4, 6.8), 3.4, -2, '#f07050', 20); }, '生死在舌頭': () => { outside.face('side'); words(outside, inside, 'kind'); }, '必吃它': () => { bg(tween(1.6, t => { leaves.mesh.scale.x = 1 - t * 0.86; })); play('creak'); later(1, () => { inside.face('side', true); bg(walkTo(inside, at(1.8, 2.4), -0.5, true)); play('heart'); tune([0, 2, 4, 5]); }); } }, { hold: 1.2, endHold: 2.8 }); await close();
}

async function aFriendCloserThanABrother() {
  // 家門口的婚禮；門外窮人說哀求的話。很多朋友來來去去，最後夜深了，只剩一個還坐在他旁邊
  land('gold', 'hebron', 'pipe', { grass: 560, flowers: 1, trees: ['olive', 'fig', 'olive', 'olive'] }); roofHouse(at(2.8, 4.8), { scale: fit(0.8, 1) }); const bride = folk(['maid', [1.2, 1.8], -0.7, 'linen'])[0], groom = folk(['youth', [0.2, 0.6], -0.7, 'azure'])[0], poor = role('窮乏人', [-1.4, -2.2], { pose: 'side' }), rich = role('富足人', [3.4, 5.4], { z: -0.9, pose: 'side', left: true }); head(bride, 'garland', { scale: 0.6, dy: 1.74 }); groom.face('side'); bride.face('side', true); await arrive(CENTRE, '走到辦婚禮的門口');
  await tell(22, 23, { '得著賢妻': () => { petals(30, CENTRE, 14); tune([0, 2, 4, 5, 7]); play('chime'); }, '恩惠': () => { const light = heaven(at(0.7, 1.2), { z: -1.2, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); poses([bride, groom], 'up'); }, '哀求的話': () => { words(poor, rich, 'kind', { count: 12 }); }, '威嚇的話': () => { words(rich, poor, 'harsh'); poor.face('glum'); } }, { hold: 1.1, endHold: 1 });
  const late = await changeScene(() => { land('dusk', 'mamre', 'strings', { grass: 480, trees: ['oak', 'olive', 'oak', 'oak'], stars: 0.6 }); bonfire(at(1.3, 1.6), -0.8, 0.8); const man = role('義人', [0.3, 0.2], { pose: 'sit' }), close1 = role('朋友', [2.3, 3], { pose: 'sit', left: true }), crowd = folk(['merchant', [-1, -1.6], -1, 'plum'], ['youth', [3.4, 4.6], -1.2, 'moss'], ['prince', [-2, -3], -1.3, 'crimson'], ['man', [1.2, 1.4], -2, 'clay']); poses(crowd, 'sit'); standBy(CENTRE, { up: [4.2, 3.4] }); return { man, friend: close1, crowd }; });
  await tell(24, 24, { '濫交朋友': () => { late.crowd.forEach((person, index) => later(index * 0.5, () => bg(walkTo(person, person.p.x + (index % 2 ? 11 : -11), person.p.z, index % 2 === 0)))); play('step'); skyTo('deepnight', 4, { stars: 1.8 }); }, '有一朋友': () => { late.friend.named(3); late.friend.face('sit', true); play('heart'); }, '更親密': () => { [late.man, late.friend].forEach(person => heart(person, { power: 1 }).beat()); tune([0, 2, 4, 5, 7]); later(1.4, () => necklace(18)); } }, { hold: 1.4, endHold: 6 }); await close(1.8);
}

export const SCENES = [deepWaters, aFoolsLips, theNameOfTheLord, hearBothSides, harderThanAStrongCity, aFriendCloserThanABrother];
