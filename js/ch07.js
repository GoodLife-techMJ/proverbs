// 箴言第七章：我曾在我房屋的窗戶內，從我窗欞之間往外觀看
import { Actor, Beast, R, bg, glint, later, lerp, onUpdate, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, heart, land, necklace, road, role, sparks, thing, words } from './proverbstage.js';
import { cord, moonByNight, sunrise } from './psalmland.js';
import { poses, shades, skyTo, tune } from './psalmthings.js';
import { growingVine, orbOfLight } from './psalmstories.js';
import { glide, lightsAround } from './psalmseasons.js';
import { sky } from './stagecraft.js';
import { walkTo } from './troupe.js';
import { arrive, changeScene, close, standBy, tell } from './narrate.js';
import { home } from './town.js';

// 屋裡的大窗：外面是黃昏的街，小小的人從窗外走過去
function atTheWindow({ mood = 'night', sky = {} } = {}) {
  home({ hemiI: 0.62, keyI: 0.5, ...sky }, { centre: CENTRE, table: false, family: false, mood, door: 24, day: false, lamps: [CENTRE - fit(4.4, 8)] }); const scale = fit(0.78, 1.16), y = fit(3.1, 2.7), street = thing('streetview', [0.4, 0.8], -3.3, { y, scale, glow: 0.75 }), bars = thing('latticebars', [0.4, 0.8], -3.06, { y: y - 0.3, scale }); void street; void bars; const floor = y + 9 * scale / 16, half = 78 * scale / 16, middle = at(0.4, 0.8);
  const walker = (kind, garb, side, dark) => { const person = new Actor(`human:${kind}:side:${garb}`, middle + side * half * 0.82, -3.18, { y: floor, scale: fit(0.5, 0.72), sink: 0, shadow: false, anim: true, fps: 7 }); person.flip = side > 0; if (dark) person.mat.color.set('#2a2038'); onUpdate(dt => person.frame(dt)); person.walk = (spot, seconds) => { person.anim = true; const from = person.p.x, to = middle + spot * half; person.flip = to < from; return bg(tween(seconds, t => { person.p.x = lerp(from, to, t); }, t => t).then(() => { person.anim = false; })); }; return person; };
  return { middle, half, floor, walker };
}

async function theAppleOfYourEye() {
  // 早上，父親在葡萄樹下把一條帶子繫在他手指上，像保護眼睛一樣保護這些話；智慧像姊姊一樣站在旁邊
  land('morning', 'vineland', 'psalm', { grass: 640, flowers: 0.6, trees: ['olive', 'fig', 'olive', 'olive'] }); const vine = growingVine(at(3, 5.2), -2.4, { stage: 3, scale: fit(0.5, 0.8) }), father = role('父親', [-1.1, -1.5], { pose: 'side' }), son = role('兒子', [0.1, 0.1], { pose: 'side', left: true }), wisdom = role('智慧', [7, 12], { speed: 3 }); void vine; const inner = heart(son, { power: 0.6 }); await arrive(CENTRE, '走到葡萄樹下');
  await tell(1, 3, { '存記在心': () => { words(father, son); inner.beat(); }, '眼中的瞳人': () => { const pupil = orbOfLight(at(0.1), fit(3.4, 3), -0.6, { colour: 'blue', size: 0.42 }); pupil.show(); play('star'); later(2.4, () => pupil.fade(0.8)); }, '繫在你指頭上': () => { play('chime'); glint(son.p.x - 0.4, 1.5, 0.2, '#ffd868', 20); }, '刻在你心版上': () => { inner.to(1.4, 1); inner.beat(); } }, { hold: 0.9 });
  await tell(4, 5, { '你是我的姊妹': () => { bg(walkTo(wisdom, at(1.4, 1.8), -0.5, true)); play('step'); son.face('side'); wisdom.named(3); }, '你的親人': () => { play('heart'); lightsAround(wisdom, { count: 6, size: 0.18 }).show(); }, '她就保你': () => { tune([0, 2, 4, 5]); petals(16, CENTRE, 14); } }, { hold: 1, endHold: 2 }); await close();
}

async function throughTheLattice() {
  // 他站在屋裡，從窗欞中間往外看：天黑下來，一個少年人自己一個人，慢慢走過去
  const view = atTheWindow(), father = role('父親', [-1.6, -3.4], { z: -1.2, pose: 'up' }); const youth = view.walker('youth', 'ochre', -1); youth.anim = false; await arrive(CENTRE, '走到窗戶旁邊');
  await tell(6, 9, { '房屋的窗戶內': () => { father.named(); play('creak'); }, '往外觀看': () => { play('breath'); }, '無知的少年人': () => { youth.walk(-0.2, 5); play('step'); }, '她家的路去': () => { youth.walk(0.3, 4); play('step'); }, '在黃昏': 'low', '黑暗之中': () => { play('wind'); skyTo('deepnight', 3); father.face('glum'); } }, { hold: 0.9, endHold: 1.8 }); await close();
}

