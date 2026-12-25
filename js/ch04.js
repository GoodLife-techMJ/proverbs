// 箴言第四章：父親想起自己的父親；義人的路好像黎明的光，越照越明
import { P2, bg, flock, glint, later, petals, play } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, road, role, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { highRock, poses, shades, skyTo, tune } from './psalmthings.js';
import { lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { bonfire, home } from './town.js';
import { cheer, gloomAround } from './kingdom.js';
import { shoot } from './elah.js';
import { riverside } from './citadel.js';

async function whenMyFatherTaughtMe() {
  // 父親坐在樹下，對孩子說起從前。畫面回到很多年前：他自己還小，也這樣坐在父親跟前，母親在旁邊
  land('gold', 'mamre', 'rest', { grass: 640, flowers: 0.6, trees: ['oak', 'olive', 'oak', 'olive'] }); const father = role('父親', [1.4, 1.8], { pose: 'sit' }), sons = folk(['youth', [-0.4, -0.6], -0.6, 'ochre'], ['boy', [-1.5, -1.9], -0.4, 'sky', 0.74], ['boy', [0.4, 0.4], -0.1, 'moss', 0.66]); poses(sons, 'sit'); await arrive(CENTRE, '走到樹下，聽父親說');
  await tell(1, 2, { '父親的教訓': () => { father.named(); words(father, sons[0]); }, '好教訓': () => { play('heart'); sons.forEach(child => child.face('up')); }, '不可離棄': 'chime' }, { hold: 0.9 });
  const before = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'strings', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 6] }); const old = folk(['elder', [1.5, 2], -0.9, 'wool'])[0], mother = folk(['mother', [-1.6, -2.4], -1, 'rose'])[0], boy = folk(['boy', [0, 0], -0.5, 'azure', 0.76])[0]; old.face('sit', true); mother.face('side'); boy.face('side'); standBy(CENTRE); return { old, mother, boy }; }, { tint: '#ffe8c0', dark: 1.2 });
  await tell(3, 5, { '母親眼中': () => { bg(walkTo(before.mother, at(-0.9, -1.1), -0.8).then(() => before.mother.face('side'))); play('heart'); }, '父親教訓我說': () => words(before.old, before.boy), '便得存活': 'chime', '要得智慧': () => { words(before.old, before.boy); before.boy.face('up'); } }, { hold: 0.7 });
  await tell(6, 7, { '智慧就護衛你': () => { const guard = lightsAround(before.boy, { count: 6, wide: 1.1, up: 0.9, size: 0.18 }); guard.show(); play('light'); }, '要愛她': 'heart', '智慧為首': () => { play('horn'); }, '必得聰明': () => { tune([0, 2, 4]); } }, { hold: 0.7, endHold: 1 });
  const crown = await changeScene(() => { land('dawn', 'mamre', 'psalm', { grass: 640, flowers: 0.8, stars: 0.4, trees: ['oak', 'olive', 'oak', 'olive'] }); const youth = role('父親', [-0.4, -0.5], { pose: 'up' }), wisdom = role('智慧', [1.1, 1.5], { pose: 'side', left: true }), hill = highRock(at(0.4, 0.6), -2.4, { scale: fit(0.6, 0.8) }); void hill; lightsAround(wisdom, { count: 7, size: 0.18 }).show(); const wreath = thing('garland', [1.1, 1.5], 0, { y: 2.2, scale: 0.7, hidden: true }); standBy(CENTRE, { up: [4, 3.2] }); return { youth, wisdom, wreath }; }, { tint: '#ffe8c0' });
  await tell(8, 9, { '高舉智慧': () => { crown.wisdom.named(); cheer([crown.youth], CENTRE); play('rise'); }, '使你尊榮': () => { bg(sunrise(5)); play('light'); }, '必將華冠': () => { crown.wreath.show(0.8); later(0.8, () => crown.wreath.to(crown.youth.p.x, 2.42, 1.2)); }, '榮冕': () => { glint(crown.youth.p.x, 2.7, 0, '#ffd868', 36); crown.youth.face('down'); tune([0, 2, 4, 5, 7]); petals(20, CENTRE, 14); } }, { hold: 1.6, endHold: 2.6 }); await close();
}

