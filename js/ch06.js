// 箴言第六章：你去察看螞蟻；誡命是燈，法則是光
import { Actor, Beast, G, P2, R, bg, glint, later, play, tween } from './kit.js';
import { CENTRE, antLine, at, fit, folk, heart, land, market, necklace, road, role, sparks, thing, words } from './proverbstage.js';
import { stirDust, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { glide, lightsAround } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cityGate, roofHouse, village } from './town.js';
import { highlight } from './deeds.js';
import { lieDown } from './handy.js';
import { lampFor } from './citadel.js';
import { farLights, quake } from './battle.js';

async function lettingGoOfTheHandshake() {
  // 市場上，他替不認識的人擊掌作保，話變成繩子纏住他；他去求，繩子鬆開。山坡上，一隻鹿從獵人旁邊跑掉
  market('morning', 'salem', 'city', { stalls: [2, 1, 0, 3] }); const son = role('兒子', [-0.6, -0.8], { pose: 'side' }), stranger = folk(['merchant', [0.9, 1.1], -0.6, 'plum'])[0], friend = role('朋友', [3, 4.6], { pose: 'side', left: true }); stranger.face('side', true); const loops = []; await arrive(CENTRE, '走到談買賣的地方');
  await tell(1, 3, { '擊掌': () => { play('clang'); glint(at(0.15), 1.9, -0.2, '#ffe2a0', 20); }, '言語捉住': () => { [0.9, 1.3, 1.7].forEach((y, index) => later(index * 0.3, () => { const loop = new Actor('noose', son.p.x + (index % 2 ? 0.16 : -0.1), -0.2, { y: y + 0.4, scale: 0.62, sink: 0, shadow: false }); loops.push(loop); play('creak'); })); son.face('glum'); }, '你要自卑': () => { bg(walkTo(friend, at(1, 1.2) + 1, -0.5, true)); stranger.leave(1); son.face('bow'); play('step'); }, '懇求你的朋友': () => { friend.face('side', true); words(friend, son, 'kind'); loops.forEach((loop, index) => later(0.6 + index * 0.25, () => { play('crack'); bg(tween(0.7, t => { loop.p.y -= 0.05; loop.u.uBirth.value = Math.max(0.001, 1 - t); })); })); later(1.6, () => son.face('up')); } }, { hold: 0.9, endHold: 1.4 });
  const hills = await changeScene(() => { land('dawn', 'gilead', 'land', { hill: 1.2, grass: 620, trees: ['oak', 'oak', 'oak', 'oak'] }); const deer = new Beast('deer', at(1.2, 1.6), -0.8, { s: 1 }), hunter = shades([['man', at(-1, -1.8), -1.2, 'dim']])[0], net = thing('huntnet:1', [2.8, 4.6], -1.7, { scale: fit(0.5, 0.7) }); deer.t = 999; void net; hunter.face('side'); standBy(CENTRE); return { deer, hunter }; });
  await tell(4, 5, { '睡覺': 'breath', '如鹿脫離': () => { play('step'); hills.deer.a.anim = true; const from = hills.deer.p.x; bg(tween(1.8, t => { hills.deer.p.x = from + t * 12; hills.deer.p.y = 0.75 + Math.abs(Math.sin(t * 9)) * 1.5; })); stirDust(from, 20, 2); }, '如鳥脫離': () => { glide('sparrow', [at(-1, -1.6), 1.6, -1], [at(6, 12), 7, -3], { seconds: 2.4, scale: 0.5 }); play('bird'); hills.hunter.face('up'); tune([0, 2, 4, 7]); } }, { hold: 0.8, endHold: 2 }); await close();
}

