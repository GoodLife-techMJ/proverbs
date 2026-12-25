// 箴言第二十九章：義人增多，民就喜樂；倚靠耶和華的，必得安穩
import { Actor, R, bg, fly, glint, later, onUpdate, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, lampOn, land, market, necklace, road, role, sparks, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { highRock, poses, shades, skyTo, tune } from './psalmthings.js';
import { orbOfLight } from './psalmstories.js';
import { lightsAround } from './psalmseasons.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven } from './actors.js';
import { cityGate, home, village } from './town.js';
import { head } from './handy.js';
import { cheer } from './kingdom.js';
import { ivoryHouse } from './temple.js';
import { dance } from './choir.js';
import { enthroned } from './persia.js';
import { stoneHall } from './palace.js';

async function whenTheRighteousIncrease() {
  // 街上的人越來越多抬起頭來笑；城門上面坐著的如果是影子，笑聲就停了。兒子回家，父親跑出來
  cityGate({ ...SKY.morning, place: 'salem' }, { centre: CENTRE + fit(1.4, 3), elders: 1, mood: 'city', extras: false }); const stiff = role('褻慢人', [-2.2, -3.6], { z: -1 }), crowd = folk(['man', [-0.6, -1.4], -0.6, 'clay'], ['woman', [0.4, 0], -0.8, 'rose'], ['youth', [2.6, 4.4], -0.6, 'moss'], ['elder', [3.6, 5.8], -0.8, 'ochre']), tyrant = shades([['prince', at(1.5, 2.8), -1.4, 'plum']])[0]; tyrant.a.mesh.visible = false; await arrive(CENTRE, '走到城門口');
  await tell(1, 2, { '屢次受責罰': () => { play('say4'); }, '硬著頸項': () => { stiff.named(); stiff.face('up'); play('thud'); }, '無法可治': () => { stiff.face('bow'); play('crash'); }, '民就喜樂': () => { cheer(crowd, CENTRE); tune([4, 5, 7, 9]); petals(20, CENTRE, 16); }, '惡人掌權': () => { tyrant.a.mesh.visible = true; tyrant.appear(0.8); skyTo('storm', 1.6); play('low'); }, '民就歎息': () => { poses(crowd, 'glum'); play('breath'); } }, { hold: 1.2 });
  await tell(3, 4, { '使父親喜樂': () => { tyrant.leave(1); skyTo('morning', 2); const son = role('兒子', [-7, -12], { z: 0.2, speed: 3 }), father = role('父親', [8, 13], { z: 0.2, speed: 4 }); bg(walkTo(son, at(-0.3, -0.4), 0.2).then(() => son.face('side'))); bg(walkTo(father, at(0.7, 0.8), 0.2, true).then(() => { father.face('side', true); play('heart'); })); play('step'); }, '浪費錢財': 'clang', '使國堅定': () => { play('horn'); poses(crowd, 'up'); }, '使國傾敗': 'crash' }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function aNetForHisFeet() {
  // 好聽的話鋪在地上，原來是一張網；他跨過去，唱起歌來。後面，窮人把狀子交給他，他坐下來一個字一個字地看
  land('gold', 'machpelah', 'hold', { hill: 1, grass: 420, flowers: 0.4, trees: ['oak', 'olive', 'oak', 'olive'] }); const flatterer = shades([['merchant', at(2.8, 4.6), -0.7, 'plum']])[0], good = role('義人', [-1.2, -1.8], { pose: 'side' }), net = thing('huntnet:0', [0.6, 1], -0.2, { scale: 0.62, hidden: true }); flatterer.face('side', true); await arrive(CENTRE, '走上有網的路');
  await tell(5, 6, { '諂媚鄰舍': () => { words(flatterer, good, 'good'); }, '絆他的腳': () => { net.show(0.8, 'creak'); }, '自陷網羅': () => { bg(walkTo(flatterer, at(0.9, 1.4), -0.4, true).then(() => { flatterer.face('bow'); play('thud'); })); }, '歡呼喜樂': () => { good.named(); cheer([good], CENTRE); dance([good], 0.3); tune([0, 2, 4, 5, 7]); } }, { hold: 1.4, endHold: 0.8 });
  const court = await changeScene(() => { stoneHall({}, { x1: 28, pillars: [at(-3.6, -7), at(3.6, 7)], mood: 'strings', lamp: at(0), warmth: 26 }); const good2 = role('義人', [1.2, 1.6], { pose: 'sit', left: true }), poor = role('窮乏人', [-0.6, -0.8], { pose: 'side' }), scoffer = role('褻慢人', [3.6, 5.8], { z: -1.2 }), wise = role('智慧人', [-2.2, -3.6], { z: -1.2 }), crowd = folk(['man', [2.8, 4.6], -1.8, 'clay'], ['youth', [4.2, 7], -1.7, 'moss']); lampOn([2.2, 3], -1); standBy(CENTRE); return { good: good2, poor, scoffer, wise, crowd }; });
  await tell(7, 8, { '查明窮人的案': () => { const paper = new Actor('openletter', court.poor.p.x, -0.2, { y: 1.5, scale: 0.4, sink: 0, shadow: false }); bg(fly(paper, () => [court.good.p.x - 0.4, 1.3, -0.2], 0.9, 0.5)); play('scribble'); }, '不得而知': 'low', '煽惑通城': () => { words(court.scoffer, court.crowd[0], 'harsh'); play('fire'); }, '止息眾怒': () => { court.wise.named(); words(court.wise, [at(3.4, 5.6), 2, -1.6], 'kind', { count: 40 }); later(1, () => poses(court.crowd, 'sit')); } }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function heKeepsItBack() {
  // 愚妄人大吼大笑，火一直往上竄；智慧人把一小團火握在手心，慢慢捏熄。窮人和強暴的人走在同一條街上，照著他們的是同一個太陽
  market('noon', 'bethel', 'war', { stalls: [2, 0, 3, 1] }); const fool = role('愚昧人', [1.8, 2.6], { pose: 'side', left: true }), wise = role('智慧人', [-0.8, -1.2], { pose: 'side' }), ember = orbOfLight(at(-0.5, -0.8), 1.6, 0.1, { colour: 'rose', size: 0.3 }); await arrive(CENTRE, '走進吵鬧的街上');
  await tell(9, 11, { '或怒或笑': () => { words(fool, wise, 'harsh'); later(0.8, () => { dance([fool], 0.3); play('say6'); }); }, '使他止息': 'breath', '恨惡完全人': 'low', '怒氣全發': () => { fool.named(); play('fire'); for (let i = 0; i < 60; i++) later(i * 0.03, () => sparks().emit({ x: fool.p.x + (R() - 0.5) * 0.8, y: 1.8, z: -0.2, vx: (R() - 0.5) * 2, vy: 2 + R() * 1.6, life: 1.4, size: 0.11, color: i % 2 ? '#ff5828' : '#ffb040', bright: 1.6 })); }, '忍氣含怒': () => { wise.named(); ember.show(0.6); later(1.2, () => { ember.fade(1); wise.face('down'); play('chime'); }); } }, { hold: 1.2, endHold: 0.8 });
  const street = await changeScene(() => { ivoryHouse({ centre: CENTRE, throne: at(2.4, 3.8), mood: 'hold' }); const king = role('國王', [2.4, 3.8], { z: -2 }), servants = folk(['officer', [1.2, 2], -1.2, 'plum'], ['counsellor', [3.6, 5.6], -1.2, 'saffron']), poor = role('窮乏人', [-0.8, -1.2], { pose: 'down' }), harsh = folk(['merchant', [0.4, 0.4], -0.6, 'crimson'])[0], liar = shades([['scoundrel', at(3, 4.6), -2.4, 'dim']])[0]; enthroned(king, king.p.x, -2); standBy(CENTRE); return { king, servants, poor, harsh, liar }; });
  await tell(12, 14, { '若聽謊言': () => { words(street.liar, street.king, 'false'); }, '都是奸惡': () => { street.servants.forEach(person => bg(tween(1, t => person.a.mat.color.setScalar(1 - t * 0.5)))); play('low'); }, '在世相遇': () => { street.liar.leave(1); street.harsh.face('side', true); street.poor.face('side'); }, '耶和華光照': () => { [street.poor, street.harsh].forEach(person => { const light = heaven(person.p.x, { z: -0.9, rest: 0.001, width: 0.7 }); bg(light.to(0.5, 2)); }); play('light'); }, '憑誠實判斷': () => { street.king.named(); bg(tween(1, t => street.servants.forEach(person => person.a.mat.color.setScalar(0.5 + t * 0.5)))); street.poor.face('up'); }, '永遠堅立': () => { play('horn'); tune([0, 2, 4, 5]); } }, { hold: 1.1, endHold: 2.2 }); await close();
}

async function whereThereIsNoVision() {
  // 沒有人看著的孩子把東西弄得亂七八糟，母親低著頭；父親坐下來，拉著他一起收拾，晚上睡得很好。沒有光的夜裡，人往四面亂走；一卷律法打開，路就亮了
  home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'pipe', door: 22, day: true, lamps: [CENTRE - 6] }); const child = folk(['boy', [0.8, 1.2], -0.4, 'sky', 0.78])[0], mother = role('母親', [-1, -1.6], { pose: 'glum' }), father = role('父親', [3.6, 5.8], { pose: 'side', left: true }), mess = [['clayjar', 1.6, 1.4], ['basketwide', 0.2, 0.9], ['bread', 2.4, 0.4]].map(([art, dx, tilt]) => { const item = thing(art, [dx, dx * 1.3], -0.2, { scale: 0.5 }); item.mesh.rotation.z = tilt; return item; }); await arrive(CENTRE, '走進亂七八糟的屋裡');
  await tell(15, 17, { '能加增智慧': 'chime', '放縱的兒子': () => { dance([child], 0.4); play('crash'); }, '使母親羞愧': 'breath', '看見他們跌倒': 'thud', '管教你的兒子': () => { bg(walkTo(father, at(1.6, 2.2), -0.4, true).then(() => { father.face('side', true); words(father, child, 'kind'); child.face('side'); })); play('step'); }, '使你得安息': () => { mess.forEach((item, index) => later(index * 0.3, () => { item.tip(0, 0.5); play('pop'); })); }, '心裡喜樂': () => { [father, mother].forEach(person => heart(person, { power: 0.8 }).beat()); mother.face('side'); tune([0, 2, 4]); } }, { hold: 1.2, endHold: 1 });
  const night = await changeScene(() => { land('deepnight', 'negev', 'still', { hill: 1, grass: 160, flowers: 0, trees: ['acacia', 'rock:1', 'rock:2', 'acacia'], stars: 0.2 }); const crowd = folk(['man', [-1.8, -3], -0.8, 'clay'], ['woman', [-0.4, -0.8], -1, 'rose'], ['youth', [1.4, 1.8], -0.8, 'moss'], ['elder', [2.8, 4.4], -1, 'ochre']), scroll = thing('openscroll', [0.5, 0.6], -3, { y: fit(4.6, 3.8), scale: fit(0.9, 1.2), hidden: true, glow: 0.7 }), lane = road([[at(-8, -14), 0.6], [at(0, 0), 0.2], [at(3, 5), -0.6], [at(5, 10), -4]], { wide: fit(0.8, 1.1), shown: 0 }), light = heaven(at(0.5, 0.6), { z: -3.4, rest: 0.001, width: 1.8 }); crowd.forEach((person, index) => { person.sp = 1; bg(walkTo(person, person.p.x + [-2, 2, -1.6, 2][index], person.p.z, index % 2 === 0)); }); standBy(CENTRE, { up: [4.2, 3.4] }); return { crowd, scroll, lane, light }; });
  await tell(18, 18, { '沒有異象': 'wind', '民就放肆': () => { play('low'); night.crowd.forEach((person, index) => bg(walkTo(person, person.p.x + [2, -2.4, 2, -2][index], person.p.z, index % 2 > 0))); }, '遵守律法': () => { night.scroll.show(1, 'light'); bg(night.light.to(0.5, 2)); bg(night.lane.unroll(1, 2.4)); bg(night.lane.lit(0.8, 2)); }, '便為有福': () => { poses(night.crowd, 'up'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function hastyWords() {
  // 主人說了又說，僕人點頭，腳卻不動。急躁的話像石頭一樣掉在自己腳上。從小抱在懷裡的小僕人，長大了坐在主人的位子上
  village({ ...SKY.noon, place: 'dothan' }, { start: CENTRE - 14, well: null, mood: 'pipe' }); const master = role('富足人', [-0.8, -1.2], { pose: 'side' }), servant = folk(['youth', [1.4, 2], -0.6, 'dim'])[0], hasty = role('愚昧人', [3.4, 5.4], { z: -0.8 }); servant.face('down'); await arrive(CENTRE, '走到主人和僕人中間');
  await tell(19, 20, { '只用言語': () => { words(master, servant, 'many', { count: 40 }); }, '也不留意': () => { servant.face('up'); play('breath'); }, '言語急躁': () => { hasty.named(); words(hasty, [at(3.6, 5.6), 0.9, 0], 'harsh'); later(0.6, () => { play('thud'); hasty.face('glum'); }); }, '更有指望': 'low' }, { hold: 1 });
  await tell(21, 22, { '從小嬌養': () => { const small = folk(['boy', [0.2, 0.2], -0.4, 'dim', 0.62])[0]; small.face('side', true); play('heart'); later(1.6, () => { small.a.mesh.visible = false; const grown = folk(['prince', [0.2, 0.2], -0.4, 'plum'])[0]; grown.face('up'); glint(grown.p.x, 1.6, 0.1, '#ffe2a0', 16); play('pop'); }); }, '成了他的兒子': () => { master.face('sit'); play('say6'); }, '挑啟爭端': 'say5', '多多犯罪': 'thunder' }, { hold: 1.2, endHold: 2.2 }); await close();
}

async function safeInTheLord() {
  // 高處的人滑下來，低頭的人被扶上去。怕人的，每走一步都踩到網；倚靠的，光圍在四面，躺下就睡著了
  land('dusk', 'gilead', 'psalm', { hill: 1.2, grass: 420, trees: ['oak', 'oak', 'oak', 'oak'], stars: 0.6 }); const height = highRock(at(2.4, 4), -2, { scale: fit(0.46, 0.6) }), proud = folk(['prince', [2.4, 4], -1.8, 'crimson'])[0], humble = role('義人', [-0.4, -0.6], { pose: 'bow' }), lift = { proud: height.top, humble: 0.75 }, thief = shades([['scoundrel', at(-2.4, -4), -1.2, 'dim']])[0]; onUpdate(() => { proud.p.y = lift.proud; if (lift.humble > 0.76) humble.p.y = lift.humble; }); await arrive(CENTRE, '走到山上的大石頭旁', { up: [4.2, 3.4] });
  await tell(23, 24, { '使他卑下': () => { const from = lift.proud; bg(tween(1, t => { lift.proud = from + (0.75 - from) * t * t; proud.p.x = at(2.4, 4) + t * 1.6; }).then(() => { proud.face('bow'); play('thud'); stirDust(proud.p.x, 24, 1.6); })); play('creak'); }, '必得尊榮': () => { play('rise'); humble.named(); humble.p.z = -1.8; bg(tween(1.8, t => { humble.p.x = at(-0.4, -0.6) + (at(2.2, 3.8) - at(-0.4, -0.6)) * t; lift.humble = 0.75 + (height.top - 0.75) * t; }).then(() => { humble.face('up'); head(humble, 'garland', { scale: 0.62, dy: 1.78 }); play('chime'); })); }, '與盜賊分贓': () => { thief.face('side'); play('clang'); }, '卻不言語': 'breath' }, { hold: 1.8 });
  const safe = await changeScene(() => { land('deepnight', 'ephrath', 'rest', { hill: 0.9, grass: 460, trees: ['olive', 'olive', 'olive', 'oak'], stars: 1.8 }); const anxious = shades([['man', at(2.6, 4.4), -0.8, 'dim']])[0], nets = [2, 3.4].map(dx => thing('huntnet:0', [dx, dx * 1.6], -0.4, { scale: 0.44 })), calm = role('兒子', [0, 0], { pose: 'sit' }), ring = lightsAround(calm, { count: 10, wide: 1.8, up: 0.9, size: 0.24 }), king = shades([['prince', at(-2.4, -4), -2, 'plum']])[0]; void nets; void king; standBy(CENTRE); return { anxious, calm, ring }; });
  await tell(25, 27, { '懼怕人的': () => { tremble([safe.anxious], 0.12); play('creak'); }, '必得安穩': () => { safe.ring.show(); play('light'); const light = heaven(CENTRE, { z: -1.2, rest: 0.001, width: 1.2 }); bg(light.to(0.45, 2)); safe.calm.face('up'); }, '乃在耶和華': 'horn', '行事正直': () => { safe.calm.face('sit'); tune([7, 5, 4, 2, 0]); later(1, () => necklace(29)); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [whenTheRighteousIncrease, aNetForHisFeet, heKeepsItBack, whereThereIsNoVision, hastyWords, safeInTheLord];