async function twoRoads() {
  // 兩條路：一條又寬又直，孩子可以跑；一條往暗處去，那裡的影子整夜不睡，圍著火吃喝
  land('morning', 'steppe', 'hold', { hill: 0.8, grass: 480, trees: ['olive', 'rock:2'] }); const father = role('父親', [-2, -3], { pose: 'side' }), son = role('兒子', [-0.6, -0.8], { z: 0, pose: 'side' }), good = road([[at(-8, -14), 1.1], [at(-1, -1.4), 0.7], [at(2, 4), 0.4], [at(9, 16), 0.2]], { wide: fit(0.9, 1.2), shown: 0.4 }); await arrive(CENTRE, '走到大路上');
  await tell(10, 13, { '聽受我的言語': () => words(father, son), '智慧的道': () => { bg(good.unroll(1, 2.6)); play('rise'); }, '不致狹窄': () => { bg(good.lit(0.7, 1.6)); play('light'); }, '你奔跑': () => { son.sp = 5; bg(walkTo(son, at(3, 5), 0).then(() => son.face('up'))); play('step'); stirDust(at(1.4), 20, 3); }, '持定訓誨': () => { cheer([son], CENTRE); play('horn'); }, '你的生命': 'heart' }, { hold: 0.7, endHold: 0.8 });
  const dark = await changeScene(() => { land('deepnight', 'nodcity', 'night', { hill: 0.8, grass: 80, flowers: 0, trees: ['rock:1', 'rock:2'] }); bonfire(at(1.8, 3), -1, fit(0.7, 0.9)); const crew = shades((P2() ? [[0.6, -1.1], [2.9, -1.1], [3.8, -0.5]] : [[1.4, -1], [4.6, -1], [5.8, -0.6], [0.2, -0.7]]).map(([dx, z], index) => [['scoundrel', 'man', 'merchant', 'man'][index], CENTRE + dx, z, ['dim', 'ash'][index % 2]])), son2 = role('兒子', [-2.4, -3.8], { pose: 'side' }); crew.forEach(person => person.face('sit')); standBy(CENTRE); return { crew, son: son2 }; });
  await tell(14, 17, { '不可行惡人': () => { dark.son.face('down'); play('low'); }, '要躲避': () => { bg(walkTo(dark.son, at(-6.6, -11), -0.6, true)); play('step'); }, '不得睡覺': () => { poses(dark.crew, 'up'); play('say6'); }, '睡臥不安': 'crackle', '以強暴喝酒': () => { dark.crew.forEach((person, index) => later(index * 0.2, () => { person.face('sit'); play('clang'); })); } }, { hold: 0.9, endHold: 1.6 }); await close();
}

