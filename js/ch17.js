// 箴言第十七章：有塊乾餅，大家相安；鼎為煉銀，爐為煉金；喜樂的心乃是良藥
import { Actor, Beast, R, bg, fly, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, market, necklace, role, sparks, thing, words } from './proverbstage.js';
import { gush, layOn, nightRoom, poses, shades, sitOn, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { bonfire, home, roofHouse } from './town.js';
import { head } from './handy.js';
import { rainfall } from './kingdom.js';
import { foundry } from './temple.js';
import { dance } from './choir.js';
import { persianHall } from './persia.js';
import { quake } from './battle.js';

async function aDryMorsel() {
  // 大廳裡擺滿了菜，每個人都在吵；換到一間小屋，一塊乾餅掰成四份，屋裡很安靜
  persianHall({ centre: CENTRE, throne: 40, pillars: [at(-3.4, -6.8), at(3.4, 6.8)], mood: 'war' }); thing('longtable', [0.8, 1], -1.7, { scale: fit(0.8, 1.1) }); thing('roast', [0.4, 0], -1.5, { y: fit(1.6, 1.9), scale: fit(0.36, 0.46) }); const crowd = folk(['prince', [-1.6, -2.6], -0.6, 'crimson'], ['merchant', [0, 0], -0.5, 'purple'], ['lady', [1.7, 2.4], -0.6, 'saffron'], ['man', [3.2, 4.8], -0.5, 'plum']); crowd.forEach((person, index) => person.face('side', index % 2 > 0)); await arrive(CENTRE, '走進擺滿菜的大廳');
  const quarrel = () => crowd.forEach((person, index) => later(index * 0.4, () => words(person, crowd[(index + 1) % 4], 'harsh', { count: 14 })));
  await tell(1, 1, { '設筵滿屋': () => { play('pop'); }, '大家相爭': () => { quarrel(); play('crash'); } }, { endHold: 1.6 });
  const hut = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 22, day: true, lamps: [CENTRE - 6] }); const loaf = thing('bread', [0.6, 0.8], 0, { scale: 0.8 }), family = [role('父親', [-0.6, -0.8], { pose: 'sit' }), role('母親', [1.8, 2.4], { pose: 'sit', left: true }), ...folk(['boy', [0.4, 0.3], -1, 'sky', 0.74], ['girl', [1.1, 1.4], -1, 'rose', 0.7])]; poses(family.slice(2), 'sit'); standBy(CENTRE); return { loaf, family }; });
  await tell(2, 2, { '辦事聰明': () => { play('heart'); hut.family.forEach(person => heart(person, { power: 0.6 })); }, '同分產業': () => { for (let i = 0; i < 4; i++) later(i * 0.3, () => { const piece = new Actor('bread', at(0.6, 0.8), 0.1, { y: 0.9, scale: 0.36, sink: 0, shadow: false }); bg(fly(piece, () => [hut.family[i].p.x, 1.4, -0.2], 0.7, 0.8).then(() => piece.remove())); play('pop'); }); hut.loaf.hide(1); tune([0, 2, 4, 5]); } }, { endHold: 2.6 }); await close();
}

async function refinedByFire() {
  // 鍛工把銀子倒進鼎裡，把金子放進爐裡，渣滓浮起來。最後，爐火上面亮著的是一顆心
  foundry({ ...SKY.ember }, { centre: CENTRE, mood: 'hold' }); const smith = role('殷勤人', [-0.6, -1], { pose: 'side' }), silver = thing('ingots', [0.6, 0.8], -0.4, { scale: 0.6 }), core = orbOfLight(at(1.8, 2.8), fit(3, 2.8), -1.4, { colour: 'rose', size: fit(0.6, 0.8) }); void silver; await arrive(CENTRE, '走進煉銀子的地方');
  await tell(3, 3, { '鼎為煉銀': () => { play('fire'); smith.face('dig'); for (let i = 0; i < 50; i++) later(i * 0.05, () => sparks().emit({ x: at(0.6, 0.8) + (R() - 0.5), y: 1.4, z: -0.2, vx: (R() - 0.5) * 1.6, vy: 1.4 + R() * 1.4, g: 2.4, life: 1.4, size: 0.08, color: '#e8f0ff', bright: 1.6 })); }, '爐為煉金': () => { play('crackle'); for (let i = 0; i < 50; i++) later(i * 0.05, () => sparks().emit({ x: at(1.8, 2.8) + (R() - 0.5), y: 1.8, z: -0.6, vx: (R() - 0.5) * 1.6, vy: 1.4 + R() * 1.4, g: 2.4, life: 1.4, size: 0.08, color: '#ffc850', bright: 1.6 })); }, '熬煉人心': () => { smith.face('up'); core.show(1.2); play('heart'); later(1.8, () => { core.burst(60); play('light'); }); } }, { hold: 1.6 });
  await tell(4, 6, { '奸詐之言': 'say3', '戲笑窮人': 'say6', '必不免受罰': 'thunder', '老人的冠冕': () => { const grandpa = folk(['elder', [-7, -11], 0.2, 'wool'], ['boy', [-7.8, -12], 0.3, 'sky', 0.72], ['girl', [-8.6, -13], 0.1, 'rose', 0.7]); grandpa.forEach((person, index) => { person.sp = 3; bg(walkTo(person, at(-1.6 + index * 0.8, -2.4 + index * 1), person.p.z).then(() => person.face('down'))); }); later(2, () => { head(grandpa[0], 'garland', { scale: 0.62, dy: 1.78 }); play('chime'); }); play('step'); }, '兒女的榮耀': () => tune([0, 2, 4, 5]) }, { hold: 1, endHold: 2.4 }); await close();
}

