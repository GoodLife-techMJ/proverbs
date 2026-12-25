// 箴言第八章：智慧在十字路口呼叫；太初創造萬物之先，就有了她；日日在我門口仰望
import { Beast, P2, R, bg, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, houseOfWisdom, land, necklace, road, role, thing, wealth, words } from './proverbstage.js';
import { sunrise } from './psalmland.js';
import { heightOf, highRock, poses, shades, skyTo, tune, wideWater } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { lightsAround, skyCurtain } from './psalmseasons.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate } from './town.js';
import { cheer, royalHall } from './kingdom.js';
import { dance } from './choir.js';
import { enthroned } from './persia.js';
import { lineOfLight } from './wonders.js';
import { quake } from './battle.js';

async function atTheCrossroads() {
  // 兩條路在高處相交，她站在石頭上，向四面說話；走路的人停下來抬頭聽
  land('morning', 'ridge', 'psalm', { hill: 1.1, grass: 520, flowers: 0.6, trees: ['olive', 'olive', 'oak', 'olive'] }); const height = highRock(at(1, 1.4), -1.8, { scale: fit(0.5, 0.62) }), wisdom = role('智慧', [1, 1.4], { z: -1.6 }); heightOf(wisdom, height.top); lightsAround(wisdom, { count: 8, wide: 1.5, size: 0.2 }).show(); road([[at(-8, -14), 0.9], [at(0, 0), 0.7], [at(9, 16), 0.5]], { wide: fit(0.9, 1.2) }); road([[at(3.6, 6.4), -6], [at(2.6, 4.4), -2], [at(1.8, 3), 0.6], [at(1.6, 2.4), 4]], { wide: fit(0.7, 1) }); const travellers = folk(['man', [-7, -13], 0.2, 'clay'], ['woman', [8, 14], 0.3, 'rose'], ['youth', [9.4, 16], 0.1, 'moss']); await arrive(CENTRE, '走到十字路口的高處', { up: [4, 3.2] });
  await tell(1, 3, { '智慧豈不呼叫': () => { wisdom.named(3.4); cheer([wisdom], CENTRE); play('horn'); }, '在十字路口': () => { [[-1.4, -2], [2.8, 4], [3.7, 5.4]].forEach((spot, index) => bg(walkTo(travellers[index], at(...spot), travellers[index].p.z, index > 0).then(() => travellers[index].face('up')))); play('step'); }, '大聲說': 'say4' }, { hold: 0.8 });
  await tell(4, 5, { '眾人哪': () => { travellers.forEach((person, index) => later(index * 0.4, () => words(wisdom, person))); }, '會悟靈明': 'chime', '心裡明白': () => { travellers.forEach((person, index) => later(index * 0.3, () => heart(person, { power: 0.8 }).beat())); tune([0, 2, 4]); } }, { hold: 1.2, endHold: 2.4 }); await close();
}

