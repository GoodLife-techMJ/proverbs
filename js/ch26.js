// 箴言第二十六章：門在樞紐轉動，懶惰人在床上也是如此；火缺了柴就必熄滅
import { Beast, G, R, bg, glint, later, onUpdate, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, market, necklace, role, sparks, thing, words } from './proverbstage.js';
import { stirDust } from './psalmland.js';
import { layOn, nightRoom, poses, shades, sitOn, skyTo, volley } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { glide } from './psalmseasons.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { holding } from './actors.js';
import { bonfire } from './town.js';
import { grainField } from './land.js';
import { head } from './handy.js';
import { tossTo } from './choir.js';
import { persianHall } from './persia.js';
import { quake } from './battle.js';

async function snowInSummer() {
  // 收割的人正滿頭大汗，天空忽然飄雪。麻雀和燕子在頭上轉來轉去，沒有落下來
  grainField({ ...SKY.noon, place: 'fields' }, { wheat: [[-10, CENTRE - 2.8], [CENTRE + 4.4, 40]], mood: 'land' }); const workers = folk(['man', [0.2, 0.2], -0.5, 'clay'], ['woman', [1.5, 2.1], -0.7, 'rose'], ['youth', [2.8, 3.9], -0.5, 'moss']), snow = snowfall(), fool = role('愚昧人', [-1.6, -2.4], { z: -1.2 }); poses(workers, 'dig'); await arrive(CENTRE, '走進夏天的麥田');
  await tell(1, 1, { '夏天落雪': () => { skyTo('mist', 1.4); snow.fall(0.9, 1); workers.forEach(person => person.face('up')); play('wind'); }, '愚昧人得尊榮': () => { fool.named(); head(fool, 'goldcrown', { scale: 0.5, dy: 1.76 }); play('horn'); }, '也是如此': 'thud' }, { hold: 1.2 });
  await tell(2, 3, { '麻雀往來': () => { snow.fall(0, 1.4); skyTo('noon', 2); play('bird'); for (let i = 0; i < 6; i++) later(i * 0.3, () => glide(i % 2 ? 'swallow' : 'sparrow', [at(i % 2 ? 7 : -7, i % 2 ? 12 : -12), 4 + i * 0.5, -2], [at(i % 2 ? -7 : 7, i % 2 ? -12 : 12), 5 + i * 0.4, -2.6], { seconds: 3.4, scale: 0.42, high: 1.2 })); }, '必不臨到': 'breath', '為打馬': () => { const horse = new Beast('horse', at(8, 14), 0, { s: 0.94, flip: true }), donkey = new Beast('donkey', at(10, 16.6), 0.2, { s: 0.86, flip: true }); [horse, donkey].forEach(beast => { beast.t = 999; beast.a.anim = true; const from = beast.p.x; bg(tween(4, t => { beast.p.x = from - t * fit(5.4, 9.6); }, t => t).then(() => { beast.a.anim = false; })); }); play('step'); }, '愚昧人的背': () => { fool.face('glum'); play('low'); } }, { hold: 1, endHold: 2.4 }); await close();
}

