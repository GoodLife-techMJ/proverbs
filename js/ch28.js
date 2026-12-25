// 箴言第二十八章：義人卻膽壯像獅子；承認離棄罪過的，必蒙憐恤
import { Actor, Beast, bg, fly, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, road, role, thing, wealth, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { israelites, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { village } from './town.js';
import { grainField } from './land.js';
import { royalHall } from './kingdom.js';
import { cedarPorch, gateTower } from './citadel.js';
import { quake } from './battle.js';

async function boldAsALion() {
  // 樹葉動了一下，影子就嚇得跑光了。義人站在原地，旁邊走過來一隻獅子，兩個一起看著遠方
  land('dusk', 'bashan', 'war', { hill: 1.2, grass: 440, trees: ['oak', 'rock:1', 'oak', 'oak'], stars: 0.4 }); const good = role('義人', [0.6, 0.8], {}), wicked = shades([['man', at(-1, -1.6), -0.8, 'dim'], ['scoundrel', at(-2.2, -3.2), -1, 'ash'], ['merchant', at(2.6, 4.2), -1, 'dim']]), lion = new Beast('lion', at(9, 14), -0.9, { s: 1, flip: true }); lion.t = 999; await arrive(CENTRE, '走進起風的樹林');
  await tell(1, 1, { '無人追趕': () => { play('wind'); wicked.forEach((person, index) => { person.sp = 5; bg(walkTo(person, person.p.x + (index > 1 ? 11 : -11), person.p.z, index < 2)); }); play('step'); }, '膽壯像獅子': () => { good.named(); lion.a.anim = true; const from = lion.p.x; bg(tween(3, t => { lion.p.x = from + (at(2.2, 3) - from) * t; }, t => t).then(() => { lion.a.anim = false; play('roar'); })); heart(good, { power: 1.1 }).beat(); } }, { hold: 3 });
  const kings = await changeScene(() => { royalHall({ throne: at(1.6, 2.4), mood: 'hold' }); const row = ['purple', 'crimson', 'plum', 'moss'].map((garb, index) => { const person = folk(['prince', [1.6, 2.4], -2, garb])[0]; person.face('sit'); person.a.mesh.visible = index === 0; return person; }), wise = role('智慧人', [-0.4, -0.6], { z: -1, pose: 'side' }); standBy(CENTRE); return { row, wise }; });
  await tell(2, 3, { '多更換': () => { [1, 2, 3].forEach(index => later((index - 1) * 0.7, () => { kings.row[index - 1].a.mesh.visible = false; kings.row[index].a.mesh.visible = true; play('thud'); glint(at(1.6, 2.4), 2.4, -1.6, '#c8a878', 10); })); }, '國必長存': () => { words(kings.wise, kings.row[3]); play('horn'); }, '沖沒糧食': () => { play('rain'); play('thunder'); quake(0.08, 0.8); } }, { hold: 1.4, endHold: 2.2 }); await close();
}

async function keepersOfTheLaw() {
  // 廊下有一卷打開的律法書。一個孩子聽得入神；一個人把耳朵轉過去；窮人的布袋是舊的，走路卻很直
  cedarPorch({ ...SKY.morning }, { centre: CENTRE, mood: 'psalm' }); const scroll = thing('openscroll', [1.2, 1.6], -1.4, { y: fit(3, 2.8), scale: fit(0.8, 1), glow: 0.2 }), reader = folk(['scribe', [1.2, 1.6], -0.7, 'sky'])[0], child = folk(['boy', [-0.4, -0.6], -0.5, 'sky', 0.78])[0], deaf = role('褻慢人', [3, 4.6], { z: -0.8 }), poor = role('窮乏人', [-7, -12], { z: 0.2, speed: 1.6 }); void scroll; child.face('up'); await arrive(CENTRE, '走進念律法的廊下');
  await tell(4, 6, { '違棄律法': () => { deaf.face('up'); play('say6'); }, '遵守律法': () => { words(reader, child); }, '無不明白': () => { heart(child, { power: 1 }).beat(); play('light'); }, '窮乏人勝過': () => { bg(walkTo(poor, at(-1.8, -2.8), 0.2).then(() => { poor.named(); poor.face('up'); })); play('step'); } }, { hold: 1 });
  await tell(7, 9, { '智慧之子': () => { child.face('down'); play('heart'); }, '厚利加增': () => { const heap = wealth([4, 6.4], -0.3, { stage: 3, scale: 0.44 }); later(2, () => heap.to(0)); }, '積蓄的': () => { later(0.8, () => { const gift = wealth([-2.2, -3.8], 0, { stage: 1, scale: 0.4 }); gift.to(2); }); }, '轉耳不聽': () => { deaf.face('side'); play('low'); }, '也為可憎': 'thud' }, { hold: 1.1, endHold: 2.2 }); await close();
}

async function confessAndForsake() {
  // 他把一個東西埋在地下，每天坐在上面；有一天他自己把土挖開，跪下來說了。光一直照到坑底，他站起來，身上的重擔不見了
  land('gold', 'judea', 'strings', { hill: 1.1, grass: 260, trees: ['acacia', 'rock:1', 'olive', 'acacia'] }); const man = folk(['man', [0.6, 0.8], -0.6, 'moss'])[0], load = holding(man, 'sack:1', { dx: -0.3, dy: 0.9, scale: 0.44 }), rich = role('富足人', [-1.6, -2.6], { z: -1 }), poor = role('窮乏人', [-2.6, -4.2], { z: -0.8, pose: 'side' }), light = heaven(at(0.6, 0.8), { z: -0.9, rest: 0.001, width: 1 }), pitch = thing('pit', [3, 5], -1, { scale: 0.7 }); load.mat.color.set('#5c4c58'); void pitch; man.face('sit'); await arrive(CENTRE, '走到坐著不動的人旁邊');
  await tell(10, 12, { '自己的坑裡': () => { play('thud'); stirDust(at(3, 5), 24, 2); }, '必承受福分': 'chime', '自以為有智慧': () => { rich.named(); rich.face('up'); }, '將他查透': () => { poor.face('side'); glint(rich.p.x, 2.4, 0, '#c8e8ff', 16); rich.face('glum'); }, '人就躲藏': () => { [rich, poor].forEach(person => bg(walkTo(person, person.p.x - 9, person.p.z, true))); play('step'); } }, { hold: 0.9 });
  await tell(13, 14, { '遮掩自己': () => { man.face('glum'); play('low'); }, '承認離棄': () => { man.face('dig'); play('dig'); stirDust(man.p.x, 20, 1.4); later(1, () => { man.face('bow'); }); }, '必蒙憐恤': () => { bg(light.to(0.7, 2)); play('light'); later(0.8, () => { bg(tween(1, t => { load.dy = 0.9 + t * 3; load.u.uBirth.value = Math.max(0.001, 1 - t); })); man.face('up'); heart(man, { power: 1.2 }).beat(); }); }, '便為有福': () => { petals(24, CENTRE, 14); tune([0, 2, 4, 5, 7]); }, '陷在禍患裡': 'thud' }, { hold: 1.8, endHold: 2.8 }); await close();
}

async function aRoaringLionOverThePoor() {
  // 王座的影子變成吼叫的獅子和找東西吃的熊，窮人縮在一起。後來來了一位恨惡貪財的王，影子就小下去了
  gateTower({ ...SKY.storm, place: 'jezreel' }, { centre: at(2.4, 4.4), mood: 'war' }); const poor = folk(['widow', [-1.8, -2.8], -0.6, 'dim'], ['man', [-0.8, -1.6], -0.7, 'clay'], ['boy', [0, -0.6], -0.4, 'moss', 0.72]), beasts = [['lion', [1.6, 2.6], -1.9, 1.5], ['bear', [3.6, 6.4], -2, 1.4]].map(([kind, spot, z, size]) => { const shadow = new Actor('beast:' + kind, at(...spot), z, { y: 0.75, scale: fit(size * 0.8, size), shadow: false, flip: true, birth: 0.001 }); shadow.u.uFlip.value = 1; shadow.mat.color.set('#1c1410'); return shadow; }); await arrive(CENTRE, '走到高大的城樓下');
  await tell(15, 16, { '暴虐的君王': () => { poses(poor, 'glum'); play('drum'); }, '吼叫的獅子': () => { bg(beasts[0].birth(0.6)); play('roar'); quake(0.1, 1); }, '覓食的熊': () => { bg(beasts[1].birth(0.6)); play('roar'); }, '貪財為可恨': () => { const king = role('國王', [8, 13], { speed: 3 }); bg(walkTo(king, at(1, 1.4), -0.5, true).then(() => king.named())); play('horn'); beasts.forEach((shadow, index) => later(0.6 + index * 0.4, () => bg(tween(1, t => { shadow.u.uBirth.value = Math.max(0.001, 1 - t); })))); skyTo('gold', 2.4); }, '年長日久': () => { poses(poor, 'up'); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 1 });
  const ridge = await changeScene(() => { land('dusk', 'moabhighland', 'grief', { hill: 1.2, grass: 200, trees: ['rock:1', 'acacia'], stars: 0.5 }); const hole = thing('pit', [2.8, 4.6], -0.6, { scale: 0.8 }), runner = shades([['man', at(-1, -1.6), -0.6, 'dim']])[0], straight = road([[at(-8, -14), 0.8], [at(0, 0), 0.5], [at(9, 16), 0.4]], { wide: fit(0.8, 1.1) }), good = role('義人', [-2.4, -3.8], { z: 0.5, pose: 'side', speed: 1.3 }); void hole; runner.sp = 2.4; standBy(CENTRE); return { runner, straight, good }; });
  await tell(17, 18, { '往坑裡奔跑': () => { bg(walkTo(ridge.runner, at(2.8, 4.6), -0.5).then(() => { ridge.runner.face('bow'); play('thud'); ridge.runner.leave(1.2); })); play('step'); }, '必蒙拯救': () => { bg(ridge.straight.lit(0.7, 2)); bg(walkTo(ridge.good, at(1.4, 2.4), 0.5).then(() => ridge.good.face('up'))); play('light'); }, '立時跌倒': 'crash' }, { hold: 1.4, endHold: 2 }); await close();
}

async function breadFromYourOwnField() {
  // 一個人在自己的田裡流汗，麵包一籃一籃；另一個追著一閃一閃的東西跑，跑到天黑，手裡是空的
  grainField({ ...SKY.gold, place: 'fields' }, { wheat: [[CENTRE + 2.4, 40]], mood: 'land' }); const farmer = role('殷勤人', [1.4, 1.8], { pose: 'dig' }), chaser = role('愚昧人', [-1.8, -2.8], { z: 0.2, speed: 3.4 }), lure = orbOfLight(at(-0.6, -1), 2.8, 0.2, { colour: 'gold', size: 0.4, hidden: false }), baskets = [0.6, 1.4, 2.2].map((dx, index) => thing('basketwide', [dx, dx * 1.3], 0.1, { scale: 0.6, hidden: true })); await arrive(CENTRE, '走到田邊');
  await tell(19, 20, { '自己田地': () => { farmer.named(); play('dig'); }, '必得飽食': () => { baskets.forEach((basket, index) => later(index * 0.3, () => basket.show(0.5))); }, '追隨虛浮': () => { chaser.named(); lure.go(at(-2.4, -4), 3, 1.4); bg(walkTo(chaser, at(-3, -5), 0.4, true)); play('step'); later(1.6, () => { lure.go(at(4, 7), 3.6, 2); bg(walkTo(chaser, at(3.6, 6), 0.4)); }); }, '必多得福': () => { const light = heaven(farmer.p.x, { z: -1, rest: 0.001, width: 0.9 }); bg(light.to(0.45, 2)); play('light'); }, '急速發財': () => { lure.go(at(8, 14), 7, 2); later(0.8, () => chaser.face('glum')); } }, { hold: 1.3 });
  await tell(21, 22, { '看人的情面': 'say3', '一塊餅枉法': () => { play('low'); }, '人有惡眼': () => { skyTo('dusk', 3); chaser.face('up'); }, '必臨到他身': () => { chaser.face('sit'); play('breath'); farmer.face('up'); } }, { hold: 0.9, endHold: 2.2 }); await close();
}

async function whoeverGivesToThePoor() {
  // 傍晚，他把最後一塊餅給出去，回家打開櫃子，裡面還是滿的。閉著眼睛走過去的人，後面跟了一串嘆氣的聲音。天亮了，躲起來的人都回到街上
  village({ ...SKY.dusk, place: 'jezreel', stars: 0.4 }, { start: CENTRE - 14, well: null, mood: 'strings' }); const giver = role('才德的婦人', [0.4, 0.6], { pose: 'side', left: true }), poor = folk(['widow', [-0.8, -1.2], -0.5, 'dim'], ['boy', [-1.7, -2.4], -0.4, 'dim', 0.72]), blind = role('富足人', [8, 13], { z: 0.3, speed: 1.8 }); poses(poor, 'side'); await arrive(CENTRE, '走進傍晚的街上');
  await tell(23, 25, { '後來蒙人喜悅': 'chime', '偷竊父母': 'low', '挑起爭端': 'say5', '必得豐裕': () => { giver.named(); giver.face('up'); play('light'); } }, { hold: 0.7 });
  await tell(26, 28, { '便是愚昧人': 'say6', '必蒙拯救': 'heart', '賙濟貧窮': () => { giver.face('side', true); const gift = new Actor('bread', giver.p.x, -0.2, { y: 1.6, scale: 0.5, sink: 0, shadow: false }); bg(fly(gift, () => [poor[0].p.x, 1.4, -0.2], 0.8, 0.8).then(() => gift.remove())); play('pop'); later(1, () => { [1.6, 2.4, 3.2].forEach((dx, index) => later(index * 0.3, () => thing('bread', [dx, dx * 1.4], -0.2, { scale: 0.6, hidden: true }).show(0.4))); }); }, '佯為不見': () => { bg(walkTo(blind, at(-8, -13), 0.3, true)); play('step'); }, '多受咒詛': 'low', '惡人敗亡': () => { skyTo('dawn', 2.4); }, '義人增多': () => { const crowd = israelites(fit(4, 8), at(6, 9), { z: -1.4, spacing: 0.9 }); crowd.forEach((person, index) => bg(walkTo(person, at(-3 + index * 1.7, -6 + index * 1.7), -1.4, true).then(() => person.face('up')))); play('step'); later(1.4, () => { necklace(28); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.2, endHold: 6 }); await close(1.8);
}

export const SCENES = [boldAsALion, keepersOfTheLaw, confessAndForsake, aRoaringLionOverThePoor, breadFromYourOwnField, whoeverGivesToThePoor];
