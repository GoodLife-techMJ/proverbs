// 箴言第十二章：義人的根必不動搖；智慧人的舌頭是良藥；一句良言，使心歡樂
import { Actor, Beast, bg, fly, glint, later, play, tween } from './kit.js';
import { CENTRE, at, collapse, fit, folk, heart, lampOn, land, necklace, road, role, sides, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { home, roofHouse } from './town.js';
import { grainField, wheatRows } from './land.js';
import { head } from './handy.js';
import { palaceRoof } from './citadel.js';
import { persianHall } from './persia.js';
import { lineOfLight } from './wonders.js';
import { quake } from './battle.js';

async function rootsThatHold() {
  // 大風裡兩棵樹：一棵連根倒了，一棵的根一直扎到石頭底下，動也不動
  land('storm', 'bashan', 'hold', { hill: 1.1, grass: 460, trees: ['oak', 'rock:1'] }); const firm = thing('tree:oak:2', [2, 3], -1.4, { scale: fit(0.7, 0.86) }), loose = thing('tree:poplar:1', [-1.6, -2.8], -1.3, { scale: fit(0.62, 0.76) }), student = role('兒子', [0.2, 0.2], { pose: 'side' }), teacher = role('父親', [1.2, 1.4], { pose: 'side', left: true }); await arrive(CENTRE, '走到大風裡的樹旁');
  await tell(1, 2, { '喜愛管教': () => { words(teacher, student); student.face('up'); play('heart'); }, '卻是畜類': () => { const calf = new Beast('cowlean', at(-9, -14), -1.8, { s: 0.9 }); calf.a.anim = true; bg(tween(5, t => { calf.p.x = at(-9, -14) + t * 20; }, t => t)); play('step'); }, '恩惠': () => { const light = heaven(student.p.x, { z: -1, rest: 0.001, width: 0.9 }); bg(light.to(0.5, 2)); play('light'); }, '定他的罪': 'thunder' }, { hold: 0.9 });
  await tell(3, 3, { '不能堅立': () => { play('wind'); quake(0.12, 1.4); chaffWind(CENTRE, { seconds: 2, rate: 50 }); later(0.6, () => { play('crack'); loose.tip(1.3, 0.9); stirDust(loose.p.x, 40, 3); }); }, '必不動搖': () => { play('thud'); const roots = lineOfLight([[at(2, 3) - 2.2, 0.9], [at(2, 3) - 0.8, 1.05], [at(2, 3), 1.3], [at(2, 3) + 0.8, 1.05], [at(2, 3) + 2.2, 0.9]], { z: -1, seconds: 1.4, colour: '#ffe08a', size: 0.14 }); void roots; void firm; skyTo('dawn', 3); tune([0, 2, 4]); } }, { endHold: 2.6 }); await close();
}

async function crownOfHerHusband() {
  // 屋頂上，丈夫戴著花冠看家裡的人忙進忙出；底下暗處有人商量；最後，一間房子倒了，另一間還站著
  palaceRoof({ ...SKY.gold }, { centre: CENTRE, mood: 'rest' }); const husband = folk(['husband', [-0.4, -0.6], -0.6, 'azure'])[0], wife = role('才德的婦人', [0.8, 1], { pose: 'side', left: true }); husband.face('side'); await arrive(CENTRE, '走到屋頂上');
  await tell(4, 5, { '才德的婦人': () => { wife.named(3); }, '丈夫的冠冕': () => { head(husband, 'garland', { scale: 0.62, dy: 1.78 }); glint(husband.p.x, 2.8, 0, '#ffd868', 30); play('chime'); husband.face('down'); }, '朽爛': () => { play('low'); skyTo('dusk', 3); }, '思念是公平': 'chime', '計謀是詭詐': 'say3' }, { hold: 1, endHold: 1 });
  const houses = await changeScene(() => { land('dusk', 'jezreel', 'war', { hill: 0.9, grass: 280, trees: ['olive', 'rock:2'], stars: 0.3 }); const bad = roofHouse(at(-1.9, -3.6), { scale: fit(0.6, 0.8) }), good = roofHouse(at(2.6, 4.4), { scale: fit(0.6, 0.8) }), plotters = shades([['man', at(-2.2, -4), -1.6, 'dim'], ['scoundrel', at(-1.2, -2.6), -1.5, 'ash']]), rescuer = role('義人', [1.6, 2.6], { z: -1 }), rescued = folk(['boy', [0.6, 1.2], -0.8, 'sky', 0.74])[0]; plotters[0].face('side'); plotters[1].face('side', true); lampOn([3.6, 5.8], -1.7); standBy(CENTRE); return { bad, good, plotters, rescuer, rescued }; });
  await tell(6, 7, { '惡人的言論': () => words(houses.plotters[0], houses.plotters[1], 'false'), '必拯救人': () => { words(houses.rescuer, houses.rescued, 'good'); bg(walkTo(houses.rescued, at(2.4, 3.8), -1)); play('horn'); }, '歸於無有': () => { collapse(houses.bad, 1.4); quake(0.14, 1); houses.plotters.forEach(person => person.leave(1.2)); }, '必站得住': () => { play('light'); const light = heaven(at(2.6, 4.4), { z: -3, rest: 0.001, width: 1.6 }); bg(light.to(0.4, 2)); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function heCaresForHisBeast() {
  // 農家的早晨：他先給牛喝水，再吃自己的餅；犁過的地長出麥子，追著風跑的人甚麼也沒有
  land('morning', 'dryfarm', 'land', { grass: 460, trees: ['olive', 'fig', 'poplar', 'olive'] }); const ox = new Beast('ox', at(1.4, 2.2), -0.9, { s: 0.94, flip: true }), farmer = role('義人', [-0.4, -0.4], { pose: 'side' }), trough = thing('lidstone', [0.4, 0.7], -0.3, { scale: 0.5 }), proud = folk(['prince', [-2.2, -3.6], -1.2, 'plum'])[0]; ox.t = 999; void trough; proud.face('up'); await arrive(CENTRE, '走進農家的院子');
  await tell(8, 10, { '智慧被稱讚': 'chime', '卻有僕人': () => { farmer.face('down'); play('step'); }, '強如自尊': () => { proud.face('side'); play('say6'); }, '缺少食物': () => { proud.face('glum'); play('low'); }, '顧惜他牲畜': () => { farmer.named(); play('splash'); holding(farmer, 'waterjug', { dx: 0.44, dy: 0.4, scale: 0.5 }); glint(at(0.4, 0.7), 1.4, 0, '#cfe8ff', 24); }, '也是殘忍': 'low' }, { hold: 0.9, endHold: 1 });
  const field = await changeScene(() => { grainField({ ...SKY.gold, place: 'fields' }, { wheat: [[-10, CENTRE - 7], [CENTRE + 9, 40]], mood: 'land' }); const rows = wheatRows(at(0.6, 1), at(4.6, 8), { z: -1.4 }), worker = role('殷勤人', [-0.2, -0.2], { pose: 'dig' }), chaser = role('愚昧人', [-2.4, -4], { z: 0.3, speed: 3.6 }), basket = thing('basketwide', [0.6, 0.8], 0, { scale: 0.7, hidden: true }), snare = thing('huntnet:0', [-3, -5.4], 0.6, { scale: 0.5 }); void rows; void snare; standBy(CENTRE); return { worker, chaser, basket }; });
  await tell(11, 14, { '必得飽食': () => { field.basket.show(0.7); field.worker.face('down'); play('heart'); }, '追隨虛浮的': () => { glide('sparrow', [at(-2, -3), 3, 0], [at(7, 13), 4, 0], { seconds: 3, scale: 0.36 }); bg(walkTo(field.chaser, at(8, 14), 0.4)); play('step'); }, '壞人的網羅': 'creak', '得以結實': () => { play('chime'); glint(at(2.4, 4), 2, -1, '#ffd868', 30); }, '自己的網羅': 'low', '飽得美福': () => { words(field.worker, [at(2.4, 4), 2, -1]); }, '自己的報應': () => { field.worker.face('up'); tune([0, 2, 4, 5]); } }, { hold: 0.8, endHold: 2 }); await close();
}

async function theTongueThatHeals() {
  // 廊下，一句浮躁的話像刀一樣飛過去，那個人摀著胸口；智慧人坐下來，輕輕說，藍色的光把傷口蓋住
  persianHall({ centre: CENTRE, throne: 40, pillars: [at(-3.4, -6.8), at(3.4, 6.8)], mood: 'strings' }); const fool = role('愚昧人', [-1.8, -2.8], { pose: 'side' }), hurt = folk(['youth', [0.6, 0.8], -0.6, 'moss'])[0], wise = role('智慧人', [3, 4.6], { pose: 'side', left: true }), core = heart(hurt, { colour: 'rose', power: 0.5 }), pair = sides([fool], [wise]); hurt.face('side', true); await arrive(CENTRE, '走進有柱子的長廊');
  await tell(15, 17, { '自己眼中': () => { pair.turn(0); fool.named(); fool.face('up'); }, '聽人的勸教': () => { pair.turn(1); wise.named(); wise.face('down'); }, '立時顯露': () => { pair.turn(0); fool.face('side'); words(fool, hurt, 'harsh'); core.beat(); }, '忍辱藏羞': () => { hurt.face('down'); play('breath'); }, '顯明公義': 'chime', '顯出詭詐': 'say3' }, { hold: 0.7 });
  await tell(18, 19, { '如刀刺人': () => { const blade = new Actor('swordblade', fool.p.x + 0.4, 0, { y: 2, scale: 0.4, sink: 0, shadow: false }); blade.mesh.rotation.z = -1.57; play('clang'); bg(fly(blade, () => [hurt.p.x - 0.3, 1.7, 0], 0.7, 0.3).then(() => { blade.remove(); core.to(0.2, 0.4); hurt.face('glum'); play('low'); })); }, '醫人的良藥': () => { pair.turn(1); bg(walkTo(wise, at(1.7, 2.2), -0.5, true).then(() => words(wise, hurt, 'kind'))); play('step'); later(1.8, () => { core.colour('green'); core.to(1.1, 1); hurt.face('side'); play('heart'); }); }, '永遠堅立': () => { play('light'); tune([0, 2, 4]); }, '只存片時': 'wind' }, { hold: 1.6, endHold: 2.2 }); await close();
}

async function thoseWhoAdvisePeace() {
  // 兩個吵架的人背對背坐著；中間的人把兩隻手拉在一起，屋裡的燈一盞一盞亮起來
  home({ hemiI: 0.7, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'strings', door: 22, day: false, lamps: [CENTRE - 6] }); const first = role('鄰舍', [-0.8, -1.2], { pose: 'side', left: true }), second = folk(['man', [1.6, 2.2], -0.6, 'moss'])[0], maker = role('朋友', [0.4, 0.5], { z: -1 }), lamps = [lampOn([-2.6, -4], -1.6, { lit: false }), lampOn([3.2, 4.8], -1.6, { lit: false, main: false })]; second.face('side'); await arrive(CENTRE, '走進安靜得奇怪的家');
  await tell(20, 21, { '心存詭詐': 'low', '勸人和睦': () => { maker.named(); words(maker, first, 'kind'); later(0.8, () => words(maker, second, 'kind')); }, '便得喜樂': () => { first.face('side'); second.face('side', true); lamps.forEach((lamp, index) => later(index * 0.5, () => lamp.light())); play('heart'); }, '不遭災害': 'chime', '滿受禍患': 'thunder' }, { hold: 1 });
  await tell(22, 23, { '說謊言的嘴': 'say3', '他所喜悅': () => { const light = heaven(CENTRE, { z: -1.6, rest: 0.001, width: 1.4 }); bg(light.to(0.45, 2)); play('light'); [first, second].forEach(person => heart(person, { power: 0.8 }).beat()); }, '隱藏知識': 'breath', '彰顯愚昧': 'say6' }, { hold: 1, endHold: 2 }); await close();
}

async function oneGoodWord() {
  // 一個人坐在路邊，頭低低的。有人停下來說了一句話，他就站起來了，兩個人一起走上亮著的路
  land('dusk', 'steppe', 'pipe', { hill: 0.8, grass: 380, trees: ['acacia', 'olive', 'acacia', 'olive'], stars: 0.3 }); const sad = role('窮乏人', [0.6, 0.8], { pose: 'glum' }), friend = role('朋友', [-8, -13], { speed: 3 }), diligent = role('殷勤人', [3.2, 5.2], { pose: 'dig' }), lazy = role('懶惰人', [2, 3.2], { z: -1.4, pose: 'sit' }), core = heart(sad, { colour: 'blue', power: 0.4 }), lane = road([[at(-8, -14), 0.6], [at(0, 0), 0.4], [at(4, 7), 0], [at(9, 16), -0.6]], { wide: fit(0.8, 1.1) }); await arrive(CENTRE, '走到傍晚的路上');
  await tell(24, 25, { '必掌權': () => { diligent.named(); diligent.face('up'); }, '必服苦': () => { lazy.face('glum'); play('breath'); }, '屈而不伸': () => { core.beat(); play('low'); }, '一句良言': () => { bg(walkTo(friend, at(-0.6, -0.8), -0.5).then(() => { friend.face('side'); words(friend, sad, 'kind', { count: 14 }); })); play('step'); }, '使心歡樂': () => { later(0.8, () => { core.colour('gold'); core.to(1.2, 1); sad.face('side', true); play('heart'); tune([0, 2, 4, 5]); }); } }, { hold: 1.6 });
  await tell(26, 28, { '引導他的鄰舍': () => { skyTo('dawn', 5); [friend, sad].forEach(person => { person.sp = 1.1; bg(walkTo(person, person.p.x + fit(1.6, 2.6), person.p.z)); }); play('step'); }, '叫人失迷': 'wind', '不烤打獵所得': () => { lazy.face('sit'); play('breath'); }, '寶貴的財物': () => { diligent.face('down'); thing('sack:1', [3.9, 6.2], -0.4, { scale: 0.6, hidden: true }).show(0.6); }, '有生命': () => { bg(lane.lit(1, 2.4)); play('light'); }, '並無死亡': () => { bg(sunrise(3)); later(0.8, () => { necklace(12); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [rootsThatHold, crownOfHerHusband, heCaresForHisBeast, theTongueThatHeals, thoseWhoAdvisePeace, oneGoodWord];