async function aVoiceInTheDark() {
  // 還是從窗裡看：門口的影子叫住他。遠遠的路上，那家的丈夫一個人走在月亮底下
  const view = atTheWindow({ mood: 'grief' }), father = role('父親', [-1.6, -3.4], { z: -1.2, pose: 'up' }), youth = view.walker('youth', 'ochre', 0.1), figure = view.walker('lady', 'plum', 0.62, true); youth.anim = figure.anim = false; youth.p.x = view.middle + view.half * 0.16; youth.flip = false; figure.flip = true; await arrive(CENTRE, '繼續從窗裡往外看');
  await tell(10, 13, { '來迎接他': () => { figure.walk(0.42, 1.6); play('step'); }, '停不住腳': 'say6', '各巷口蹲伏': () => { figure.walk(0.5, 0.8); play('low'); }, '拉住那少年人': () => { play('low'); father.face('glum'); later(1, () => father.face('up')); }, '對他說': 'say3' }, { hold: 0.6 });
  await tell(14, 18, { '平安祭': 'chime', '我出來迎接你': 'say3', '繡花毯子': () => { play('harp'); }, '沒藥': () => { for (let i = 0; i < 24; i++) later(i * 0.1, () => sparks().emit({ x: figure.p.x + (R() - 0.5) * 0.6, y: view.floor + 0.6, z: -3, vy: 0.5, life: 2, size: 0.1, color: '#b89cc8', bright: 0.7 })); }, '直到早晨': () => { father.face('side'); play('low'); } }, { hold: 0.5, endHold: 0.8 });
  const far = await changeScene(() => { land('night', 'negev', 'strings', { hill: 1.1, grass: 200, trees: ['acacia', 'rock:1', 'acacia', 'rock:2'], stars: 1.6 }); moonByNight(); const husband = folk(['merchant', [-2, -3.4], -0.2, 'teal'])[0], donkey = new Beast('donkey', at(-3.2, -5), -0.3, { s: 0.9 }); donkey.t = 999; husband.sp = 1; standBy(CENTRE, { up: [4.2, 3.4] }); return { husband, donkey }; });
  await tell(19, 20, { '出門行遠路': () => { bg(walkTo(far.husband, at(3, 6), -0.2)); far.donkey.a.anim = true; const from = far.donkey.p.x; bg(tween(9, t => { far.donkey.p.x = from + t * 9; }, t => t)); play('step'); }, '手拿銀囊': () => { glint(far.husband.p.x + 0.4, 1.4, 0, '#e0e8f8', 14); }, '月望才回家': () => { play('star'); } }, { hold: 1, endHold: 2.2 }); await close();
}

async function likeABirdIntoASnare() {
  // 牛被牽著走，不知道往哪裡去；麻雀急急忙忙飛進網裡；窗外的門關上，燈熄了
  land('dusk', 'steppe', 'grief', { hill: 0.8, grass: 220, flowers: 0, trees: ['acacia', 'rock:2'], stars: 0.3 }); const ox = new Beast('ox', at(-0.4, -0.8), -0.8, { s: 1 }), leader = shades([['man', at(1.2, 1.4), -0.7, 'dim']])[0], net = thing('huntnet:1', [3.2, 5.6], -1.8, { scale: fit(0.52, 0.76) }); ox.t = 999; const rope = cord(() => [ox.p.x + 1, 1.7, -0.5], () => [leader.p.x, 1.6, -0.4], { slack: 0.3 }); void rope; await arrive(CENTRE, '走到牽牛的人後面');
  await tell(21, 23, { '許多巧言': () => words(leader, { p: ox.p }, 'false'), '好像牛往': () => { leader.sp = 0.8; bg(walkTo(leader, at(2.4, 3.4), -0.7)); ox.a.anim = true; const from = ox.p.x; bg(tween(3.4, t => { ox.p.x = from + t * 2; }, t => t).then(() => { ox.a.anim = false; })); play('step'); }, '帶鎖鍊': 'clang', '雀鳥急入網羅': () => { for (let i = 0; i < 3; i++) later(i * 0.4, () => glide('sparrow', [at(-6, -10), 5 - i * 0.4, -1.6], [at(3 + i * 0.3, 5.2 + i * 0.4), 1.8 + i * 0.3, -1.6], { seconds: 1.8, scale: 0.4 })); play('bird'); later(1.8, () => { play('creak'); net.tip(0.05, 0.3); }); }, '自喪己命': () => { play('low'); skyTo('deepnight', 3); } }, { hold: 1, endHold: 2.4 }); await close();
}

async function doNotStray() {
  // 父親把窗關上，回過頭對孩子們說話；天亮了，那條往下的暗路，沒有人再走
  land('dawn', 'hebron', 'psalm', { grass: 520, flowers: 0.5, trees: ['olive', 'olive', 'olive', 'fig'], stars: 0.4 }); const father = role('父親', [1.2, 1.6], { pose: 'side', left: true }), sons = folk(['youth', [-0.4, -0.6], -0.6, 'ochre'], ['boy', [-1.5, -1.9], -0.4, 'sky', 0.74], ['youth', [-2.5, -3.1], -0.8, 'moss', 0.94]), down = road([[at(2.6, 4.4), -1.2], [at(3.4, 6), -0.4], [at(3.6, 7.4), 0.6], [at(7, 14), 1.2]], { wide: 0.8, shown: 1, colour: '#2c2438' }); void down; await arrive(CENTRE, '走到天亮的門口');
  await tell(24, 25, { '聽從我': () => { poses(sons, 'side'); words(father, sons[0]); }, '不要入她的迷途': () => { sons.forEach(child => child.face('up')); play('horn'); } }, { hold: 0.9 });
  await tell(26, 27, { '傷害仆倒': 'low', '陰間之路': () => { bg(down.unroll(0, 3)); play('wind'); }, '死亡之宮': () => { poses([father, ...sons], 'side', true); bg(sunrise(4)); play('light'); later(1.4, () => { necklace(7); tune([0, 2, 4, 5]); }); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [theAppleOfYourEye, throughTheLattice, aVoiceInTheDark, likeABirdIntoASnare, doNotStray];