async function coveringAFault() {
  // 朋友把一塊布輕輕蓋在打破的瓦器上。另一邊，一個人一直翻出來說。王座前面，影子遞上一個發亮的小包
  market('morning', 'hebron', 'rest', { stalls: [1, 0, 2, 3] }); const friend = role('朋友', [-0.8, -1.2], { pose: 'side' }), sorry = folk(['youth', [0.8, 1], -0.5, 'moss'])[0], pot = thing('brokenjar', [0.1, 0], 0.1, { scale: 0.56 }), nag = folk(['merchant', [3, 4.6], -0.6, 'plum'])[0]; sorry.face('glum'); nag.face('side', true); await arrive(CENTRE, '走進早市');
  await tell(7, 8, { '說美言': 'say3', '君王說謊': 'low', '看為寶玉': () => { const gem = thing('gemchest', [2.6, 3.8], 0, { scale: 0.4, hidden: true }); gem.show(0.6); later(2, () => gem.hide(0.8)); }, '都得順利': 'pop' }, { hold: 0.7 });
  await tell(9, 10, { '遮掩人過': () => { friend.named(); const cloth = thing('mantle', [0.1, 0], 0.2, { scale: 0.62, hidden: true }); cloth.show(0.8, 'chime'); pot.hide(0.8); }, '尋求人愛': () => { sorry.face('side', true); play('heart'); }, '屢次挑錯': () => { words(nag, sorry, 'harsh'); sorry.face('glum'); }, '一句責備話': () => { words(friend, sorry, 'good', { count: 8 }); later(1, () => { sorry.face('up'); heart(sorry, { power: 1 }).beat(); }); }, '一百下': 'drum' }, { hold: 1.1, endHold: 2.2 }); await close();
}

async function likeLettingOutWater() {
  // 山路上，母熊找不到小熊，低著頭走過去。水壩裂了一個小洞，水一下子衝出來；有人趕快用石頭堵住
  land('dusk', 'bashan', 'hold', { hill: 1.3, grass: 460, trees: ['oak', 'rock:1', 'oak', 'oak'] }); const bear = new Beast('bear', at(8, 14), -1.2, { s: 1, flip: true }), fool = role('愚昧人', [1.4, 2.2], { pose: 'side', left: true }), man = role('義人', [-0.8, -1.2], { pose: 'side' }); bear.t = 999; await arrive(CENTRE, '走上長滿橡樹的山');
  await tell(11, 13, { '嚴厲的使者': 'horn', '丟崽子的母熊': () => { bear.a.anim = true; const from = bear.p.x; bg(tween(4, t => { bear.p.x = from + (at(3.4, 6) - from) * t; }, t => t).then(() => { bear.a.anim = false; })); play('roar'); quake(0.06, 1); }, '正行愚妄': () => { words(fool, man, 'many', { count: 60 }); man.face('glum'); play('say6'); }, '以惡報善': 'low', '不離他的家': 'thunder' }, { hold: 0.9, endHold: 1 });
  const dam = await changeScene(() => { land('noon', 'jordan', 'flood', { hill: 0.9, grass: 420, trees: ['willow', 'olive'] }); const wall = thing('rubblewall', [1.4, 2.4], -1.4, { scale: fit(0.8, 1) }), leak = gush(at(0.8, 1.4), -0.8, { y: 1.8, strength: 0.4 }), keeper = role('智慧人', [-1.2, -1.8], { pose: 'side', speed: 3.6 }), angry = folk(['man', [2.8, 4.6], -0.5, 'clay'], ['man', [3.8, 6], -0.5, 'moss']); angry[0].face('side'); angry[1].face('side', true); standBy(CENTRE); return { wall, leak, keeper, angry }; });
  await tell(14, 15, { '如水放開': () => { bg(dam.leak.open(0.4, 0.8)); play('splash'); later(1, () => { bg(dam.leak.open(1.6, 0.8)); play('bigsplash'); }); words(dam.angry[0], dam.angry[1], 'harsh'); }, '當止息爭競': () => { bg(walkTo(dam.keeper, at(0.3, 0.7), -0.4).then(() => { dam.keeper.face('dig'); thing('rock:2', [0.8, 1.4], -0.6, { scale: 0.42, hidden: true }).show(0.4, 'thud'); bg(dam.leak.open(0, 0.6)); dam.angry.forEach(person => person.face('up')); })); play('step'); }, '定惡人為義': 'low', '所憎惡': 'thunder' }, { hold: 1.8, endHold: 2.2 }); await close();
}