async function goToTheAnt() {
  // 蹲下來，草變得好高。螞蟻一隻接一隻扛著麥子回窩，沒有人在喊。再站起來：樹下那個人還在睡
  land('noon', 'fields', 'land', { hill: 0.5, grass: 200, trees: ['bush', 'bush'] }); (P2() ? [-4, -2.6, 2.2, 3.9] : [-9, -7, -3.6, 1, 4.6, 7.6, 9.6]).forEach((dx, index) => new Actor('grassblade:' + (1 + index % 5), CENTRE + dx, -3 - index % 2 * 0.9, { scale: fit(0.72, 0.9), sway: 0.05, shadow: false })); const hill = thing('anthill', [2.4, 4.4], -1.6, { scale: fit(0.62, 0.8) }), line = antLine(fit(5, 8), at(-7, -13), at(1.8, 3.4), { z: -0.5, scale: fit(0.5, 0.62) }); void hill; await arrive(CENTRE, '蹲下來看地上');
  await tell(6, 8, { '察看螞蟻': () => { highlight(line[2]?.p ? line[2] : line[0], 2.4); play('pop'); }, '沒有元帥': 'step', '沒有君王': () => { play('pop'); tune([0, 2, 4]); }, '預備食物': () => { const grain = thing('wheatgrain', [1.4, 2.4], -0.9, { scale: 0.8, hidden: true }); grain.show(0.6); }, '聚斂糧食': () => { [[2.2, 3.4], [2.9, 4.4], [3.6, 5.2]].forEach((spot, index) => later(index * 0.3, () => thing('wheatgrain', spot, -0.8, { scale: 0.8, hidden: true }).show(0.6))); play('heart'); } }, { hold: 1, endHold: 1.4 });
  const nap = await changeScene(() => { land('gold', 'fields', 'rest', { grass: 460, trees: ['oak', 'poplar', 'oak', 'olive'] }); const sleeper = role('懶惰人', [0.4, 0.4], {}), mat = thing('mealmat', [0.4, 0.4], -0.6, { scale: 1.1 }); void mat; lieDown(sleeper); const basket = thing('basketwide', [2, 2.8], -0.6, { scale: 0.7 }), robber = shades([['officer', at(9, 14), -0.7, 'iron']])[0]; robber.sp = 1.3; robber.face('side', true); standBy(CENTRE); return { sleeper, basket, robber }; });
  await tell(9, 11, { '懶惰人哪': () => nap.sleeper.named(3), '何時睡醒': () => { play('breath'); glint(nap.sleeper.p.x, 1.6, 0, '#ffe2a0', 10); }, '再睡片時': () => { skyTo('dusk', 4); play('low'); }, '躺臥片時': () => { skyTo('night', 4); play('breath'); }, '如強盜速來': () => { bg(walkTo(nap.robber, at(2.8, 3.8), -0.6, true)); play('step'); }, '你的缺乏': () => { nap.basket.hide(1); play('creak'); later(1, () => bg(walkTo(nap.robber, at(9, 15), -0.6))); } }, { hold: 1, endHold: 2 }); await close();
}

async function sevenThingsHeHates() {
  // 城門邊的暗處，影子使眼色、比手勢。七樣他所恨惡的，一樣一盞暗紅的火；天上的光一照，一盞一盞熄掉
  cityGate({ ...SKY.dusk, place: 'oldcity' }, { centre: CENTRE + fit(0, 1), elders: 0, mood: 'night', extras: false }); const plotters = shades([['scoundrel', at(0.4, 0.8), -0.8, 'dim'], ['merchant', at(1.8, 2.6), -0.9, 'ash'], ['man', at(3.2, 4.6), -0.7, 'dim']]); plotters[0].face('side'); plotters[1].face('side', true); plotters[2].face('side', true); await arrive(CENTRE, '走到城門邊的暗處');
  await tell(12, 15, { '乖僻的口': () => words(plotters[0], plotters[1], 'false'), '用眼傳神': () => { plotters[1].face('down'); play('pop'); }, '用腳示意': 'step', '用指點劃': () => { plotters[2].face('up'); }, '布散紛爭': () => { words(plotters[1], plotters[2], 'harsh'); }, '災難必忽然': () => { play('thunder'); quake(0.12, 0.9); skyTo('storm', 1.6); poses(plotters, 'glum'); } }, { hold: 0.7, endHold: 0.8 });
  const dark = await changeScene(() => { land('deepnight', 'nod', 'hold', { hill: 0.7, grass: 40, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.6 }); const flames = Array.from({ length: 7 }, (_, index) => { const orb = orbOfLight(at(-3 + index, -5.4 + index * 1.8), fit(3.4, 2.6) - Math.abs(index - 3) * 0.16, -2, { colour: 'rose', size: fit(0.34, 0.5) }); orb.mat.color.set('#a02838'); return orb; }), light = heaven(CENTRE, { z: -4, rest: 0.001, width: 2.4 }); standBy(CENTRE); return { flames, light }; });
  const kindle = index => () => { dark.flames[index].show(0.6); play('low'); };
  await tell(16, 19, { '共有七樣': 'rumble', '高傲的眼': kindle(0), '撒謊的舌': kindle(1), '流無辜人': kindle(2), '圖謀惡計': kindle(3), '飛跑行惡': kindle(4), '吐謊言': kindle(5), '布散紛爭的人': () => { kindle(6)(); later(1.6, () => { bg(dark.light.to(0.5, 1.6)); play('light'); dark.flames.forEach((flame, index) => later(0.4 + index * 0.22, () => { flame.fade(0.6); play('breath'); })); }); } }, { hold: 0.7, endHold: 4 }); await close();
}

