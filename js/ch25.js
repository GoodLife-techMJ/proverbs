// 箴言第二十五章：猶大王希西家的人所謄錄的；一句話說得合宜，就如金蘋果在銀網子裡
import { Actor, G, P2, R, T, bg, glint, later, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, role, sparks, thing, words } from './proverbstage.js';
import { chaffWind, stirDust } from './psalmland.js';
import { gush, poses, shades, skyTo, tune } from './psalmthings.js';
import { snowfall } from './psalmstage.js';
import { tremble, walkTo } from './troupe.js';
import { SKY } from './skies.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { heaven, holding } from './actors.js';
import { bonfire, farTown, home, roofHouse, village } from './town.js';
import { grainField } from './land.js';
import { rainfall } from './kingdom.js';
import { cedarPorch } from './citadel.js';
import { foundry, ivoryHouse } from './temple.js';
import { dance } from './choir.js';
import { enthroned, persianHall } from './persia.js';
import { farLights } from './battle.js';

async function copiedByHezekiahsMen() {
  // 過了兩百多年，希西家的書記們點著燈，把舊書卷上的箴言抄到新的書卷上。爐火旁邊，銀匠把渣滓撇掉，銀子亮得像鏡子
  cedarPorch({ ...SKY.dusk, stars: 0.4 }, { centre: CENTRE, mood: 'psalm', lamps: 2 }); const scribes = folk(['scribe', [-0.6, -1.2], -0.7, 'sky'], ['levite', [1.2, 1.4], -0.8, 'wool'], ...(P2() ? [] : [['recorder', 3.8, -0.8, 'plum']])), king = role('希西家', [2.8, 6], { z: -1 }), old = thing('openscroll', [0.4, 1.4], -1.7, { y: fit(3.4, 3), scale: fit(0.8, 1.1), glow: 0.2 }); scribes.forEach(person => { person.face('sit'); new Actor('writingtable', person.p.x + 0.6, -0.1, { scale: 0.5, shadow: false }); }); king.face('side', true); await arrive(CENTRE, '走進抄書的房間');
  await tell(1, 3, { '以下也是': () => { play('scribble'); glint(old.p.x, old.p.y + 1, -1.5, '#ffe2a0', 30); }, '希西家的人': () => { king.named(3); scribes.forEach((person, index) => later(index * 0.4, () => { play('scribble'); glint(person.p.x + 0.6, 1.5, 0, '#ffe2a0', 12); })); }, '的榮耀': 'light', '測不透': () => { scribes.forEach(person => person.face('up')); play('star'); } }, { hold: 1, endHold: 0.8 });
  const forge = await changeScene(() => { foundry({ ...SKY.dusk }, { centre: CENTRE, mood: 'hold' }); const smith = role('殷勤人', [-0.6, -0.9], { pose: 'dig' }), ore = thing('oreseam:silver', [0.8, 1.1], -0.5, { scale: 0.4 }), bowl = thing('silverbowl', [0.8, 1.1], -0.4, { scale: 0.9, hidden: true }), wicked = shades([['man', at(2.8, 4.4), -1, 'dim']])[0]; standBy(CENTRE); return { smith, ore, bowl, wicked }; });
  await tell(4, 5, { '除去銀子': () => { play('fire'); for (let i = 0; i < 50; i++) later(i * 0.04, () => sparks().emit({ x: at(0.8, 1.1) + (R() - 0.5), y: 1.5, z: -0.2, vx: (R() - 0.5) * 2, vy: 1.6 + R(), g: 2.6, life: 1.4, size: 0.08, color: '#8c8490', bright: 0.9 })); forge.ore.hide(1.4); }, '以做器皿': () => { forge.bowl.show(1, 'chime'); tune([0, 2, 4]); }, '王面前的惡人': () => { forge.wicked.leave(1.6); play('low'); }, '公義堅立': 'horn' }, { hold: 1, endHold: 2.2 }); await close();
}

