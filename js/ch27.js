// 箴言第二十七章：鐵磨鐵，磨出刃來；水中照臉，彼此相符；詳細知道你羊群的景況
import { Actor, Beast, G, P2, R, bg, glint, later, onUpdate, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, role, sparks, thing, words } from './proverbstage.js';
import { chaffWind, stirDust } from './psalmland.js';
import { shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { home, roofHouse, village } from './town.js';
import { cheer, rainfall } from './kingdom.js';
import { riverside } from './citadel.js';
import { foundry } from './temple.js';
import { quake } from './battle.js';

async function youDoNotKnowTomorrow() {
  // 他指著明天的太陽誇口；一天之內，晴天、暴風、黑夜輪流過去。秤上，石頭很重，沙袋很重，一句氣話更重
  land('morning', 'steppe', 'hold', { hill: 0.9, grass: 380, trees: ['olive', 'acacia', 'olive', 'acacia'] }); const boaster = role('褻慢人', [0.4, 0.6], { pose: 'up' }), other = role('朋友', [-1.4, -2.2], { pose: 'side' }); await arrive(CENTRE, '走到早晨的路上');
  await tell(1, 2, { '為明日自誇': () => { boaster.named(); cheer([boaster], CENTRE); play('say6'); }, '要生何事': () => { skyTo('storm', 1.2); play('thunder'); later(1.4, () => skyTo('night', 1.2, { stars: 1.4 })); later(2.8, () => skyTo('dawn', 1.4)); }, '尚且不能知道': () => { boaster.face('glum'); }, '要別人誇獎': () => { words(other, boaster, 'good', { count: 14 }); boaster.face('down'); }, '不可用口自誇': 'breath' }, { hold: 1.4, endHold: 0.8 });
  const weigh = await changeScene(() => { land('noon', 'arabia', 'war', { hill: 1, grass: 60, flowers: 0, trees: ['rock:1', 'rock:3', 'rock:2', 'acacia'] }); const scale = thing('balance:0', [1.2, 1.8], -0.8, { scale: fit(0.44, 0.52) }), stone = thing('rock:2', [0.2, 0.6], -0.6, { y: 1.6, scale: 0.3, hidden: true }), sand = thing('sack:1', [0.2, 0.6], -0.6, { y: 1.6, scale: 0.5, hidden: true }), angry = orbOfLight(at(2.2, 3), 1.9, -0.6, { colour: 'rose', size: 0.6 }), porter = role('殷勤人', [-1.4, -1.8], { pose: 'side' }); angry.mat.color.set('#c02030'); standBy(CENTRE); return { scale, stone, sand, angry, porter }; });
  await tell(3, 4, { '石頭重': () => { weigh.stone.show(0.4, 'thud'); }, '沙土沉': () => { weigh.stone.hide(0.4); weigh.sand.show(0.4, 'thud'); }, '更重': () => { weigh.angry.show(0.6); later(0.6, () => { weigh.scale.setArt('balance:1'); play('clang'); quake(0.12, 0.8); }); }, '怒氣為狂瀾': () => { play('bigsplash'); stirDust(CENTRE, 50, 14); }, '敵得住呢': 'low' }, { hold: 1.3, endHold: 2.2 }); await close();
}

async function faithfulAreTheWoundsOfAFriend() {
  // 朋友當面說了一句重話，他一開始很難過，後來緊緊抱住他。窩裡的小鳥離開了家，遠遠的；隔壁的鄰舍先跑過來了
  village({ ...SKY.gold, place: 'bethlehem' }, { start: CENTRE - 14, well: null, mood: 'strings' }); const man = folk(['youth', [0.4, 0.6], -0.6, 'moss'])[0], friend = role('朋友', [-1, -1.4], { pose: 'side' }), flatterer = shades([['merchant', at(2.6, 3.8), -0.7, 'plum']])[0], core = heart(man, { colour: 'rose', power: 0.1 }); man.face('side', true); flatterer.face('side', true); await arrive(CENTRE, '走到兩個朋友中間');
  await tell(5, 6, { '當面的責備': () => { friend.named(); words(friend, man, 'good', { count: 10 }); }, '朋友加的傷痕': () => { man.face('glum'); core.to(0.5, 0.6); play('low'); }, '出於忠誠': () => { core.colour('gold'); core.to(1.1, 1); man.face('side', true); play('heart'); }, '連連親嘴': () => { words(flatterer, man, 'false'); }, '卻是多餘': 'thud' }, { hold: 1.2 });
  await tell(7, 8, { '厭惡蜂房': () => { thing('honeycomb', [3.2, 5.2], -0.2, { scale: 0.6, hidden: true }).show(0.6, 'bees'); }, '都覺甘甜': () => { thing('bread', [0.9, 1.4], 0.2, { scale: 0.6, hidden: true }).show(0.6); man.face('down'); }, '離本處飄流': () => { play('wind'); }, '離窩遊飛': () => { for (let i = 0; i < 3; i++) later(i * 0.4, () => glide('sparrow', [at(1.6, 2.6), 4.4, -2.6], [at(8, 14), 8 + i, -5], { seconds: 4, scale: 0.42 })); play('bird'); } }, { hold: 1 });
  await tell(9, 10, { '膏油與香料': () => { play('chime'); glint(man.p.x, 2.4, 0.1, '#ffd890', 24); }, '也是如此甘美': () => { words(friend, man, 'kind'); }, '都不可離棄': 'heart', '你遭難的日子': () => { skyTo('storm', 2); play('thunder'); flatterer.leave(1); }, '相近的鄰舍': () => { const near = role('鄰舍', [3.4, 5.4], { z: -1.8, speed: 3.6 }); near.named(); bg(walkTo(near, at(1.4, 2), -0.5, true)); play('step'); later(1.2, () => { skyTo('gold', 2); tune([0, 2, 4, 5]); }); } }, { hold: 1.2, endHold: 3 }); await close();
}

async function graspingOil() {
  // 天還沒亮，有人在窗外大聲喊「早安」，全村的燈都亮了。下雨天，屋頂漏個不停；他想抓住風，想抓住油，甚麼也抓不住
  village({ ...SKY.night, place: 'dothan', stars: 1.2 }, { start: CENTRE - 14, well: null, mood: 'pipe' }).light(0.1); const loud = role('愚昧人', [-1, -1.4], { pose: 'up' }), sleepers = folk(['man', [1.4, 2.2], -1.6, 'moss'], ['woman', [2.8, 4.4], -1.6, 'rose']), pupil = role('兒子', [-2.4, -4], { z: -1 }); sleepers.forEach(person => { person.a.mesh.visible = false; }); void pupil; await arrive(CENTRE, '走進還沒天亮的村子');
  await tell(11, 13, { '你要作智慧人': 'chime', '見禍藏躲': () => { bg(walkTo(pupil, at(-3, -5.4), -2)); play('step'); }, '前往受害': 'thud', '就拿誰的衣服': 'creak' }, { hold: 0.7 });
  await tell(14, 14, { '清晨起來': () => { play('bird'); }, '大聲給朋友': () => { loud.named(); words(loud, [at(4), 3, 0], 'many', { count: 60 }); play('horn'); cheer([loud], CENTRE); sleepers.forEach((person, index) => later(0.5 + index * 0.4, () => { person.a.mesh.visible = true; person.face('glum'); play('creak'); })); }, '算是咒詛他': () => { loud.face('down'); play('low'); } }, { hold: 1.4, endHold: 0.8 });
  const wet = await changeScene(() => { land('storm', 'hebron', 'rain', { hill: 1, grass: 360, trees: ['olive', 'olive'] }); const rain = rainfall(), man = folk(['man', [0.6, 0.8], -0.5, 'clay'])[0], jar = thing('oiljar', [1.7, 2.4], -0.4, { scale: 0.7 }); rain.fall(0.9, 0.2); roofHouse(at(3, 5.4), { scale: fit(0.66, 0.86) }); standBy(CENTRE); return { rain, man, jar }; });
  await tell(15, 16, { '連連滴漏': 'rain', '攔阻風': () => { cheer([wet.man], CENTRE); chaffWind(CENTRE, { seconds: 2.4, rate: 50 }); play('wind'); }, '右手抓油': () => { wet.jar.tip(1.1, 0.6); play('splash'); for (let i = 0; i < 30; i++) later(i * 0.05, () => sparks().emit({ x: wet.jar.p.x - 0.4 + (R() - 0.5) * 0.3, y: 1.5, z: -0.2, vx: -0.8, g: 5, life: 1, size: 0.1, color: '#e8c050', bright: 1.2 })); wet.man.face('glum'); } }, { hold: 1.4, endHold: 2.2 }); await close();
}

async function ironSharpensIron() {
  // 兩把刀互相磨，火星一直噴，刃越來越亮。他蹲在水邊，水裡的臉也看著他；他笑，水裡的人也笑
  foundry({ ...SKY.dusk, stars: 0.3 }, { centre: CENTRE, mood: 'hold' }); const pair = [role('朋友', [-0.4, -0.6], { pose: 'side' }), role('義人', [1.7, 2.2], { pose: 'side', left: true })], blades = [thing('swordblade', [0.3, 0.4], -0.2, { y: 1.5, scale: 0.44 }), thing('swordblade', [1, 1.2], -0.1, { y: 1.5, scale: 0.44 })]; blades[0].mesh.rotation.z = -0.7; blades[1].mesh.rotation.z = 0.7; await arrive(CENTRE, '走進打鐵的地方');
  await tell(17, 17, { '鐵磨鐵': () => { for (let k = 0; k < 6; k++) later(k * 0.4, () => { play('clang'); for (let i = 0; i < 16; i++) sparks().emit({ x: at(0.65, 0.8), y: 2.1, z: 0.1, vx: (R() - 0.5) * 4, vy: 1 + R() * 2.4, g: 5, life: 0.9, size: 0.08, color: i % 2 ? '#ffd070' : '#fff4d0', bright: 1.8 }); }); }, '磨出刃來': () => { blades.forEach(blade => { bg(tween(1.4, t => { blade.u.uLit.value = t * 0.6; })); }); play('light'); }, '也是如此': () => { pair.forEach(person => heart(person, { power: 0.9 }).beat()); } }, { hold: 1.6, endHold: 1 });
  const orchard = await changeScene(() => { land('gold', 'orchard', 'rest', { grass: 600, flowers: 0.8, trees: ['fig', 'fig', 'fig', 'fig'] }); const keeper = role('殷勤人', [-0.6, -0.8], { pose: 'side' }), tree = thing('tree:fig:2', [1.4, 2], -1.4, { scale: fit(0.8, 1) }), basket = thing('basketwide', [0.4, 0.8], -0.1, { scale: 0.7, hidden: true }), master = folk(['merchant', [8, 13], -0.4, 'teal'])[0]; standBy(CENTRE); return { keeper, tree, basket, master }; });
  await tell(18, 18, { '無花果樹': () => { glint(orchard.tree.p.x, 3, -1, '#b070d0', 20); }, '必吃樹上': () => { orchard.basket.show(0.7); orchard.keeper.face('down'); }, '必得尊榮': () => { bg(walkTo(orchard.master, at(1.6, 2.6), -0.4, true)); play('step'); play('chime'); } }, { hold: 1.2, endHold: 0.8 });
  const pool = await changeScene(() => { riverside({ ...SKY.morning, place: 'jordanbank', refl: 0.8 }, { mood: 'still', wide: 9, near: 0.9, place: 'jordanbank', reeds: 8, grass: 420 }); const man = role('兒子', [0.6, 0.8], { z: -0.3, pose: 'down' }), mirror = new Actor('human:pupil:down:ochre', man.p.x, -1.5, { y: 0.52, scale: 0.94, shadow: false, sink: 0 }); mirror.mesh.rotation.z = Math.PI; mirror.mesh.rotation.x = -0.5; mirror.mat.color.set('#90b8d8'); onUpdate(() => { mirror.p.x = man.p.x + Math.sin(G.time * 2) * 0.03; mirror.setArt('human:pupil:' + (['down', 'glum', 'pray', 'up'].includes(man.d) ? man.d : 'down') + ':ochre'); }); standBy(CENTRE, { lane: 1.6, up: [4, 3.3], pitch: 16 }); return { man, mirror }; });
  await tell(19, 19, { '水中照臉': () => { play('splash'); glint(pool.man.p.x, 0.8, -0.8, '#c8f0ff', 20); }, '心也相對': () => { heart(pool.man, { power: 0.9 }).beat(); glint(pool.man.p.x, 0.2, -1.2, '#ffe2a0', 20); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function poundedInAMortar() {
  // 稱讚的話像火一樣烤著他，他低著頭，沒有飄起來。旁邊的臼裡，杵一下一下搗著麥子；愚妄人搗完站起來，還是老樣子
  home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'pipe', door: 22, day: true, lamps: [CENTRE - 6] }); const mortar = thing('mortar', [1.2, 1.6], -0.4, { scale: 0.9 }), pestle = thing('pestle', [1.2, 1.6], -0.36, { y: 2, scale: 0.9 }), pounder = folk(['maid', [2.4, 3], -0.5, 'rose'])[0], praised = role('義人', [-0.8, -1.2], { pose: 'down' }), fool = role('愚昧人', [0.2, 0.4], { z: -1.4 }); void mortar; pounder.face('side', true); await arrive(CENTRE, '走進搗麥子的院子');
  await tell(20, 21, { '永不滿足': 'low', '人的眼目': 'star', '試煉人': () => { play('fire'); for (let i = 0; i < 40; i++) later(i * 0.05, () => sparks().emit({ x: praised.p.x + (R() - 0.5) * 1.4, y: 1, z: 0, vy: 1.6, life: 1.4, size: 0.09, color: i % 2 ? '#ffb050' : '#ffe0a0', bright: 1.5 })); later(1.4, () => { praised.named(); praised.face('pray'); heart(praised, { power: 0.9 }); }); } }, { hold: 1.2 });
  await tell(22, 22, { '你雖用杵': () => { for (let i = 0; i < 6; i++) later(i * 0.45, () => { bg(tween(0.36, t => { pestle.p.y = 2 - Math.sin(t * Math.PI) * 0.9; }).then(() => play('thud'))); glint(at(1.2, 1.6), 1.8, 0, '#f0d898', 6); }); }, '他的愚妄': () => { fool.named(); fool.face('up'); play('say6'); }, '離不了他': () => { cheer([fool], CENTRE); } }, { hold: 1, endHold: 3 }); await close();
}

async function knowTheStateOfYourFlocks() {
  // 山坡上，他一隻一隻摸過羊的頭，數得清清楚楚。草割下去又長出來，羊毛變成衣服，山羊的奶一桶一桶，全家都喝得到
  land('morning', 'pasture', 'land', { hill: 1.2, grass: 780, flowers: 1, trees: ['oak', 'olive', 'oak', 'oak'] }); const keeper = role('殷勤人', [-0.8, -1.2], { pose: 'side' }), herd = (P2() ? [['sheep', 0.4], ['goat', 1.6], ['sheep', 2.6], ['goat', 3.8]] : [['sheep', 0.4], ['goat', 1.8], ['sheep', 3], ['cowfat', 4.8], ['goat', 6.6], ['sheep', 7.8]]).map(([kind, dx], index) => { const beast = new Beast(kind, CENTRE + dx, -1 - index % 2 * 0.7, { s: kind === 'cowfat' ? 0.86 : 0.74, flip: index % 2 > 0 }); beast.t = 999; return beast; }); await arrive(CENTRE, '走上放羊的山坡');
  await tell(23, 24, { '羊群的景況': () => { keeper.named(); bg(walkTo(keeper, at(2.8, 5), -0.3)); keeper.sp = 1.2; herd.forEach((beast, index) => later(index * 0.6, () => { glint(beast.p.x, 1.8, -0.4, '#ffe2a0', 12); play(index % 2 ? 'sheep' : 'chime'); })); }, '不能永有': 'wind', '存到萬代': () => { const crown = thing('goldcrown', [-2.2, -3.4], -0.4, { scale: 0.6, hidden: true }); crown.show(0.5); later(1.4, () => crown.hide(1)); } }, { hold: 1.2 });
  await tell(25, 27, { '嫩草發現': () => { (P2() ? [-2.6, -1.6, 0, 1.4] : [-5, -3.4, -1.8, 0.8, 2.4, 4]).forEach((dx, index) => later(index * 0.2, () => thing('meadowtuft:' + (1 + index % 4), dx, 0.5, { scale: 0.7, hidden: true }).show(0.6, index ? null : 'rise'))); }, '作衣服': () => { thing('clothroll:2', [-1.8, -2.6], 0.2, { scale: 0.7, hidden: true }).show(0.6); }, '田地的價值': 'clang', '夠你的家眷吃': () => { const family = folk(['mother', [-7, -11], -0.3, 'teal'], ['boy', [-8, -12.2], -0.2, 'sky', 0.74], ['maid', [-9, -13.6], -0.4, 'rose']); family.forEach((person, index) => bg(walkTo(person, at(-2.6 + index * 0.9, -3.6 + index * 1.2), person.p.z).then(() => person.face('side')))); play('step'); thing('milkbowl', [-0.4, -0.4], 0.4, { scale: 0.7, hidden: true }).show(0.6); }, '婢女': () => { later(1.4, () => { necklace(27); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.2, endHold: 5.4 }); await close(1.8);
}

export const SCENES = [youDoNotKnowTomorrow, faithfulAreTheWoundsOfAFriend, graspingOil, ironSharpensIron, poundedInAMortar, knowTheStateOfYourFlocks];