async function aBrotherForAdversity() {
  // 他拿著錢袋想買智慧，攤子上沒有。夜裡下大雨，屋頂漏了；朋友冒著雨跑來，把自己的外衣披在他身上
  land('storm', 'nodcity', 'rain', { hill: 0.6, grass: 160, flowers: 0, trees: ['olive', 'rock:1'] }); roofHouse(at(2.8, 4.6), { scale: fit(0.8, 1) }); const wet = role('窮乏人', [0.8, 1.2], { pose: 'glum' }), friend = role('朋友', [-8, -13], { speed: 4 }), rain = rainfall(), fool = role('愚昧人', [-1.6, -2.8], { z: -1.4 }); rain.fall(0.9, 0.1); await arrive(CENTRE, '走進下大雨的夜裡');
  await tell(16, 17, { '手拿價銀': () => { fool.face('side', true); play('clang'); }, '買智慧呢': 'low', '朋友乃時常': () => { friend.named(); bg(walkTo(friend, at(-0.3, -0.2), -0.5).then(() => friend.face('side'))); play('step'); }, '為患難而生': () => { later(0.6, () => { const cloak = thing('mantle', [0.8, 1.2], -0.3, { y: 1, scale: 0.7, hidden: true }); cloak.show(0.8); wet.face('side', true); play('heart'); [friend, wet].forEach(person => heart(person, { power: 0.9 }).beat()); }); } }, { hold: 1.8 });
  await tell(18, 21, { '擊掌作保': 'clang', '自取敗壞': 'low', '陷在禍患': 'thunder', '必自愁苦': () => { bg(rain.fall(0.4, 3)); }, '毫無喜樂': 'breath' }, { hold: 0.7, endHold: 2 }); await close();
}

async function aCheerfulHeart() {
  // 病人坐在床上，孩子進來唱歌跳舞，屋裡一點一點亮起來；窗外，一個人低著頭，葉子一片一片乾掉
  const room = nightRoom(CENTRE, { mood: 'pipe', bright: 14 }), sick = folk(['elder', [1.4, 1.4], 0, 'dim'])[0]; layOn(sick, room.cot); const children = folk(['boy', [-8, -12], -0.4, 'sky', 0.74], ['girl', [-9, -13.4], -0.5, 'rose', 0.7]), inner = orbOfLight(at(1.4), 2.2, -0.6, { colour: 'blue', size: 0.4 }); children.forEach(child => { child.sp = 3; }); await arrive(CENTRE, '走進病人的房間');
  await tell(22, 22, { '喜樂的心': () => { children.forEach((child, index) => bg(walkTo(child, at(-1.4 + index * 0.9, -2.2 + index * 1.2), child.p.z).then(() => child.face('side')))); play('step'); later(1.4, () => { dance(children, 0.3); tune([4, 5, 7, 9, 7, 5, 4]); }); }, '乃是良藥': () => { sitOn(sick, room.cot); inner.show(); play('heart'); petals(14, CENTRE, 8); }, '使骨枯乾': 'low' }, { hold: 2.4 });
  await tell(23, 25, { '暗中受賄賂': 'say3', '眼前有智慧': 'chime', '眼望地極': 'wind', '使父親愁煩': 'low', '使母親憂苦': 'breath' }, { hold: 0.8, endHold: 1 });
  const quiet = await changeScene(() => { land('night', 'hebron', 'still', { hill: 1, grass: 460, trees: ['olive', 'olive', 'olive', 'oak'], stars: 1.8 }); const wise = role('智慧人', [0.4, 0.6], { pose: 'sit' }), fool = role('愚昧人', [2, 3.2], { pose: 'sit' }), judge = shades([['judge', at(-2, -3.2), -1.6, 'dim']])[0]; bonfire(at(1.2, 1.9), -0.7, 0.7); standBy(CENTRE); return { wise, fool, judge }; });
  await tell(26, 28, { '責打君子': 'low', '寡少言語': () => { quiet.wise.named(); play('breath'); }, '性情溫良': () => { heart(quiet.wise, { power: 0.9 }).beat(); }, '靜默不言': () => { quiet.fool.named(); quiet.fool.face('sit'); play('star'); }, '算為聰明': () => { glint(quiet.fool.p.x, 2.4, 0, '#ffe2a0', 18); later(1, () => { necklace(17); tune([0, 2, 4]); }); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [aDryMorsel, refinedByFire, coveringAFault, likeLettingOutWater, aBrotherForAdversity, aCheerfulHeart];
