// 箴言第十章：所羅門的箴言從這裡開始，一句一句對照著說；暴風一過，義人的根基還在
import { P2, bg, glint, later, petals, play } from './kit.js';
import { CENTRE, at, collapse, fit, folk, heart, lampOn, land, necklace, road, role, sides, thing, wealth, words } from './proverbstage.js';
import { shieldOfLight, stirDust, sunrise } from './psalmland.js';
import { gush, poses, shades, skyTo, tune } from './psalmthings.js';
import { walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { roofHouse, village } from './town.js';
import { grainField } from './land.js';
import { lieDown } from './handy.js';
import { rainfall, strike } from './kingdom.js';
import { cedarPorch, gateTower } from './citadel.js';
import { roll } from './names.js';
import { tempest } from './ashheap.js';
import { quake, smokeColumn, torchFor } from './battle.js';

async function twoSons() {
  // 夏天的麥田：一個兒子彎著腰收割，一個兒子躺在禾捆上睡覺。父親笑了，母親皺著眉頭
  grainField({ ...SKY.noon, place: 'fields' }, { wheat: [[-10, CENTRE - 2.6], [CENTRE + 5, 40]], mood: 'land' }); const father = role('父親', [-1.4, -2], { pose: 'side' }), mother = role('母親', [3.6, 5.6], { pose: 'side', left: true }), wise = role('殷勤人', [0, 0], { pose: 'dig' }), lazy = role('懶惰人', [2.4, 3.6], { z: -0.8 }), sheaves = (P2() ? [-0.6, 0.6] : [-0.8, 0.8, 1.6]).map(dx => thing('sheaf', dx, -1.6, { scale: 0.7, hidden: true })); lieDown(lazy); const pair = sides([father, wise], [mother, lazy]); await arrive(CENTRE, '走進夏天的麥田');
  await tell(1, 3, { '智慧之子': () => { pair.turn(0); father.named(); heart(father, { power: 0.8 }).beat(); }, '愚昧之子': () => { pair.turn(1); mother.named(); mother.face('glum'); play('low'); }, '不義之財': () => { const gold = wealth([4.8, 7.4], -0.4, { stage: 2 }); later(1.2, () => gold.to(0)); }, '惟有公義': () => { pair.turn(0); play('light'); }, '不使義人受飢餓': () => { thing('bread', [-0.6, -0.8], 0.1, { scale: 0.7, hidden: true }).show(0.6); }, '他必推開': 'wind' }, { hold: 0.7 });
  await tell(4, 5, { '手懶的': () => { pair.turn(1); play('breath'); }, '手勤的': () => { pair.turn(0); wise.face('up'); play('step'); later(0.4, () => wise.face('dig')); }, '夏天聚斂': () => { sheaves.forEach((bundle, index) => later(index * 0.4, () => bundle.show(0.5))); }, '收割時沉睡': () => { pair.turn(1); play('breath'); }, '貽羞之子': () => { pair.both(); mother.face('up'); play('low'); } }, { hold: 1, endHold: 2.4 }); await close();
}

async function surefooted() {
  // 山腰的路口，兩塊石碑：一塊名字還亮著，一塊風一吹就碎了。直的路走得穩，彎的路走到一半就塌了
  land('gold', 'highland', 'psalm', { hill: 1.2, grass: 480, trees: ['oak', 'rock:1', 'oak', 'oak'] }); const good = role('義人', [-1, -1.4], { pose: 'side' }), stone = thing('monument', [1, 1.4], -1.4, { scale: fit(0.5, 0.6) }), crumbling = thing('monument', [3, 4.8], -1.4, { scale: fit(0.5, 0.6) }); crumbling.mat.color.set('#988c94'); await arrive(CENTRE, '走到山腰的石碑旁');
  await tell(6, 7, { '福祉臨到': () => { good.named(); const light = heaven(good.p.x, { z: -0.8, rest: 0.001, width: 0.8 }); bg(light.to(0.5, 1.8)); play('light'); }, '蒙蔽惡人': 'low', '義人的紀念': () => { glint(stone.p.x, 2, -1, '#ffe2a0', 30); stone.u.uLit.value = 0.4; play('chime'); }, '必朽爛': () => { collapse(crumbling, 1.4); } }, { hold: 0.9, endHold: 0.9 });
  const cliff = await changeScene(() => { land('morning', 'zagros', 'hold', { hill: 1.3, grass: 260, trees: ['rock:1', 'rock:2', 'rock:3', 'rock:1'] }); const walker = role('義人', [-2, -3.2], { z: 0, pose: 'side', speed: 1.3 }), other = shades([['man', at(-1, -1.6), -1.5, 'dim']])[0], straight = road([[at(-8, -14), 0.6], [at(-1, -2), 0.3], [at(3, 5), 0.2], [at(9, 16), 0]], { wide: fit(0.8, 1) }), bent = road([[at(-1.4, -2.2), -1.5], [at(0.6, 0.8), -1], [at(1.4, 2.4), -2.2], [at(2.8, 4.8), -1.2], [at(4, 7.4), -2.4]], { wide: fit(0.5, 0.7), colour: '#6c5450' }); standBy(CENTRE); return { walker, other, straight, bent }; });
  await tell(8, 10, { '必受命令': () => { cliff.walker.face('up'); play('chime'); }, '必致傾倒': () => { cliff.other.face('up'); play('say6'); }, '步步安穩': () => { bg(walkTo(cliff.walker, at(2.2, 4), 0)); bg(cliff.straight.lit(0.6, 2.6)); play('step'); }, '走彎曲道': () => { bg(walkTo(cliff.other, at(1, 1.8), -1.6)); }, '必致敗露': () => { play('crash'); stirDust(at(1.4, 2.4), 40, 3); quake(0.1, 0.8); bg(cliff.bent.unroll(0.2, 0.8)); cliff.other.face('bow'); }, '以眼傳神': 'low' }, { hold: 0.9, endHold: 2 }); await close();
}

async function loveCovers() {
  // 兩個鄰舍為了一道牆吵起來，話像紅火星。第三個人走過來，用一件外袍把地上打破的瓦器蓋住，泉水又流起來
  village({ ...SKY.gold, place: 'hebron' }, { start: CENTRE - 14, well: null, mood: 'rest' }); const spring = gush(at(0.4, 0.6), -1.5, { y: 1.5, strength: 0.6 }), first = role('鄰舍', [-1.2, -1.8], { pose: 'side' }), second = folk(['man', [2, 2.8], -0.6, 'moss'])[0], maker = role('義人', [8, 14], { speed: 3 }), broken = thing('brokenjar', [0.4, 0.5], 0.2, { scale: 0.6 }); second.face('side', true); await arrive(CENTRE, '走到兩家人中間');
  await tell(11, 12, { '生命的泉源': () => { bg(spring.open(1, 1.4)); play('splash'); }, '強暴蒙蔽': () => { bg(spring.open(0.1, 1)); play('low'); }, '恨能挑啟': () => { words(first, second, 'harsh'); later(0.8, () => words(second, first, 'harsh')); }, '愛能遮掩': () => { bg(walkTo(maker, at(1, 1.4), 0, true)); play('step'); }, '一切過錯': () => { later(0.6, () => { const cover = thing('mantle', [0.4, 0.5], 0.3, { scale: 0.7, hidden: true }); cover.show(0.8, 'chime'); broken.hide(0.8); bg(spring.open(1, 1.4)); [first, second].forEach(person => heart(person, { power: 0.8 }).beat()); }); } }, { hold: 1.4, endHold: 1.6 });
  const study = await changeScene(() => { cedarPorch({ ...SKY.noon }, { centre: CENTRE, mood: 'hold' }); const wise = role('智慧人', [0.6, 0.8], { pose: 'side' }), fool = role('愚昧人', [-1.4, -2.2], { pose: 'down' }), shelf = thing('storeshelf', [2.4, 3.6], -1.6, { scale: fit(0.6, 0.76) }), rolls = [1.6, 2.2, 2.8].map((dx, index) => thing('bookroll', [dx, dx + 0.9], -0.6, { y: 0.8, scale: 0.46, hidden: true })); void shelf; standBy(CENTRE); return { wise, fool, rolls, pair: sides([wise], [fool]) }; });
  await tell(13, 14, { '明哲人嘴裡': () => { study.pair.turn(0); words(study.wise, [at(2.4, 3.6), 2, -1]); }, '背上受刑杖': () => { study.pair.turn(1); study.fool.face('glum'); play('low'); }, '積存知識': () => { study.pair.turn(0); study.rolls.forEach((roll, index) => later(index * 0.4, () => roll.show(0.5))); }, '速致敗壞': () => { study.pair.turn(1); play('say6'); words(study.fool, [at(-4, -6), 1, 0], 'many'); } }, { hold: 0.9, endHold: 1.8 }); await close();
}

async function strongCity() {
  // 富戶以為財物是城牆，躲在裡面；窮人的草棚在外面。另一頭，做工的人一塊一塊砌，走生命的道
  gateTower({ ...SKY.dusk, place: 'moabhighland' }, { centre: at(2.6, 4.6), mood: 'hold' }); const rich = role('富足人', [1.4, 2.2], { pose: 'side', left: true }), poor = role('窮乏人', [-1.4, -2.2], { pose: 'glum' }), gold = wealth([2.4, 3.8], -0.6, { stage: 5 }); void gold; await arrive(CENTRE, '走到高牆下面');
  await tell(15, 15, { '富戶的財物': () => { rich.named(); glint(at(2.4, 3.8), 1.6, 0, '#ffd868', 24); play('clang'); }, '窮人的貧乏': () => { poor.named(); play('breath'); } }, { hold: 1.1, endHold: 1 });
  const works = await changeScene(() => { land('morning', 'goodland', 'land', { grass: 520, flowers: 0.6, trees: ['olive', 'fig', 'olive', 'olive'] }); const worker = role('殷勤人', [0, 0], { pose: 'dig' }), family = folk(['mother', [1.8, 2.6], -0.6, 'teal'], ['boy', [2.7, 3.7], -0.4, 'sky', 0.72]), bread = thing('basketwide', [1, 1.4], -0.2, { scale: 0.7, hidden: true }), lane = road([[at(-8, -14), 0.9], [at(0, 0), 0.6], [at(9, 16), 0.4]], { wide: fit(0.8, 1.1) }), lost = shades([['man', at(-2.2, -3.4), -1, 'dim']])[0]; standBy(CENTRE); return { worker, family, bread, lane, lost }; });
  await tell(16, 18, { '勤勞致生': () => { works.bread.show(0.8); works.family.forEach(person => person.face('side', true)); play('heart'); }, '進項致死': 'low', '生命的道上': () => { bg(works.lane.lit(0.7, 2)); works.worker.face('up'); play('light'); }, '失迷了路': () => { bg(walkTo(works.lost, at(-8, -13), -3, true)); play('wind'); }, '隱藏怨恨': 'say3', '是愚妄的人': 'low' }, { hold: 0.8, endHold: 1.8 }); await close();
}

async function manyWordsFewWords() {
  // 井邊，愚昧人說個不停，話像灰一樣落在地上；智慧人只說一句，字像銀子一樣亮，圍著他的人越來越多
  village({ ...SKY.morning, place: 'dan' }, { start: CENTRE - 14, well: 14 + fit(0.4, 0.6), mood: 'city' }); const talker = role('愚昧人', [-1.6, -2.4], { pose: 'side' }), wise = role('智慧人', [2, 3], { pose: 'side', left: true }), crowd = folk(['youth', [-0.6, -0.8], -0.8, 'moss'], ['maid', [0.4, 0.6], -0.6, 'rose'], ['man', [-2.8, -3.8], -1.2, 'clay']), pair = sides([talker], [wise]); await arrive(CENTRE, '走到城裡的井旁');
  await tell(19, 21, { '多言多語': () => { pair.turn(0); talker.named(); words(talker, crowd[0], 'many', { count: 60 }); play('say6'); }, '禁止嘴唇': () => { pair.turn(1); wise.named(); wise.face('down'); play('breath'); }, '乃似高銀': () => { words(wise, crowd[1], 'kind', { count: 12 }); glint(wise.p.x, 2.6, 0, '#e8f0ff', 20); }, '所值無幾': 'thud', '教養多人': () => { crowd.forEach((person, index) => bg(walkTo(person, at(0.8 - index * 0.8, 1.6 - index * 1.1), person.p.z).then(() => person.face('sit')))); play('step'); }, '無知而死亡': 'low' }, { hold: 0.8 });
  await tell(22, 23, { '所賜的福': () => { const light = heaven(CENTRE, { z: -2, rest: 0.001, width: 2 }); bg(light.to(0.4, 2)); play('light'); petals(24, CENTRE, 14); pair.both(); }, '行惡為戲耍': () => { talker.face('up'); play('say6'); }, '以智慧為樂': () => { wise.face('up'); tune([0, 2, 4, 5]); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function whenTheStormPasses() {
  // 暴風把一間房子吹垮，影子散了；旁邊那一間，根基在磐石上，燈還亮著。中間還有一個慢吞吞的差役，拿著冒煙的火把
  land('storm', 'steppe', 'war', { hill: 0.8, grass: 220, flowers: 0, trees: ['acacia', 'rock:2'] }); const weak = roofHouse(at(-1.7, -3.2), { scale: fit(0.6, 0.78) }), firm = roofHouse(at(2.8, 4.8), { scale: fit(0.6, 0.78) }), rain = rainfall(), twister = tempest(at(-9, -15), { z: -3.6, count: 1500, wide: fit(3, 5) }), lamp = lampOn([1.8, 3.4], -1.8); void lamp; const owner = role('義人', [2.7, 4.8], { z: -1.6, pose: 'sit' }), other = shades([['man', at(-1.7, -3.2), -1.6, 'dim']])[0]; void twister; await arrive(CENTRE, '走進起風的曠野');
  await tell(24, 25, { '惡人所怕的': () => { other.face('glum'); play('thunder'); }, '必蒙應允': () => { owner.face('pray'); play('light'); }, '暴風一過': () => { bg(rain.fall(1, 0.8)); play('wind'); quake(0.16, 1.6); strike(at(-5, -9)); }, '歸於無有': () => { collapse(weak, 1.4); other.leave(1.4); }, '根基卻是永久': () => { bg(rain.fall(0, 2)); skyTo('dawn', 4); owner.face('up'); tune([0, 2, 4, 5]); } }, { hold: 1.4, endHold: 1.2 });
  const road2 = await changeScene(() => { village({ ...SKY.noon, place: 'hebron' }, { start: CENTRE - 14, well: null, mood: 'city' }); const master = role('富足人', [-1.6, -2.4], { pose: 'side' }), lazy = role('懶惰人', [2.6, 4.4], { pose: 'side', left: true, speed: 0.5 }); torchFor(lazy); const fumes = smokeColumn(at(1.6, 3), -0.6, { y: 2, rate: 8, height: 0.7, size: 0.1, strength: 0.01 }); standBy(CENTRE); return { master, lazy, fumes }; });
  await tell(26, 27, { '懶惰人': () => { road2.lazy.named(); bg(walkTo(road2.lazy, at(1.6, 3), -0.6, true)); play('step'); }, '如醋倒牙': () => { road2.master.face('glum'); play('thud'); }, '如煙薰目': () => { bg(road2.fumes.to(1, 1)); play('crackle'); road2.master.face('down'); }, '日子加多': () => { play('chime'); const elder = folk(['elder', [0.2, 0.4], -1.6, 'wool'])[0]; elder.face('up'); }, '必被減少': 'low' }, { hold: 1, endHold: 1.8 }); await close();
}

async function neverMoved() {
  // 風停了的早晨，一家人站在門口看太陽出來；亂走的影子一個一個離開這塊地
  land('dawn', 'goodland', 'psalm', { grass: 640, flowers: 0.9, trees: ['olive', 'fig', 'olive', 'oak'], stars: 0.4 }); roofHouse(at(2.8, 5), { scale: fit(0.8, 1) }); const good = role('義人', [-0.6, -0.8], { pose: 'up' }), family = folk(['mother', [0.6, 0.6], -0.7, 'teal'], ['girl', [1.5, 1.6], -0.5, 'rose', 0.7]), others = shades([['man', at(-2.2, -3.4), -1.6, 'dim'], ['scoundrel', at(-3.2, -5), -1.8, 'ash']]); poses(family, 'up'); await arrive(CENTRE, '走到風停了的早晨');
  await tell(28, 30, { '必得喜樂': () => { bg(sunrise(5)); play('light'); heart(good, { power: 0.9 }).beat(); }, '必致滅沒': 'low', '正直人的保障': () => { bg(shieldOfLight(good, { size: 2.6, daylight: true }).to(0.8, 1)); play('clang'); }, '永不挪移': () => { play('horn'); }, '不得住在地上': () => { others.forEach(person => bg(walkTo(person, person.p.x - 9, person.p.z, true))); play('step'); } }, { hold: 0.9 });
  await tell(31, 32, { '滋生智慧': () => { words(good, family[1]); petals(20, CENTRE, 14); }, '必被割斷': 'wind', '令人喜悅': () => { words(good, family[0], 'kind'); family.forEach(person => person.face('side', true)); play('heart'); }, '說乖謬的話': () => { later(0.6, () => { necklace(10); tune([0, 2, 4, 5, 7]); }); } }, { hold: 1.1, endHold: 5 }); await close(1.8);
}

export const SCENES = [twoSons, surefooted, loveCovers, strongCity, manyWordsFewWords, whenTheStormPasses, neverMoved];