async function betterThanSilver() {
  // 換錢的桌子：天平一邊放白銀、黃金、珍珠，一邊放一卷書。書卷那邊沉下去
  cityGate({ ...SKY.gold, place: 'salem' }, { centre: CENTRE + fit(1.4, 3), elders: 2, mood: 'hold', extras: false }); const wisdom = role('智慧', [1.8, 2.6], { pose: 'side', left: true }), listener = role('兒子', [-1.6, -2.2], { pose: 'side' }), scale = thing('balance:0', [0.1, 0.2], -0.8, { scale: fit(0.38, 0.44) }), scroll = thing('bookroll', [-0.6, -0.5], -0.5, { y: 2.6, scale: 0.5, hidden: true }), silver = thing('silverbowl', [0.8, 0.9], -0.5, { y: 2.6, scale: 0.42, hidden: true }); await arrive(CENTRE, '走到城門口的桌子旁');
  await tell(6, 9, { '極美的話': () => words(wisdom, listener), '發出真理': () => { play('light'); glint(wisdom.p.x, 2.6, 0, '#ffe2a0', 24); }, '都是公義': 'chime', '彎曲乖僻': () => { listener.face('up'); }, '以為正直': () => { heart(listener, { power: 0.9 }).beat(); } }, { hold: 0.6 });
  await tell(10, 11, { '不受白銀': () => { silver.show(0.6); scale.setArt('balance:2'); play('clang'); }, '勝過黃金': () => { scroll.show(0.8, 'light'); later(0.8, () => { scale.setArt('balance:1'); play('creak'); scroll.to(scroll.p.x, 2.4, 0.4); silver.to(silver.p.x, 2.9, 0.4); }); }, '比珍珠': () => { silver.setArt('gemchest'); silver.size(0.8, 0.4); glint(silver.p.x, 3, 0, '#ffb0c0', 18); }, '不足與比較': () => { tune([0, 2, 4, 7]); listener.face('side'); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function byMeKingsReign() {
  // 王坐在位上聽她說話，才開口判斷；他舉起來的權杖是平的、直的，下面的人都抬起頭來
  royalHall({ throne: at(2.2, 3.6), mood: 'city' }); const king = role('國王', [2.2, 3.6], { z: -2, pose: 'sit' }), wisdom = role('智慧', [0.8, 1.6], { z: -1.4, pose: 'side' }), people2 = folk(['widow', [-1.8, -2], -0.7, 'dim'], ['man', [-0.6, -0.6], -0.8, 'clay'], ...(P2() ? [] : [['judge', 6.2, -1, 'wool'], ['prince', 7.4, -0.8, 'teal']])); enthroned(king, king.p.x, -2); lightsAround(wisdom, { count: 7, size: 0.18 }).show(); poses(people2, 'side', index => index > 1); await arrive(CENTRE, '走進王的大殿');
  await tell(12, 13, { '智慧以靈明': () => wisdom.named(3), '恨惡邪惡': 'horn', '驕傲': () => { const proud = shades([['prince', at(-2.8, -3.4), -1.4, 'plum']])[0]; proud.face('up'); later(1, () => proud.leave(1.4)); play('low'); }, '恨惡。': 'thud' }, { hold: 0.8 });
  await tell(14, 16, { '我有謀略': () => words(wisdom, king), '藉我坐國位': () => { king.named(); heart(king, { power: 0.9 }).beat(); play('horn'); }, '定公平': () => { play('clang'); people2[0].face('up'); const light = heaven(at(-1.8, -2), { z: -1, rest: 0.001, width: 0.8 }); bg(light.to(0.5, 1.6)); }, '世上一切的審判官': () => { poses(people2, 'up'); play('horn'); }, '藉我掌權': () => { cheer(people2, CENTRE); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2, endHold: 2.6 }); await close();
}

async function thoseWhoSeekMe() {
  // 果園裡一條筆直的路。找她的人從遠處跑來，她轉過身等他；樹上的果子像金子一樣亮，倉庫的門開了
  land('gold', 'orchard', 'light', { grass: 700, flowers: 1.1, trees: ['apple', 'apple', 'fig', 'apple'] }); const wisdom = role('智慧', [1, 1.6], { pose: 'up' }), seeker = role('兒子', [-8, -13], { z: -0.2, speed: 3.4 }), tree = thing('tree:apple:2', [2.8, 4.8], -1.8, { scale: fit(0.8, 1) }), store = thing('gemchest', [2.2, 3.4], -0.6, { scale: 0.7, hidden: true }), lane = road([[at(-8, -14), 0.7], [at(0, 0), 0.5], [at(9, 16), 0.4]], { wide: fit(0.8, 1.1), shown: 1 }); lightsAround(wisdom, { count: 7, size: 0.18 }).show(); await arrive(CENTRE, '走進果園');
  await tell(17, 19, { '我也愛他': () => { play('heart'); }, '懇切尋求我': () => { bg(walkTo(seeker, at(-0.3, -0.2), -0.3).then(() => seeker.face('side'))); play('step'); }, '必尋得見': () => { wisdom.face('side', true); play('light'); }, '豐富尊榮': 'chime', '果實勝過黃金': () => { for (let i = 0; i < 12; i++) later(i * 0.12, () => glint(tree.p.x + (R() - 0.5) * 2.6, 2.6 + R() * 1.8, -1.4, '#ffd868', 4)); tune([0, 2, 4]); } }, { hold: 0.9 });
  await tell(20, 21, { '公義的道上走': () => { bg(lane.lit(0.7, 2.4)); [wisdom, seeker].forEach(person => { person.sp = 1; bg(walkTo(person, person.p.x + 1.1, person.p.z)); }); play('step'); }, '充滿他們的府庫': () => { store.show(1); play('pop'); [wealth([3, 4.6], -0.4, { stage: 2 })].forEach(heap => later(0.8, () => heap.to(4))); petals(24, CENTRE, 16); } }, { hold: 1.4, endHold: 2.6 }); await close();
}

async function beforeTheBeginning() {
  // 甚麼都還沒有，只有黑暗和一點光。海、山、田野的影子，一樣一樣從「還沒有」裡面浮出來
  wideWater({ ...SKY.deepnight, stars: 0.05, hemiI: 0.34, keyI: 0.3 }, { mood: 'void', near: -1.2 }); const spark = orbOfLight(at(1, 1.6), fit(4.4, 3.2), -3, { colour: 'gold', size: fit(0.8, 1) }), hills = [['mountain:tabor', [-2.4, -6], 0.5], ['mountain:nebo', [3.2, 7], 0.62]].map(([art, spot, scale]) => thing(art, spot, -13, { y: -7, scale: fit(scale, scale * 1.5) })); await arrive(CENTRE, '走到萬物還沒有的時候', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(22, 24, { '造化的起頭': () => { spark.show(2.4); play('light'); }, '就有了我': () => { spark.burst(50); play('chime'); }, '未有世界以前': 'low', '沒有深淵': () => { play('wind'); }, '我已生出': () => spark.burst(30) }, { hold: 1.2 });
  await tell(25, 26, { '大山未曾奠定': () => { hills.forEach((hill, index) => later(index * 0.6, () => hill.to(hill.p.x, -1.6, 4))); play('rumble'); }, '還沒有創造': () => { skyTo('deepnight', 4, { stars: 1.4 }); play('star'); }, '26:我已生出': () => { spark.burst(60); tune([0, 2, 4, 7]); } }, { hold: 1.6, endHold: 2.8 }); await close();
}

async function besideHimAsACraftsman() {
  // 天立起來；一圈光在水面上畫出圓；浪湧上來，到界線就停住；地上長滿了，人來了，她歡喜得跳起舞來
  wideWater({ ...SKY.night, stars: 1.6 }, { mood: 'light', near: -1.2 }); const spark = orbOfLight(at(0.6, 1), fit(5, 3.8), -3, { colour: 'gold', size: fit(0.5, 0.7), hidden: false }), vault = skyCurtain(CENTRE, { power: 0.01 }); await arrive(CENTRE, '走到剛剛開始的海邊', { lane: 2, up: [4.4, 3.6], pitch: 12 });
  await tell(27, 29, { '他立高天': () => { bg(tween(3, t => { vault.uniforms.power.value = 0.01 + 0.45 * t; })); play('rise'); }, '劃出圓圈': () => { const ring = Array.from({ length: 49 }, (_, i) => [CENTRE + Math.cos(i / 48 * Math.PI * 2) * fit(3.6, 7), fit(2.3, 1.9) + Math.sin(i / 48 * Math.PI * 2) * fit(0.5, 0.6)]); lineOfLight(ring, { z: -5, seconds: 2.4, size: 0.18 }); play('light'); }, '穹蒼堅硬': 'chime', '滄海定出界限': () => { lineOfLight([[CENTRE - 14, 0.95], [CENTRE + 14, 0.95]], { z: 1.1, seconds: 1.6, colour: '#fff0c0', size: 0.2 }); play('bigsplash'); spark.go(at(2, 3.4), fit(3.4, 2.8), 2); }, '大地的根基': () => { play('rumble'); quake(0.08, 1); skyTo('dawn', 4); } }, { hold: 1.2 });
  const world = await changeScene(() => { land('morning', 'eden', 'rest', { grass: 760, flowers: 1.4, trees: ['apple', 'olive', 'fig', 'apple'] }); const wisdom = role('智慧', [0.4, 0.6], { pose: 'up' }), couple = folk(['man', [2.4, 3.6], -1, 'moss'], ['woman', [3.3, 4.6], -1, 'teal']), herd = [new Beast('sheep', at(-2, -3), -1.4, { s: 0.8 }), new Beast('doe', at(-3.4, -5), -1.8, { s: 0.9 })]; herd.forEach(beast => { beast.t = 999; }); couple.forEach(person => { person.a.mesh.visible = false; }); lightsAround(wisdom, { count: 7, size: 0.18 }).show(); standBy(CENTRE); return { wisdom, couple }; });
  await tell(30, 31, { '為工師': () => { world.wisdom.named(); play('clang'); }, '面前踴躍': () => { dance([world.wisdom], 0.35); tune([0, 2, 4, 5, 7, 5, 7, 9]); }, '可住之地': () => { world.couple.forEach(person => { person.a.mesh.visible = true; person.appear(1); }); play('light'); }, '世人之間': () => { bg(walkTo(world.wisdom, at(1.5, 2.6), -0.8).then(() => world.wisdom.face('side'))); poses(world.couple, 'side', true); petals(30, CENTRE, 18); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function waitingAtMyDoorposts() {
  // 天還沒亮，他已經坐在她門口等。門開了，光照出來，他站起來
  land('dawn', 'salem', 'still', { grass: 520, flowers: 0.6, trees: ['olive', 'olive', 'olive', 'fig'], stars: 0.6 }); const house = houseOfWisdom(at(1.6, 3), -3.6, { scale: fit(0.46, 0.66) }), sons = folk(['youth', [-0.4, 0], -0.7, 'ochre'], ['maid', [0.6, 1.4], -0.6, 'rose'], ...(P2() ? [] : [['boy', 4.6, -0.6, 'sky', 0.74]])); poses(sons, 'sit'); await arrive(CENTRE, '走到智慧的門口');
  await tell(32, 33, { '現在要聽從我': 'say2', '便為有福': () => { play('chime'); poses(sons, 'up'); }, '不可棄絕': 'low' }, { hold: 0.9 });
  await tell(34, 36, { '日日在我門口': () => { play('creak'); }, '那人便為有福': () => { bg(house.open(1, 2)); bg(sunrise(5)); }, '就尋得生命': () => { sons.forEach((person, index) => later(index * 0.3, () => bg(walkTo(person, at(1.2 + index * 0.6, 2.4 + index * 0.7), -1.6).then(() => person.face('up'))))); play('step'); tune([0, 2, 4, 5, 7]); }, '得罪我的': () => { const lost = shades([['man', at(-1.6, -2.4), -0.4, 'dim']])[0]; bg(walkTo(lost, at(-8, -13), 0, true)); play('low'); }, '喜愛死亡': () => { later(0.8, () => necklace(8)); } }, { hold: 1.2, endHold: 5 }); await close(1.8);
}

export const SCENES = [atTheCrossroads, betterThanSilver, byMeKingsReign, thoseWhoSeekMe, beforeTheBeginning, besideHimAsACraftsman, waitingAtMyDoorposts];
