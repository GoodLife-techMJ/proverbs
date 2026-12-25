// 箴言第十五章：回答柔和，使怒消退；吃素菜，彼此相愛；尊榮以前，必有謙卑
import { Beast, P2, bg, glint, later, petals, play } from './kit.js';
import { CENTRE, at, collapse, fit, folk, heart, lampOn, land, market, necklace, road, role, sides, thing, wealth, words } from './proverbstage.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home } from './town.js';
import { cheer } from './kingdom.js';
import { forestHouse } from './temple.js';
import { dance } from './choir.js';
import { quake, smokeColumn } from './battle.js';
import { sanctuary } from './sanctuary.js';

async function aGentleAnswer() {
  // 窄巷子裡，一個人氣沖沖地來，話像紅火星。對面的人輕輕回答，藍色的光把火星一顆一顆蓋掉
  market('dusk', 'oldcity', 'strings', { stalls: [1, 2, 3, 0] }); const angry = role('愚昧人', [-7, -12], { z: -0.4, speed: 4 }), gentle = role('智慧人', [1, 1.4], { pose: 'side', left: true }), rage = heart(angry, { colour: 'rose', power: 1.1 }); await arrive(CENTRE, '走進傍晚的巷子');
  await tell(1, 2, { '回答柔和': () => { bg(walkTo(angry, at(-0.8, -1), -0.4).then(() => { angry.face('side'); words(angry, gentle, 'harsh'); })); play('step'); }, '使怒消退': () => { gentle.named(); words(gentle, angry, 'kind', { count: 40 }); later(1, () => { rage.to(0.3, 1.2); play('breath'); }); }, '觸動怒氣': () => { rage.to(1.4, 0.5); rage.beat(); play('rumble'); later(1, () => rage.to(0.2, 1)); }, '善發知識': () => { words(gentle, [at(3, 4.6), 2.4, 0]); }, '吐出愚昧': () => words(angry, [at(-3, -4.6), 1, 0], 'many') }, { hold: 1 });
  await tell(3, 4, { '無處不在': () => { skyTo('night', 4, { stars: 2.4 }); play('star'); }, '他都鑒察': () => { const light = heaven(CENTRE, { z: -2, rest: 0.001, width: 2.4 }); bg(light.to(0.35, 2)); poses([angry, gentle], 'up'); }, '是生命樹': () => { rage.colour('gold'); rage.to(0.8, 1); angry.face('side'); tune([0, 2, 4, 5]); }, '使人心碎': 'low' }, { hold: 1.1, endHold: 2.4 }); await close();
}

async function thePrayerOfTheUpright() {
  // 祭壇前，影子拿來最肥的牛，煙往下沉；旁邊一個普通的人只有禱告，光從天上照在他身上
  sanctuary({ ...SKY.morning, place: 'salem' }, { centre: CENTRE + fit(1.4, 2.4), altarX: CENTRE + fit(3.4, 6.6), priests: 1, mood: 'still' }); const giver = shades([['prince', at(1.6, 3.4), -0.7, 'plum']])[0], calf = new Beast('cowfat', at(0.4, 1.6), -1.2, { s: 0.8 }), plain = role('義人', [-1.2, -1.6], { pose: 'down' }); calf.t = 999; giver.face('side'); await arrive(CENTRE, '走到獻祭的院子');
  await tell(5, 7, { '藐視父親': 'say6', '得著見識': 'chime', '多有財寶': 'pop', '反受擾害': () => { giver.face('glum'); play('low'); }, '播揚知識': () => words(plain, [at(-4, -7), 2.4, 0]), '並不如此': 'thud' }, { hold: 0.7 });
  await tell(8, 10, { '惡人獻祭': () => { giver.face('up'); play('low'); const smoke = smokeColumn(at(3.4, 6.6), -2, { y: 2.4, rate: 10, height: 0.5, size: 0.11, strength: 1, colour: '#4c4450' }); later(4, () => smoke.to(0, 1)); }, '正直人祈禱': () => { plain.named(); plain.face('pray'); const light = heaven(plain.p.x, { z: -1, rest: 0.001, width: 0.9 }); bg(light.to(0.6, 2)); play('light'); }, '他所喜愛': () => { petals(18, plain.p.x, 5); tune([0, 2, 4, 7]); }, '捨棄正路': () => { bg(walkTo(giver, at(9, 14), -0.7)); play('step'); }, '必致死亡': 'low' }, { hold: 0.9 });
  await tell(11, 12, { '尚在耶和華眼前': () => { skyTo('night', 3, { stars: 1.8 }); play('wind'); }, '世人的心': () => { heart(plain, { power: 0.9 }).beat(); }, '不愛受責備': 'say3' }, { hold: 1, endHold: 2.2 }); await close();
}