async function answeringAFool() {
  // 兩個人對著喊，越來越像；第三個人只回答一句，喊的那個就說不出話來。石子綁在機弦上，怎麼甩都甩不出去
  market('dusk', 'laish', 'pipe', { stalls: [3, 1, 0, 2] }); const fool = role('愚昧人', [1.8, 2.6], { pose: 'side', left: true }), mimic = folk(['man', [0, 0.2], -0.5, 'clay'])[0], wise = role('智慧人', [-1.6, -2.4], { pose: 'side' }); mimic.face('side'); await arrive(CENTRE, '走到吵架的街角');
  await tell(4, 5, { '不要照愚昧人': () => { fool.named(); words(fool, mimic, 'harsh'); later(0.8, () => words(mimic, fool, 'harsh')); }, '與他一樣': () => { bg(tween(1.2, t => { mimic.a.mat.color.setRGB(1, 1 - t * 0.2, 1 - t * 0.5); })); play('say6'); }, '5:要照愚昧人': () => { bg(walkTo(wise, at(-1, -1.2), -0.4).then(() => words(wise, fool, 'kind', { count: 10 }))); play('step'); }, '自以為有智慧': () => { fool.face('glum'); play('breath'); } }, { hold: 1.2, endHold: 0.8 });
  const errand = await changeScene(() => { land('noon', 'judea', 'hold', { hill: 1, grass: 260, trees: ['acacia', 'rock:2', 'acacia', 'rock:1'] }); const fool2 = role('愚昧人', [-0.6, -0.8], { pose: 'side' }), letter = holding(fool2, 'sealedletter', { dx: 0.44, dy: 0.6, scale: 0.4 }), sling = thing('sling', [1.6, 2.4], -0.4, { scale: 0.9 }), thorn = thing('thornbush', [3, 4.8], -0.8, { scale: 0.7 }), drunk = shades([['man', at(2.4, 3.8), -0.6, 'dim']])[0]; standBy(CENTRE); return { fool: fool2, letter, sling, thorn, drunk }; });
  await tell(6, 9, { '寄信的': () => { play('scribble'); }, '自己的腳': () => { bg(walkTo(errand.fool, at(-1.8, -2.8), -0.5, true).then(() => { errand.fool.face('bow'); play('thud'); errand.letter.mesh.visible = false; })); play('step'); }, '空存無用': 'low', '包在機弦裡': () => { let turn = 0; const spin = () => { if (turn++ > 4) return; bg(errand.sling.tip(turn * 1.2, 0.3).then(spin)); play('wind'); }; spin(); }, '荊棘刺入': () => { errand.drunk.face('glum'); play('crack'); glint(errand.thorn.p.x, 1.6, -0.4, '#e08060', 14); } }, { hold: 0.9, endHold: 2.2 }); await close();
}

async function asADogReturns() {
  // 弓箭手閉著眼睛亂射；狗繞了一圈，又回到剛才的地方。愚昧人也走了一圈，掉進同一個坑
  land('gold', 'upland', 'land', { hill: 0.9, grass: 300, trees: ['olive', 'acacia', 'olive', 'acacia'] }); const dog = thing('hound:0', [0.4, 0.4], 0.1, { scale: 0.62 }), hole = thing('pit', [2.4, 3.8], -0.7, { scale: 0.7 }), fool = role('愚昧人', [-1.2, -2], { z: -0.8, pose: 'side', speed: 2.4 }), archer = shades([['soldier', at(3.6, 6), -2, 'dim']])[0]; void hole; archer.face('side', true); const trot = { from: at(0.4, 0.4) }; onUpdate(() => { const t = G.time * 0.9; dog.p.x = trot.from + Math.sin(t) * fit(1.2, 1.8); dog.setArt('hound:' + (Math.floor(G.time * 7) % 2)); dog.u.uFlip.value = Math.cos(t) < 0 ? 1 : 0; }); await arrive(CENTRE, '走到狗跑來跑去的路口');
  await tell(10, 10, { '雇過路人': 'clang', '弓箭手': () => { volley([at(3.6, 6), 2, -1.8], [at(-5, -9), 1, -2.4], 4, { high: 2.4 }); play('wind'); } }, { hold: 1.2 });
  await tell(11, 12, { '行了又行': () => { bg(walkTo(fool, at(2, 3.2), -0.6).then(() => { fool.face('bow'); play('thud'); stirDust(fool.p.x, 14, 1); later(0.8, () => { bg(walkTo(fool, at(0.6, 1), -1.4, true).then(() => walkTo(fool, at(2, 3.2), -0.6)).then(() => { fool.face('bow'); play('thud'); stirDust(fool.p.x, 14, 1); })); }); })); play('step'); }, '狗轉過來': () => { play('step'); }, '自以為有智慧': () => { const proud = role('褻慢人', [-1.6, -2.6], { z: -1.4, hidden: true }); proud.appear(0.8); later(1, () => { proud.face('up'); play('say6'); }); }, '更有指望': () => { fool.face('up'); play('chime'); } }, { hold: 2.4, endHold: 2.4 }); await close();
}