async function comeUpHere() {
  // 宴席上，一個人自己坐到最前面，被請下來；另一個站在最後面的，王招手說「請你上來」。門外，兩個鄰舍關起門，小聲把話說清楚
  persianHall({ centre: CENTRE, throne: at(3, 5), pillars: [at(-3.6, -7), at(3.8, 7.4)], mood: 'city' }); const king = role('國王', [3, 5], { z: -2 }), pushy = role('褻慢人', [1.8, 3], { z: -1, pose: 'side' }), modest = role('義人', [-2.2, -3], { pose: 'down' }), usher = folk(['officer', [2.4, 4], -0.6, 'iron'])[0]; enthroned(king, king.p.x, -2); usher.face('side', true); await arrive(CENTRE, '走進王的宴席');
  await tell(6, 7, { '妄自尊大': () => { pushy.named(); pushy.face('up'); play('say6'); }, '請你上來': () => { king.face('sit', true); bg(walkTo(modest, at(1, 1.6), -0.8).then(() => modest.face('side'))); play('horn'); play('step'); }, '叫你退下': () => { bg(walkTo(pushy, at(-2.8, -4.4), -1.4, true).then(() => pushy.face('glum'))); play('low'); } }, { hold: 1.4, endHold: 1 });
  const quiet = await changeScene(() => { home({ hemiI: 0.9, keyI: 0.7 }, { centre: CENTRE, table: false, family: false, mood: 'still', door: 22, day: false, lamps: [CENTRE - 5, CENTRE + 6] }); const pair = [role('鄰舍', [-0.6, -0.9], { pose: 'side' }), role('義人', [1.3, 1.7], { pose: 'side', left: true })], listener = shades([['merchant', at(3.6, 6), -1.4, 'plum']])[0]; listener.face('side', true); standBy(CENTRE); return { pair, listener }; });
  await tell(8, 10, { '與人爭競': 'say5', '被他羞辱': 'low', '與他一人辯論': () => { words(quiet.pair[1], quiet.pair[0], 'kind', { count: 12 }); play('breath'); }, '洩漏人的密事': () => { quiet.listener.leave(1.4); }, '聽見的人罵你': 'say6', '難以脫離': 'thud' }, { hold: 0.9, endHold: 2 }); await close();
}

async function applesOfGold() {
  // 一句話從他口裡說出來，落在桌上，變成一籃金蘋果，裝在銀網子裡。收割的田裡，使者帶來一陣雪，大家都舒了一口氣；另一片雲轟轟響，卻一滴雨也沒有
  ivoryHouse({ centre: CENTRE, throne: 60, mood: 'psalm' }); const wise = role('智慧人', [-1, -1.4], { pose: 'side' }), listener = folk(['maid', [2, 2.8], -0.6, 'rose'])[0], apples = thing('goldapples', [0.6, 0.8], -0.5, { y: 1.2, scale: fit(0.62, 0.8), hidden: true, glow: 0.25 }); thing('spread', [0.6, 0.8], -0.7, { scale: 0.5 }); listener.face('side', true); await arrive(CENTRE, '走進象牙的屋子');
  await tell(11, 12, { '說得合宜': () => { wise.named(); words(wise, [at(0.6, 0.8), 1.8, -0.4], 'good'); }, '就如金蘋果': () => { apples.show(1.2, 'light'); }, '在銀網子裡': () => { glint(apples.p.x, 2.6, 0, '#e8f0ff', 40); tune([0, 2, 4, 5, 7]); }, '順從的人耳中': () => words(wise, listener, 'kind'), '金耳環': () => { glint(listener.p.x - 0.2, 2.2, 0.2, '#ffd868', 24); play('chime'); }, '妝飾': () => { holding(listener, 'goldnecklace', { dx: 0, dy: 0.84, scale: 0.4 }); listener.face('down'); } }, { hold: 1.3, endHold: 1.4 });
  const field = await changeScene(() => { grainField({ ...SKY.noon, place: 'fields' }, { wheat: [[-10, CENTRE - 3], [CENTRE + 4.6, 40]], mood: 'land' }); const reapersHere = folk(['man', [0.2, 0.2], -0.5, 'clay'], ['woman', [1.4, 2], -0.7, 'rose'], ['youth', [2.6, 3.8], -0.5, 'moss']), courier = folk(['courier', [-8, -13], 0, 'saffron'])[0], snow = snowfall(), cloud = thing('stormcloud', [0.6, 1], -8, { y: fit(9, 6.6), scale: fit(0.7, 1), hidden: true }); courier.sp = 4; poses(reapersHere, 'dig'); standBy(CENTRE, { up: [4.2, 3.4] }); return { people: reapersHere, courier, snow, cloud }; });
  await tell(13, 14, { '忠信的使者': () => { bg(walkTo(field.courier, at(-1, -1.4), 0).then(() => field.courier.face('side'))); play('step'); }, '冰雪的涼氣': () => { field.snow.fall(0.4, 1.4); field.people.forEach(person => person.face('up')); play('chime'); tune([7, 5, 4, 2]); }, '空誇贈送': () => { field.snow.fall(0, 1); field.cloud.show(0.8, 'wind'); play('say6'); }, '無雨的風雲': () => { play('thunder'); field.people.forEach(person => person.face('glum')); later(1.6, () => field.cloud.hide(1)); } }, { hold: 1.4, endHold: 2.4 }); await close();
}