async function brighterUntilNoon() {
  // 他從黑夜走進黎明，走一段，天就亮一段，一直走到正午；後面那條路上的影子，被看不見的東西絆倒
  land('night', 'highland', 'psalm', { hill: 1.1, grass: 620, flowers: 0.6, trees: ['oak', 'olive', 'oak', 'olive'], stars: 1 }); const man = role('義人', [-3, -5], { z: 0, pose: 'side', speed: 1.1 }), lane = road([[at(-8, -14), 0.9], [at(-2, -3), 0.5], [at(2, 4), 0.3], [at(9, 16), 0.1]], { wide: fit(0.9, 1.2), shown: 1 }); await arrive(CENTRE, '走上還沒天亮的路');
  await tell(18, 18, { '義人的路': () => { man.named(); bg(walkTo(man, at(3, 5), 0).then(() => man.face('up'))); play('step'); bg(sunrise(9)); }, '黎明的光': () => { skyTo('dawn', 3, { stars: 0.2 }); play('light'); bg(lane.lit(0.5, 3)); }, '越照越明': () => { skyTo('gold', 3); play('bird'); tune([0, 2, 4, 5]); }, '直到日午': () => { skyTo('noon', 3); play('horn'); flock('dove', 6, { y: 7, z: -9 }); petals(24, CENTRE, 18); } }, { endHold: 3.4 });
  const gloom = await changeScene(() => { land('storm', 'nod', 'grief', { hill: 1, grass: 60, flowers: 0, trees: ['rock:1', 'rock:2'] }); const lost = shades([['man', at(-1.4, -2.4), -0.6, 'dim'], ['scoundrel', at(-2.8, -4.4), -0.9, 'ash']]), stones = [1.2, 2.6].map(dx => thing('rock:2', dx, -0.2, { scale: 0.3 })); void stones; poses(lost, 'side'); gloomAround(lost[0], 1.6); standBy(CENTRE); return { lost }; });
  await tell(19, 19, { '好像幽暗': () => { gloom.lost.forEach((person, index) => { person.sp = 1.2; bg(walkTo(person, at(0.9, 1) - index * 1.2, person.p.z)); }); play('wind'); }, '因甚麼跌倒': () => { gloom.lost.forEach((person, index) => later(index * 0.5, () => { person.to = null; person.face('bow'); play('thud'); stirDust(person.p.x, 14, 1); })); } }, { endHold: 2 }); await close();
}

async function guardYourHeart() {
  // 他雙手圍著胸口一點小小的光走路。風吹過來，光沒有熄；光落到地上，變成泉源，一條水流出去，兩岸都活了
  riverside({ ...SKY.dust, place: 'negev' }, { mood: 'strings', wide: 9, near: 1.5, place: 'negev', reeds: 0, grass: 60 }); const son = role('兒子', [-0.8, -1.2], { z: 0.3, pose: 'side' }), core = heart(son, { size: 0.3 }); await arrive(CENTRE, '走進乾乾的河谷', { lane: 1.6, up: [4, 3.3], pitch: 12 });
  await tell(20, 22, { '留心聽我': () => { son.named(); son.face('up'); play('say2'); }, '存記在你心中': () => { core.beat(); play('chime'); }, '得了生命': () => { core.to(1.3, 1); play('light'); }, '良藥': () => { core.colour('green'); play('heart'); } }, { hold: 0.8 });
  await tell(23, 24, { '保守你心': () => { core.colour('gold'); son.face('down'); play('wind'); core.beat(); }, '勝過保守一切': () => { chaffWind(CENTRE, { seconds: 2.4, rate: 40 }); core.to(0.8, 0.6); later(1.2, () => core.to(1.5, 1)); }, '由心發出': () => { play('rain'); skyTo('morning', 5); core.beat(); const shoots = (P2() ? [-3, -1.8, 1, 2.4, 3.6] : [-6, -4, -2, 1.4, 3.4, 5.4, 7.4]).map((dx, index) => { const shoot = thing(index % 2 ? 'fieldflower' : 'meadowtuft:' + (1 + index % 4), dx, -0.4 - index % 3 * 0.5, { scale: 0.7, hidden: true }); return shoot; }); shoots.forEach((shoot, index) => later(0.6 + index * 0.25, () => shoot.show(0.6))); tune([0, 2, 4, 5, 7]); }, '乖謬的嘴': 'low' }, { hold: 1.2 });
  await tell(25, 27, { '向前正看': () => { son.face('side'); play('breath'); }, '修平你腳下': () => { play('dig'); stirDust(at(1), 20, 3); }, '一切的道': () => { son.sp = 1.3; bg(walkTo(son, at(2.4, 4), 0.3)); play('step'); }, '離開邪惡': () => { flock('stork', 4, { y: 6, z: -9 }); later(0.8, () => { necklace(4); }); } }, { hold: 1, endHold: 5 }); await close(1.8);
}

export const SCENES = [whenMyFatherTaughtMe, twoRoads, brighterUntilNoon, guardYourHeart];
