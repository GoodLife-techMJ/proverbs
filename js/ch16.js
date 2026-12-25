// 箴言第十六章：人心籌算自己的道路；惟耶和華指引他的腳步
import { Actor, R, bg, glint, later, onUpdate, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, raise, road, role, sparks, thing, words } from './proverbstage.js';
import { chaffWind, stirDust, sunrise } from './psalmland.js';
import { highRock, poses, shades, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { cityGate, roofHouse } from './town.js';
import { head } from './handy.js';
import { cheer } from './kingdom.js';
import { riverside } from './citadel.js';
import { ivoryHouse } from './temple.js';
import { enthroned } from './persia.js';
import { quake } from './battle.js';

async function commitYourWork() {
  // 天亮以前的工地，他把畫好的圖捲起來，舉起雙手交上去；光照下來，牆一塊一塊自己立起來了
  land('dawn', 'buildsite', 'still', { hill: 0.7, grass: 160, flowers: 0, trees: ['rock:1', 'olive'], stars: 0.5 }); const planner = role('義人', [-0.8, -1.2], { pose: 'side' }), table = thing('writingtable', [0.4, 0.6], -0.6, { scale: 0.7 }), house = roofHouse(at(2.8, 5), { scale: fit(0.66, 0.9) }), roll = holding(planner, 'bookroll', { dx: 0.46, dy: 0.5, scale: 0.44 }), light = heaven(at(0.4, 1), { z: -1.6, rest: 0.001, width: 1.4 }); void table; void roll; house.mesh.scale.y = 0.06; await arrive(CENTRE, '走進天亮前的工地');
  await tell(1, 2, { '心中的謀算': () => { planner.named(); play('scribble'); }, '由於耶和華': () => { planner.face('up'); play('breath'); }, '看為清潔': 'chime', '衡量人心': () => { const scale = thing('balance:0', [-2.2, -3.6], -1.2, { scale: fit(0.26, 0.34), hidden: true }); scale.show(0.8); heart(planner, { power: 0.8 }).beat(); } }, { hold: 0.9 });
  await tell(3, 3, { '交託耶和華': () => { cheer([planner], CENTRE); bg(light.to(0.6, 2)); play('light'); }, '就必成立': () => { bg(raise(house, 2.6)); play('clang'); bg(sunrise(4)); tune([0, 2, 4, 5]); } }, { endHold: 2.8 }); await close();
}

async function enemiesAtPeace() {
  // 白天和黑夜各有各的用處。仇敵帶著人站在河對岸；他過河，把一點點糧食分給對方，兩邊的刀都放下了
  riverside({ ...SKY.gold, place: 'gerar' }, { mood: 'hold', wide: 7, near: 1.7, place: 'gerar', reeds: 6, grass: 420 }); const good = role('義人', [-1, -1.4], { z: 0, pose: 'side' }), rival = folk(['officer', [2.4, 3.8], -0.4, 'iron'], ['soldier', [3.4, 5.2], -0.7, 'armour'])[0], proud = shades([['prince', at(-2.4, -4), -0.9, 'plum']])[0]; rival.face('side', true); await arrive(CENTRE, '走到河邊', { lane: 1.6, up: [4, 3.3], pitch: 12 });
  await tell(4, 6, { '各適其用': () => { skyTo('night', 1.4, { stars: 1.6 }); play('star'); later(2.2, () => skyTo('gold', 1.6)); }, '禍患的日子': 'rumble', '心裡驕傲的': () => { proud.face('up'); play('say6'); }, '必不免受罰': () => { proud.leave(1.4); play('low'); }, '罪孽得贖': () => { good.face('pray'); play('light'); }, '遠離惡事': 'step' }, { hold: 0.9 });
  await tell(7, 8, { '耶和華喜悅': () => { const light = heaven(good.p.x, { z: -0.8, rest: 0.001, width: 0.9 }); bg(light.to(0.5, 2)); }, '與他和好': () => { bg(walkTo(rival, at(0.7, 0.9), 0, true).then(() => { words(good, rival, 'kind'); play('heart'); })); play('step'); }, '不如少有財利': () => { thing('bread', [-0.2, -0.2], 0.4, { scale: 0.7, hidden: true }).show(0.6); tune([0, 2, 4, 7]); } }, { hold: 1.4, endHold: 2.4 }); await close();
}

async function heDirectsHisSteps() {
  // 他在沙地上畫好一條直直的路線，風吹過來，線不見了；一條光的路從另一邊亮起來，彎過山腳，剛好帶他繞開裂口
  land('morning', 'arabia', 'psalm', { hill: 1.2, grass: 60, flowers: 0, trees: ['rock:1', 'rock:3', 'acacia', 'rock:2'] }); const man = role('義人', [-1.4, -2], { z: 0.2, pose: 'side', speed: 1.2 }), own = road([[at(-1.4, -2), 0.2], [at(1.6, 2.8), 0.2], [at(9, 16), 0.2]], { wide: 0.4, shown: 0, colour: '#7c5a3c' }), given = road([[at(-1.4, -2), 0.2], [at(-0.4, -0.4), -1], [at(1.4, 2.4), -1.9], [at(3.2, 5.6), -1.4], [at(9, 16), -0.4]], { wide: fit(0.6, 0.8), shown: 0 }), gap = crackInGround(at(1.8, 3), 0.3, { scale: fit(0.5, 0.7) }); await arrive(CENTRE, '走進空曠的沙地');
  await tell(9, 9, { '籌算自己': () => { man.named(); man.face('dig'); bg(own.unroll(0.7, 1.8)); play('scribble'); }, '指引他的腳步': () => { gap.open(1); chaffWind(CENTRE, { seconds: 1.6, rate: 40 }); bg(own.unroll(0, 0.8)); later(0.8, () => { bg(given.unroll(1, 2.4)); bg(given.lit(0.9, 2)); play('light'); }); later(1.8, () => { bg(walkTo(man, at(-0.4, -0.4), -1).then(() => walkTo(man, at(1.4, 2.4), -1.9)).then(() => man.face('up'))); play('step'); tune([0, 2, 4, 5, 7]); }); } }, { endHold: 5 }); await close();
}

async function theKingsMouth() {
  // 王坐在位上，天平在他前面。他皺眉頭，全場安靜得像打雷以前；智慧人說了一句話，王的臉亮起來，春天的細雨落在窗外
  ivoryHouse({ centre: CENTRE, throne: at(1.8, 3), mood: 'city' }); const king = role('國王', [1.8, 3], { z: -2 }), scale = thing('balance:0', [0.2, 0.6], -1.3, { scale: fit(0.32, 0.4) }), wise = role('智慧人', [-0.9, -1.2], { pose: 'side' }), others = folk(['officer', [3, 5], -1, 'armour'], ['man', [-2, -3], -1.2, 'clay']); enthroned(king, king.p.x, -2); others[0].face('side', true); others[1].face('side'); await arrive(CENTRE, '走進王坐著的地方');
  await tell(10, 13, { '必不差錯': () => { king.named(); play('horn'); }, '都屬耶和華': () => { const light = heaven(scale.p.x, { z: -1.6, rest: 0.001, width: 0.8 }); bg(light.to(0.5, 2)); play('light'); }, '都為他所定': () => { glint(scale.p.x, 2.6, -1, '#ffe2a0', 24); play('chime'); }, '靠公義堅立': 'thud', '為王所喜悅': () => words(wise, king, 'good') }, { hold: 0.7 });
  await tell(14, 15, { '王的震怒': () => { play('thunder'); quake(0.1, 0.8); poses(others, 'bow'); bg(tween(0.8, t => { king.a.mat.color.setRGB(1, 1 - t * 0.4, 1 - t * 0.4); })); }, '止息王怒': () => { bg(walkTo(wise, at(0, -0.2), -0.7).then(() => { wise.face('side'); words(wise, king, 'kind'); })); bg(tween(2, t => { king.a.mat.color.setRGB(1, 0.6 + t * 0.4, 0.6 + t * 0.4); })); }, '使人有生命': () => { poses(others, 'up'); heart(king, { power: 1.1 }).beat(); }, '春雲時雨': () => { play('rain'); for (let i = 0; i < 80; i++) later(i * 0.04, () => sparks().emit({ x: CENTRE + (R() - 0.5) * fit(9, 18), y: 5 + R() * 2, z: -1 + R() * 2, vy: -1.4, life: 2.6, size: 0.05, color: '#c8ecff', bright: 1.2 })); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2, endHold: 2.6 }); await close();
}

async function prideBeforeAFall() {
  // 驕傲的人站在高高的臺階頂上，風一吹就往後倒；底下，謙卑的人和窮人坐在一起吃飯
  land('gold', 'machpelah', 'pipe', { hill: 1, grass: 440, trees: ['oak', 'olive', 'oak', 'oak'] }); const height = highRock(at(2.4, 4), -2, { scale: fit(0.46, 0.6) }), proud = folk(['prince', [2.4, 4], -1.8, 'crimson'])[0], humble = role('義人', [-0.8, -1.2], { pose: 'sit' }), poor = role('窮乏人', [0.4, 0.2], { pose: 'sit', left: true }), lift = { y: height.top }; onUpdate(() => { proud.p.y = lift.y; }); proud.face('up'); thing('spread', [-0.2, -0.5], 0.1, { scale: 0.5 }); await arrive(CENTRE, '走到大石頭下面');
  await tell(16, 17, { '勝似得金子': 'chime', '選聰明': () => { play('pop'); }, '遠離惡事': 'step', '保全性命': () => { heart(humble, { power: 0.8 }).beat(); } }, { hold: 0.8 });
  await tell(18, 20, { '驕傲在敗壞': () => { proud.face('down'); play('say6'); cheer([proud], CENTRE); }, '跌倒之前': () => { play('wind'); const from = lift.y; bg(tween(0.9, t => { lift.y = from + (0.75 - from) * t * t; proud.p.x = at(2.4, 4) + t * 1.6; proud.a.mesh.rotation.z = -t * 1.2; }).then(() => { play('thud'); quake(0.14, 0.6); stirDust(proud.p.x, 40, 2); proud.a.mesh.rotation.z = 0; proud.face('bow'); })); }, '與窮乏人來往': () => { words(humble, poor, 'kind'); play('heart'); }, '驕傲人同分': 'low', '便為有福': () => { const light = heaven(at(-0.2, -0.5), { z: -0.8, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); tune([0, 2, 4, 5]); } }, { hold: 1.3, endHold: 2.4 }); await close();
}

async function likeAHoneycomb() {
  // 樹林裡，良言像蜂蜜一樣滴下來，聽的人直起腰；另一頭，傳舌的人嘴裡像有火，兩個朋友中間裂開一道縫
  land('morning', 'orchard', 'rest', { grass: 680, flowers: 1.2, trees: ['oak', 'apple', 'apple', 'oak'] }); const comb = thing('honeycomb', [0.5, 0.8], -0.8, { y: fit(3.6, 3.2), scale: 0.7 }), wise = role('智慧人', [-0.8, -1], { pose: 'side' }), tired = folk(['elder', [1.7, 2.6], -0.6, 'ochre'])[0]; tired.face('glum'); await arrive(CENTRE, '走進有蜜蜂的樹林');
  await tell(21, 23, { '必稱為通達人': () => wise.named(), '加增人的學問': () => words(wise, tired), '生命的泉源': 'splash', '愚昧懲治': 'low', '教訓他的口': () => { heart(wise, { power: 0.9 }).beat(); }, '增長學問': 'scribble' }, { hold: 0.7 });
  await tell(24, 24, { '如同蜂房': () => { play('bees'); for (let i = 0; i < 30; i++) later(i * 0.1, () => sparks().emit({ x: comb.p.x + (R() - 0.5) * 0.7, y: comb.p.y, z: -0.6, vy: -0.6, g: 1.6, life: 1.6, size: 0.11, color: '#ffc040', bright: 1.3 })); }, '心覺甘甜': () => { tired.face('up'); heart(tired, { power: 1 }).beat(); }, '骨得醫治': () => { tired.face('down'); play('light'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2, endHold: 1.4 });
  const split = await changeScene(() => { land('ember', 'nod', 'war', { hill: 0.9, grass: 80, flowers: 0, trees: ['rock:1', 'rock:2'] }); const friends = folk(['man', [-1, -1.6], -0.6, 'clay'], ['youth', [2.2, 3], -0.6, 'moss']), whisper = shades([['scoundrel', at(0.6, 0.7), -1.5, 'dim']])[0], gap = crackInGround(at(0.6, 0.7), 0, { scale: fit(0.5, 0.7) }), worker = role('殷勤人', [3.6, 5.8], { z: -1.6, pose: 'dig' }); friends[0].face('side'); friends[1].face('side', true); standBy(CENTRE); return { friends, whisper, gap, worker }; });
  await tell(25, 30, { '死亡之路': 'low', '使他勞力': 'dig', '燒焦的火': () => { play('fire'); for (let i = 0; i < 30; i++) later(i * 0.05, () => sparks().emit({ x: split.whisper.p.x, y: 2.4, z: -1.2, vx: (R() - 0.5) * 2, vy: 0.8 + R(), life: 1.2, size: 0.1, color: '#ff7030', bright: 1.6 })); }, '播散紛爭': () => { words(split.whisper, split.friends[0], 'false'); later(0.7, () => words(split.whisper, split.friends[1], 'false')); }, '離間密友': () => { split.gap.open(1.2); split.friends[0].face('side', true); split.friends[1].face('side'); }, '不善之道': 'step', '成就邪惡': () => { split.whisper.face('glum'); play('thunder'); } }, { hold: 0.7, endHold: 2.2 }); await close();
}

async function crownOfWhiteHair() {
  // 傍晚的城門口，白頭髮的老人戴著花冠坐下；勇士把刀放在地上，向治服自己的心的人點頭。最後，籤從懷裡掉出來，停住
  cityGate({ ...SKY.dusk, place: 'hebron', stars: 0.5 }, { centre: CENTRE + fit(1.4, 3), elders: 2, mood: 'psalm' }); const elder = folk(['elder', [0.4, 0.6], -0.6, 'wool'])[0], calm = role('智慧人', [-1.2, -1.8], { pose: 'side' }), warrior = folk(['soldier', [2.2, 3.2], -0.6, 'armour'])[0], blade = holding(warrior, 'swordblade', { dx: 0.5, dy: 0.5, scale: 0.42 }); warrior.face('side', true); await arrive(CENTRE, '走到傍晚的城門口');
  await tell(31, 32, { '榮耀的冠冕': () => { head(elder, 'garland', { scale: 0.62, dy: 1.78 }); play('chime'); glint(elder.p.x, 2.7, 0, '#fff4c8', 30); }, '公義的道上': () => { play('light'); elder.face('up'); }, '勝過勇士': () => { calm.named(); heart(calm, { power: 1 }).beat(); }, '強如取城': () => { blade.mesh.visible = false; thing('swordblade', [2, 3], 0, { scale: 0.42 }).tip(1.4, 0.3); play('clang'); warrior.face('bow'); } }, { hold: 1.1 });
  await tell(33, 33, { '籤放在懷裡': () => { const lots = [-0.2, 0.1, 0.4].map((dx, index) => { const lot = new Actor('smoothstone', at(0.3, 0.4) + dx, 0.2, { y: 1.4, scale: 0.4, sink: 0, shadow: false }); later(index * 0.2, () => { bg(tween(0.6, t => { lot.p.y = 1.4 - 0.62 * t * t; lot.p.x += (index - 1) * 0.02; }).then(() => play('pop'))); }); return lot; }); void lots; }, '定事由耶和華': () => { const light = heaven(at(0.4, 0.6), { z: -0.8, rest: 0.001, width: 1 }); bg(light.to(0.6, 2)); play('light'); later(1, () => { necklace(16); tune([0, 2, 4, 5, 7]); }); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [commitYourWork, enemiesAtPeace, heDirectsHisSteps, theKingsMouth, prideBeforeAFall, likeAHoneycomb, crownOfWhiteHair];