async function enoughHoney() {
  // 蜜吃夠了就停；鄰舍的門敲過就走，不要一去再去。傷心的人坐在火邊，不需要熱鬧的歌，只要有人安靜坐在旁邊
  village({ ...SKY.gold, place: 'hebron' }, { start: CENTRE - 14, well: null, mood: 'pipe' }); const eater = folk(['boy', [-1, -1.4], -0.4, 'sky', 0.8])[0], comb = thing('honeycomb', [-0.4, -0.6], 0, { scale: 0.7 }), visitor = folk(['man', [3, 4.6], -0.5, 'clay'])[0], owner = role('鄰舍', [2, 3], { z: -1.6 }); await arrive(CENTRE, '走進傍晚的村子');
  await tell(15, 17, { '勸動君王': 'breath', '折斷骨頭': 'crack', '你得了蜜': () => { play('bees'); eater.face('side'); }, '吃夠而已': () => { comb.hide(1); play('pop'); }, '恐怕你過飽': () => { eater.face('glum'); play('low'); }, '少進鄰舍': () => { bg(walkTo(visitor, at(8, 13), -0.5)); play('step'); }, '厭煩你': () => { owner.face('up'); play('thud'); } }, { hold: 0.9, endHold: 0.8 });
  const sad = await changeScene(() => { land('night', 'steppe', 'grief', { hill: 0.8, grass: 220, flowers: 0, trees: ['acacia', 'rock:1', 'acacia', 'rock:2'], stars: 1.2 }); bonfire(at(1.8, 2.4), -0.8, 0.7); const mourner = folk(['widow', [0.6, 0.8], -0.5, 'dim'])[0], singer = folk(['singer', [-1.2, -2], -0.6, 'saffron'])[0], lyre = holding(singer, 'lyre', { dx: 0.4, dy: 0.6, scale: 0.5 }), arrows = [2.8, 3.4, 4].map((dx, index) => thing(['mallet', 'swordblade', 'arrow'][index], [dx, dx * 1.5], -0.4, { scale: 0.46 })); void lyre; void arrows; mourner.face('glum'); singer.face('side'); standBy(CENTRE); return { mourner, singer }; });
  await tell(18, 20, { '是大槌': 'thud', '是快箭': 'wind', '破壞的牙': 'crack', '唱歌': () => { dance([sad.singer], 0.25); tune([4, 5, 7, 5, 4, 7, 9]); }, '冷天脫衣服': () => { sad.mourner.face('sit'); play('wind'); sad.mourner.a.mat.color.set('#b8c8e8'); }, '鹼上倒醋': () => { sad.singer.face('down'); play('crackle'); later(1, () => { sad.singer.face('sit'); play('breath'); }); } }, { hold: 1.1, endHold: 2.4 }); await close();
}

async function coalsOfFire() {
  // 仇敵餓著肚子坐在路邊。他猶豫了一下，還是把餅和水端過去。火光慢慢映在那個人的臉上，他低下頭
  land('dusk', 'jezreel', 'strings', { hill: 1, grass: 320, trees: ['oak', 'rock:2', 'oak', 'oak'], stars: 0.4 }); const rival = folk(['soldier', [1.4, 2], -0.6, 'armour'])[0], good = role('義人', [-0.8, -1.2], { pose: 'side' }), warm = farLights(60), core = heart(rival, { colour: 'rose', power: 0.05 }); rival.face('glum'); rival.a.mat.color.set('#807890'); await arrive(CENTRE, '走到傍晚的路邊');
  await tell(21, 22, { '仇敵若餓了': () => { good.named(); rival.face('sit'); play('low'); }, '給他飯吃': () => { bg(walkTo(good, at(0.4, 0.8), -0.5).then(() => { thing('bread', [0.9, 1.4], 0, { scale: 0.7, hidden: true }).show(0.6); })); play('step'); }, '給他水喝': () => { later(0.4, () => thing('waterjug', [1.9, 2.7], 0, { scale: 0.5, hidden: true }).show(0.6, 'splash')); }, '把炭火堆': () => { play('fire'); for (let i = 0; i < 30; i++) warm.add(rival.p.x + (R() - 0.5) * 0.9, 2.3 + R() * 0.4, -0.4, i % 2 ? '#ff8030' : '#ffc060', G.time + R(), 0.16); }, '他的頭上': () => { core.to(1.1, 1.4); bg(tween(2, t => { rival.a.mat.color.lerp(new T.Color('#ffffff'), t * 0.2); })); rival.face('bow'); }, '必賞賜你': () => { bg(tween(1.4, t => { warm.u.k.value = 1 - t; })); const light = heaven(at(0.9, 1.4), { z: -1.2, rest: 0.001, width: 1.2 }); bg(light.to(0.5, 2)); play('light'); tune([0, 2, 4, 5, 7]); } }, { hold: 1.6, endHold: 3 }); await close();
}

