// 箴言第五章：遠遠離開那扇門；喝自己池中的水，飲自己井裡的活水
import { Actor, Beast, R, bg, glint, later, petals, play, tween } from './kit.js';
import { CENTRE, at, fit, folk, lampOn, land, necklace, road, role, sparks, thing, words } from './proverbstage.js';
import { gush, poses, shades, skyTo, tears, tune } from './psalmthings.js';
import { near } from './stagecraft.js';
import { tremble, walkTo } from './troupe.js';
import { arrive, close, tell } from './narrate.js';
import { heaven } from './actors.js';
import { home, roofHouse } from './town.js';
import { cheer } from './kingdom.js';

async function stayFarFromThatDoor() {
  // 夜裡的街上有一扇開著的門，影子站在門口。蜂蜜滴下來，變成刀刃的光；地上的路從門裡往下暗下去
  land('night', 'oldcity', 'night', { hill: 0.5, grass: 60, flowers: 0, trees: ['rock:1', 'rock:2'], stars: 0.8 }); roofHouse(at(2.2, 3.6), { scale: 1 }); lampOn([0.6, 1.4], -1.3); const figure = shades([['lady', at(2, 3.4), -1.7, 'plum']])[0], father = role('父親', [-2.4, -3.8], { pose: 'side' }), son = role('兒子', [-1.2, -1.8], { pose: 'side' }), down = road([[at(2, 3.4), -1.3], [at(3.2, 5.4), -0.4], [at(3.4, 7), 0.7], [at(8, 14), 1.3]], { wide: 0.9, shown: 0, colour: '#241c30' }); await arrive(CENTRE, '走到夜裡的街上');
  await tell(1, 4, { '留心我智慧': () => { father.named(); words(father, son); }, '保存知識': 'chime', '滴下蜂蜜': () => { for (let i = 0; i < 18; i++) later(i * 0.12, () => sparks().emit({ x: figure.p.x + (R() - 0.5) * 0.4, y: 2.2, z: -1.2, vy: -0.4, g: 2, life: 1.2, size: 0.1, color: '#ffc040', bright: 1.3 })); play('harp'); }, '苦似茵蔯': () => { play('low'); skyTo('deepnight', 3); }, '兩刃的刀': () => { const blade = thing('swordblade', [2, 3.4], -1, { y: 2.2, scale: 0.6, hidden: true, glow: 0.5 }); blade.show(0.5, 'clang'); later(2.2, () => blade.hide(0.8)); } }, { hold: 0.8 });
  await tell(5, 8, { '腳下入死地': () => { bg(down.unroll(1, 3)); play('rumble'); }, '生命平坦的道': 'wind', '不可離棄我': () => { words(father, son); son.face('side', true); }, '離她遠': () => { [son, father].forEach(person => bg(walkTo(person, person.p.x - 9, person.p.z, true))); play('step'); }, '她的房門': () => { play('thud'); figure.leave(1.2); } }, { hold: 1, endHold: 2 }); await close();
}

async function laterRegret() {
  // 很多年以後：空空的屋子，他老了，一個人坐著。勞碌得來的東西，一樣一樣被搬到別人家
  home({ hemiI: 0.6, keyI: 0.5 }, { centre: CENTRE, table: false, family: false, mood: 'grief', door: 22, day: false, lamps: [CENTRE - 6] }); const old = folk(['elder', [-0.4, -0.6], -0.6, 'dim'])[0], goods = [thing('goldheap:3', [1.4, 2], -1, { scale: 0.6 }), thing('sack:1', [2.4, 3.4], -1, { scale: 0.7 }), thing('clayjar', [3.4, 4.8], -1, { scale: 0.7 })], takers = shades([['merchant', at(5, 7), -1, 'plum'], ['man', at(6, 8.4), -0.8, 'dim']]); old.face('sit'); poses(takers, 'side', true); await arrive(CENTRE, '走進空下來的屋子');
  await tell(9, 11, { '尊榮給別人': () => { play('creak'); goods[0].to(at(8, 14), undefined, 2.4); }, '力量': () => { goods[1].to(at(9, 15), undefined, 2.4); play('step'); }, '外人的家': () => { goods[2].to(at(9, 15), undefined, 2.4); takers.forEach(person => bg(walkTo(person, person.p.x + 8, person.p.z))); }, '你就悲歎': () => { old.face('glum'); tears(old, 5, 7); play('low'); } }, { hold: 1 });
  await tell(12, 14, { '恨惡訓誨': () => { play('say5'); old.face('bow'); }, '我師傅的話': () => { const memory = role('父親', [2, 3], { pose: 'side', left: true, hidden: true }); memory.appear(1.4); play('harp'); later(3.4, () => memory.leave(1.6)); }, '在聖會裡': 'horn' }, { hold: 1.2, endHold: 2.4 }); await close();
}