async function likeADoorOnItsHinges() {
  // 門開過來，關過去；床上的人翻到這邊，又翻到那邊。盤子放在他嘴邊，手抬了一半就停住了
  const room = nightRoom(CENTRE, { mood: 'rest', bright: 16 }), lazy = role('懶惰人', [1.4, 1.4], {}), leaf = thing('doorleaf', [-1.4, -3], -2.4, { scale: fit(0.8, 0.9) }), swing = { on: false }; layOn(lazy, room.cot); onUpdate(() => { if (!swing.on) return; const t = G.time * 1.5; leaf.mesh.scale.x = 0.12 + 0.88 * Math.abs(Math.cos(t)); const turned = Math.cos(t) < 0; lazy.a.flip = turned; if (lazy.sound !== turned) { lazy.sound = turned; play('creak'); } }); await arrive(CENTRE, '走進懶惰人的房間');
  await tell(13, 14, { '懶惰人說': () => { lazy.named(3); play('say5'); }, '街上有壯獅': 'roar', '樞紐轉動': () => { swing.on = true; play('creak'); }, '在床上也是如此': 'breath' }, { hold: 2.4 });
  const dish = thing('greens', [0.4, 0.2], -0.2, { scale: 0.6, hidden: true });
  await tell(15, 16, { '放手在盤子裡': () => { swing.on = false; sitOn(lazy, room.cot); dish.show(0.6); }, '也以為勞乏': () => { play('breath'); lazy.face('glum'); }, '更有智慧': () => { const sages = folk(...Array.from({ length: fit(4, 7) }, (_, index) => ['elder', [-2.6 + index * 0.7, -4.6 + index * 0.9], -1.2 - index % 2 * 0.4, ['wool', 'sky', 'ochre', 'linen'][index % 4], 0.9])); sages.forEach((person, index) => { person.a.u.uBirth.value = 0.001; later(index * 0.14, () => person.appear(0.6)); }); lazy.face('up'); play('say6'); later(1.6, () => sages.forEach(person => person.face('glum'))); } }, { hold: 1.2, endHold: 3 }); await close();
}

async function withoutWoodTheFireGoesOut() {
  // 不關他的事，他也去揪住狗耳朵；瘋狂的人亂丟火把。後來沒有人再添柴，火一點一點小下去，吵架的人也安靜了
  land('dusk', 'zoar', 'war', { hill: 0.9, grass: 160, flowers: 0, trees: ['acacia', 'rock:1', 'rock:2', 'acacia'], stars: 0.4 }); const dog = thing('hound:0', [0.4, 0.6], -0.2, { scale: 0.62 }), passer = folk(['man', [-1, -1.4], -0.4, 'clay'])[0], wild = shades([['scoundrel', at(3.2, 5.2), -1, 'dim']])[0]; passer.face('side'); wild.face('side', true); await arrive(CENTRE, '走到傍晚的路口');
  await tell(17, 19, { '不干己的': () => { bg(walkTo(passer, at(-0.4, -0.4), -0.3).then(() => { passer.face('dig'); })); play('step'); }, '揪住狗耳': () => { play('roar'); tremble([passer], 0.14); dog.tip(0.14, 0.2); later(0.6, () => { dog.tip(0, 0.3); bg(walkTo(passer, at(-2.4, -3.8), -0.4, true)); }); }, '豈不是戲耍': 'say6', '拋擲火把': () => { for (let i = 0; i < 3; i++) later(i * 0.4, () => { bg(tossTo('torch', [wild.p.x, 2, -0.8], [at(-2 + i * 2, -4 + i * 3), 1, 0.2], { seconds: 0.9, high: 2.2, scale: 0.5 }).then(() => { play('fire'); stirDust(at(-2 + i * 2, -4 + i * 3), 12, 1); })); }); } }, { hold: 1.4, endHold: 0.8 });
  const hearth = await changeScene(() => { land('deepnight', 'dothan', 'strings', { hill: 1, grass: 260, trees: ['oak', 'olive', 'oak', 'oak'], stars: 1.4 }); const blaze = bonfire(at(0.8, 1.2), -0.7, 1.1), wood = [0.2, 1.4].map(dx => thing('logs', [dx, dx * 1.2], -0.3, { scale: 0.4 })), pair = folk(['man', [-0.8, -1.4], -0.6, 'moss'], ['man', [2.4, 3.8], -0.6, 'clay']), gossip = shades([['merchant', at(0.8, 1.2), -2, 'plum']])[0]; pair[0].face('side'); pair[1].face('side', true); standBy(CENTRE); return { blaze, wood, pair, gossip }; });
  await tell(20, 22, { '火缺了柴': () => { hearth.wood.forEach(log => log.hide(1)); hearth.gossip.leave(1.2); play('breath'); bg(tween(2, t => { hearth.blaze.k = 1.1 - t * 0.95; })); }, '爭競便止息': () => { hearth.pair.forEach(person => person.face('sit')); play('crackle'); skyTo('deepnight', 1); }, '煽惑爭端': () => { hearth.pair.forEach(person => person.face('side', person.p.x > CENTRE)); words(hearth.pair[0], hearth.pair[1], 'harsh'); }, '火上加柴': () => { play('fire'); bg(tween(0.8, t => { hearth.blaze.k = 0.15 + t * 1.1; })); for (let i = 0; i < 60; i++) later(i * 0.03, () => sparks().emit({ x: at(0.8, 1.2) + (R() - 0.5) * 1.2, y: 1.2, z: -0.4, vx: (R() - 0.5) * 1.6, vy: 2 + R() * 2, life: 1.6, size: 0.11, color: i % 2 ? '#ff7828' : '#ffc850', bright: 1.6 })); }, '人的心腹': 'say3' }, { hold: 1.3, endHold: 2.2 }); await close();
}

