// 箴言第二十一章：王的心好像隴溝的水；智慧人爬上勇士的城牆；得勝乃在乎耶和華
import { Actor, Beast, P2, bg, fly, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, necklace, road, role, thing, wealth, words } from './proverbstage.js';
import { chaffWind, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { furrows } from './psalmstage.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { bonfire, roofHouse, standAt, village } from './town.js';
import { head } from './handy.js';
import { cheer } from './kingdom.js';
import { shoot } from './elah.js';
import { gateTower } from './citadel.js';
import { lineOfLight } from './wonders.js';
import { quake } from './battle.js';

async function channelsOfWater() {
  // 田裡一條水溝，水從右邊來，光輕輕一碰，水就轉了彎，流到最乾的那塊地，苗一棵一棵站起來
  land('morning', 'dryfarm', 'land', { hill: 0.8, grass: 120, flowers: 0, trees: ['palm', 'palm', 'palm', 'olive'] }); furrows(CENTRE, { rows: 4 }); const king = role('國王', [-0.6, -1], { z: -1.2, pose: 'up' }), first = road([[at(9, 16), -1.6], [at(4, 7), -1.4], [at(1, 1.6), -1.8], [at(-2, -4), -3], [at(-6, -12), -3.4]], { wide: fit(0.5, 0.7), shown: 1, colour: '#5cb0d8' }), turned = road([[at(9, 16), -1.6], [at(4, 7), -1.4], [at(1.6, 2.4), -0.6], [at(-0.6, -0.8), 0.3], [at(-6, -12), 0.6]], { wide: fit(0.5, 0.7), shown: 0, colour: '#5cb0d8', gold: '#c8f0ff' }), hand = heaven(at(1.6, 2.4), { z: -1, rest: 0.001, width: 0.8 }), shoots = (P2() ? [-2.6, -1.4, 0.4, 1.8] : [-4.4, -2.8, -1.4, 0.4, 2, 3.6]).map((dx, index) => thing('sprout', dx, 0.9 - index % 2 * 0.3, { scale: 1.1, hidden: true })); await arrive(CENTRE, '走到引水的田邊');
  await tell(1, 1, { '王的心': () => { king.named(); heart(king, { power: 0.9 }).beat(); }, '在耶和華手中': () => { bg(hand.to(0.6, 1.4)); play('light'); }, '隨意流轉': () => { bg(first.unroll(0, 1.6)); bg(turned.unroll(1, 2.4)); play('splash'); shoots.forEach((shoot, index) => later(1 + index * 0.25, () => shoot.show(0.6, index ? null : 'pop'))); } }, { hold: 2.4 });
  await tell(2, 3, { '看為正': 'chime', '衡量人心': () => { const scale = thing('balance:0', [2.8, 4.6], -1.6, { scale: fit(0.26, 0.34), hidden: true }); scale.show(0.8); }, '行仁義公平': () => { king.face('side'); play('heart'); }, '悅納': () => { tune([0, 2, 4, 5]); petals(18, CENTRE, 14); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function vapourDrivenAway() {
  // 高處一盞傲慢的燈，照得很亮；用謊話得來的金子變成一朵雲，風吹來吹去，手一伸就散了
  land('dusk', 'moabhills', 'hold', { hill: 1.2, grass: 200, trees: ['rock:1', 'acacia', 'rock:2', 'acacia'], stars: 0.3 }); const proud = role('褻慢人', [1.6, 2.6], { z: -1 }), lamp = lampOn([2.8, 4.4], -1.2), gold = wealth([0.6, 0.8], -0.4, { stage: 4 }), planner = role('殷勤人', [-1.4, -2.2], { pose: 'side' }), mist = [0, 1, 2].map(index => thing('cloud:' + (1 + index), [0.4 + index * 0.7, 0.6 + index * 1], -0.3, { y: 1.2 + index * 0.3, scale: 0.26, hidden: true })); await arrive(CENTRE, '走到傍晚的高地');
  await tell(4, 6, { '惡人發達': () => { proud.named(); proud.face('up'); }, '這乃是罪': () => { lamp.out(); play('low'); }, '足致豐裕': () => { planner.named(); play('scribble'); thing('sack:1', [-2, -3.2], -0.3, { scale: 0.56, hidden: true }).show(0.6); }, '行事急躁': 'step', '詭詐之舌求財': () => { words(proud, [at(0.6, 0.8), 1.4, 0], 'false'); }, '吹來吹去': () => { gold.to(0); mist.forEach((puff, index) => { puff.show(0.5, null); puff.to(at(5 + index * 2, 10 + index * 2), 4 + index, 3); }); play('wind'); cheer([proud], CENTRE); } }, { hold: 1 });
  await tell(7, 8, { '自己掃除': () => { chaffWind(CENTRE, { seconds: 2, rate: 50 }); bg(walkTo(proud, at(9, 15), -1)); play('wind'); }, '甚是彎曲': 'low', '乃是正直': () => { planner.face('up'); const light = heaven(planner.p.x, { z: -1, rest: 0.001, width: 0.8 }); bg(light.to(0.5, 2)); play('light'); } }, { hold: 0.9, endHold: 2 }); await close();
}

async function cornerOfTheRoof() {
  // 大房子裡有人吵得碗都飛出來；他一個人搬了一張小蓆子，坐在屋頂的角上看星星，覺得很好。門口，窮人敲門，裡面的人把耳朵摀起來
  land('night', 'hebron', 'pipe', { hill: 1, grass: 380, trees: ['olive', 'olive'], stars: 1.6 }); const house = roofHouse(at(1.6, 2.8), { scale: fit(0.9, 1.1), railed: true }), man = role('義人', [2.6, 4.6], { z: -4.1, pose: 'sit' }); standAt(man, house.roof); const poor = role('窮乏人', [-0.8, -1.4], { pose: 'side' }), owner = folk(['merchant', [1.4, 2.4], -2.4, 'plum'])[0]; await arrive(CENTRE, '走到夜裡的大房子前', { up: [4.4, 3.6] });
  await tell(9, 10, { '房頂的角上': () => { man.named(); play('star'); }, '爭吵的婦人': () => { play('say5'); for (let i = 0; i < 4; i++) later(i * 0.4, () => { const pot = new Actor(i % 2 ? 'clayjar' : 'bread', at(1.4, 2.4), -2.2, { y: 1.4, scale: 0.4, sink: 0, shadow: false }); const side = i % 2 ? 1 : -1; bg(tween(1, t => { pot.p.x = at(1.4, 2.4) + side * t * 2.4; pot.p.y = 1.4 + Math.sin(t * Math.PI) * 1.4 - t * 0.6; pot.mesh.rotation.z = t * 6 * side; }, t => t).then(() => { play('crash'); pot.remove(); })); }); }, '樂人受禍': 'low', '憐恤鄰舍': 'breath' }, { hold: 1.4 });
  await tell(11, 13, { '就得智慧': 'chime', '必致滅亡': 'thunder', '塞耳不聽': () => { words(poor, owner, 'kind', { count: 12 }); owner.face('up'); play('thud'); }, '不蒙應允': () => { poor.face('glum'); later(1, () => { skyTo('deepnight', 2); owner.face('glum'); play('low'); }); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function betterTheWilderness() {
  // 法庭後面，影子遞出小包；有人為公平歡喜。酒席的錢越花越少。最後，曠野上一個人，一堆火，好安靜
  gateTower({ ...SKY.gold, place: 'jezreel' }, { centre: at(2.6, 4.6), mood: 'hold' }); const giver = shades([['merchant', at(1.2, 1.8), -0.9, 'plum']])[0], judge = folk(['judge', [2.4, 3.6], -0.8, 'wool'])[0], good = role('義人', [-1, -1.6], { pose: 'side' }); giver.face('side'); judge.face('side', true); await arrive(CENTRE, '走到城樓下面');
  await tell(14, 16, { '挽回怒氣': () => { const gift = new Actor('gemchest', giver.p.x, -0.4, { y: 1.2, scale: 0.3, sink: 0, shadow: false }); bg(fly(gift, () => [judge.p.x, 1.2, -0.4], 0.8, 0.4).then(() => gift.remove())); play('pop'); }, '止息暴怒': 'say3', '義人喜樂': () => { good.named(); cheer([good], CENTRE); tune([0, 2, 4]); }, '作孽的人敗壞': () => { giver.leave(1.4); play('low'); }, '陰魂的會': 'wind' }, { hold: 0.8, endHold: 0.8 });
  const wild = await changeScene(() => { land('dusk', 'paran', 'still', { hill: 1.2, grass: 80, flowers: 0, trees: ['acacia', 'rock:1', 'rock:2', 'acacia'], stars: 0.6 }); bonfire(at(1.8, 2.6), -0.7, 0.8); const man = role('義人', [0.6, 0.8], { pose: 'sit' }), purse = wealth([-1.6, -2.6], -0.6, { stage: 4, scale: 0.44 }), reveller = shades([['prince', at(-2.6, -4), -0.8, 'crimson']])[0]; standBy(CENTRE, { up: [4.2, 3.4] }); return { man, purse, reveller }; });
  await tell(17, 18, { '愛宴樂的': () => { wild.reveller.face('up'); play('say6'); wild.purse.to(2); }, '必不富足': () => { wild.purse.to(0); wild.reveller.face('glum'); later(1, () => wild.reveller.leave(1.4)); }, '義人的贖價': 'low' }, { hold: 0.9 });
  await tell(19, 19, { '住在曠野': () => { skyTo('deepnight', 3, { stars: 2.4 }); wild.man.named(); play('star'); }, '同住': () => { wild.man.face('sit'); tune([0, 2, 4, 7]); play('crackle'); } }, { endHold: 2.8 }); await close();
}

async function overTheWarriorsWall() {
  // 智慧人的家裡，一罐一罐的油排得整整齊齊。城牆很高，勇士在上面睡著了；他一個人順著光的梯子爬上去，把旗子換掉
  village({ ...SKY.morning, place: 'hebron' }, { start: CENTRE - 14, well: null, mood: 'rest' }); const wise = role('智慧人', [-0.4, -0.6], { pose: 'side' }), jars = [0.6, 1.4, 2.2, 3].map((dx, index) => thing(index % 2 ? 'oiljar' : 'clayjar', [dx, dx * 1.5], -0.6, { scale: 0.6, hidden: true })), fool = role('愚昧人', [-1.8, -3], { z: -1 }); await arrive(CENTRE, '走到智慧人的家門口');
  await tell(20, 21, { '積蓄寶物': () => { jars.forEach((jar, index) => later(index * 0.35, () => jar.show(0.5))); }, '隨吞下': () => { fool.named(); play('pop'); fool.face('glum'); }, '追求公義仁慈': () => { wise.face('up'); play('light'); }, '和尊榮': () => { head(wise, 'garland', { scale: 0.62, dy: 1.78 }); tune([0, 2, 4, 5]); } }, { hold: 1, endHold: 1 });
  const siege = await changeScene(() => { gateTower({ ...SKY.dawn, place: 'gilead' }, { centre: at(1.8, 3.4), mood: 'war' }); const guard = folk(['soldier', [3.8, 6], -0.8, 'armour'])[0], climber = role('智慧人', [-1.2, -1.8], { z: -0.8, pose: 'side' }), steps = lineOfLight([[at(-0.8, -1.2), 0.9], [at(0.4, 0.8), 2.4], [at(1, 2), fit(5, 5.6)]], { z: -2.2, seconds: 2, size: 0.18 }), flag = thing('banner', [1.8, 3.4], -3, { y: fit(6.6, 7), scale: 0.5, hidden: true }); void steps; guard.face('sit'); standBy(CENTRE, { up: [4.2, 3.4] }); return { guard, climber, flag }; });
  await tell(22, 23, { '勇士的城牆': () => { siege.climber.named(); play('rise'); bg(walkTo(siege.climber, at(0, 0), -1.4).then(() => siege.climber.face('up'))); }, '倚靠的堅壘': () => { siege.flag.show(0.8, 'horn'); siege.guard.face('up'); }, '免受災難': () => { play('chime'); heart(siege.climber, { power: 0.8 }).beat(); } }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function theRighteousGiveFreely() {
  // 懶惰人的手一直插在袖子裡，心裡想要的東西一樣一樣飄過去。義人的門一直開著，來一個，給一個
  land('noon', 'shephelah', 'land', { grass: 480, flowers: 0.5, trees: ['fig', 'olive', 'fig', 'olive'] }); const lazy = role('懶惰人', [-1.4, -2.4], { pose: 'sit' }), giver = role('義人', [1.4, 2.2], { pose: 'side' }), proud = role('褻慢人', [-2.6, -4.4], { z: -1.6 }), line = folk(['widow', [8, 13], -0.5, 'dim'], ['boy', [9, 14.2], -0.4, 'moss', 0.72], ['elder', [10, 15.4], -0.6, 'ochre']), basket = thing('basketwide', [0.8, 1.4], -0.2, { scale: 0.7 }); void basket; await arrive(CENTRE, '走到開著門的院子');
  await tell(24, 26, { '心驕氣傲': () => { proud.named(); proud.face('up'); play('say6'); }, '懶惰人的心願': () => { lazy.named(); ['bread', 'goldcrown', 'gemchest'].forEach((art, index) => later(index * 0.5, () => glide(art, [at(-2.6, -4.6), 2.8 + index * 0.3, -0.6], [at(2, 4), 3.6 + index * 0.4, -0.6], { seconds: 3, scale: 0.36, high: 0.6 }))); play('chime'); }, '不肯做工': () => { lazy.face('glum'); play('breath'); }, '義人施捨': () => { giver.named(); line.forEach((person, index) => bg(walkTo(person, at(2.4 + index * 0.8, 3.6 + index * 1.2), person.p.z, true).then(() => { const gift = new Actor('bread', giver.p.x, -0.3, { y: 1.6, scale: 0.46, sink: 0, shadow: false }); bg(fly(gift, () => [person.p.x, 1.4, -0.3], 0.7, 0.8).then(() => gift.remove())); play('pop'); }))); play('step'); } }, { hold: 1.2 });
  await tell(27, 29, { '是可憎的': 'low', '必滅亡': 'thunder', '其言長存': () => { play('horn'); giver.face('up'); }, '臉無羞恥': 'say6', '行事堅定': () => { const light = heaven(giver.p.x, { z: -1, rest: 0.001, width: 0.9 }); bg(light.to(0.5, 2)); play('light'); tune([0, 2, 4, 5]); } }, { hold: 0.9, endHold: 2.2 }); await close();
}

async function victoryBelongsToTheLord() {
  // 天亮以前，戰馬排好，兵器擦亮，沒有人說話。王從馬旁邊走開，跪下來。太陽從敵人那一邊升起來
  land('dawn', 'jezreel', 'war', { hill: 1, grass: 420, trees: ['oak', 'olive', 'oak', 'olive'], stars: 0.8 }); const king = role('國王', [0, 0], { pose: 'side' }), horses = (P2() ? [1.6, 3.2] : [1.8, 4, 6.2]).map((dx, index) => { const horse = new Beast('horse', CENTRE + dx, -1.2 - index % 2 * 0.5, { s: 1 }); horse.t = 999; return horse; }), soldiers = folk(['soldier', [2.4, 2.9], -0.5, 'armour'], ['soldier', [-1.6, -2.4], -1, 'armour'], ...(P2() ? [] : [['soldier', 5.2, -0.5, 'armour']])); void horses; poses(soldiers, 'side'); await arrive(CENTRE, '走進出戰前的早晨');
  await tell(30, 31, { '沒有人能': 'drum', '敵擋耶和華': () => { play('thunder'); quake(0.08, 0.8); }, '打仗之日': () => { play('horn'); play('step'); }, '得勝乃在乎': () => { king.named(); king.face('pray'); poses(soldiers, 'pray'); bg(sunrise(4)); play('light'); later(1.4, () => { necklace(21); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.6, endHold: 5 }); await close(1.8);
}

export const SCENES = [channelsOfWater, vapourDrivenAway, cornerOfTheRoof, betterTheWilderness, overTheWarriorsWall, theRighteousGiveFreely, victoryBelongsToTheLord];
