// 箴言第二十三章：錢財必長翅膀，如鷹向天飛去；我兒，要將你的心歸我
import { Actor, G, bg, glint, later, onUpdate, petals, play, stage, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, role, thing, wealth, words } from './proverbstage.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { crackInGround } from './psalmstage.js';
import { orbOfLight } from './psalmstories.js';
import { glide } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, roofHouse } from './town.js';
import { grainField } from './land.js';
import { cheer, strike } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { enthroned } from './persia.js';
import { greatSea } from './wonders.js';
import { quake } from './battle.js';

async function atTheRulersTable() {
  // 官長的長桌上滿滿都是好菜。他剛要伸手，看見官長一直在看他，就把手放下來，只喝了一口水
  ivoryHouse({ centre: CENTRE, throne: at(3, 5), mood: 'hold' }); const host = folk(['officer', [3, 5], -2, 'purple'])[0], guest = role('兒子', [-0.6, -0.8], { pose: 'side' }), table = thing('longtable', [1.2, 1.8], -1.7, { scale: fit(0.74, 0.96) }), beef = thing('roast', [0.9, 1.2], -1.5, { y: fit(1.5, 1.7), scale: fit(0.38, 0.48) }); void table; enthroned(host, host.p.x, -2); await arrive(CENTRE, '走進官長的筵席');
  await tell(1, 3, { '與官長坐席': () => { bg(walkTo(guest, at(0.2, 0.2), -0.6).then(() => guest.face('up'))); play('step'); }, '在你面前': () => { host.face('sit', true); play('low'); }, '你若是貪食': () => { glint(beef.p.x, 2.4, -1.2, '#f0b070', 20); guest.face('side'); }, '不可貪戀': () => { guest.face('down'); play('breath'); beef.mat.color.set('#a89c9c'); }, '哄人的食物': () => { skyTo('dusk', 2); play('say3'); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function richesGrowWings() {
  // 他一整天數金子，數著數著，金子動了一下，長出翅膀，一枚一枚跟著大鷹飛走，飛到看不見
  land('gold', 'ridge', 'sky', { hill: 1.2, grass: 360, trees: ['olive', 'rock:1', 'olive', 'rock:2'] }); const miser = role('富足人', [-0.8, -1.2], { pose: 'side' }), heap = wealth([0.6, 0.8], -0.4, { stage: 5 }); await arrive(CENTRE, '走到數金子的人旁邊', { up: [4.2, 3.4] });
  await tell(4, 5, { '勞碌求富': () => { miser.named(); miser.face('dig'); play('clang'); }, '虛無的錢財': () => { heap.size(1.06, 0.3); play('creak'); miser.face('side'); }, '必長翅膀': () => { play('bird'); [4, 3, 2, 1, 0].forEach((stage, index) => later(index * 0.5, () => { heap.to(stage); const coin = new Actor('sky:dove', heap.p.x, -0.4, { y: 1.4, scale: 0.7, sink: 0, shadow: false, anim: true, fps: 10 }); coin.mat.color.set('#ffd860'); coin.u.uLit.value = 0.4; onUpdate(dt => coin.frame(dt)); bg(tween(3.4, t => { coin.p.x = heap.p.x + t * fit(5, 9) + Math.sin(t * 6 + index) * 0.4; coin.p.y = 1.4 + t * t * 9; coin.p.z = -0.4 - t * 5; }, t => t).then(() => coin.remove())); })); }, '如鷹向天飛去': () => { glide('greateagle', [at(1, 1.4), 2, -1.4], [at(8, 14), 12, -8], { seconds: 4, scale: 0.7 }); play('wind'); cheer([miser], CENTRE); later(2, () => { miser.face('sit'); play('low'); }); } }, { hold: 1.6, endHold: 4 }); await close();
}

async function breadOfAGrudgingHost() {
  // 主人笑著說請吃請喝，心裡那一點光卻是暗的。客人放下碗，走出門，把話省下來
  home({ hemiI: 0.72, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'hold', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 6] }); thing('spread', [0.8, 1], -0.8, { scale: fit(0.6, 0.8) }); const host = folk(['merchant', [2.4, 3.2], -0.7, 'plum'])[0], guest = role('義人', [-0.6, -1], { pose: 'sit' }), inside = heart(host, { colour: 'rose', power: 0.01 }), bowl = thing('greens', [0.6, 0.6], -0.3, { y: 1.2, scale: 0.42 }); inside.light.mat.color.set('#602038'); host.face('side', true); await arrive(CENTRE, '走進點著燈的屋裡');
  await tell(6, 8, { '惡眼人的飯': () => { play('creak'); }, '怎樣思量': () => { inside.to(1.2, 1); play('low'); }, '請吃，請喝': () => { words(host, guest, 'false'); cheer([host], CENTRE); }, '與你相背': () => { inside.beat(); host.face('glum'); }, '必吐出來': () => { guest.face('up'); bowl.to(at(0.9, 1.1), 1.1, 0.6); play('thud'); }, '也必落空': () => { bg(walkTo(guest, at(-6, -10), -0.4, true)); play('step'); } }, { hold: 1 });
  await tell(9, 9, { '說話給愚昧人': () => { const fool = role('愚昧人', [0.4, 0.4], { z: -1.3, hidden: true }); fool.appear(0.8); later(1, () => { fool.face('up'); play('say6'); }); }, '藐視你智慧': 'thud' }, { endHold: 1.8 }); await close();
}

async function fieldsOfTheFatherless() {
  // 兩個沒有父親的孩子守著一小塊麥田。影子搬動界石，地忽然震了一下，光像一個人那麼高，站在孩子前面
  grainField({ ...SKY.dusk, place: 'ephrath', stars: 0.4 }, { wheat: [[CENTRE - 3.4, CENTRE + 1.2]], mood: 'strings' }); const orphans = folk(['boy', [-0.6, -0.8], -0.5, 'dim', 0.8], ['girl', [0.2, 0.2], -0.4, 'rose', 0.7]), stone = thing('landmark', [1.6, 2.2], -0.6, { scale: 0.9 }), robber = shades([['man', at(3.4, 5.4), -0.6, 'dim']])[0], guard = heaven(at(0.9, 1.2), { z: -0.4, rest: 0.001, width: 0.7 }); robber.face('side', true); poses(orphans, 'side'); await arrive(CENTRE, '走到一小塊麥田');
  await tell(10, 12, { '古時的地界': () => { bg(walkTo(robber, at(2.3, 3), -0.6, true)); play('step'); }, '孤兒的田地': () => { stone.to(at(1.2, 1.6), undefined, 1); play('creak'); orphans.forEach(child => child.face('glum')); }, '大有能力': () => { play('thunder'); quake(0.16, 1); bg(guard.to(1, 0.8)); play('light'); robber.face('bow'); }, '為他們辨屈': () => { stone.to(at(1.6, 2.2), undefined, 0.8); play('horn'); bg(walkTo(robber, at(10, 15), -0.6)); }, '留心領受': () => { orphans.forEach(child => child.face('up')); tune([0, 2, 4]); } }, { hold: 1.2, endHold: 2.4 }); await close();
}

async function myHeartWillRejoice() {
  // 孩子跑到懸崖邊去摘花，父親一把把他拉回來。後來孩子說了一句正直的話，父親胸口的光一下子亮起來
  land('morning', 'moabhighland', 'psalm', { hill: 1.1, grass: 460, flowers: 0.8, trees: ['oak', 'rock:2'] }); const gap = crackInGround(at(3, 5), 0, { scale: fit(0.6, 0.8) }), child = folk(['boy', [0.6, 1], -0.2, 'sky', 0.78])[0], father = role('父親', [-1.6, -2.4], { pose: 'side', speed: 4 }), core = heart(father, { power: 0.3 }); gap.open(0.2); child.sp = 2; child.face('side'); thing('fieldflower', [2.5, 4.2], -0.2, { scale: 0.7 }); await arrive(CENTRE, '走到懸崖邊的草地');
  await tell(13, 14, { '不可不管教': () => { bg(walkTo(child, at(1.8, 3), -0.2)); play('step'); }, '必不至於死': () => { bg(walkTo(father, at(1, 2), -0.3).then(() => { play('heart'); [father, child].forEach(person => bg(walkTo(person, person.p.x - fit(1.6, 2.6), person.p.z, true))); })); play('step'); }, '免下陰間': () => { play('rumble'); later(0.8, () => { child.face('side', true); father.face('side'); words(father, child, 'kind'); }); } }, { hold: 1.4 });
  await tell(15, 18, { '也甚歡喜': () => { core.to(1.1, 0.8); core.beat(); }, '說正直話': () => { words(child, father, 'good', { count: 14 }); }, '必快樂': () => { core.to(1.6, 0.6); core.beat(); petals(18, CENTRE, 14); }, '嫉妒罪人': 'low', '敬畏耶和華': () => { poses([father, child], 'pray'); play('light'); }, '不致斷絕': () => tune([0, 2, 4, 5, 7]) }, { hold: 0.9, endHold: 2.4 }); await close();
}

async function giveMeYourHeart() {
  // 喝酒的人趴在桌子旁邊；年輕人回家，扶著年老的父母坐下。他把胸口的光捧出來，交在父親手裡
  land('gold', 'bethlehem', 'rest', { grass: 560, flowers: 0.6, trees: ['olive', 'fig', 'olive', 'olive'] }); roofHouse(at(2.8, 4.8), { scale: fit(0.8, 1) }); const parents = folk(['elder', [1, 1.6], -0.6, 'azure'], ['widow', [1.9, 2.7], -0.7, 'teal']), son = role('兒子', [-0.8, -1.2], { pose: 'side' }), drinker = shades([['man', at(-2.4, -4), -1, 'dim']])[0], gift = orbOfLight(at(-0.8, -1.2), 1.6, 0, { colour: 'gold', size: 0.4 }); drinker.face('sit'); poses(parents, 'side', true); await arrive(CENTRE, '走到老家的門口');
  await tell(19, 21, { '當存智慧': () => words(parents[0], son), '不要與他們來往': () => { son.face('side', true); play('low'); }, '必致貧窮': 'clang', '破爛衣服': () => { drinker.face('glum'); } }, { hold: 0.7 });
  await tell(22, 25, { '生你的父親': () => { son.face('side'); bg(walkTo(son, at(0.1, 0.4), -0.5)); play('step'); }, '你母親老了': () => { parents[1].face('sit', true); play('heart'); }, '當買真理': () => { const roll = thing('bookroll', [0.5, 1], 0, { y: 1.5, scale: 0.5, hidden: true }); roll.show(0.6, 'chime'); later(2, () => roll.hide(0.8)); }, '必大得快樂': () => { parents.forEach(person => heart(person, { power: 0.9 }).beat()); }, '父母歡喜': () => { petals(20, CENTRE, 14); tune([0, 2, 4, 5]); } }, { hold: 0.8 });
  await tell(26, 26, { '將你的心歸我': () => { gift.show(0.4); gift.go(son.p.x + 0.4, 2, 0.6); play('heart'); later(0.9, () => gift.go(parents[0].p.x - 0.2, 1.8, 1.4)); }, '我的道路': () => { later(0.6, () => { gift.burst(50); play('light'); son.face('up'); }); } }, { hold: 1.4, endHold: 3 }); await close();
}

async function wineSparklesInTheCup() {
  // 杯子裡的酒閃著紅光，一轉眼，杯腳盤著一條蛇。屋子開始搖，搖成一艘船，他抱著桅杆睡，海浪很高。天亮了，他還在找杯子
  land('deepnight', 'burnt', 'grief', { hill: 0.7, grass: 30, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.4 }); thing('pit', [1.6, 2.6], -0.6, { scale: fit(0.8, 1) }); const figure = shades([['lady', at(3, 4.8), -1.4, 'plum']])[0], walker = role('兒子', [-0.8, -1.2], { pose: 'side' }); figure.face('side', true); await arrive(CENTRE, '走到夜裡的深坑旁');
  await tell(27, 28, { '外女是窄阱': () => { play('rumble'); walker.face('down'); }, '好像強盜': () => { figure.leave(1.4); play('low'); } }, { hold: 1, endHold: 0.8 });
  const table = await changeScene(() => { home({ hemiI: 0.6, keyI: 0.5 }, { centre: CENTRE, table: false, family: false, mood: 'grief', door: 24, day: false, lamps: [CENTRE - 5] }); const man = folk(['man', [-0.6, -0.8], -0.6, 'moss'])[0], cup = thing('greatcup', [0.9, 1.2], -0.4, { scale: 0.62 }), wine = orbOfLight(at(0.9, 1.2), 1.9, -0.2, { colour: 'rose', size: 0.34 }), viper = thing('viper', [1.6, 2.2], -0.2, { scale: 0.7, hidden: true }); man.face('sit'); wine.mat.color.set('#d02838'); standBy(CENTRE); return { man, cup, wine, viper }; });
  await tell(29, 32, { '誰有禍患': 'low', '誰有爭鬥': 'say5', '眼目紅赤': () => { table.man.face('glum'); }, '流連飲酒': () => { table.man.face('sit'); play('splash'); }, '酒發紅': () => { table.wine.show(0.8); play('star'); }, '不可觀看': 'chime', '咬你如蛇': () => { table.wine.fade(0.8); table.viper.show(0.8, 'low'); table.man.face('up'); quake(0.06, 0.8); }, '毒蛇': 'crack' }, { hold: 0.8, endHold: 1 });
  const sea = await changeScene(() => { greatSea({ ...SKY.storm }, { near: -1.2, centre: CENTRE, mood: 'flood' }); const ship = thing('ship:whole', [1, 1.6], -4, { y: -0.6, scale: fit(0.6, 0.86) }), man = folk(['man', [1, 1.6], -3.9, 'moss'])[0]; onUpdate(() => { const sway = Math.sin(G.time * 1.3); ship.mesh.rotation.z = sway * 0.12; ship.p.y = -0.6 + Math.sin(G.time * 1.9) * 0.24; man.p.y = ship.p.y + ship.h * 0.36; man.p.x = ship.p.x - sway * 0.4; man.a.mesh.rotation.z = sway * 0.3; }); man.a.mesh.scale.setScalar(0.62); man.face('sit'); standBy(CENTRE, { lane: 2, up: [4.4, 3.6], pitch: 12 }); return { ship, man }; });
  await tell(33, 34, { '異怪的事': 'whale', '乖謬的話': 'say6', '躺在海中': () => { play('bigsplash'); }, '桅杆上': () => { play('thunder'); strike(at(6, 10)); sea.man.face('glum'); } }, { hold: 1, endHold: 1 });
  const dawn = await changeScene(() => { land('dawn', 'nodcity', 'still', { hill: 0.6, grass: 120, flowers: 0, trees: ['rock:1', 'olive'], stars: 0.3 }); const man = folk(['man', [0.4, 0.6], -0.5, 'moss'])[0], cup = thing('greatcup', [2, 2.8], -0.3, { scale: 0.4 }), friend = role('朋友', [-1.2, -2], { pose: 'side' }); man.face('sit'); standBy(CENTRE); return { man, cup, friend }; });
  await tell(35, 35, { '我卻未受傷': 'breath', '我竟不覺得': () => { dawn.man.face('glum'); play('low'); }, '我幾時清醒': () => { dawn.man.face('side'); }, '我仍去尋酒': () => { bg(walkTo(dawn.friend, at(-0.4, -0.3), -0.5).then(() => dawn.friend.face('side'))); play('step'); later(0.8, () => { necklace(23); play('heart'); }); } }, { endHold: 5 }); await close(1.8);
}

export const SCENES = [atTheRulersTable, richesGrowWings, breadOfAGrudgingHost, fieldsOfTheFatherless, myHeartWillRejoice, giveMeYourHeart, wineSparklesInTheCup];