async function theCommandmentIsALamp() {
  // 夜路上，他帶著父母給的一盞燈：走路的時候照著他，躺下的時候守著他，醒來的時候好像在和他說話
  land('deepnight', 'hebron', 'strings', { hill: 1, grass: 480, trees: ['olive', 'olive', 'olive', 'oak'], stars: 1.4 }); const father = role('父親', [-1.8, -2.6], { pose: 'side' }), mother = role('母親', [1.2, 1.5], { pose: 'side', left: true }), son = role('兒子', [-0.4, -0.5], { pose: 'side', left: true }); await arrive(CENTRE, '走到夜裡的家門口');
  await tell(20, 21, { '父親的誡命': () => words(father, son), '母親的法則': () => { son.face('side'); words(mother, son, 'kind'); }, '繫在你心上': () => { heart(son).beat(); play('chime'); }, '掛在你項上': () => { holding(son, 'goldnecklace', { dx: 0, dy: 0.86, scale: 0.4 }); glint(son.p.x, 1.8, 0, '#ffd868', 20); } }, { hold: 0.8, endHold: 1 });
  const path = await changeScene(() => { land('deepnight', 'judea', 'still', { hill: 1.3, grass: 260, trees: ['acacia', 'rock:1', 'rock:2', 'acacia'], stars: 1.8 }); const walker = role('兒子', [-2, -3.2], { z: 0, pose: 'side', speed: 1 }), lamp = lampFor(walker), lane = road([[at(-8, -14), 0.9], [at(-1, -2), 0.4], [at(2, 4), 0], [at(8, 15), -0.4]], { wide: fit(0.8, 1), shown: 1 }); standBy(CENTRE); return { walker, lamp, lane }; });
  await tell(22, 23, { '它必引導你': () => { bg(walkTo(path.walker, at(0.6, 0.8), 0)); play('step'); bg(path.lane.lit(0.5, 3)); }, '它必保守你': () => { path.walker.stay(); path.walker.face('sit'); play('breath'); lightsAround(path.walker, { count: 6, up: 0.8, wide: 1.3, size: 0.18 }).show(); }, '你睡醒': () => { path.walker.face('up'); play('bird'); skyTo('dawn', 4); }, '誡命是燈': () => { play('fire'); glint(path.walker.p.x + 0.5, 2, 0.2, '#ffd070', 30); }, '法則': () => { bg(sunrise(4)); play('light'); }, '生命的道': () => { bg(path.lane.lit(1, 2)); tune([0, 2, 4, 5, 7]); } }, { hold: 1, endHold: 2.6 }); await close();
}