async function silverOverClay() {
  // 桌上一個銀光閃閃的瓶子，輕輕一敲，銀渣一片片掉下來，裡面是裂開的瓦。挖坑的影子掉進自己的坑，推上山的石頭又滾了回來
  persianHall({ centre: CENTRE, throne: 60, pillars: [at(-3.4, -6.8), at(3.4, 6.8)], mood: 'hold' }); const host = folk(['prince', [2, 3], -0.6, 'purple'])[0], guest = role('義人', [-0.9, -1.3], { pose: 'side' }), pot = thing('silverpot:0', [0.6, 0.9], -0.5, { y: 1.3, scale: fit(0.7, 0.86), glow: 0.15 }), dark = heart(host, { colour: 'rose', power: 0.01 }); thing('spread', [0.6, 0.9], -0.8, { scale: 0.5 }); dark.light.mat.color.set('#582038'); host.face('side', true); await arrive(CENTRE, '走進漂亮的大廳');
  await tell(23, 26, { '火熱的嘴': () => words(host, guest, 'good'), '銀渣包的瓦器': () => { play('clang'); pot.setArt('silverpot:1'); for (let i = 0; i < 40; i++) later(i * 0.03, () => sparks().emit({ x: pot.p.x + (R() - 0.5) * 1.2, y: 2.4 + R(), z: -0.3, vx: (R() - 0.5) * 1.4, g: 5, life: 1.2, size: 0.1, color: '#e8f0ff', bright: 1.2 })); }, '藏著詭詐': () => { dark.to(1, 1); play('low'); }, '甜言蜜語': () => { words(host, guest, 'false'); }, '七樣可憎惡': () => { dark.beat(); guest.face('down'); }, '必在會中顯露': () => { play('horn'); host.face('glum'); guest.face('up'); } }, { hold: 0.9, endHold: 1 });
  const hill = await changeScene(() => { land('ember', 'moabhills', 'grief', { hill: 1.2, grass: 120, flowers: 0, trees: ['rock:1', 'rock:2'] }); const hole = thing('pit', [-0.4, -0.8], -0.6, { scale: 0.8 }), digger = shades([['man', at(0.6, 0.6), -0.7, 'dim'], ['scoundrel', at(2.2, 3.6), -0.6, 'ash']]), boulder = thing('rock:4', [3.2, 5], -0.5, { scale: 0.6 }); digger[0].face('dig'); digger[1].face('side'); standBy(CENTRE); return { hole, digger, boulder }; });
  await tell(27, 28, { '掉在其中': () => { bg(walkTo(hill.digger[0], at(-0.4, -0.8), -0.5, true).then(() => { hill.digger[0].face('bow'); play('thud'); stirDust(hill.digger[0].p.x, 24, 1.6); })); }, '反滾在他身上': () => { play('rumble'); const from = hill.boulder.p.x; hill.digger[1].sp = 4; bg(walkTo(hill.digger[1], at(-8, -13), -0.6, true)); bg(tween(2.2, t => { hill.boulder.p.x = from - t * fit(6, 10); hill.boulder.p.y = 0.75 + Math.abs(Math.sin(t * 9)) * 0.3; }, t => t)); quake(0.1, 1.6); }, '敗壞人的事': () => { skyTo('dusk', 3); later(0.8, () => necklace(26)); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [snowInSummer, answeringAFool, asADogReturns, likeADoorOnItsHinges, withoutWoodTheFireGoesOut, silverOverClay];
