// 箴言第三十一章：利慕伊勒王的言語，是他母親教訓他的真言；才德的婦人誰能得著呢
import { Actor, Beast, G, P2, bg, flock, fly, glint, later, onUpdate, petals, play } from './kit.js';
import { CENTRE, at, fit, folk, heart, houseOfWisdom, lampOn, land, market, necklace, pay, role, thing, wearNecklace, words } from './proverbstage.js';
import { cord, sunrise } from './psalmland.js';
import { poses, skyTo, tune, wideWater } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { growingVine, orbOfLight } from './psalmstories.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, home, roofHouse, village } from './town.js';
import { cheer } from './kingdom.js';
import { lampFor } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { roll } from './names.js';
import { dance } from './choir.js';
import { enthroned } from './persia.js';

async function wordsOfKingLemuel() {
  // 王宮的夜裡，母親把酒杯從年輕的王手裡拿開，指著門外。他走下寶座，走到不會說話的人面前，替他開口
  ivoryHouse({ centre: CENTRE, throne: at(2, 3.4), mood: 'strings' }); const lemuel = role('利慕伊勒', [2, 3.4], { z: -2 }), mother = role('利慕伊勒的母親', [0.4, 1], { z: -1, pose: 'side' }), cup = thing('greatcup', [2.7, 4.4], -1.2, { y: 1.2, scale: 0.34 }); enthroned(lemuel, lemuel.p.x, -2); await arrive(CENTRE, '走進夜裡的王宮');
  await tell(1, 3, { '利慕伊勒王': () => { lemuel.named(3); play('harp'); }, '是他母親': () => { mother.named(3); }, '我的兒啊': () => { heart(mother, { power: 1 }).beat(); }, '教訓你呢': () => words(mother, lemuel, 'kind'), '敗壞君王': 'low' }, { hold: 0.9 });
  await tell(4, 7, { '喝酒不相宜': () => { bg(walkTo(mother, at(2.4, 4), -1.1).then(() => { cup.tip(1.4, 0.6); play('splash'); later(0.6, () => cup.hide(0.8)); })); play('step'); }, '忘記律例': 'low', '困苦人的是非': () => { lemuel.face('glum'); }, '將亡的人': 'breath', '他的苦楚': () => { lemuel.face('up'); play('heart'); } }, { hold: 0.8, endHold: 0.8 });
  const gate = await changeScene(() => { cityGate({ ...SKY.dawn, place: 'salem', stars: 0.3 }, { centre: CENTRE + fit(1.6, 3.2), elders: 2, mood: 'psalm', extras: false }); const king = role('利慕伊勒', [2.4, 3.6], { pose: 'side', left: true }), mute = role('窮乏人', [-0.4, -0.6], { pose: 'glum' }), others = folk(['widow', [-1.4, -2], -0.7, 'dim'], ['boy', [-2.2, -3], -0.5, 'dim', 0.7]), judge = folk(['judge', [3.2, 5], -0.9, 'wool'])[0]; standBy(CENTRE); return { king, mute, others, judge }; });
  await tell(8, 9, { '為啞巴': () => { bg(walkTo(gate.king, at(0.6, 0.7), -0.5, true).then(() => gate.king.face('side'))); play('step'); }, '孤獨的伸冤': () => { words(gate.king, gate.judge, 'good', { count: 40 }); gate.others.forEach(person => person.face('up')); }, '按公義判斷': () => { const light = heaven(at(-0.2, -0.3), { z: -1, rest: 0.001, width: 1.4 }); bg(light.to(0.5, 2)); play('light'); }, '窮乏的辨屈': () => { gate.mute.face('up'); bg(sunrise(4)); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 2.8 }); await close();
}

async function whoCanFindHer() {
  // 珍珠擺了一整排，每一顆都亮；她提著燈從門裡走出來，珍珠就都不亮了
  land('deepnight', 'bethlehem', 'still', { hill: 1, grass: 460, flowers: 0.4, trees: ['olive', 'fig', 'olive', 'olive'], stars: 2 }); roofHouse(at(2.4, 4), { scale: fit(0.9, 1.1) }); const pearls = Array.from({ length: 9 }, (_, index) => orbOfLight(at(-2.8 + index * 0.44, -4.6 + index * 0.7), 1.2 + Math.sin(index / 8 * Math.PI) * 0.4, 0, { colour: 'blue', size: fit(0.18, 0.24) })), husband = folk(['husband', [0.2, 0.6], -0.8, 'azure'])[0], woman = role('才德的婦人', [2.4, 4], { z: -2.4 }); woman.a.mesh.visible = false; await arrive(CENTRE, '走到還沒天亮的家門口');
  await tell(10, 12, { '才德的婦人': () => { pearls.forEach((pearl, index) => later(index * 0.1, () => pearl.show(0.4))); play('star'); }, '誰能得著呢': () => { play('creak'); woman.a.mesh.visible = true; woman.appear(1); lampFor(woman); }, '遠勝過珍珠': () => { woman.named(3.4); bg(walkTo(woman, at(1.4, 2.2), -0.8, true).then(() => woman.face('down'))); pearls.forEach((pearl, index) => later(0.6 + index * 0.1, () => pearl.fade(0.8))); play('light'); }, '心裡倚靠她': () => { husband.face('side'); heart(husband, { power: 1 }).beat(); }, '有益無損': () => { woman.face('side', true); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 2.8 }); await close();
}

async function beforeTheDawn() {
  // 船從很遠的地方運糧回來；天還黑著，她家的窗子第一個亮。她揉麵、分餅，叫醒大家
  wideWater({ ...SKY.night, stars: 1.4 }, { mood: 'sea', near: -1.2 }); const ship = thing('ship:whole', [-8, -14], -4.4, { y: -0.5, scale: fit(0.54, 0.8) }), wools = [thing('fleecepile', [0.4, 0.6], 1, { scale: 0.7 }), thing('clothroll:2', [1.6, 2.2], 1.2, { scale: 0.6 })], woman = role('才德的婦人', [-0.8, -1.2], { z: 1.4, pose: 'side' }); void wools; onUpdate(() => { ship.mesh.rotation.z = Math.sin(G.time * 1.1) * 0.03; }); await arrive(CENTRE, '走到夜裡的海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(13, 14, { '羊羢和麻': () => { bg(walkTo(woman, at(0.1, 0.1), 1.4)); play('step'); }, '甘心用手': () => { woman.face('dig'); play('heart'); }, '她好像商船': () => { ship.to(at(2.4, 4.2), undefined, 5); play('bigsplash'); woman.face('up'); }, '運糧來': () => { [2.6, 3.4].forEach((dx, index) => later(1.4 + index * 0.4, () => thing('sack:1', [dx, dx * 1.4], 1.2, { scale: 0.56, hidden: true }).show(0.5))); } }, { hold: 1.4, endHold: 1.6 });
  const kitchen = await changeScene(() => { home({ hemiI: 0.62, keyI: 0.5 }, { centre: CENTRE, table: true, family: false, mood: 'rest', door: 22, day: false, lamps: [CENTRE - fit(4, 6)] }); const lady = role('才德的婦人', [-0.8, -1.2], { z: -0.7, pose: 'side' }), family = folk(['boy', [1.4, 2], -1.6, 'crimson', 0.76], ['girl', [0.4, 0.8], -1.6, 'crimson', 0.7], ['maid', [2.6, 4], -0.8, 'rose']), lamp = lampOn([-1.8, -2.8], -1.2, { lit: false }); family.forEach(person => { person.a.mesh.visible = false; }); standBy(CENTRE); return { lady, family, lamp }; });
  await tell(15, 15, { '未到黎明': () => { kitchen.lamp.light(); }, '把食物分給': () => { kitchen.family.forEach((person, index) => later(index * 0.4, () => { person.a.mesh.visible = true; person.appear(0.6); person.face(index < 2 ? 'sit' : 'side', index === 2); const loaf = new Actor('bread', kitchen.lady.p.x, -0.3, { y: 1.6, scale: 0.44, sink: 0, shadow: false }); bg(fly(loaf, () => [person.p.x, 1.4, -0.6], 0.7, 0.7).then(() => loaf.remove())); play('pop'); })); }, '分派婢女': () => { words(kitchen.lady, kitchen.family[2], 'kind'); tune([0, 2, 4]); } }, { hold: 1, endHold: 2.8 }); await close();
}

async function herLampDoesNotGoOut() {
  // 她把錢放在桌上，買下一塊地，種下葡萄；太陽下山了，她束緊腰帶還在做。夜裡整條街只有她的燈亮著，線一直從手裡抽出來
  land('morning', 'vineland', 'land', { hill: 0.9, grass: 460, trees: ['olive', 'olive', 'fig', 'olive'] }); const woman = role('才德的婦人', [-0.6, -1], { pose: 'side' }), seller = folk(['merchant', [1.2, 1.4], -0.7, 'plum'])[0], vines = (P2() ? [2.2, 3.6] : [3, 5.4, 7.6]).map((dx, index) => growingVine(CENTRE + dx, -1.8 - index % 2 * 0.5, { stage: 0, scale: fit(0.4, 0.56) })); seller.face('side', true); await arrive(CENTRE, '走到一塊空地');
  await tell(16, 17, { '就買來': () => { pay(woman, seller, 4); later(1.4, () => bg(walkTo(seller, at(9, 14), -0.7))); }, '栽種葡萄園': () => { bg(walkTo(woman, at(1.2, 1.8), -0.6).then(() => woman.face('dig'))); vines.forEach((vine, index) => later(index * 0.5, () => bg(vine.grow(3, 0.7)))); play('rise'); }, '膀臂有力': () => { woman.face('up'); cheer([woman], CENTRE); play('drum'); skyTo('dusk', 3); } }, { hold: 1.4, endHold: 1 });
  const night = await changeScene(() => { village({ ...SKY.deepnight, place: 'bethlehem', stars: 1.6 }, { start: CENTRE - 14, well: null, mood: 'strings' }); const woman2 = role('才德的婦人', [0.4, 0.6], { pose: 'sit' }), staff = thing('distaff', [-0.2, -0.1], -0.3, { y: 1, scale: 0.72 }), whorl = thing('spindle', [1.2, 1.5], -0.2, { y: 1.1, scale: 0.8 }), thread = cord(() => [at(-0.1, 0), 2.6, -0.2], () => [whorl.p.x, whorl.p.y + 0.9, -0.1], { slack: 0.12, colour: '#f4e8d0', thick: 0.03 }), lamp = lampOn([2, 2.8], -1); void staff; void thread; onUpdate(() => { whorl.p.y = 1.1 + Math.sin(G.time * 1.6) * 0.3; whorl.mesh.rotation.z = Math.sin(G.time * 12) * 0.12; }); standBy(CENTRE); return { woman: woman2, lamp }; });
  await tell(18, 19, { '終夜不滅': () => { glint(night.lamp.x, 2.6, -0.8, '#ffd070', 24); play('fire'); skyTo('deepnight', 1, { stars: 2.4 }); }, '撚線竿': 'creak', '紡線車': () => { tune([0, 2, 4, 2, 0, 4, 5]); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function scarletInTheSnow() {
  // 大雪天，她把手伸給門口的窮人，拉他們進來。孩子們穿著朱紅的衣服在雪地裡跑，一點都不冷；她把繡花毯子抖開
  land('mist', 'snowfield', 'rest', { hill: 1, grass: 50, flowers: 0, trees: ['oak', 'oak'] }); roofHouse(at(2.8, 4.6), { scale: fit(0.84, 1) }); const snow = snowfall(), woman = role('才德的婦人', [0.8, 1.4], { pose: 'side', left: true }), poor = folk(['widow', [-1, -1.4], -0.6, 'dim'], ['boy', [-1.9, -2.5], -0.5, 'dim', 0.7]), children = folk(['boy', [8, 13], -0.2, 'crimson', 0.76], ['girl', [9, 14.2], -0.1, 'crimson', 0.7], ['youth', [10, 15.4], -0.3, 'crimson', 0.94]); snow.fall(0.9, 0.2); poses(poor, 'side'); children.forEach(child => { child.sp = 3; }); await arrive(CENTRE, '走進下大雪的早晨');
  await tell(20, 20, { '張手賙濟': () => { bg(walkTo(woman, at(-0.2, -0.3), -0.5, true).then(() => woman.face('side', true))); play('step'); }, '幫補窮乏人': () => { const cloak = thing('mantle', [-0.8, -1.1], -0.3, { y: 1.1, scale: 0.6, hidden: true }); cloak.show(0.6); play('heart'); later(1.2, () => { poor.forEach(person => { person.face('up'); }); }); } }, { hold: 1.4 });
  await tell(21, 22, { '不因下雪': () => { woman.face('up'); play('chime'); }, '朱紅衣服': () => { children.forEach((child, index) => bg(walkTo(child, at(1.2 + index * 1, 1.8 + index * 1.4), child.p.z, true).then(() => dance([child], 0.3)))); play('step'); tune([4, 5, 7, 9, 7]); }, '繡花毯子': () => { const quilt = thing('quilt', [-0.2, -0.3], 0, { y: 2.8, scale: fit(0.6, 0.8), hidden: true }); quilt.show(0.6); later(5, () => quilt.hide(1)); }, '紫色布': () => { woman.wear('purple'); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function atTheCityGates() {
  // 城門口，長老給她丈夫讓出一個位子。市場上，商人一捆一捆把她織的布搬走。她想到以後的日子，笑了；開口說話，圍著的孩子都安靜下來
  cityGate({ ...SKY.morning, place: 'bethlehem' }, { centre: CENTRE + fit(1.2, 2.8), elders: 4, mood: 'hold' }); const husband = folk(['husband', [-7, -11], -0.6, 'azure'])[0], greeters = folk(['man', [-1.6, -2.4], -0.9, 'clay'], ['youth', [-2.6, -3.8], -0.8, 'moss']); await arrive(CENTRE, '走到早晨的城門口');
  await tell(23, 23, { '在城門口': () => { bg(walkTo(husband, at(0.4, 0.8), -0.8).then(() => husband.face('sit'))); play('step'); }, '眾人所認識': () => { greeters.forEach(person => { person.face('side'); }); play('horn'); } }, { hold: 1.4, endHold: 0.8 });
  const market2 = await changeScene(() => { market('gold', 'bethlehem', 'pipe', { stalls: [2, 1, 2, 3] }); const woman = role('才德的婦人', [0.6, 0.8], { pose: 'side' }), trader = folk(['merchant', [2.2, 3.2], -0.5, 'teal'])[0], rolls = [0, 1, 2, 3].map(index => thing('clothroll:' + index, [1.1 + index % 2 * 0.7, 1.5 + index % 2 * 0.9], -0.2, { y: 0.8 + Math.floor(index / 2) * 0.62, scale: 0.6 })), donkey = new Beast('donkey', at(3.6, 5.4), -0.6, { s: 0.94 }), children = folk(['girl', [-0.6, -0.8], -0.4, 'crimson', 0.7], ['boy', [-1.5, -2], -0.5, 'crimson', 0.76]); trader.face('side', true); donkey.t = 999; poses(children, 'side'); standBy(CENTRE); return { woman, trader, rolls, donkey, children }; });
  await tell(24, 25, { '賣與商家': () => { market2.rolls.forEach((roll, index) => later(index * 0.4, () => { roll.to(market2.donkey.p.x - 0.4 + index % 2 * 0.6, 2 + Math.floor(index / 2) * 0.4, 0.8); play('pop'); })); later(1.6, () => pay(market2.trader, market2.woman, 5)); }, '是她的衣服': () => { play('light'); lightsAround(market2.woman, { count: 6, size: 0.18 }).show(); }, '就喜笑': () => { market2.woman.face('up'); dance([market2.woman, ...market2.children], 0.16); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4 });
  await tell(26, 27, { '就發智慧': () => { market2.woman.face('side', true); words(market2.woman, market2.children[0], 'good'); }, '仁慈的法則': () => words(market2.woman, market2.children[1], 'kind'), '觀察家務': () => { market2.woman.face('side'); }, '吃閒飯': () => { market2.children.forEach(child => heart(child, { power: 0.8 }).beat()); play('chime'); } }, { hold: 1.1, endHold: 2.6 }); await close();
}

async function letHerWorksPraiseHer() {
  // 傍晚，全家站起來稱她有福。遠處，智慧的房子七根柱子一根一根亮起來；三十一顆珠子都亮了，整條項鍊從天上落下來，戴在她身上
  land('gold', 'bethlehem', 'psalm', { hill: 1, grass: 620, flowers: 1.2, trees: ['olive', 'fig', 'olive', 'olive'] }); const house = houseOfWisdom(at(0.4, 0.6), -7, { scale: fit(0.5, 0.76) }), woman = role('才德的婦人', [0.4, 0.6], { z: -0.4 }), family = folk(['husband', [1.5, 2.1], -0.7, 'azure'], ['boy', [-0.6, -0.8], -0.6, 'crimson', 0.76], ['girl', [-1.4, -1.9], -0.7, 'crimson', 0.7], ['youth', [2.6, 3.6], -0.8, 'crimson', 0.94]), town = [role('父親', [-8, -13], { z: -1.6 }), role('兒子', [-9, -14.4], { z: -1.5 }), role('智慧人', [8, 13], { z: -1.6 }), role('朋友', [9, 14.4], { z: -1.5 }), role('窮乏人', [10, 15.8], { z: -1.7 })]; woman.wear('purple'); poses(family, 'sit'); await arrive(CENTRE, '走到傍晚的院子', { up: [4.4, 3.6] });
  await tell(28, 29, { '稱她有福': () => { family.forEach((person, index) => later(index * 0.2, () => person.face('up'))); cheer(family, CENTRE); play('horn'); }, '也稱讚她': () => { family[0].face('side', true); words(family[0], woman, 'good'); }, '超過一切': () => { heart(woman, { power: 1 }).beat(); petals(30, CENTRE, 16); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2 });
  let chain = null;
  await tell(30, 31, { '虛浮的': 'wind', '敬畏耶和華': () => { woman.face('pray'); const light = heaven(woman.p.x, { z: -1, rest: 0.001, width: 1 }); bg(light.to(0.5, 2)); play('light'); }, '必得稱讚': () => { woman.face('down'); town.forEach((person, index) => { const spots = [[-2.4, -3.6], [-3.2, -4.8], [3.4, 5], [4.2, 6.2], [2.9, 7.2]]; bg(walkTo(person, at(...spots[index]), person.p.z, index > 1).then(() => person.face('side', index > 1))); }); play('step'); chain = necklace(31); }, '願她享受': () => { bg(wearNecklace(chain, woman, 3)); }, '在城門口榮耀': () => { house.pillars.forEach((_, index) => later(index * 0.2, () => house.lightPillar(index, 0.6))); bg(house.open(1, 2)); skyTo('dusk', 6, { stars: 0.6 }); later(1.6, () => { cheer([...family, ...town], CENTRE); petals(40, CENTRE, 20); flock('dove', 8, { y: 8, z: -9 }); tune([0, 2, 4, 5, 7, 9, 7, 9, 11, 12]); }); } }, { hold: 1.6, endHold: 8 }); await close(2.4);
}

export const SCENES = [wordsOfKingLemuel, whoCanFindHer, beforeTheDawn, herLampDoesNotGoOut, scarletInTheSnow, atTheCityGates, letHerWorksPraiseHer];