async function coalsInTheBosom() {
  // 地上一條燒紅的炭路，沒有人能走上去不燙著。他停在前面，轉身，拿著燈跟父親回家
  land('night', 'zoar', 'grief', { hill: 0.8, grass: 50, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.5 }); roofHouse(at(3.2, 6), { scale: fit(0.8, 1) }); const son = role('兒子', [-1.2, -1.8], { pose: 'side' }), embers = farLights(260); for (let i = 0; i < 200; i++) { const t = R(); embers.add(at(0, 0) + t * fit(4, 7.4), 0.82, -0.9 + (R() - 0.5) * 0.9, i % 3 ? '#ff5a20' : '#ffb050', G.time + R(), 0.14 + R() * 0.12); } await arrive(CENTRE, '走到燒著炭的路口');
  await tell(24, 26, { '遠離惡婦': 'low', '戀慕她的美色': () => { play('say3'); son.face('up'); }, '一塊餅': () => { const crumb = thing('bread', [0.2, 0.4], 0.4, { scale: 0.7, hidden: true }); crumb.show(0.6, 'thud'); }, '寶貴的生命': 'low' }, { hold: 0.8 });
  await tell(27, 29, { '懷裡搋火': () => { play('fire'); bg(tween(1.6, t => { embers.u.k.value = 1 + t; })); for (let i = 0; i < 40; i++) later(i * 0.06, () => sparks().emit({ x: at(0, 0) + R() * fit(4, 7), y: 0.9, z: -0.6, vy: 1.4, life: 1.6, size: 0.08, color: '#ff9040', bright: 1.6 })); }, '衣服豈能': 'crackle', '火炭上走': () => { son.face('down'); play('step'); bg(walkTo(son, son.p.x - 0.7, -0.5).then(() => son.face('side'))); }, '不免受罰': 'low' }, { hold: 0.8 });
  const thief = await changeScene(() => { village({ ...SKY.morning, place: 'zoar' }, { start: CENTRE - 14, well: null, mood: 'hold' }); const hungry = role('窮乏人', [-0.8, -1.2], { pose: 'glum' }), owner = role('鄰舍', [1.8, 2.8], { pose: 'side', left: true }), loaf = thing('bread', [0.4, 0.8], -0.5, { scale: 0.6 }), repaid = Array.from({ length: 7 }, (_, index) => thing('bread', [0.2 + index * 0.52, 0.4 + index * 0.9], 0.1 + index % 2 * 0.24, { scale: 0.6, hidden: true })); standBy(CENTRE); return { hungry, owner, loaf, repaid }; });
  await tell(30, 31, { '因飢餓偷竊': () => { bg(walkTo(thief.hungry, at(-0.2, 0), -0.5).then(() => { thief.loaf.hide(0.4); thief.hungry.face('down'); })); play('step'); }, '不藐視他': 'heart', '賠還七倍': () => { thief.repaid.forEach((loaf, index) => later(index * 0.24, () => loaf.show(0.4))); }, '盡都償還': () => { thief.hungry.face('bow'); play('clang'); } }, { hold: 0.9, endHold: 1 });
  const son2 = await changeScene(() => { land('deepnight', 'zoar', 'grief', { hill: 0.8, grass: 50, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.6 }); roofHouse(at(3.2, 6), { scale: fit(0.8, 1) }); const glowing = farLights(200); for (let i = 0; i < 150; i++) glowing.add(at(0, 0) + R() * fit(4, 7.4), 0.82, -0.9 + (R() - 0.5) * 0.9, i % 3 ? '#c83c18' : '#ff8038', G.time, 0.12 + R() * 0.1); const person = role('兒子', [-1.2, -1.8], { pose: 'side' }); standBy(CENTRE); return { person, glowing }; });
  await tell(32, 33, { '必喪掉生命': 'low', '不得塗抹': () => { son2.person.face('glum'); play('wind'); } }, { hold: 0.8 });
  const father = role('父親', [-7, -12], { speed: 3 });
  await tell(34, 35, { '成了烈怒': () => { play('rumble'); bg(tween(1, t => { son2.glowing.u.k.value = 2 + Math.sin(t * 9) * 0.4; })); }, '決不留情': 'thunder', '甚麼贖價': () => { bg(walkTo(father, at(-2.3, -3.2), -0.5).then(() => father.face('side'))); lampFor(father); play('step'); }, '不肯干休': () => { bg(tween(3, t => { son2.glowing.u.k.value = 2 * (1 - t); })); son2.person.face('side', true); play('heart'); later(1.2, () => necklace(6)); } }, { hold: 1, endHold: 5 }); await close(1.8);
}

export const SCENES = [lettingGoOfTheHandshake, goToTheAnt, sevenThingsHeHates, theCommandmentIsALamp, coalsInTheBosom];
