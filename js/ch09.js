// 箴言第九章：智慧建造房屋，鑿成七根柱子；敬畏耶和華是智慧的開端
import { P2, bg, later, play } from './kit.js';
import { CENTRE, at, fit, folk, heart, houseOfWisdom, land, necklace, role, sides, thing, words } from './proverbstage.js';
import { poses, shades, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { roofHouse } from './town.js';
import { cheer, gloomAround } from './kingdom.js';
import { cedarPorch } from './citadel.js';

async function sevenPillars() {
  // 空地上，七根柱子一根一根立起來，屋頂合上，門開了，桌子擺好。使女出去叫人，愚蒙的人也進來坐下
  land('gold', 'salem', 'light', { hill: 0.8, grass: 560, flowers: 0.6, trees: ['olive', 'olive'] }); const house = houseOfWisdom(at(0.6, 1.4), -4.4, { scale: fit(0.54, 0.84), built: 0 }), wisdom = role('智慧', [-1.4, -2], { pose: 'side' }); lightsAround(wisdom, { count: 7, size: 0.18 }).show(); await arrive(CENTRE, '走到正在蓋房子的地方', { up: [4, 3.2] });
  await tell(1, 1, { '建造房屋': () => { wisdom.named(3); house.wallUp(1.4); }, '七根柱子': () => { for (let i = 0; i < 7; i++) later(i * 0.42, () => house.raisePillar(i)); later(3.4, () => house.roofOn(1)); } }, { endHold: 4.4 });
  await tell(2, 3, { '調和旨酒': () => { const table = thing('longtable', [1.6, 2.8], -1, { scale: fit(0.6, 0.76), hidden: true }); table.show(0.7); later(0.6, () => { thing('greatcup', [2.5, 4], -0.4, { scale: 0.4, hidden: true }).show(0.6); }); }, '設擺筵席': () => { bg(house.open(1, 1.6)); }, '打發使女': () => { folk(['maid', [0, 0], -0.4, 'rose'], ['maid', [0.8, 1.2], -0.4, 'saffron']).forEach((girl, index) => { girl.sp = 3; bg(walkTo(girl, at(index ? 8 : -8, index ? 14 : -13), 0.2, !index)); }); play('step'); }, '至高處呼叫': () => { cheer([wisdom], CENTRE); play('horn'); } }, { hold: 0.9 });
  const guests = folk(['youth', [-8, -13], -0.3, 'saffron'], ['man', [-9.2, -14.6], -0.5, 'clay'], ['woman', [8, 13], -0.4, 'rose'], ['boy', [9, 14.4], -0.3, 'sky', 0.72]);
  await tell(4, 6, { '誰是愚蒙人': () => { play('say4'); }, '轉到這裡來': () => { [[0.8, 1.2], [-0.2, -0.4], [2.4, 4.6], [3.2, 5.6]].forEach((spot, index) => bg(walkTo(guests[index], at(...spot), -0.6, index > 1).then(() => guests[index].face('side', index > 1)))); play('step'); }, '吃我的餅': () => { guests.forEach(person => person.face('sit')); play('pop'); }, '就得存活': 'heart', '光明的道': () => { house.pillars.forEach((_, index) => later(index * 0.16, () => house.lightPillar(index, 0.4))); play('light'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 2.8 }); await close();
}

async function teachAWiseMan() {
  // 廊下，老師指出一個錯：這個人拍桌子走了，那個人站起來道謝，手裡的書卷多了一卷又一卷
  cedarPorch({ ...SKY.morning }, { centre: CENTRE, mood: 'hold' }); const teacher = role('父親', [0.2, 0.2], { z: -1 }), scoffer = role('褻慢人', [-1.7, -2.4], { pose: 'side' }), wise = role('智慧人', [2, 2.8], { pose: 'side', left: true }), pair = sides([scoffer], [wise]); await arrive(CENTRE, '走進有老師的廊下');
  await tell(7, 8, { '指斥褻慢人': () => { teacher.face('side', true); words(teacher, scoffer); pair.turn(0); scoffer.named(); }, '必受辱罵': () => { words(scoffer, teacher, 'harsh'); }, '恐怕他恨你': () => { bg(walkTo(scoffer, at(-8, -13), -0.4, true)); play('step'); }, '要責備智慧人': () => { pair.turn(1); teacher.face('side'); wise.named(); words(teacher, wise); }, '他必愛你': () => { wise.face('bow'); play('heart'); } }, { hold: 0.8 });
  await tell(9, 10, { '越發有智慧': () => { [[2.8, 4], [3.3, 4.6], [3, 4.3]].forEach((spot, index) => later(index * 0.4, () => thing('bookroll', spot, -0.7, { y: 0.8 + (index === 2 ? 0.36 : 0), scale: 0.5, hidden: true }).show(0.5))); wise.face('up'); }, '增長學問': () => { heart(wise, { power: 1 }).beat(); }, '敬畏耶和華': () => { poses([teacher, wise], 'pray'); const light = heaven(CENTRE, { z: -1.4, rest: 0.001, width: 1.6 }); bg(light.to(0.6, 2)); play('light'); }, '便是聰明': () => tune([0, 2, 4, 5, 7]) }, { hold: 1.1 });
  await tell(11, 12, { '年歲也必加添': 'chime', '與自己有益': () => { wise.face('down'); }, '獨自擔當': () => { play('low'); wise.face('up'); } }, { hold: 0.9, endHold: 2 }); await close();
}

async function theOtherHouse() {
  // 城的另一頭，也有一扇門，也在叫人進去。屋裡很暗，坐著的客人都是影子；遠遠的，七根柱子的房子還亮著
  land('dusk', 'oldcity', 'night', { hill: 0.7, grass: 160, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.5 }); roofHouse(at(1.8, 3), { scale: 1 }); const woman = folk(['lady', [0.6, 1.2], -1.2, 'saffron'])[0], passers = folk(['man', [-8, -13], 0, 'clay'], ['youth', [-9.4, -14.4], -0.2, 'moss']); woman.face('sit'); await arrive(CENTRE, '走到城的另一頭');
  await tell(13, 15, { '愚昧的婦人': () => { woman.face('down'); play('say6'); }, '自己的家門口': () => { woman.face('sit'); }, '呼叫過路的': () => { woman.face('side', true); passers.forEach((person, index) => bg(walkTo(person, at(-0.8 - index, -1.4 - index * 1.2), person.p.z).then(() => person.face('side')))); play('step'); } }, { hold: 0.8 });
  await tell(16, 17, { '誰是愚蒙人': () => words(woman, passers[0], 'false'), '偷來的水': () => { play('splash'); thing('waterjug', [1.6, 2.4], -0.6, { scale: 0.6, hidden: true }).show(0.6); }, '暗吃的餅': () => { bg(walkTo(passers[1], at(1.6, 2.8), -1.4).then(() => passers[1].leave(1))); play('step'); } }, { hold: 0.9, endHold: 0.9 });
  const inside = await changeScene(() => { land('deepnight', 'burnt', 'grief', { hill: 0.7, grass: 0, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.4 }); const guests = shades((P2() ? [0.6, 1.9, 3.2] : [0.4, 2, 3.6, 5.2]).map((dx, index) => [['man', 'youth', 'lady', 'merchant'][index], CENTRE + dx, -1 - index % 2 * 0.5, 'dim'])), house = houseOfWisdom(at(-1.4, -3.4), -11, { scale: fit(0.2, 0.3), lit: 1, floor: 1.7 }); house.parts.forEach(part => { part.u.uLit.value = 0.2; }); poses(guests, 'sit'); standBy(CENTRE, { up: [4, 3.2] }); return { guests, house }; });
  await tell(18, 18, { '陰魂在她那裡': () => { poses(inside.guests, 'glum'); play('low'); gloomAround(inside.guests[1], 1.4); }, '陰間的深處': () => { inside.guests.forEach((person, index) => later(index * 0.4, () => person.leave(1.6))); later(1.6, () => { inside.house.pillars.forEach((_, index) => later(index * 0.14, () => inside.house.lightPillar(index, 0.9))); play('light'); necklace(9); tune([0, 2, 4]); }); } }, { endHold: 6 }); await close(1.8);
}

export const SCENES = [sevenPillars, teachAWiseMan, theOtherHouse];