async function aDinnerOfGreens() {
  // 左邊的屋子桌上一盤肥牛，坐著的人誰也不看誰；右邊的小屋只有一碗素菜，全家笑著，燈特別亮
  home({ hemiI: 0.86, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'rest', door: 24, day: false, lamps: [] }); const tables = [thing('spread', [-1.8, -3.4], -0.5, { scale: fit(0.5, 0.74) }), thing('spread', [2.2, 3.6], -0.5, { scale: fit(0.5, 0.74) })], beef = thing('roast', [-1.8, -3.4], -0.3, { y: 1.05, scale: fit(0.4, 0.52) }), greens = thing('greens', [2.2, 3.6], -0.3, { y: 1.05, scale: fit(0.5, 0.62) }), cold = folk(['prince', [-2.7, -4.8], -1, 'plum'], ['lady', [-0.9, -2], -1, 'crimson']), warm = folk(['father', [1.3, 2.2], -1, 'ochre'], ['mother', [3.1, 5], -1, 'teal'], ['boy', [2.2, 3.6], -1.3, 'sky', 0.74]), lamp = lampOn([3.9, 6.4], -1.6), pair = sides([...cold, tables[0], beef], [...warm, tables[1], greens]); void lamp; poses([...cold, ...warm], 'sit'); cold[0].face('sit', true); await arrive(CENTRE, '走進兩張桌子的屋裡');
  await tell(13, 15, { '面帶笑容': () => { pair.turn(1); warm.forEach(person => heart(person, { power: 0.6 })); play('heart'); }, '靈被損傷': () => { pair.turn(0); play('low'); cold[1].face('glum'); }, '心求知識': 'chime', '口吃愚昧': 'say6', '都是愁苦': 'breath', '常享豐筵': () => { pair.turn(1); dance(warm, 0.1); tune([4, 5, 7, 5]); } }, { hold: 0.8 });
  await tell(16, 17, { '少有財寶': () => { pair.turn(1); play('chime'); }, '煩亂不安': () => { pair.turn(0); wealth([-2.8, -5], -0.2, { stage: 3, scale: 0.5 }); play('clang'); }, '吃素菜': () => { pair.turn(1); glint(greens.p.x, 1.8, 0, '#c8f0b0', 20); }, '彼此相愛': () => { warm.forEach((person, index) => person.face('side', index === 1)); play('heart'); }, '吃肥牛': () => { pair.turn(0); glint(beef.p.x, 1.8, 0, '#f0b070', 12); }, '彼此相恨': () => { words(cold[0], cold[1], 'harsh'); later(1.6, () => { pair.turn(1); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.1, endHold: 3 }); await close();
}

async function hedgeOfThorns() {
  // 懶惰人的路上長滿荊棘，他坐在前面嘆氣；旁邊正直人的路又平又寬，一直走得過去
  land('noon', 'upland', 'land', { hill: 0.9, grass: 380, trees: ['acacia', 'olive', 'acacia', 'olive'] }); const hedge = (P2() ? [1, 3.2] : [1.4, 4.4, 7.4]).map((dx, index) => thing('thornhedge:' + (1 + index), dx, -1.3, { scale: fit(0.5, 0.6) })), smooth = road([[at(-8, -14), 0.7], [at(0, 0), 0.4], [at(9, 16), 0.3]], { wide: fit(0.8, 1.1), shown: 0.3 }), lazy = role('懶惰人', [-0.4, -0.4], { z: -1.3, pose: 'sit' }), good = role('義人', [-1.8, -2.8], { z: 0.3, pose: 'side', speed: 1.4 }); void hedge; await arrive(CENTRE, '走到長滿荊棘的路口');
  await tell(18, 19, { '挑啟爭端': 'say5', '止息紛爭': 'breath', '懶惰人的道': () => { lazy.named(); lazy.face('glum'); play('crackle'); }, '荊棘的籬笆': () => { hedge.forEach(item => glint(item.p.x, 1.8, -1, '#c8a878', 10)); }, '平坦的大道': () => { good.named(); bg(smooth.unroll(1, 2)); bg(smooth.lit(0.6, 2)); bg(walkTo(good, at(3.4, 6), 0.3).then(() => good.face('up'))); play('step'); } }, { hold: 1.2 });
  await tell(20, 21, { '使父親喜樂': () => { const father = role('父親', [2.4, 4.4], { z: 0.2, hidden: true }); father.appear(1); father.face('side'); play('heart'); }, '藐視母親': 'low', '以愚妄為樂': 'say6', '按正直而行': () => { tune([0, 2, 4, 5]); good.face('side'); } }, { hold: 0.9, endHold: 2.2 }); await close();
}

async function aWordInSeason() {
  // 一群人圍著地圖商量要在哪裡搭橋；一句話剛好說在時候上，大家都笑了。晚上，寡婦的地界石碑還好好站著，旁邊的高樓塌了
  forestHouse({ centre: CENTRE, mood: 'hold' }); const planners = folk(['judge', [-1.2, -2], -0.8, 'wool'], ['counsellor', [0, -0.4], -1.1, 'turquoise'], ['officer', [1.3, 1.4], -1, 'iron'], ['scribe', [2.5, 3], -0.8, 'sky']), plan = thing('spread', [0.6, 0.5], 0, { scale: fit(0.7, 0.9) }); void plan; poses(planners, 'side', index => index > 1); await arrive(CENTRE, '走進商量事情的大廳');
  await tell(22, 23, { '所謀無效': () => { planners.forEach(person => person.face('glum')); play('low'); }, '所謀乃成': () => { planners.forEach((person, index) => later(index * 0.3, () => { person.face('side', index > 1); words(person, [at(0.6, 0.5), 1.5, 0.2], 'good', { count: 12 }); })); }, '何等美好': () => { glint(at(0.6, 0.5), 2, 0.3, '#ffe2a0', 40); tune([0, 2, 4, 5, 7]); poses(planners, 'up'); } }, { hold: 1, endHold: 1 });
  const border = await changeScene(() => { land('dusk', 'ephrath', 'psalm', { grass: 420, trees: ['olive', 'olive', 'olive', 'fig'], stars: 0.5 }); const proudHouse = thing('roofhouse:railed', [-1.8, -3.6], -4, { scale: fit(0.7, 0.9) }), stone = thing('landmark', [1.2, 1.8], -0.8, { scale: 0.8 }), widow = folk(['widow', [2.2, 3.2], -0.8, 'dim'])[0], light = heaven(at(1.6, 2.4), { z: -1.6, rest: 0.001, width: 1.2 }), stairs = road([[at(0, 0), 1], [at(0.4, 0.6), -2], [at(0.2, 0.2), -6]], { wide: 0.8, shown: 0 }), climber = role('智慧人', [0, 0], { z: 0.3, pose: 'up' }); standBy(CENTRE); return { proudHouse, stone, widow, light, stairs, climber }; });
  await tell(24, 26, { '上升': () => { bg(border.stairs.unroll(1, 2)); bg(border.stairs.lit(0.8, 2)); play('rise'); bg(border.climber.go(at(0.4, 0.6), -2)); }, '在下的陰間': 'low', '拆毀驕傲人': () => { collapse(border.proudHouse, 1.5); quake(0.14, 1); }, '寡婦的地界': () => { bg(border.light.to(0.5, 2)); play('light'); glint(border.stone.p.x, 1.6, -0.4, '#ffe2a0', 24); border.widow.face('up'); }, '良言乃為純淨': () => { play('chime'); tune([0, 2, 4]); } }, { hold: 1.1, endHold: 2.2 }); await close();
}

async function goodNews() {
  // 遠方來的人跑上山坡，揮著手；等消息的人跳起來。最後，她低著頭，花冠自己落在她頭上
  land('morning', 'gilead', 'pipe', { hill: 1.2, grass: 560, flowers: 0.8, trees: ['oak', 'olive', 'oak', 'oak'] }); const waiting = folk(['elder', [0.8, 1.2], -0.6, 'wool'], ['mother', [1.9, 2.6], -0.7, 'rose']), good = role('義人', [-1, -1.4], { pose: 'pray' }), runner = folk(['courier', [-8, -14], 0, 'saffron'])[0], bribe = shades([['merchant', at(3.4, 5.4), -1.4, 'plum']])[0]; runner.sp = 4.4; bribe.face('side', true); await arrive(CENTRE, '走上等消息的山坡');
  await tell(27, 29, { '貪戀財利': () => { const bag = wealth([2.8, 4.6], -1, { stage: 2, scale: 0.5 }); later(1.6, () => bag.to(0)); }, '必得存活': () => { bribe.leave(1.2); play('chime'); }, '思量如何回答': () => { good.face('down'); play('breath'); }, '吐出惡言': 'say5', '聽義人的禱告': () => { good.face('pray'); const light = heaven(good.p.x, { z: -1, rest: 0.001, width: 0.9 }); bg(light.to(0.5, 2)); play('light'); } }, { hold: 0.9 });
  await tell(30, 31, { '眼有光': () => { bg(walkTo(runner, at(-0.1, 0), 0).then(() => { runner.face('side'); cheer([runner], CENTRE); })); play('step'); }, '好信息': () => { cheer(waiting, CENTRE); play('horn'); }, '使骨滋潤': () => { waiting.forEach(person => heart(person, { power: 0.9 }).beat()); petals(26, CENTRE, 16); tune([0, 2, 4, 5, 7]); }, '智慧人中': 'chime' }, { hold: 1.3 });
  await tell(32, 33, { '輕看自己': 'low', '卻得智慧': 'chime', '智慧的訓誨': () => { poses([...waiting, good], 'pray'); play('light'); }, '必有謙卑': () => { const wreath = thing('garland', [-1, -1.4], -0.4, { y: 5, scale: 0.62, hidden: true }); wreath.show(0.6); later(0.4, () => wreath.to(good.p.x, 2.1, 1.6)); later(2, () => { good.face('down'); wreath.to(good.p.x, 2.4, 0.3); necklace(15); }); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [aGentleAnswer, thePrayerOfTheUpright, aDinnerOfGreens, hedgeOfThorns, aWordInSeason, goodNews];
