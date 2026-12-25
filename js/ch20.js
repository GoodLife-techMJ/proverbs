// 箴言第二十章：人心懷藏謀略，好像深水；人的靈是耶和華的燈
import { P2, R, bg, glint, later, play } from './kit.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, market, necklace, pay, role, sparks, thing, words } from './proverbstage.js';
import { chaffWind, cord, toss } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { furrows, snowfall } from './psalmstage.js';
import { orbOfLight } from './psalmstories.js';
import { walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { home, roofHouse } from './town.js';
import { threshingFloor } from './land.js';
import { head } from './handy.js';
import { cheer, gloomAround } from './kingdom.js';
import { dance } from './choir.js';
import { persianHall } from './persia.js';
import { quake } from './battle.js';
import { stoneHall } from './palace.js';

async function winterField() {
  // 吵鬧的酒桌倒了一地；冬天的田裡下著雪，勤勞的人照樣下田，懶惰人縮在屋子裡。夏天到了，他拿著空籃子站在別人的麥田旁邊
  persianHall({ centre: CENTRE, throne: 40, pillars: [at(-3.4, -6.8), at(3.4, 6.8)], mood: 'war' }); thing('spread', [1, 1.4], -0.9, { scale: fit(0.8, 1) }); const cup = thing('greatcup', [0.6, 0.8], -0.5, { y: 1.3, scale: 0.34 }), loud = folk(['prince', [-0.8, -1.4], -0.6, 'crimson'], ['man', [2.6, 4], -0.6, 'moss']); loud[0].face('side'); loud[1].face('side', true); await arrive(CENTRE, '走進吵鬧的酒席');
  await tell(1, 3, { '使人褻慢': () => { words(loud[0], loud[1], 'harsh'); play('say6'); }, '使人喧嚷': () => { cup.tip(1.5, 0.5); play('crash'); words(loud[1], loud[0], 'harsh'); }, '無智慧': 'low', '獅子吼叫': () => { play('roar'); quake(0.08, 1); poses(loud, 'glum'); }, '人的尊榮': () => { bg(walkTo(loud[1], at(9, 14), -0.6)); play('step'); }, '都愛爭鬧': 'say5' }, { hold: 0.8, endHold: 0.8 });
  const field = await changeScene(() => { land('mist', 'dryfarm', 'still', { hill: 0.8, grass: 40, flowers: 0, trees: ['poplar', 'olive'] }); furrows(CENTRE, { rows: 4 }); roofHouse(at(-2, -4), { scale: fit(0.56, 0.74) }); const worker = role('殷勤人', [2.2, 3.2], { pose: 'dig' }), lazy = role('懶惰人', [-1.4, -3], { z: -1.6, pose: 'sit' }), snow = snowfall(); snow.fall(0.9, 0.2); const sheaves = (P2() ? [1.2, 2.9, 3.8] : [1.2, 2, 4.4, 5.4, 6.4]).map((dx, index) => thing('sheaf', dx, -0.9 - index % 2 * 0.5, { scale: 0.74, hidden: true })); standBy(CENTRE); return { worker, lazy, snow, sheaves }; });
  await tell(4, 4, { '懶惰人': () => { field.lazy.named(); play('wind'); }, '不肯耕種': () => { play('breath'); }, '收割的時候': () => { field.snow.fall(0, 1); skyTo('noon', 1.6); field.sheaves.forEach((bundle, index) => later(0.4 + index * 0.25, () => bundle.show(0.6))); field.worker.face('up'); play('bird'); }, '他必討飯': () => { bg(walkTo(field.lazy, at(-0.2, -0.4), -0.6).then(() => field.lazy.face('glum'))); const basket = holding(field.lazy, 'basketwide', { dx: 0.4, dy: 0.3, scale: 0.4 }); basket.mat.color.set('#8c8078'); play('step'); }, '無所得': 'low' }, { hold: 1, endHold: 2.4 }); await close();
}

async function drawingUpDeepWater() {
  // 很深的井，繩子放下去，放了很久很久；拉上來的不是水，是一團亮亮的東西
  land('gold', 'beer', 'still', { hill: 0.8, grass: 300, trees: ['acacia', 'olive', 'acacia', 'olive'] }); const mouth = thing('well', [0.8, 1], -1.2, { scale: fit(0.8, 0.96) }), wise = role('智慧人', [-0.6, -0.8], { pose: 'side' }), silent = folk(['man', [2.4, 3.4], -0.6, 'clay'])[0], treasure = orbOfLight(at(0.8, 1), 0.9, -0.9, { colour: 'blue', size: 0.5 }), line = cord(() => [at(0.8, 1), fit(3.4, 3.4), -1], () => [at(0.8, 1), 1.6, -1], { slack: 0.02 }); void mouth; void line; silent.face('side', true); await arrive(CENTRE, '走到很深的井旁');
  await tell(5, 6, { '人心懷藏': () => { heart(silent, { colour: 'blue', power: 0.7 }).beat(); }, '好像深水': 'low', '汲引出來': () => { wise.named(); play('creak'); later(0.8, () => { treasure.show(0.8); treasure.go(at(0.8, 1), 2.6, 2.4); play('splash'); }); later(3, () => { silent.face('down'); treasure.burst(40); }); }, '誰能遇著呢': 'wind' }, { hold: 1.6 });
  const court = await changeScene(() => { stoneHall({}, { x1: 28, pillars: [at(-3.6, -7), at(3.6, 7)], mood: 'hold', lamp: at(0), warmth: 26 }); const king = role('國王', [1.4, 2], { z: -1.4 }), family = folk(['father', [-1.4, -2.2], -0.6, 'azure'], ['boy', [-0.6, -1.2], -0.5, 'sky', 0.72]), evil = shades([['man', at(3, 4.6), -0.8, 'dim'], ['scoundrel', at(4, 6), -1, 'ash']]); king.face('sit'); standBy(CENTRE); return { king, family, evil }; });
  await tell(7, 9, { '子孫是有福的': () => { poses(court.family, 'side'); play('heart'); tune([0, 2, 4]); }, '審判的位上': () => { court.king.named(); play('horn'); }, '驅散諸惡': () => { const light = heaven(court.king.p.x, { z: -1.8, rest: 0.001, width: 1.4 }); bg(light.to(0.6, 1.4)); court.evil.forEach(person => person.leave(1.6)); play('light'); }, '誰能說': () => { play('breath'); poses(court.family, 'glum'); }, '脫淨了我的罪': () => { court.king.face('pray'); play('low'); } }, { hold: 1.1, endHold: 2.2 }); await close();
}

async function badBadSaysTheBuyer() {
  // 攤子上藏著兩種法碼。買東西的人一直搖頭說不好，買到了，一轉身就笑著跟人炫耀；小孩子在旁邊看得很清楚
  market('morning', 'bethlehem', 'pipe', { stalls: [1, 2, 3, 0] }); const seller = role('富足人', [1.4, 2], { z: -1.3 }), buyer = folk(['merchant', [0, 0.2], -0.5, 'teal'])[0], child = folk(['girl', [-1.6, -2.4], -0.4, 'rose', 0.72])[0], jar = thing('goldvessel', [0.8, 1.1], -0.4, { y: 1.2, scale: 0.44 }), stones = [thing('smoothstone', [2.1, 2.8], -0.6, { scale: 0.5 }), thing('smoothstone', [2.6, 3.5], -0.6, { scale: 0.9 })]; buyer.face('side'); child.face('side'); await arrive(CENTRE, '走進早上的市場');
  await tell(10, 13, { '兩樣的法碼': () => { stones.forEach((stone, index) => later(index * 0.5, () => { glint(stone.p.x, 1.3, -0.4, '#e8d8c0', 14); play('clang'); })); }, '所憎惡': () => { play('thunder'); seller.face('glum'); }, '孩童的動作': () => { dance([child], 0.3); tune([4, 5, 7]); }, '能聽的耳': 'bird', '能看的眼': () => { child.face('up'); play('star'); }, '不要貪睡': 'breath', '你就吃飽': 'pop' }, { hold: 0.8 });
  await tell(14, 15, { '不好，不好': () => { buyer.face('down'); play('say3'); later(0.6, () => { play('say3'); buyer.face('side'); }); }, '及至買去': () => { pay(buyer, seller, 3); jar.to(at(-0.4, -0.4), 1.3, 1); }, '他便自誇': () => { buyer.face('side', true); jar.to(at(-0.5, -0.5), 2.4, 0.8); cheer([buyer], CENTRE); play('say6'); child.face('side'); }, '有金子': 'pop', '貴重的珍寶': () => { const wise = role('智慧人', [3.4, 5.4], { hidden: true }); wise.appear(1); words(wise, [at(1), 3, 0]); play('light'); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function breadThatTurnedToGravel() {
  // 他拿到一塊騙來的餅，笑著咬下去，餅一塊一塊變成沙。屋裡的燈也滅了，四面一片漆黑
  home({ hemiI: 0.7, keyI: 0.6 }, { centre: CENTRE, table: false, family: false, mood: 'hold', door: 22, day: false, lamps: [] }); const lamp = lampOn([2, 3.2], -1.2), man = folk(['man', [0.4, 0.6], -0.6, 'moss'])[0], loaf = thing('bread', [0.8, 1.1], -0.2, { y: 1.6, scale: 0.5 }), cloak = thing('mantle', [-1.4, -2.2], -0.4, { scale: 0.6 }); man.face('side'); await arrive(CENTRE, '走進點著一盞燈的屋裡');
  await tell(16, 17, { '誰的衣服': () => { cloak.to(at(-6, -10), undefined, 1.6); play('creak'); }, '人覺甘甜': () => { heart(man, { power: 0.6 }).beat(); play('pop'); }, '充滿塵沙': () => { loaf.mat.color.set('#9c8468'); play('crackle'); for (let i = 0; i < 50; i++) later(i * 0.04, () => sparks().emit({ x: loaf.p.x + (R() - 0.5) * 0.5, y: 1.7, z: -0.1, g: 5, life: 1, size: 0.08, color: '#b89c74', bright: 0.9 })); loaf.hide(2); man.face('glum'); } }, { hold: 1.1 });
  await tell(18, 21, { '憑籌算立定': 'scribble', '不可與他結交': 'say6', '他的燈必滅': () => { lamp.out(); play('wind'); }, '漆黑的黑暗': () => { play('low'); gloomAround(man, 1.4); }, '不為福': () => { man.face('sit'); play('breath'); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function waitForTheLord() {
  // 被欺負的人拿起石頭，又放下來，抬頭等。禾場上，王用簸箕把糠秕吹走，碌碡慢慢滾過去
  land('dusk', 'judea', 'strings', { hill: 1.1, grass: 260, trees: ['acacia', 'rock:1', 'acacia', 'rock:2'], stars: 0.4 }); const hurt = role('窮乏人', [-0.4, -0.6], { pose: 'side' }), rival = shades([['man', at(2.6, 4.2), -0.8, 'dim']])[0], stone = holding(hurt, 'smoothstone', { dx: 0.44, dy: 0.7, scale: 0.6 }); rival.face('side'); await arrive(CENTRE, '走到傍晚的路口');
  await tell(22, 23, { '以惡報惡': () => { hurt.face('side'); play('low'); }, '等候耶和華': () => { hurt.face('up'); stone.mesh.visible = false; thing('smoothstone', [0, -0.1], 0, { scale: 0.6 }); play('thud'); }, '他必拯救你': () => { const light = heaven(hurt.p.x, { z: -1, rest: 0.001, width: 0.9 }); bg(light.to(0.6, 2)); play('light'); rival.leave(1.6); tune([0, 2, 4]); }, '也為不善': 'clang' }, { hold: 1.2 });
  await tell(24, 25, { '為耶和華所定': () => { hurt.face('side'); hurt.sp = 1; bg(walkTo(hurt, at(1.6, 2.6), -0.6)); play('step'); }, '自己的路呢': 'star', '自陷網羅': 'creak' }, { hold: 0.9, endHold: 0.8 });
  const floor = await changeScene(() => { land('morning', 'atad', 'hold', { hill: 0.8, grass: 220, trees: ['olive', 'olive'] }); threshingFloor(at(1.6, 2.6), -1.6, { oxen: fit(1, 2) }); const king = role('國王', [-0.6, -1], { pose: 'side' }), fork = holding(king, 'winnowfork', { dx: 0.5, dy: 0.4, scale: 0.7 }); void fork; standBy(CENTRE); return { king }; });
  await tell(26, 26, { '簸散惡人': () => { floor.king.named(); toss(at(0.4, 0.6)); chaffWind(CENTRE, { seconds: 3 }); play('wind'); later(1.2, () => toss(at(0.4, 0.6))); }, '用碌碡': () => { play('rumble'); play('step'); } }, { endHold: 2.6 }); await close();
}

async function lampOfTheLord() {
  // 很黑的夜裡，走路的人胸口都有一盞小燈，一盞一盞亮起來；光照到心裡最裡面。少年人舉起石頭，老人頂著白髮，王在中間
  land('deepnight', 'mamre', 'psalm', { hill: 1, grass: 420, trees: ['oak', 'olive', 'oak', 'oak'], stars: 1.6 }); const walkers = folk(['man', [-1.4, -2.4], -0.8, 'clay'], ['maid', [0, -0.4], -0.6, 'rose'], ['youth', [1.4, 1.8], -0.8, 'moss'], ['elder', [2.8, 4], -0.7, 'wool']), above = heaven(CENTRE, { z: -2, rest: 0.001, width: 2.6 }); await arrive(CENTRE, '走進很黑的夜裡');
  await tell(27, 27, { '耶和華的燈': () => { walkers.forEach((person, index) => later(index * 0.5, () => { heart(person, { size: 0.32, power: 1.1 }).beat(); play('star'); })); }, '人的心腹': () => { bg(above.to(0.35, 2.4)); play('light'); poses(walkers, 'up'); } }, { hold: 1.8 });
  await tell(28, 30, { '仁慈和誠實': () => { const king = role('國王', [0.7, 0.7], { z: -1.8, hidden: true }); king.appear(1.2); play('horn'); }, '少年人的榮耀': () => { walkers[2].face('up'); cheer([walkers[2]], CENTRE); play('drum'); }, '白髮為老年人': () => { head(walkers[3], 'garland', { scale: 0.62, dy: 1.78 }); play('chime'); }, '除淨人的罪惡': 'low', '責打能入': () => { later(1, () => { necklace(20); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.1, endHold: 5 }); await close(1.8);
}

export const SCENES = [winterField, drawingUpDeepWater, badBadSaysTheBuyer, breadThatTurnedToGravel, waitForTheLord, lampOfTheLord];
