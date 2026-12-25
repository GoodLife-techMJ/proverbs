// 箴言第十三章：與智慧人同行的，必得智慧；所願意的臨到，卻是生命樹
import { Beast, P2, bg, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, necklace, road, role, sides, thing, wealth, words } from './proverbstage.js';
import { shieldOfLight, stirDust, streamTree, sunrise } from './psalmland.js';
import { gush, layOn, nightRoom, poses, shades, sitOn, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { holding } from './actors.js';
import { home } from './town.js';
import { lieDown } from './handy.js';

async function morningInTheCamp() {
  // 天亮的營地，父親在帳棚口說話，兒子坐著聽；旁邊有人張大嘴嚷嚷，還有人躺著羨慕別人的羊
  land('dawn', 'negevfield', 'psalm', { hill: 1, grass: 320, trees: ['acacia', 'rock:1', 'acacia', 'acacia'], stars: 0.4 }); thing('goattent', [2.6, 4.6], -3, { scale: fit(0.62, 0.8) }); const father = role('父親', [0.8, 1.2], { pose: 'side', left: true }), son = role('兒子', [-0.6, -0.8], { pose: 'sit' }), scoffer = role('褻慢人', [-2.2, -3.6], { z: -1.6 }), lazy = role('懶惰人', [2.4, 3.6], { z: 0.2 }), worker = role('殷勤人', [3.6, 6], { z: -0.8, pose: 'side' }), flockOf = (P2() ? [4.4] : [7, 8.2, 9.2]).map((dx, index) => { const sheep = new Beast('sheep', CENTRE + dx, -1.2 - index % 2 * 0.6, { s: 0.7 }); sheep.t = 999; return sheep; }); void flockOf; lieDown(lazy); await arrive(CENTRE, '走進天亮的營地');
  await tell(1, 3, { '聽父親的教訓': () => { words(father, son); son.face('sit'); }, '不聽責備': () => { scoffer.face('up'); play('say6'); }, '必享美福': () => { thing('bread', [0.1, 0.2], 0, { scale: 0.6, hidden: true }).show(0.6); }, '謹守口的': 'breath', '大張嘴的': () => { words(scoffer, [at(-5, -8), 1, 0], 'many', { count: 50 }); later(1.4, () => { play('thud'); scoffer.face('glum'); }); } }, { hold: 0.8 });
  await tell(4, 6, { '懶惰人羨慕': () => { lazy.named(); play('breath'); }, '必得豐裕': () => { worker.named(); worker.face('dig'); tune([0, 2, 4]); }, '恨惡謊言': 'horn', '公義保守': () => { bg(shieldOfLight(son, { size: 2.2, daylight: true }).to(0.8, 1)); play('light'); bg(sunrise(4)); }, '邪惡傾覆': 'low' }, { hold: 0.9, endHold: 2.2 }); await close();
}

async function twoTentsAtNight() {
  // 夜裡兩個帳棚：一個掛滿漂亮的東西，掀開是空的；一個舊舊的，裡面有滿滿的糧食。一盞燈越來越亮，一盞燈滅了
  land('deepnight', 'paran', 'strings', { hill: 1.1, grass: 60, flowers: 0, trees: ['acacia', 'rock:2', 'rock:1', 'acacia'], stars: 1.8 }); thing('goattent', [-1.9, -3.9], -3, { scale: fit(0.46, 0.7) }); thing('goattent', [2.7, 4.7], -3, { scale: fit(0.46, 0.7) }); const showy = folk(['prince', [-1.5, -3], -1, 'plum'])[0], plain = role('義人', [1.8, 3.2], { z: -1 }), chest = thing('gemchest', [-2.7, -4.8], -1, { scale: fit(0.5, 0.64) }), lamps = [lampOn([-0.5, -1.6], -1.6, { main: false }), lampOn([3.4, 5.8], -1.6)], pair = sides([showy, chest], [plain]); await arrive(CENTRE, '走到星空下的帳棚');
  await tell(7, 8, { '假作富足': () => { pair.turn(0); showy.face('up'); play('chime'); }, '一無所有': () => { play('creak'); chest.tip(0.4, 0.7); stirDust(chest.p.x, 12, 1); showy.face('glum'); }, '裝作窮乏': () => { pair.turn(1); }, '廣有財物': () => { [2.4, 3, 3.6].forEach((dx, index) => later(index * 0.3, () => thing('sack:1', [dx, dx * 1.5], -0.4, { scale: 0.56, hidden: true }).show(0.5))); }, '生命的贖價': 'clang', '卻聽不見': 'breath' }, { hold: 0.9 });
  await tell(9, 11, { '義人的光': () => { pair.turn(1); const halo = orbOfLight(at(3.4, 5.8), 2.4, -1.4, { colour: 'gold', size: 0.8 }); halo.show(1.2); play('light'); }, '燈要熄滅': () => { pair.turn(0); lamps[0].out(); }, '驕傲只啟': () => { words(showy, plain, 'harsh'); }, '卻有智慧': () => { pair.turn(1); plain.face('down'); play('chime'); }, '必然消耗': () => { chest.hide(1.4); play('wind'); }, '必見加增': () => { play('pop'); tune([0, 2, 4, 5]); const heap = wealth([4.2, 7.2], -0.6, { stage: 1 }); later(0.6, () => heap.to(2)); later(1.2, () => heap.to(3)); } }, { hold: 1, endHold: 2.4 }); await close();
}

async function hopeDeferred() {
  // 他在乾地上種了一棵小樹，等了很多個日子都沒有動靜；有一天早晨，樹一下子開滿了
  land('dust', 'scorched', 'still', { hill: 0.9, grass: 40, flowers: 0, trees: ['rock:1', 'rock:2'] }); const tree = streamTree(at(1.4, 2), -1.5, { stage: 0, scale: fit(0.7, 0.94) }), man = role('義人', [-0.4, -0.6], { pose: 'side' }), core = heart(man, { colour: 'blue', power: 0.5 }); holding(man, 'waterjug', { dx: 0.44, dy: 0.4, scale: 0.46 }); await arrive(CENTRE, '走到乾乾的地上');
  await tell(12, 12, { '遲延未得': () => { play('low'); skyTo('dusk', 1.4); later(1.6, () => skyTo('dust', 1.4)); man.face('glum'); }, '令人心憂': () => { core.beat(); man.face('sit'); }, '所願意的': () => { skyTo('dawn', 2); man.face('up'); play('rise'); bg(tree.grow(4)); core.colour('gold'); core.to(1.2, 1); }, '卻是生命樹': () => { petals(40, CENTRE, 14); tune([0, 2, 4, 5, 7, 9]); } }, { endHold: 2.2 });
  const spring = await changeScene(() => { land('morning', 'elim', 'rest', { grass: 460, flowers: 0.8, trees: ['palm', 'palm', 'palm', 'palm'] }); const water = gush(at(1, 1.4), -1.4, { y: 1.5, strength: 0.7 }), wise = role('智慧人', [2.2, 3.2], { pose: 'side', left: true }), young = role('兒子', [-0.6, -0.8], { pose: 'side' }), net = thing('huntnet:0', [-2, -3.2], 0.1, { scale: 0.5 }), proud = shades([['man', at(-3, -4.8), -1, 'dim']])[0]; standBy(CENTRE); return { water, wise, young, net, proud }; });
  await tell(13, 14, { '自取滅亡': () => { bg(walkTo(spring.proud, at(-2, -3.2), -0.2).then(() => { spring.proud.face('bow'); play('creak'); })); }, '必得善報': 'chime', '生命的泉源': () => { spring.wise.named(); bg(spring.water.open(1, 1.4)); play('splash'); words(spring.wise, spring.young); }, '死亡的網羅': () => { bg(walkTo(spring.young, at(0, 0.2), -0.5).then(() => spring.young.face('up'))); play('step'); spring.net.hide(1.2); } }, { hold: 1.2, endHold: 2.4 }); await close();
}

async function faithfulMessenger() {
  // 石頭路上，壞使者跌進溝裡；忠信的使臣一路跑到，把信交出去，躺在床上的人就坐起來了
  land('noon', 'arabia', 'hold', { hill: 1.2, grass: 100, flowers: 0, trees: ['rock:1', 'acacia', 'rock:3', 'rock:2'] }); const good = folk(['courier', [-8, -13], 0, 'saffron'])[0], bad = shades([['scoundrel', at(-0.4, -0.6), -0.8, 'dim']])[0], stones = (P2() ? [1, 2.4] : [1.4, 3, 4.6]).map((dx, index) => thing('rock:' + (1 + index), dx, -0.7, { scale: 0.36 })), fool = role('愚昧人', [2.8, 4.8], { z: -1.4 }); void stones; good.sp = 4; bad.face('side'); await arrive(CENTRE, '走上有石頭的路');
  await tell(15, 17, { '使人蒙恩': 'chime', '崎嶇難行': () => { bg(walkTo(bad, at(0.9, 1.3), -0.7).then(() => { bad.face('bow'); play('thud'); stirDust(bad.p.x, 20, 1.4); })); }, '張揚自己': () => { fool.face('up'); words(fool, [at(5, 9), 3, -1], 'many'); }, '奸惡的使者': 'low', '忠信的使臣': () => { bg(walkTo(good, at(8, 14), 0.2)); play('step'); stirDust(at(-1), 14, 6); } }, { hold: 0.9, endHold: 0.8 });
  const room = await changeScene(() => { const inside = nightRoom(CENTRE, { mood: 'rest', bright: 18 }), sick = folk(['elder', [1.4, 1.4], 0, 'wool'])[0]; layOn(sick, inside.cot); const runner = folk(['courier', [-1.8, -2.8], -0.4, 'saffron'])[0], letter = holding(runner, 'openletter', { dx: 0.44, dy: 0.6, scale: 0.42 }); runner.face('side'); standBy(CENTRE); return { ...inside, sick, runner, letter }; });
  await tell(18, 19, { '必致貧受辱': 'low', '必得尊榮': () => { bg(walkTo(room.runner, at(-0.2, -0.4), -0.4).then(() => room.runner.face('side'))); play('step'); play('horn'); }, '心覺甘甜': () => { sitOn(room.sick, room.cot); play('heart'); glint(room.sick.p.x, 2, 0, '#ffe2a0', 24); tune([0, 2, 4, 5]); }, '所憎惡': 'breath' }, { hold: 1, endHold: 2.2 }); await close();
}

async function walkWithTheWise() {
  // 兩隊人往不同的方向走。跟智慧人走的，身上一個一個亮起來；跟愚昧人走的，衣服越走越灰
  land('gold', 'ridge', 'pipe', { hill: 1.1, grass: 460, flowers: 0.5, trees: ['olive', 'oak', 'olive', 'olive'] }); road([[at(-8, -14), 0.7], [at(0, 0), 0.4], [at(9, 16), 0.2]], { wide: fit(0.8, 1.1) }); const wise = role('智慧人', [0.4, 0.8], { z: 0, pose: 'side', speed: 0.9 }), young = role('兒子', [-0.7, -0.6], { z: 0, pose: 'side', speed: 0.9 }), fools = [role('愚昧人', [2.4, 4], { z: -1.6, pose: 'side', speed: 1.1 }), ...folk(['youth', [1.4, 2.8], -1.6, 'moss'])], glow1 = heart(wise, { power: 0.9 }), glow2 = heart(young, { power: 0.05 }); fools[1].sp = 1.1; void glow1; await arrive(CENTRE, '走上兩隊人的路');
  await tell(20, 21, { '與智慧人同行': () => { wise.named(); bg(walkTo(wise, at(2.6, 4.6), 0)); bg(walkTo(young, at(1.5, 3.2), 0)); play('step'); glow2.to(0.9, 4); words(wise, young); }, '愚昧人作伴': () => { fools.forEach(person => bg(walkTo(person, person.p.x + 6, -2.4))); bg(tween(4, t => { fools[1].a.mat.color.setScalar(1 - t * 0.6); })); play('low'); }, '必受虧損': 'wind', '禍患追趕': 'thunder', '必得善報': () => { [wise, young].forEach(person => person.stay()); poses([wise, young], 'up'); glow2.beat(); petals(20, CENTRE, 14); tune([0, 2, 4, 5, 7]); } }, { hold: 1.6, endHold: 2.6 }); await close();
}

async function inheritanceForGrandchildren() {
  // 老人把種子袋交給孫子；父親扶著孩子的手教他用犁；晚上，一家人圍著桌子吃得飽飽的
  land('morning', 'goodland', 'land', { grass: 480, flowers: 0.6, trees: ['fig', 'olive', 'fig', 'olive'] }); const grandfather = folk(['elder', [-0.8, -1.2], -0.6, 'wool'])[0], child = folk(['boy', [0.5, 0.5], -0.4, 'sky', 0.74])[0], bag = thing('sack:1', [-0.3, -0.5], -0.2, { scale: 0.5 }), poor = role('窮乏人', [3, 4.8], { z: -1, pose: 'dig' }); grandfather.face('side'); child.face('side', true); await arrive(CENTRE, '走到祖父和孫子旁邊');
  await tell(22, 23, { '遺留產業': () => { bag.to(at(0.4, 0.4), undefined, 1.2); play('pop'); play('heart'); }, '積存資財': 'clang', '多得糧食': () => { thing('sheaf', [3.8, 6], -0.6, { scale: 0.6, hidden: true }).show(0.6); }, '因不義': () => { poor.face('glum'); play('low'); } }, { hold: 0.9, endHold: 0.8 });
  const lesson = await changeScene(() => { land('gold', 'fields', 'rest', { grass: 420, trees: ['olive', 'poplar', 'olive', 'poplar'] }); const father = role('父親', [-1, -1.3], { pose: 'side' }), child2 = folk(['boy', [0.1, 0], -0.4, 'sky', 0.78])[0], plough = thing('plough', [1, 1.2], -0.3, { scale: 0.8 }); child2.face('side'); standBy(CENTRE); return { father, child: child2, plough }; });
  await tell(24, 24, { '不忍用杖': () => { lesson.child.face('down'); play('breath'); }, '疼愛兒子': () => { bg(walkTo(lesson.father, at(-0.6, -0.8), -0.5).then(() => { lesson.father.face('side'); words(lesson.father, lesson.child, 'kind'); })); lesson.child.face('side'); play('heart'); }, '隨時管教': () => { [lesson.father, lesson.child].forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + 1.6, person.p.z)); }); lesson.plough.to(lesson.plough.p.x + 1.6, undefined, 1.8); play('dig'); } }, { endHold: 1.6 });
  const supper = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: true, family: false, mood: 'rest', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 6] }); const family = [role('父親', [-1.4, -2], { z: -1.4, pose: 'sit' }), role('母親', [1.4, 2], { z: -1.4, pose: 'sit' }), ...folk(['boy', [0, 0], -1.6, 'sky', 0.78])]; family[2].face('sit'); standBy(CENTRE); return { family }; });
  await tell(25, 25, { '吃得飽足': () => { play('pop'); tune([0, 2, 4, 5, 7]); supper.family.forEach(person => heart(person, { power: 0.7 })); }, '肚腹缺糧': () => { play('breath'); later(1, () => necklace(13)); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [morningInTheCamp, twoTentsAtNight, hopeDeferred, faithfulMessenger, walkWithTheWise, inheritanceForGrandchildren];