async function coldWaterToAThirstyMan() {
  // 北風把雨吹過來。沙地上，一個渴得走不動的人，忽然有人跑來說好消息，像一碗涼水。泉水被踩渾了，要等很久才會清
  land('storm', 'highland', 'hold', { hill: 1.2, grass: 360, trees: ['oak', 'rock:1'] }); const rain = rainfall(), folkHere = folk(['man', [0.6, 0.8], -0.6, 'clay'], ['merchant', [2.4, 3.6], -0.7, 'plum']), roof = roofHouse(at(3, 5.6), { scale: fit(0.6, 0.8), railed: true }); void roof; folkHere[1].face('side', true); await arrive(CENTRE, '走進北風裡');
  await tell(23, 24, { '北風生雨': () => { play('wind'); rain.fall(0.8, 1.2); }, '也生怒容': () => { words(folkHere[1], folkHere[0], 'harsh'); folkHere[0].face('glum'); }, '房頂的角上': 'rain' }, { hold: 0.8, endHold: 0.6 });
  const desert = await changeScene(() => { land('noon', 'arabia', 'still', { hill: 1, grass: 50, flowers: 0, trees: ['rock:1', 'rock:3', 'rock:2', 'acacia'] }); const thirsty = folk(['man', [0.6, 0.8], -0.6, 'camelhair'])[0], runner = folk(['courier', [-8, -13], -0.4, 'saffron'])[0]; runner.sp = 4.4; thirsty.face('glum'); standBy(CENTRE); return { thirsty, runner, core: heart(thirsty, { colour: 'blue', power: 0.05 }) }; });
  await tell(25, 25, { '從遠方來': () => { bg(walkTo(desert.runner, at(-0.5, -0.4), -0.4).then(() => { desert.runner.face('side'); words(desert.runner, desert.thirsty, 'kind'); })); play('step'); }, '拿涼水': () => { play('splash'); desert.thirsty.face('up'); }, '口渴的人喝': () => { desert.core.to(1.2, 1); desert.core.beat(); tune([0, 2, 4, 5, 7]); } }, { hold: 1.2, endHold: 1 });
  const spring = await changeScene(() => { land('gold', 'elim', 'rest', { grass: 420, trees: ['palm', 'palm', 'palm', 'olive'] }); const water = gush(at(0.8, 1.2), -1.2, { y: 1.4, strength: 0.6 }), good = role('義人', [-0.8, -1.2], { pose: 'side' }), wicked = shades([['man', at(2.6, 4.2), -0.6, 'dim']])[0]; bg(water.open(0.8, 0.2)); wicked.face('side', true); standBy(CENTRE); return { water, good, wicked }; });
  await tell(26, 27, { '退縮': () => { bg(walkTo(spring.good, at(-1.8, -2.8), -0.6, true)); play('step'); }, '弄濁之井': () => { play('low'); stirDust(at(0.8, 1.2), 50, 3); bg(spring.water.open(0.1, 1)); }, '也是可厭的': 'breath' }, { hold: 1.1, endHold: 2 }); await close();
}

async function aCityWithoutWalls() {
  // 一座城，城牆全倒了，風直接穿過街道。旅人一個人站在缺口上；晚上，有人搬來第一塊石頭，把它疊回去
  land('storm', 'philistia', 'grief', { hill: 0.8, grass: 220, flowers: 0, trees: ['rock:1', 'olive'] }); farTown(at(0.6, 1), -9, { scale: fit(0.5, 0.7), seed: 6 }); const ruins = (P2() ? [-2.6, 0.4, 3.2] : [-7, -3.4, 1, 4.8, 8.4]).map((dx, index) => thing(index % 2 ? 'rubble' : 'rubblewall', dx, -3 + index % 2 * 0.5, { scale: fit(0.6, 0.8) })), man = role('兒子', [0.4, 0.6], { pose: 'glum' }); void ruins; await arrive(CENTRE, '走到沒有牆的城');
  await tell(28, 28, { '不制伏': () => { play('wind'); chaffWind(CENTRE, { seconds: 4, rate: 50 }); tremble([man], 0.08); }, '毀壞的城邑': () => { play('crash'); stirDust(at(3, 5), 40, 5); }, '沒有牆垣': () => { play('low'); later(1.4, () => { man.face('up'); skyTo('dawn', 3); const stone = thing('block', [1.2, 1.7], -0.4, { scale: 0.7, hidden: true }); stone.show(0.6, 'thud'); heart(man, { power: 0.9 }); }); later(2.6, () => { necklace(25); tune([0, 2, 4]); }); } }, { hold: 2, endHold: 7 }); await close(1.8);
}

export const SCENES = [copiedByHezekiahsMen, comeUpHere, applesOfGold, enoughHoney, coalsOfFire, coldWaterToAThirstyMan, aCityWithoutWalls];
