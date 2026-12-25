// 約伯記第三十九到四十一章的活物：野山羊、野牛、鴕鳥、少壯獅子、河馬、鱷魚，還有鱷魚的一整面鱗甲
import { BEAST, C, E, P, PLUG, X, paint, rng } from './art.js';

const flat = { noInk: 1 }, HIDE = { goat: ['#4c3424', '#74543a', '#a07c58', '#ccac84'], aurochs: ['#1c1418', '#34262a', '#50403e', '#7c6a62'], lion: ['#7c5020', '#b07c34', '#d8a850', '#f4d48c'], hippo: ['#3c3440', '#5c5060', '#82727c', '#ac9c9c'], belly: ['#6c5458', '#94787a', '#bc9c98', '#dcc4b8'], croc: ['#142c24', '#24483a', '#3c6c50', '#6c9c70'], plate: ['#0c1c1c', '#183430', '#2c5448', '#548868'], horn: ['#3c2c1c', '#6c5434', '#a08454', '#d4bc88'], plume: ['#14141c', '#28283a', '#44445c', '#6c6c88'], white: ['#9c9c94', '#c8c8bc', '#ecece0', '#ffffff'], leg: ['#8c6450', '#b88870', '#dcb098', '#f4d4bc'], dark: ['#140e10', '#241a1c', '#382a2c', '#544244'] };
const dot = (x, y, colour = '#17121c') => X([[x, y]], colour), walk = (ph, order) => ph + (order % 2 ? Math.PI : 0) + (order > 1 ? 0.8 : 0);
const legs = (xs, y0, y1, thick, ramp, ph, swing = 2.2) => xs.map((x, i) => { const at = walk(ph, i), fx = x + Math.sin(at) * swing, fy = y1 - Math.max(0, Math.cos(at)) * 1.3; return C(x, y0, fx, fy, thick, thick * 0.76, ramp, { bias: i % 2 ? -0.22 : 0 }); });
Object.assign(BEAST, {
  wildgoat: ph => paint(40, 40, [...legs([12, 14.6, 25, 27.6], 24, 37, 1.5, HIDE.goat, ph), E(18, 21, 10.6, 5.8, HIDE.goat), E(17, 24.4, 7, 2.4, HIDE.white), C(27, 19, 31, 13, 3, 2.4, HIDE.goat), E(33, 12, 4, 3, HIDE.goat, { rot: 0.3 }), C(31.4, 14.6, 31, 19, 1, 0.6, HIDE.goat), C(32, 9.6, 26, 3, 1.5, 1.2, HIDE.horn), C(26, 3, 18, 3.6, 1.2, 0.9, HIDE.horn), C(18, 3.6, 13, 8, 0.9, 0.5, HIDE.horn), ...[[29, 6], [24, 3], [20, 3.4]].map(([x, y]) => E(x, y, 0.8, 1.3, HIDE.horn, flat)), dot(34, 11), C(8, 18, 6, 16, 1.2, 0.8, HIDE.goat)]),
  fawn: ph => paint(24, 24, [...legs([7, 8.6, 14.4, 16], 13, 22, 0.9, HIDE.goat, ph, 1.6), E(11, 12, 6, 3.4, HIDE.goat), C(16, 11, 18, 7, 1.6, 1.3, HIDE.goat), E(19.4, 6, 2.4, 1.8, HIDE.goat, { rot: 0.3 }), C(17.6, 4.8, 16.2, 2.4, 0.8, 0.5, HIDE.goat), ...[[8, 11], [11, 10], [13, 12], [10, 13]].map(([x, y]) => X([[x, y]], '#f0dcb8')), dot(20, 6)]),
});
Object.assign(PLUG, {
});
