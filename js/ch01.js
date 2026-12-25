// 箴言第一章：所羅門的箴言；頭上的華冠、項上的金鍊；智慧在街市上呼喊
import { P2, bg, glint, later, petals, play } from './kit.js';
import { CENTRE, at, fit, folk, land, market, necklace, role, thing, wealth, words } from './proverbstage.js';
import { stirDust, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { glide, lightsAround } from './psalmseasons.js';
import { letterInTheSky } from './psalmroads.js';
import { tremble, walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { holding } from './actors.js';
import { home, passersBy, roofHouse } from './town.js';
import { head } from './handy.js';
import { cheer, gloomAround, rainfall, strike } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { treasureHeap } from './choir.js';
import { enthroned } from './persia.js';
import { tempest } from './ashheap.js';
import { quake } from './battle.js';

async function theProverbsOfSolomon() {
  // 王宮裡，所羅門念，書記寫；少年人和老人都來聽。最後換到天亮以前的山上，他跪下來，天就亮了
  ivoryHouse({ centre: CENTRE, throne: CENTRE + fit(2, 3.4), mood: 'psalm' }); const king = role('所羅門', [2, 3.4], { z: -2 }), scribe = role('書記', [0.4, 0.8], { z: -0.6, pose: 'sit' }), desk = thing('writingtable', [-0.4, -0.2], 0, { scale: 0.7 }), listeners = folk(['youth', [-1.6, -2], -0.9, 'moss'], ...(P2() ? [] : [['elder', 5.4, -0.9, 'wool'], ['girl', 6.6, -0.6, 'rose', 0.74]])); enthroned(king, king.p.x, -2); void desk; listeners.forEach(person => person.face('side', person.p.x > CENTRE)); await arrive(CENTRE, '走進王宮，聽所羅門說');
  await tell(1, 3, { '所羅門的箴言': () => { king.named(3); play('harp'); }, '智慧和訓誨': () => { play('scribble'); glint(scribe.p.x - 0.6, 1.7, 0.3, '#ffe2a0', 16); }, '仁義': 'chime' }, { hold: 0.7 });
  await tell(4, 6, { '使愚人靈明': () => { const newcomer = role('兒子', [-7, -12], { z: -0.3, speed: 3.4 }); bg(walkTo(newcomer, at(-0.7, -0.9), -0.3).then(() => newcomer.face('side'))); play('step'); }, '智慧人聽見': () => { listeners[listeners.length > 1 ? 1 : 0].face('up'); play('scribble'); }, '箴言和譬喻': () => { [3, 9, 14, 20].slice(0, fit(3, 4)).forEach((index, order) => later(order * 0.5, () => { const letter = letterInTheSky(index, { x: at(-2.6 + order * 2.6, -5 + order * 3.4), y: fit(7.4, 4.6), z: -3, scale: fit(0.3, 0.4) }); void letter; play('star'); })); } }, { hold: 1.4 });
  const hill = await changeScene(() => { land('dawn', 'mamre', 'psalm', { trees: ['olive', 'olive'], stars: 0.6 }); const solomon = role('所羅門', [0.6, 1], { pose: 'up' }), pupil = role('兒子', [-0.8, -0.9], { pose: 'up' }), fool = role('愚昧人', [3.2, 5], { pose: 'side' }); standBy(CENTRE, { up: [4.4, 3.6] }); return { solomon, pupil, fool }; });
  await tell(7, 7, { '敬畏耶和華': () => { hill.solomon.face('pray'); hill.pupil.face('pray'); bg(sunrise(5)); play('light'); tune([0, 2, 4, 7]); }, '藐視智慧': () => { bg(walkTo(hill.fool, at(12, 17), -0.6)); play('step'); } }, { hold: 1, endHold: 2.4 }); await close();
}

async function garlandAndChain() {
  // 家門口，父親教他，母親把花冠戴在他頭上，再替他掛上金鍊
  land('gold', 'bethlehem', 'rest', { grass: 620, flowers: 0.7, trees: ['olive', 'fig'] }); roofHouse(at(3.4, 5.6), { scale: 0.9 }); const father = role('父親', [-1.1, -1.5], { pose: 'side' }), mother = role('母親', [1.3, 1.7], { pose: 'side', left: true }), son = role('兒子', [0.1, 0.1], { z: -0.5 }); await arrive(CENTRE, '走到一家人的門口');
  await tell(8, 9, { '父親的訓誨': () => { father.named(); words(father, son); son.face('side', true); }, '母親的法則': () => { mother.named(); words(mother, son, 'kind'); son.face('side'); }, '頭上的華冠': () => { son.face('down'); const wreath = head(son, 'garland', { scale: 0.62, dy: 1.78 }); void wreath; play('chime'); glint(son.p.x, 2.7, 0, '#ffe2a0', 24); }, '項上的金鍊': () => { const chain = holding(son, 'goldnecklace', { dx: 0, dy: 0.86, scale: 0.4 }); void chain; play('chime'); glint(son.p.x, 1.8, 0.2, '#ffd868', 30); poses([father, mother, son], 'down'); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function doNotWalkWithThem() {
  // 傍晚的路口，幾個影子招手叫他一起走；他停住，轉身。早晨的田裡，鳥看見網還是飛進去；設網的影子，自己被繩索套住
  land('dusk', 'nod', 'war', { hill: 1.1, grass: 180, flowers: 0, trees: ['acacia', 'rock:2'] }); const son = role('兒子', [-0.8, -1], { pose: 'side' }), gang = shades((P2() ? [[1.4], [2.6], [3.7]] : [[2.4], [3.8], [5.2], [6.6]]).map(([dx], index) => [['scoundrel', 'man', 'scoundrel', 'merchant'][index], CENTRE + dx, -1 - index % 2 * 0.5, ['dim', 'ash'][index % 2]])); poses(gang, 'side', true); await arrive(CENTRE, '走到傍晚的路口');
  await tell(10, 13, { '惡人若引誘你': () => { son.named(); words(gang[0], son, 'false'); }, '與我們同去': () => { gang.forEach((person, index) => later(index * 0.2, () => person.face('up'))); play('say3'); }, '好像陰間': () => { skyTo('ember', 3); play('low'); gloomAround(gang[1], 1.4); }, '各樣寶物': () => { const loot = treasureHeap(at(2.4, 4.2), { z: -2.2, scale: fit(0.6, 0.9) }); void loot; play('pop'); poses(gang, 'side', true); } }, { hold: 0.6 });
  await tell(14, 16, { '共用一個囊袋': () => { words(gang[1], son, 'false'); play('say6'); }, '不要與他們同行': () => { play('horn'); son.face('side', true); skyTo('dusk', 2); }, '禁止你腳': () => { bg(walkTo(son, at(-2, -3), -0.5, true)); play('step'); }, '奔跑行惡': () => { gang.forEach(person => { person.sp = 5; bg(walkTo(person, person.p.x + 14, -1)); }); play('rumble'); stirDust(at(3), 50, 5); } }, { hold: 1 });
  const field = await changeScene(() => { land('morning', 'fields', 'hold', { grass: 560, trees: ['olive', 'olive'] }); const net = thing('huntnet:1', [0.4, 1.6], -1.5, { scale: fit(0.6, 0.9) }), trap = shades([['man', at(3, 5.4), -1.2, 'dim'], ['scoundrel', at(4, 6.6), -1.5, 'ash']]); standBy(CENTRE); return { net, trap }; });
  await tell(17, 19, { '好像飛鳥': () => { for (let i = 0; i < fit(3, 5); i++) later(i * 0.4, () => glide('sparrow', [at(-6), 4 + i * 0.5, -1.3], [at(0.2 + i * 0.4, 1 + i * 0.4), 1.6 + i * 0.3, -1.3], { seconds: 2.4, scale: 0.4 })); play('bird'); }, '仍不躲避': () => { play('creak'); field.net.size(1.05, 0.3); tremble([field.net].map(item => ({ p: item.p })), 0.1); }, '自流己血': () => { field.trap.forEach(person => person.face('bow')); play('low'); }, '自害己命': () => { thing('noose', [2.8, 5.2], -0.6, { scale: 0.9 }); thing('noose', [3.9, 6.5], -0.9, { scale: 0.9 }); play('crack'); }, '貪戀財利': () => { const gold = wealth([3.4, 6], -0.5, { stage: 3 }); later(2, () => gold.to(0)); } }, { hold: 1.2, endHold: 2 }); await close();
}

async function wisdomCallsInTheStreets() {
  // 熱鬧的市場。智慧站在街上，向每一個人說話；人來人往，只有幾個人停一下，又走了
  market('noon', 'salem', 'city'); const wisdom = role('智慧', [0.2, 0.4], { z: -0.4 }), shoppers = folk(['merchant', [-2.4, -4], -1.4, 'plum'], ['woman', [2.6, 4.2], -1.4, 'rose'], ...(P2() ? [] : [['man', 6.2, -1.3, 'clay'], ['youth', -2.4, -1.2, 'moss']])); lightsAround(wisdom, { count: 7, wide: 1.4, up: 1.4, size: 0.18 }).show(); passersBy([['woman', CENTRE - 14, -0.9, 'teal'], ['man', CENTRE - 20, -1.1, 'ochre'], ['boy', CENTRE - 17, -0.8, 'sky', 0.7]], 1.7); await arrive(CENTRE, '走進熱鬧的街市');
  await tell(20, 22, { '智慧在街市': () => { wisdom.named(3.4); cheer([wisdom], CENTRE); words(wisdom, [at(-4), 1.6]); }, '在寬闊處': () => { words(wisdom, [at(4), 1.6]); }, '熱鬧街頭': () => { words(wisdom, shoppers[0]); shoppers[0].face('side'); }, '你們愚昧人': () => { words(wisdom, shoppers[1]); shoppers[1].face('side', true); play('say2'); }, '到幾時呢': () => { shoppers.forEach(person => person.face('up')); play('low'); } }, { hold: 0.8 });
  await tell(23, 25, { '我的責備回轉': 'say4', '我的靈': () => { play('light'); petals(16, CENTRE, 12, ['#ffe8b0', '#fff8e0', '#ffd890']); wisdom.face('up'); }, '不肯聽從': () => { shoppers.forEach((person, index) => bg(walkTo(person, person.p.x + (person.p.x < CENTRE ? -8 : 8), person.p.z))); play('step'); }, '我伸手': () => { wisdom.face('side'); play('heart'); }, '不肯受我': () => { wisdom.face('glum'); skyTo('dust', 4); } }, { hold: 1, endHold: 2 }); await close();
}

async function stormAndPeace() {
  // 暴風捲過空蕩蕩的市場，有人這時候才到處找她；最後在一間亮著燈的家裡，聽從的人安安穩穩吃飯
  market('storm', 'salem', 'war', { stalls: [1, 3, 0, 2] }); const seekers = folk(['man', [1, 1.4], -0.6, 'clay'], ['merchant', [2.6, 4], -1, 'plum'], ...(P2() ? [] : [['woman', -1.4, -0.9, 'rose']])), rain = rainfall(); const twister = tempest(CENTRE + 16, { z: -5, count: 1500, wide: fit(3, 5) }); void twister; await arrive(CENTRE, '走進起風的街上');
  await tell(26, 28, { '你們遭災難': () => { play('wind'); bg(rain.fall(0.5, 2)); seekers.forEach(person => person.face('glum')); }, '好像狂風': () => { play('thunder'); strike(at(5, 9)); quake(0.14, 1); stirDust(CENTRE, 60, 16); }, '如同暴風': () => { play('wind'); bg(rain.fall(1, 1)); tremble(seekers, 0.12); }, '必呼求我': () => { cheer(seekers, CENTRE); play('say5'); }, '尋不見': () => { seekers.forEach((person, index) => bg(walkTo(person, person.p.x + (index % 2 ? -2 : 2), person.p.z).then(() => person.face('glum')))); play('low'); } }, { hold: 0.7 });
  await tell(29, 32, { '恨惡知識': 'wind', '不聽我的勸戒': () => { seekers.forEach(person => person.face('bow')); }, '自結的果子': () => { const fruit = thing('basketwide', [0.4, 0.4], 0, { scale: 0.7, hidden: true }); fruit.mat.color.set('#6c5c70'); fruit.show(0.8, 'thud'); }, '必殺己身': 'low', '必害己命': 'thunder' }, { hold: 0.7, endHold: 0.8 });
  const calm = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: true, family: false, mood: 'rest', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 6] }); const father = role('父親', [-1.4, -2], { z: -1.4, pose: 'sit' }), mother = role('母親', [1.4, 2], { z: -1.4, pose: 'sit' }), son = role('兒子', [0, 0], { z: -1.7, pose: 'sit' }); standBy(CENTRE); return { father, mother, son }; }, { dark: 1.4 });
  await tell(33, 33, { '聽從我的': () => { play('light'); head(calm.son, 'garland', { scale: 0.62, dy: 1.3 }); }, '得享安靜': () => { play('harp'); tune([0, 2, 4, 5, 7]); }, '不怕災禍': () => { play('heart'); later(1, () => necklace(1)); } }, { hold: 3, endHold: 5 }); await close(1.8);
}

export const SCENES = [theProverbsOfSolomon, garlandAndChain, doNotWalkWithThem, wisdomCallsInTheStreets, stormAndPeace];