async function yourOwnFountain() {
  // 自己家院子裡的井，水一直冒上來；他和妻子一起打水。母鹿帶著小鹿走過來，也喝了一口
  land('morning', 'goodland', 'rest', { grass: 700, flowers: 1, trees: ['olive', 'fig', 'olive', 'apple'] }); roofHouse(at(-3.4, -6), { scale: 0.8 }); const mouth = thing('well', [0.4, 0.6], -1.4, { scale: fit(0.8, 0.96) }), water = gush(at(0.4, 0.6), -1.2, { y: 1.6, strength: 0.7 }), husband = folk(['youth', [-1.1, -1.5], -0.5, 'azure'])[0], wife = folk(['mother', [1.9, 2.6], -0.5, 'rose'])[0], doe = new Beast('doe', at(9, 14), -1, { s: 0.9, flip: true }), fawn = new Beast('fawn', at(10.4, 15.6), -0.8, { s: 0.8, flip: true }); [doe, fawn].forEach(beast => { beast.t = 999; }); void mouth; husband.face('side'); wife.face('side', true); await arrive(CENTRE, '走進自己家的院子');
  await tell(15, 17, { '自己池中的水': () => { bg(water.open(1, 1.6)); play('splash'); }, '井裡的活水': () => { cheer([husband], CENTRE); play('rain'); }, '漲溢在外': () => { glint(at(0.4, 0.6), 1.8, -0.6, '#cfe8ff', 24); }, '歸你一人': () => { husband.face('side'); wife.face('side', true); play('heart'); } }, { hold: 0.9 });
  await tell(18, 19, { '泉源蒙福': () => { const light = heaven(at(0.4, 0.6), { z: -1.4, rest: 0.001, width: 1 }); bg(light.to(0.5, 2)); play('light'); }, '幼年所娶的妻': () => { bg(walkTo(husband, at(1, 1.6), -0.5).then(() => husband.face('side'))); play('step'); }, '可愛的麀鹿': () => { [[doe, 3, 5], [fawn, 3.9, 6.4]].forEach(([beast, near, far]) => { beast.a.anim = true; const from = beast.p.x; bg(tween(3, t => { beast.p.x = from + (at(near, far) - from) * t; }).then(() => { beast.a.anim = false; })); }); play('step'); }, '時時知足': 'harp', '常常戀慕': () => { poses([husband, wife], 'up'); petals(26, CENTRE, 16); tune([0, 2, 4, 5, 7]); } }, { hold: 1.8, endHold: 3 }); await close();
}

async function beforeTheEyesOfTheLord() {
  // 從天上看下來，每個人走過的路都亮著。有一條路彎彎曲曲，最後自己打了結，把走路的影子纏住
  land('night', 'highland', 'still', { hill: 0.7, grass: 360, trees: ['oak', 'oak'], stars: 1.4 }); const straight = road([[at(-8, -14), 0.6], [at(-1, -1.4), 0], [at(1.6, 3), -2.4], [at(1, 2), -6]], { wide: fit(0.7, 0.9), shown: 0 }), man = role('義人', [-1, -1.4], { z: 0, pose: 'up' }), knot = shades([['man', at(2.6, 4.6), -0.4, 'dim']])[0], light = heaven(CENTRE, { z: -4, rest: 0.001, width: 2 }); await arrive(CENTRE, '走到星星底下', { up: [4.4, 3.6] });
  await tell(20, 21, { '為何戀慕': 'low', '耶和華眼前': () => { bg(light.to(0.4, 2.4)); play('light'); skyTo('night', 2, { stars: 2 }); }, '修平人一切的路': () => { bg(straight.unroll(1, 3)); bg(straight.lit(0.8, 3)); play('rise'); man.face('side'); } }, { hold: 1.2 });
  await tell(22, 23, { '罪孽捉住': () => { knot.face('side'); play('creak'); }, '如繩索纏繞': () => { [[0.2, 1.1], [-0.2, 1.5], [0.1, 1.9]].forEach(([dx, y], index) => later(index * 0.4, () => { const loop = new Actor('noose', knot.p.x + dx, -0.2 + index * 0.02, { y, scale: 0.7, sink: 0, shadow: false }); void loop; play('creak'); })); tremble([knot], 0.1); }, '就必死亡': () => { knot.face('bow'); play('low'); }, '走差了路': () => { bg(light.to(0.2, 2)); later(1, () => { necklace(5); tune([0, 2, 4]); }); } }, { hold: 1.4, endHold: 5 }); await close(1.8);
}

export const SCENES = [stayFarFromThatDoor, laterRegret, yourOwnFountain, beforeTheEyesOfTheLord];
