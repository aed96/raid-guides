/* ═══ The Fractured Archive: simulations ═════════════════════════════════
   The format is explained at the top of sim.js. The text of every step
   comes from raids/tfa.js: change it there, not here. */

/* The Mage has a blowpipe in place of the Asc. crossbows: always in 2s, on the Dagon'hai route in 3s.
   Same hits, same ticks. TFA_GUNS (3s) = [route, what to do with the Mage's plan] */
const TFA_CROSSBOWS = plan => plan;
const TFA_BLOWPIPE = plan => ({ ...plan, hit: plan.hit.map(([t, item, ...at]) => [t, item === 'Asc. crossbows' ? 'BP' : item, ...at]),
  ...(plan.picked && { picked: TFA_BLOWPIPE(plan.picked) }) });
const TFA_GUNS = [['xarth', TFA_CROSSBOWS], ['dagonhai', TFA_BLOWPIPE]];

/* ── Moia, 2s and 3s Efficient ───────────────────────────────────────────────────
   The undead walk a fixed round of nine spots, one spot every 15 ticks.
   Moia, the undead, the coughs and the enrage are from logged rooms, the
   players follow the guide's steps. */
(() => {
  const SPOTS = { 1: '27,31', 2: '31,31', 3: '27,35', 4: '31,33', 5: '35,35', 6: '35,31', 7: '35,27', 8: '31,29', 9: '27,27' };
  const LEG = {   // the four steps from each spot to the next
    1: '28,31 29,31 30,31 31,31', 2: '30,32 29,33 28,34 27,35', 3: '28,34 29,33 30,33 31,33',
    4: '32,34 33,35 34,35 35,35', 5: '35,34 35,33 35,32 35,31', 6: '35,30 35,29 35,28 35,27',
    7: '34,28 33,29 32,29 31,29', 8: '30,28 29,27 28,27 27,27', 9: '27,28 27,29 27,30 27,31',
  };
  const TURNS = [13, 28, 43, 58, 73, 88], ENRAGE = 104;
  const CLOSER = {   // at the enrage they step towards the middle
    3: '28,34 29,33', 4: '31,34', 5: '34,34 33,33', 7: '34,28 33,29', 8: '31,28', 9: '28,28 29,29',
  };
  /* An undead that rises on `from` at `spot` and dies on `to` */
  const undead = (from, spot, to) => {
    const path = [`${from}:${SPOTS[spot]}`], alive = t => t > from && (!to || t < to);
    for (const turn of TURNS) if (alive(turn)) {
      LEG[spot].split(' ').forEach((at, i) => path.push(`${turn + i}:${at}`));
      spot = spot % 9 + 1;
    }
    if (alive(ENRAGE + 4) || from === ENRAGE) (CLOSER[spot] || '').split(' ').filter(Boolean).forEach((at, i) => path.push(`${ENRAGE + 4 + i}:${at}`));
    if (to) path.push(`${to}:x`);
    return { name: 'undead', numbered: true, path: path.join(' ') };
  };

  /* Frz and DPS do the same until the enrage. The guide names no tile after F:
     32,29, Moia's south-east side, is where the logged players end up. Nobody goes
     there before #6, #7 and #8 are dead: stay out of melee range of the undead */
  const pair = clear => ({
    go: [[0, '34,31'], [1, '30,31'], [5, 'A'], [29, 'B'], [45, 'C'], [58, 'D'], [75, 'E|cough'], [90, 'F|cough 2'], [120, '32,29']],
    hit: [
      [4, 'ZCB Spec', 'moia'], [9, 'Asc. crossbows', 'u9'], [11, 'Tbow', 'moia'], [17, 'Obligator', 'u9'], [every(22, 57, 5), 'Tbow', 'moia'],
      [62, 'Obligator', 'u2'], [every(67, 102, 5), 'Tbow', 'moia'],
      [[107, 109], 'Asc. crossbows', 'u5'], [every(111, 117, 2), 'Asc. crossbows', clear],
      [119, 'ZCB Spec', 'moia'], [[124, 129], 'Obligator', 'moia'],
    ],
  });

  const ROOM = {
    mode: 'efficient',
    area: [22.7, 22.7, 39.3, 39.3],
    floor: [[27, 27, 35, 35]],
    tiles: { A: '28,31', B: '28,35', C: '32,35', D: '34,31', E: '35,30', F: '32,27', cough: '35,28', 'cough 2': '30,27', 'NE corner': '35,35' },
    spots: SPOTS,
    pick: { label: 'Who coughs?', from: 76, to: 102, at: [78, 86, 94, 102], word: 'Cough' },
    events: [
      [6, 8, 'The undead rise'], ...TURNS.map(t => [t, t + 3, 'The undead rotate']), [53, 55, 'Undead #4 respawns'],
      [29, 31, 'Moia goes north'], [54, 57, 'Moia goes east'], [94, 97, 'Moia goes south'],
      [ENRAGE, ENRAGE + 9, 'Enrage: Moia is gone for 10 ticks'], [ENRAGE + 10, ENRAGE + 13, 'Moia is back, in the middle'],
    ],
  };
  const moia = { name: 'Moia', size: 3, path: `3:23,30 29:30,37 54:37,30 94:30,23 ${ENRAGE}:x ${ENRAGE + 10}:30,30` };

  for (const [route, gun] of TFA_GUNS) registerSim('moia', {
    ...ROOM, sizes: '3s', route, end: 129,
    npcs: {
      moia,
      u2: undead(6, 2, 64), u3: undead(6, 3), u4: undead(6, 4), u5: undead(6, 5, 111),
      u6: undead(6, 6), u7: undead(6, 7), u8: undead(6, 8), u9: undead(6, 9, 19),
      u9b: undead(23, 1, 119), u1: undead(53, 4, 71), u1b: undead(83, 6, 119), u2b: undead(ENRAGE, 8, 118),
    },
    roles: {
      horn: {
        go: [[0, '34,31'], [1, '30,31'], [5, 'A'], [29, 'B'], [45, 'C'], [58, 'D'], [75, 'E|cough'], [90, 'F|cough 2'], [119, '32,29']],
        hit: [
          [4, 'Ralos', 'moia'], [[10, 12], 'Asc. crossbows', 'u2'], [14, 'Asc. crossbows', 'moia'], [every(16, 56, 5), 'Tbow', 'moia'],
          [every(61, 69, 2), 'Asc. crossbows', 'u1'], [every(71, 101, 5), 'Tbow', 'moia'],
          [[106, 108], 'Asc. crossbows', 'u5'], [every(110, 116, 2), 'Asc. crossbows', 'u2b'],
          [[119, 123], 'Kisten', 'moia'], [127, 'Obligator', 'moia'],
        ],
      },
      frz: gun(pair('u1b')),
      dps: pair('u9b'),
    },
    steps: [
      [0, 'Entry', 'A'], [28, 'Rotation', 'B'], [43, 'Rotation', 'C'], [53, 'Rotation', 'D'], [73, 'Rotation', 'E'],
      [78, 'Cough', 'Cure', 'picked'], [88, 'Rotation', 'F'], [ENRAGE, 'Enrage', '<34%'], [110, 'Enrage', 'Clear'], [119, 'Enrage', 'Skip'],
    ],
  });

  /* 2s: DPS kills #3, the Mage hits the one on #1 with Moia behind it. Whoever is not coughing
     finishes that one on #5. Which undead die and come back, and when, is from logged duos */
  const TOGETHER = [[45, 'C'], [64, 'NE corner'], [75, 'E|cough'], [90, 'F|cough 2'], [119, '32,29']];
  const DPS = [[4, 'ZCB Spec', 'moia'], [[9, 11, 13], 'Asc. crossbows', 'u3'], [119, 'ZCB Spec', 'moia'], [[124, 129], 'Obligator', 'moia']];
  const MAGE = [
    [4, 'Ralos', 'moia'], [10, 'Asc. crossbows', 'moia'], [12, 'Tbow', 'moia'], [[17, 22], 'Obligator', 'u9', 'moia'], [every(27, 52, 5), 'Tbow', 'moia'],
    [[57, 59, 61], 'Asc. crossbows', 'u1'], [[63, 68, 78], 'Tbow', 'moia'], [73, 'ZCB Spec', 'moia'], [87, 'Death Charge'], [[119, 124, 129], 'Obligator', 'moia'], [122, 'Horn'],
  ];
  const enrage = own => [[[105, 107], 'Asc. crossbows', 'u5'], [[109, 111, 113], 'Asc. crossbows', own], [[115, 117], 'Asc. crossbows', 'u1b']];
  registerSim('moia', {
    ...ROOM, sizes: '2s', end: 129,
    npcs: {
      moia,
      u2: undead(6, 2, 115), u3: undead(6, 3, 15), u4: undead(6, 4), u5: undead(6, 5, 109),
      u6: undead(6, 6), u7: undead(6, 7), u8: undead(6, 8), u9: undead(6, 9, 86),
      u3b: undead(23, 4), u1: undead(53, 4, 63), u1b: undead(83, 6, 119), u9b: undead(ENRAGE, 6, 115),
    },
    roles: {
      dps: {
        go: [[0, '34,31'], [1, '30,35'], [29, 'B'], ...TOGETHER],
        hit: [...DPS, [every(15, 80, 5), 'Tbow', 'moia'], [85, 'Asc. crossbows', 'u9'], [[87, 92, 97], 'Tbow', 'moia'], ...enrage('u9b')],
        picked: { hit: [...DPS, [every(15, 100, 5), 'Tbow', 'moia'], ...enrage('u9b')] },
      },
      frz: TFA_BLOWPIPE({
        go: [[0, '34,31'], [1, '30,31'], [5, 'A'], [28, 'B'], ...TOGETHER],
        hit: [...MAGE, [83, 'Asc. crossbows', 'u9'], [[85, 90, 95, 100], 'Tbow', 'moia'], ...enrage('u2')],
        picked: { hit: [...MAGE, [[83, 88, 93, 98], 'Tbow', 'moia'], ...enrage('u2')] },
      }),
    },
    steps: [
      [0, 'Entry', 'Start'], [28, 'Rotation', 'B'], [43, 'Rotation', 'C'], [62, 'Rotation', '—', null, 'NE corner'], [71, 'Rotation', '50%', 'frz'], [73, 'Rotation', 'E', 'dps'], [74, 'Rotation', 'E', 'frz'],
      [76, 'Cough', 'You', 'picked'], [78, 'Cough', 'Cure', ['dps', 'frz@dagonhai', 'picked']], [82, 'Rotation', '#5', 'unpicked'], [85, 'Rotation', 'Charge', 'frz'], [88, 'Rotation', 'F'],
      [ENRAGE, 'Enrage', '<34%'], [108, 'Enrage', 'Clear'], [119, 'Enrage', 'Skip'],
    ],
  });
})();

/* ── Xarth, 2s and 3s Efficient ──────────────────────────────────────────────────
   Binds, explosions, corpses and fires are from logged rooms, the players
   follow the guide's steps. Two pairs of corpses: the 1st is killed, the 2nd
   ignored. In 2s two pairs are killed and he dies on the 3rd. The guide names no
   tiles here, so where to stand is from the logs. */
(() => {
  const pillar = (n, at, gone) => ({ name: `Pillar ${n}`, label: n, size: 2, look: 'pillar', path: `0:${at} ${gone}:x` });
  const corpse = (n, path) => ({ name: 'corpse', label: n, path });
  const FIRES = {
    94: '27,35 29,27 29,34 32,26 33,36 34,27 36,31', 121: '26,31 36,27 37,34', 143: '33,26 28,34 29,26',
  };
  const firesOf = all => Object.fromEntries(Object.entries(all).flatMap(([t, list]) =>
    list.split(' ').map((at, i) => [`fire${t}-${i}`, { name: 'fire', label: '', look: 'fire', path: `${t}:${at}` }])));
  const fires = firesOf(FIRES);

  /* Obligator-flinch: next to him on the tick of the hit, a tile back on the others */
  const flinch = (ticks, near, back) => ticks.flatMap(t => [[t, near], [t + 1, back]]);
  /* Horn and DPS take the 1st explosion in the open */
  const OPEN = [[29, '31,25'], [33, '33,25'], [34, '35,26'], [36, '36,27'], [38, '37,29'], [40, '38,31'], [60, '38,32'], [61, '38,33']];
  const NORTH = [[64, '37,34'], [66, '36,35'], [69, '35,38'], [71, '32,38'], [91, '33,38']];   // around the 3rd pillar
  const TO_MELEE = [[95, '32,37'], [96, '32,35']];
  const HITS = [100, 105, 110, 115], BOW = [every(37, 57, 5), every(64, 89, 5), 95].flat();

  const ROOM = { mode: 'efficient', area: [22.7, 22.7, 39.3, 39.3], floor: [[23, 23, 39, 39]], tiles: {} };
  const BINDS = [26, 57, 88].flatMap((t, i) => [[t, t + 2, 'He binds everyone'], [t + 3, t + 5, 'Fireballs'], [t + 6, t + 8, `Explosion: pillar ${i + 1} is gone`]]);

  registerSim('xarth', {
    ...ROOM, sizes: '3s', end: 144,
    npcs: {
      ...fires,
      p1: pillar(1, '33,26', 32), p2: pillar(2, '36,32', 63), p3: pillar(3, '33,36', 94),
      xarth: { name: 'Xarth', size: 3, path: '0:30,30' },
      c1: corpse(1, '112:23,38 113:24,37 114:25,36 115:26,35 116:27,34 117:28,33 118:29,32 131:x'),
      c2: corpse(2, '114:34,39 115:34,38 116:34,37 117:34,36 118:34,35 119:33,34 120:32,33 127:x'),
      c3: corpse(1, '133:39,28 134:38,28'),
      c4: corpse(2, '135:30,39 136:30,38'),
    },
    roles: {
      horn: {   // tanks at the 1st pillar
        go: [[0, '24,31'], [4, '26,29'], [8, '28,27'], [10, '32,25'], ...OPEN, ...NORTH, ...TO_MELEE, [97, '31,34'],
          ...flinch(HITS, '31,33', '31,34'), [118, '29,33'], [119, '28,32'], ...flinch([135, 139, 144], '29,32', '28,32')],
        hit: [
          [1, 'Ralos', 'xarth'], [7, 'ZCB Spec', 'xarth'], [9, 'Thrall'], [[every(12, 32, 5), BOW].flat(), 'Tbow', 'xarth'], [62, 'Death Charge'],
          [HITS, 'Obligator', 'xarth'], [[120, 125, 130], 'Obligator', 'c1', 'xarth'],
          [135, 'Kisten', 'xarth'], [[139, 144], 'Obligator', 'xarth'],
        ],
      },
      frz: {   // tanks at the 2nd pillar, freezes
        go: [[0, '20,31'], [1, '24,31'], [6, '26,28'], [9, '29,26'], [12, '32,24'], [29, '33,24'], [30, '33,25'],
          [34, '34,28'], [38, '35,30'], [60, '37,31'], [61, '38,32'], ...NORTH, ...TO_MELEE, [97, '32,34'],
          ...flinch(HITS, '32,33', '32,34'), ...flinch([131, 137, 141], '32,33', '32,34')],
        hit: [
          [5, 'ZCB Spec', 'xarth'], [8, 'Thrall'], [[every(10, 25, 5), 32, BOW].flat(), 'Tbow', 'xarth'], [62, 'Death Charge'],
          [HITS, 'Obligator', 'xarth'], [118, 'Undead Grasp', 'c1'], [120, 'Undead Grasp', 'c2'], [[121, 126], 'Obligator', 'c2', 'xarth'],
          [131, 'Obligator', 'xarth'], [134, 'Undead Grasp', 'c3'], [136, 'Undead Grasp', 'c4'], [137, 'Kisten', 'xarth'], [141, 'Obligator', 'xarth'],
        ],
      },
      dps: {   // tanks at the 3rd pillar
        go: [[0, '20,31'], [1, '24,31'], [7, '26,28'], [11, '29,26'], [14, '32,24'], ...OPEN,
          [64, '37,34'], [65, '35,34'], [67, '33,34'], [74, '32,35'], [80, '32,36'], [91, '32,38'], [92, '33,38'], ...TO_MELEE, [97, '34,33'], [98, '34,30'],
          ...flinch(HITS, '33,30', '34,30'), [117, '34,32'], [119, '34,33'], [120, '33,34'], [127, '34,32'], ...flinch([130, 135, 139, 144], '33,32', '34,32')],
        hit: [
          [5, 'ZCB Spec', 'xarth'], [8, 'Thrall'], [[every(10, 35, 5), every(40, 55, 5), every(63, 88, 5), 94].flat(), 'Tbow', 'xarth'], [62, 'Death Charge'],
          [HITS, 'Obligator', 'xarth'], [[120, 125], 'Obligator', 'c2', 'xarth'],
          [130, 'Obligator', 'xarth'], [135, 'Kisten', 'xarth'], [[139, 144], 'Obligator', 'xarth'],
        ],
      },
    },
    steps: [
      [0, 'Entry', 'Start'], [10, 'Pillars', 'Tank', 'horn'], [10, 'Pillars', 'Boss', ['frz', 'dps']], [26, 'Pillars', 'Bind 1', ['horn', 'dps']], [26, 'Pillars', 'Binds', 'frz', 'Bind 1'],
      [33, 'Pillars', 'Tank', 'frz'], [33, 'Pillars', 'Boss', ['horn', 'dps']], [57, 'Pillars', 'Bind 2–3', ['horn', 'dps'], 'Bind 2'], [57, 'Pillars', 'Binds', 'frz', 'Bind 2'], [62, 'Pillars', 'Pillar 2'], [67, 'Pillars', 'Tank', 'dps'], [67, 'Pillars', 'Boss', ['horn', 'frz']],
      [77, 'Pillars', 'Repot'], [88, 'Pillars', 'Bind 2–3', ['horn', 'dps'], 'Bind 3'], [88, 'Pillars', 'Binds', 'frz', 'Bind 3'],
      [94, 'Melee', 'Start', null, 'Melee'], [116, 'Melee', 'Corpses', ['horn', 'dps']], [116, 'Melee', 'Freeze', 'frz'], [121, 'Melee', 'Corpses', 'frz'],
      [132, 'Skip', '<500', ['horn', 'dps']], [132, 'Skip', 'Freeze', 'frz', 'Freeze 2'], [137, 'Skip', '<500', 'frz'],
    ],
    events: [
      [10, 25, '{horn} tanks'], [36, 56, '{frz} tanks'], [67, 87, '{dps} tanks'],
      ...BINDS, [112, 115, 'Two corpses walk in'], [133, 136, 'Two more corpses'],
    ],
  });

  /* 2s: corpses and fires of one logged duo. Both hide behind every pillar, the tank stands closer */
  const SWAPS = [[10, 16, 'dps'], [17, 25, 'frz'], [38, 46, 'dps'], [47, 56, 'frz'], [68, 77, 'dps'], [78, 87, 'frz']];
  const MELEE2 = [101, 106, 111];
  registerSim('xarth', {
    ...ROOM, sizes: '2s', end: 172,
    npcs: {
      ...firesOf({ 94: FIRES[94], 121: '27,36 29,35 31,26', 143: '29,26 30,26 33,28', 163: '30,27 32,27 33,27' }),
      p1: pillar(1, '33,26', 32), p2: pillar(2, '36,32', 63), p3: pillar(3, '33,36', 94),
      xarth: { name: 'Xarth', size: 3, path: '0:30,30 170:x' },
      c1: corpse(1, '112:23,38 113:24,37 114:25,36 115:26,35 116:27,34 117:28,33 118:29,32 132:x'),
      c2: corpse(2, '114:34,39 115:34,38 116:34,37 117:34,36 118:34,35 119:33,34 120:32,33 132:x'),
      c3: corpse(1, '133:39,28 134:38,28 135:37,28 136:36,28 137:35,28 138:34,29 139:33,30 153:x'),
      c4: corpse(2, '135:30,39 136:30,38 137:30,37 138:30,36 139:30,35 140:30,34 141:30,33 158:x'),
      c5: corpse(1, '154:31,23 155:31,24 156:31,25 157:31,26 158:31,27 159:31,28 160:31,29'),
      c6: corpse(2, '156:39,33 157:38,33 158:37,33 159:36,33 160:35,33 161:34,33'),
    },
    roles: {
      frz: {   // freezes
        go: [[0, '24,31'], [6, '26,29'], [8, '28,27'], [10, '32,24'], [17, '32,25'], [29, '34,25'],
          [33, '35,27'], [36, '36,29'], [38, '38,31'], [47, '37,31'], [60, '38,32'], [61, '38,33'],
          [64, '37,34'], [66, '35,34'], [67, '33,34'], [68, '32,37'], [78, '32,35'], [87, '32,37'], [91, '33,38'], ...TO_MELEE, [97, '32,34'],
          ...flinch([...HITS, 136], '32,33', '32,34'), [142, '32,33'], [143, '34,32'], [144, '34,30'], ...flinch([157, 163, 168], '33,30', '34,30')],
        hit: [
          [1, 'Ralos', 'xarth'], [7, 'ZCB Spec', 'xarth'], [9, 'Thrall'], [[every(12, 87, 5), 95].flat(), 'Tbow', 'xarth'],
          [HITS, 'Obligator', 'xarth'], [116, 'Death Charge'], [118, 'Undead Grasp', 'c1'], [120, 'Undead Grasp', 'c2'], [[121, 126, 131], 'Obligator', 'c2', 'xarth'], [134, 'Horn'],
          [136, 'Obligator', 'xarth'], [139, 'Undead Grasp', 'c3'], [141, 'Undead Grasp', 'c4'], [142, 'Obligator', 'xarth'], [[147, 152], 'Obligator', 'c3', 'xarth'], [157, 'Obligator', 'xarth'],
          [160, 'Undead Grasp', 'c5'], [162, 'Undead Grasp', 'c6'], [[163, 168], 'Obligator', 'xarth'],
        ],
      },
      dps: {
        go: [[0, '20,31'], [1, '24,31'], [4, '26,28'], [8, '29,26'], [11, '32,25'], [17, '32,24'], [29, '34,25'],
          [33, '35,27'], [36, '36,29'], [38, '37,31'], [47, '38,31'], [60, '38,32'], [61, '38,33'],
          [64, '37,34'], [65, '35,34'], [67, '33,34'], [68, '32,35'], [78, '32,37'], [91, '33,38'], ...TO_MELEE, [97, '31,34'],
          ...flinch(MELEE2, '31,33', '31,34'), [116, '29,32'], [117, '28,32'], ...flinch([136, 141], '29,32', '28,32'), [146, '30,34'], [157, '28,32'], ...flinch([161, 165], '29,32', '28,32')],
        hit: [
          [3, 'ZCB Spec', 'xarth'], [6, 'Thrall'], [[every(8, 88, 5), 95].flat(), 'Tbow', 'xarth'], [62, 'Death Charge'],
          [[...MELEE2, 116], 'Obligator', 'xarth'], [[121, 126, 131], 'Obligator', 'c1', 'xarth'], [[136, 141, 165], 'Obligator', 'xarth'], [[146, 151, 156], 'Obligator', 'c4', 'xarth'], [161, 'Kisten', 'xarth'],
        ],
      },
    },
    steps: [
      [0, 'Entry', 'Start'], [10, 'Pillars', 'Tank', 'dps'], [10, 'Pillars', 'Boss', 'frz'], [17, 'Pillars', 'Tank', 'frz'], [17, 'Pillars', 'Boss', 'dps'], [26, 'Pillars', 'Binds', null, 'Bind 1'],
      [33, 'Pillars', 'Boss'], [38, 'Pillars', 'Tank', 'dps'], [47, 'Pillars', 'Tank', 'frz'], [47, 'Pillars', 'Boss', 'dps'], [57, 'Pillars', 'Binds', null, 'Bind 2'], [62, 'Pillars', 'Pillar 2', 'dps'], [64, 'Pillars', 'Boss', 'frz'],
      [68, 'Pillars', 'Tank', 'dps'], [78, 'Pillars', 'Tank', 'frz'], [78, 'Pillars', 'Boss', 'dps'], [88, 'Pillars', 'Binds', null, 'Bind 3'], [94, 'Melee', 'Start', null, 'Melee'], [111, 'Melee', '1st pair', 'frz'], [117, 'Melee', 'Freeze', 'frz'], [117, 'Melee', 'Corpses', 'dps'], [154, 'Melee', 'Skip'],
    ],
    events: [
      ...SWAPS.map(([from, to, r]) => [from, to, `{${r}} tanks`]), ...BINDS,
      [112, 115, '1st pair of corpses'], [133, 136, '2nd pair of corpses'], [154, 157, '3rd pair of corpses'], [170, 172, 'He is dead'],
    ],
  });
})();

/* ── Bork & Smorks, 2s and 3s Efficient ──────────────────────────────────────────
   Bork's route, the fires, the bombs and the stomps are from logged rooms on
   the fire and bomb tiles, the players follow the guide's steps. Horn has Bork
   first; after the 1st stomps he goes to Frz or DPS: pick who. In 2s the Mage has
   him first and DPS second. */
(() => {
  const fires = (from, to, all) => Object.fromEntries(all.split(' ').map((at, i) =>
    [`fire${from}-${i}`, { name: 'fire', label: '', look: 'fire', path: `${from}:${at} ${to}:x` }]));
  const bomb = (at, from, to) => ({ name: 'bomb', label: '', look: 'bomb', path: `${from}:${at} ${to}:x` });

  /* The two stuns: 4 hits, then out of the way on every stomp and a hit in between */
  const STOMPS = [63, 66, 69, 72], STOMPS2 = [134, 137, 140, 143];
  const flinch = (stomps, near, out) => stomps.flatMap(t => [[t, out], [t + 1, near]]);
  const DOWN = [[every(47, 67, 5), 'Obligator', 'bork']];
  const DOWN2 = [[[118, 123, 128, 133, 138, 144, 149], 'Obligator', 'bork']];
  const OUT2 = [[114, '29,34'], [119, '29,33'], ...flinch(STOMPS2, '29,33', '29,31')];

  /* Between the stuns: one drags Bork, the others hit the Smorks from fire 2 */
  const tank = {
    go: [[79, '33,30'], [84, '34,31'], [97, '33,33'], [98, '32,33'], [102, '31,34']],
    hit: [[[83, 88, 93, 100, 105, 110], 'Obligator', 'bork']],
  };
  const others = {
    go: [[79, 'fire 2'], [97, '33,33'], [98, '31,33'], [99, 'bomb 2'], [103, '32,33'], [104, 'bomb 2'], [108, '31,34'], [109, 'bomb 2'], [113, '31,34']],
    hit: [[[83, 88, 93, 98], 'Obligator', 'smorks'], [[103, 108, 113], 'Obligator', 'bork']],
  };

  /* Frz and DPS do the same after their specs */
  const TO_BOMB_1 = [[19, '29,30'], [20, 'fire 1'], [22, '29,28'], [23, '31,29'], [25, 'bomb 1'], [28, '32,29'], [40, 'bomb 1'], [43, '33,28'], [48, '33,29']];
  const SMORKS = [[19, 24, 29, 34, 39], 'Obligator', 'smorks'];
  const either = plan => ({
    go: [...plan.go, ...others.go, ...OUT2], hit: [...plan.hit, ...others.hit, ...DOWN2],
    picked: { go: [...plan.go, ...tank.go, ...OUT2], hit: [...plan.hit, ...tank.hit, ...DOWN2] },
  });

  const ROOM = {
    mode: 'efficient',
    area: [22.7, 22.7, 39.3, 39.3],
    floor: [[24, 23, 38, 39]],
    tiles: { 'fire 1': '27,28', 'bomb 1': '32,28', 'fire 2': '33,32', 'bomb 2': '30,34' },
  };
  const FIRE1 = '27,28 28,28 28,29 28,30 29,29 29,30 27,27 26,27 25,26 25,25 24,26 24,25', FIRE2 = '33,32 34,32 34,33 34,34 35,34 35,35 36,34 36,35 33,31';

  /* On the Dagon'hai route the Mage takes the 4th stomp on Venge too, like Horn and DPS */
  for (const [route, own] of [['xarth', false], ['dagonhai', true]]) registerSim('bork', {
    ...ROOM, sizes: '3s', route, end: 150,
    npcs: {
      ...fires(26, 50, FIRE1), ...fires(101, 125, FIRE2),
      bomb1: bomb('32,28', 42, 46), bomb2: bomb('30,34', 113, 117),
      smorks: { name: 'Smorks', size: 3, path: '0:30,30 144:x' },
      bork: { name: 'Bork', size: 4, path: '0:33,36 1:32,36 2:31,36 3:30,36 4:29,35 5:28,34 6:27,33 7:26,32 23:26,31 24:26,30 25:26,29 31:26,28 32:26,27 33:27,26 44:28,26 45:29,26 '
        + '79:30,26 85:31,26 86:32,26 88:33,27 98:33,28 99:33,29 100:33,30 103:33,31 104:33,32 105:32,33 115:31,33 116:30,33 150:x' },
    },
    roles: {
      horn: {   // finishes the Smorks in the 2nd stun
        go: [[0, '25,31'], [1, '29,31'], [22, '29,29'], [23, '30,29'], [30, '31,29'], [41, '31,28'], [43, '33,28'], [48, '33,29'],
          ...flinch(STOMPS.slice(0, 3), '33,29', '33,31'), ...others.go, [114, '29,34'], [119, '29,33'], [134, '29,31']],
        hit: [
          [2, 'Obligator', 'smorks'], [6, 'Horn'], [9, 'Elder Maul', 'bork'], [every(15, 40, 5), 'Obligator', 'smorks'],
          ...DOWN, [[72, 77], 'Obligator', 'bork'], ...others.hit, [[118, 123, 128, 133], 'Obligator', 'bork'], [[138, 143], 'Obligator', 'smorks'],
        ],
      },
      frz: either({
        go: [[0, '19,31'], [1, '27,31'], [5, '29,30'], [8, 'fire 1'], ...TO_BOMB_1, ...flinch(own ? STOMPS.slice(0, 3) : STOMPS, '33,29', '33,31')],
        hit: [[5, 'Thrall'], [7, 'Elder Maul', 'smorks'], [13, 'Ralos', 'smorks'], SMORKS, ...DOWN, [own ? [72, 77] : [73, 78], 'Obligator', 'bork']],
      }),
      dps: either({
        go: [[0, '15,31'], [1, '27,31'], [7, '29,30'], ...TO_BOMB_1.slice(1), ...flinch(STOMPS.slice(0, 3), '33,29', '33,31')],
        hit: [[8, 'Elder Maul', 'smorks'], [14, 'Obligator', 'smorks'], SMORKS, [47, 'Kisten', 'bork'], [[51, 56, 61, 67, 72, 77], 'Obligator', 'bork']],
      }),
    },
    pick: { label: 'Who tanks 2nd?', roles: ['frz', 'dps'] },
    steps: [
      [0, 'Entry', 'Start'], [15, '1st Bomb', 'Fire'], [22, '1st Bomb', 'Bomb'], [44, '1st Bomb', 'Down', null, 'Down 1'], [62, '1st Bomb', 'Stomp'],
      [79, '2nd Bomb', 'Tank', 'picked'], [79, '2nd Bomb', 'Others', 'unpicked'], [115, '2nd Bomb', 'Down', null, 'Down 2'], [134, '2nd Bomb', 'Smorks'], [145, '2nd Bomb', 'End'],
    ],
    events: [
      [21, 25, 'The fire is thrown'], [42, 45, 'The bomb is thrown'], [46, 61, 'Bork is stunned'], ...STOMPS.map((t, i) => [t, t, `Stomp ${i + 1} of 4`]),
      [74, 78, 'Bork names his next target'], [96, 100, 'The fire is thrown'], [113, 116, 'The bomb is thrown'], [117, 133, 'Bork is stunned'],
      ...STOMPS2.map((t, i) => [t, t, `Stomp ${i + 1} of 4`]),
    ],
  });

  /* 2s: Bork's route of one logged duo, a few ticks ahead of the 3s one. The horn goes 2 ticks
     before a hit both land. The Smorks are left alone from the 1st bomb until the end */
  const DUO = [60, 63, 66, 69], DUO2 = [132, 135, 138, 141];
  const horned = ticks => [ticks.map(t => t - 2), 'Horn'];
  for (const [route, own] of [['xarth', false], ['dagonhai', true]]) registerSim('bork', {
    ...ROOM, sizes: '2s', route, end: 150,
    npcs: {
      ...fires(26, 50, FIRE1), ...fires(99, 123, FIRE2),
      bomb1: bomb('32,28', 39, 43), bomb2: bomb('30,34', 111, 115),
      smorks: { name: 'Smorks', size: 3, path: '0:30,30 142:x' },
      bork: { name: 'Bork', size: 4, path: '0:33,36 1:32,36 2:31,36 3:30,36 4:29,35 5:28,34 6:27,33 7:26,32 23:26,31 24:26,30 25:26,29 31:26,28 32:26,27 33:27,26 41:28,26 42:29,26 '
        + '76:30,26 80:31,26 81:32,26 82:33,27 96:33,28 97:33,29 98:33,30 99:33,31 100:33,32 102:32,33 113:31,33 114:30,33 148:x' },
    },
    roles: {
      frz: {   // has Bork first
        go: [[0, '25,31'], [1, '29,31'], [23, '29,29'], [24, '30,29'], [28, '31,29'], [38, 'bomb 1'], [40, '33,28'], [45, '33,29'], ...flinch(own ? DUO.slice(0, 3) : DUO, '33,29', '33,31'),
          [76, 'fire 2'], [80, '33,30'], [81, 'fire 2'], [85, '33,31'], [86, 'fire 2'], [90, '33,31'], [91, 'fire 2'], [97, '31,34'], [98, 'bomb 2'], [101, '32,34'], [102, 'bomb 2'],
          [106, '31,34'], [107, 'bomb 2'], [111, '31,34'], [112, '29,34'], [117, '29,33'], ...flinch(DUO2, '29,33', '29,31')],
        hit: [
          [every(2, 37, 5), 'Obligator', 'smorks'], horned([7, 12, 17, 22]), [3, 'Thrall'], [own ? every(44, 74, 5) : [...every(44, 64, 5), 70, 75], 'Obligator', 'bork'],
          [[80, 85, 90, 96, 101, 106, 111], 'Obligator', 'bork'], [[...every(116, 136, 5), 142, 147], 'Obligator', 'bork'],
        ],
      },
      dps: {   // has him after the 1st stomps
        go: [[0, '19,31'], [1, '27,31'], [5, '29,30'], [18, 'fire 1'], [22, '29,30'], [23, '31,29'], [28, '32,29'], [38, 'bomb 1'], [40, '33,28'], [45, '33,29'], ...flinch(DUO.slice(0, 3), '33,29', '33,31'),
          [76, '33,30'], [81, '34,31'], [95, '33,33'], [96, '32,33'], [100, '31,34'], [110, 'bomb 2'], [112, '29,34'], [117, '29,33'], ...flinch(DUO2, '29,33', '29,31')],
        hit: [
          [5, 'Thrall'], [every(7, 37, 5), 'Obligator', 'smorks'], horned([27, 32, 37, 44]), [[...every(44, 74, 5)], 'Obligator', 'bork'],
          [[79, 84, 89, 94, 99, 104, 109], 'Obligator', 'bork'], [every(116, 136, 5), 'Obligator', 'bork'], [139, 'Horn'], [141, 'Obligator', 'smorks'], [146, 'Obligator', 'bork'],
        ],
      },
    },
    steps: [
      [0, 'Entry', 'Pre'], [2, 'Entry', 'Start', 'frz'], [5, 'Entry', 'Start', 'dps'], [4, 'Entry', 'Horn', 'frz'], [17, '1st Bomb', 'Fire', 'dps'], [21, '1st Bomb', 'Tank', 'frz'], [23, 'Entry', 'Horn', 'dps'],
      [27, '1st Bomb', 'Bomb', 'frz'], [32, '1st Bomb', 'Bomb', 'dps'], [37, '1st Bomb', 'Smorks'], [39, '1st Bomb', 'Bomb'], [43, '1st Bomb', 'Down', null, 'Down 1'], [66, '1st Bomb', 'Stomp', ['dps', 'frz@dagonhai']],
      [76, '2nd Bomb', 'Fire', 'frz'], [76, '2nd Bomb', 'Tank', 'dps'], [115, '2nd Bomb', 'Down', null, 'Down 2'], [138, '2nd Bomb', 'Smorks', 'dps'],
    ],
    events: [
      [21, 25, 'The fire is thrown'], [39, 42, 'The bomb is thrown'], [43, 58, 'Bork is stunned'], ...DUO.map((t, i) => [t, t, `Stomp ${i + 1} of 4`]),
      [71, 75, 'Bork names {dps}'], [94, 98, 'The fire is thrown'], [111, 114, 'The bomb is thrown'], [115, 131, 'Bork is stunned'],
      ...DUO2.map((t, i) => [t, t, `Stomp ${i + 1} of 4`]), [148, 150, 'Bork is dead'],
    ],
  });
})();

/* ── Archive Guardian, 2s and 3s Efficient ───────────────────────────────────────
   A 1-down. When he wakes, goes down, gets up and fires the laser is from
   logged rooms, the lap around him too. The players follow the guide's steps. */
(() => {
  const DOWN = 36, UP = DOWN + 35, LASER = UP + 18, DOWN2 = UP + 24, DEAD = UP + 35;

  /* The lap: two hits west, one each north, east and south, then west and north again */
  const lap = at => at.map(([t, place]) => [DOWN + t, place]);
  const LAP = lap([[0, 'west start'], [6, '28,33'], [7, '29,34'], [8, '31,34'], [11, '33,34'], [12, '34,33'], [13, '34,31'],
    [16, '34,29'], [17, '33,28'], [18, '31,28'], [21, '29,28'], [22, '28,29'], [23, 'west start'], [26, '28,33'], [27, '29,34'], [30, '31,34'], [31, '33,34']]);
  const LAP_HITS = [
    [[0, 5, 10, 15, 20, 33].map(t => DOWN + t), 'Obligator', 'boss'], [[DOWN + 25, DOWN + 29], 'Kisten', 'boss'],
  ];

  /* DPS in 3s: ZCB spec as he goes down, one Kisten, one 3-tick hit. Same lap */
  const ZCB_HITS = [[DOWN, 'ZCB Spec', 'boss'], [[5, 10, 15, 20, 29, 32].map(t => DOWN + t), 'Obligator', 'boss'], [DOWN + 25, 'Kisten', 'boss']];

  /* Horn and Frz: NE inert until dead, then him, on the way to the next door */
  const pair = plan => ({
    go: [...plan.go, ...LAP, [UP - 1, '39,36'], ...(plan.near || [[DOWN2 + 1, '39,23']]), [DEAD - 1, '44,19']],
    hit: [...plan.hit, ...LAP_HITS, [every(UP + 3, UP + 15, 2), 'Asc. crossbows', 'ne'], [every(UP + 17, DEAD - 4, 2), 'Asc. crossbows', 'boss'], [DEAD - 2, 'Tbow', 'boss']],
  });

  const ROOM = { mode: 'efficient', area: [17.7, 18.7, 44.3, 39.3], floor: [[18, 24, 44, 39], [28, 19, 44, 23]], tiles: { 'west start': '28,31' } };

  for (const [route, gun] of TFA_GUNS) registerSim('guardian', {
    ...ROOM, sizes: '3s', route, end: DEAD + 5,
    npcs: {
      nw: { name: 'NW', size: 2, look: 'pillar', path: '0:18,37 29:x' },
      sw: { name: 'SW', size: 2, look: 'pillar', path: '0:18,24 27:x' },
      ne: { name: 'NE', size: 2, look: 'pillar', path: `0:43,37 ${UP + 19}:x` },
      se: { name: 'SE', size: 2, look: 'pillar', path: `0:43,24 ${LASER + 3}:x` },
      boss: { name: 'boss', label: 'Guardian', size: 5, path: `0:29,29 ${DEAD + 1}:x` },
    },
    roles: {
      horn: pair({
        go: [[0, '28,33'], [1, '23,36'], [30, '26,31']],
        hit: [[6, 'Ralos', 'boss'], [7, 'Thrall'], [every(12, 26, 2), 'Asc. crossbows', 'nw'], [every(28, 34, 2), 'Asc. crossbows', 'boss']],
      }),
      frz: gun(pair({
        go: [[0, '22,31'], [9, '20,29'], [25, '24,31'], [33, '26,31']],
        near: route === 'dagonhai' && [[UP + 16, '38,36'], [DOWN2 + 1, '38,24']],   // a blowpipe reaches 5 tiles
        hit: [[6, 'Ralos', 'boss'], [7, 'Thrall'], [every(12, 24, 2), 'Asc. crossbows', 'sw'], [every(26, 34, 2), 'Asc. crossbows', 'boss']],
      })),
      dps: {
        go: [[0, '21,31'], [25, '23,31'], [33, '26,31'], ...LAP, [UP - 1, '36,28'], [DOWN2 + 1, '37,23'], [DEAD - 1, '44,19']],
        hit: [[3, 'Thrall'], [every(6, 14, 2), 'Asc. crossbows', 'sw'], [every(16, 24, 2), 'Asc. crossbows', 'nw'], [every(26, 34, 2), 'Asc. crossbows', 'boss'],
          ...ZCB_HITS, [every(UP + 3, DEAD - 2, 5), 'Tbow', 'boss']],
      },
    },
    steps: [
      [0, 'Entry', 'Start'], [26, 'Entry', 'Shield'], [DOWN, '1-Down', 'Down'], [UP - 1, '1-Down', '<34%'],
      [LASER - 4, '1-Down', 'Laser', 'dps'], [DOWN2, '1-Down', 'End'],
    ],
    events: [
      [5, 7, 'He wakes up'], [13, 13, 'His first hit'], [27, 28, 'SW inert is dead'], [29, 31, 'NW inert is dead'],
      [DOWN, DOWN + 3, 'He is down'], [DOWN + 4, DOWN + 7, 'Surge potion: {dps}'], [UP, UP + 3, 'He gets up'], [LASER, LASER + 1, 'The laser hits {dps}'], [UP + 19 + 2, UP + 23, 'NE and SE inerts are dead'],
      [DOWN2, DOWN2 + 3, 'He is down again'], [DEAD, DEAD + 3, 'He is dead'],
    ],
    beams: [[LASER, LASER + 1, 'boss', 'se']],
  });

  /* 2s: one west inert each, the Mage takes the laser. It comes 2 ticks later here and he
     lives a little longer, both from logged duos */
  const LASER_2 = UP + 20, SHIELD_2 = UP + 26, DEAD_2 = UP + 39;
  registerSim('guardian', {
    ...ROOM, sizes: '2s', end: DEAD_2 + 5,
    npcs: {
      nw: { name: 'NW', size: 2, look: 'pillar', path: '0:18,37 31:x' },
      sw: { name: 'SW', size: 2, look: 'pillar', path: '0:18,24 29:x' },
      ne: { name: 'NE', size: 2, look: 'pillar', path: `0:43,37 ${UP + 20}:x` },
      se: { name: 'SE', size: 2, look: 'pillar', path: `0:43,24 ${LASER_2 + 3}:x` },
      boss: { name: 'boss', label: 'Guardian', size: 5, path: `0:29,29 ${DEAD_2 + 1}:x` },
    },
    roles: {
      frz: TFA_BLOWPIPE({
        go: [[0, '28,33'], [1, '23,37'], [31, '26,31'], ...LAP, [UP - 1, '36,28'], [SHIELD_2 + 1, '37,23'], [DEAD_2 - 1, '44,19']],
        hit: [[6, 'Ralos', 'boss'], [7, 'Thrall'], [every(12, 28, 2), 'Asc. crossbows', 'nw'], [30, 'Tbow', 'boss'], ...LAP_HITS, [every(UP + 3, DEAD_2 - 1, 5), 'Tbow', 'boss']],
      }),
      dps: {
        go: [[0, '22,31'], [5, '22,29'], [8, '20,28'], [27, '23,31'], [31, '26,31'], ...LAP, [UP - 1, '39,36'], [SHIELD_2 + 1, '39,23'], [DEAD_2 - 1, '44,19']],
        hit: [[6, 'Ralos', 'boss'], [7, 'Thrall'], [every(12, 26, 2), 'Asc. crossbows', 'sw'], [28, 'Tbow', 'boss'], ...LAP_HITS,
          [every(UP + 3, UP + 17, 2), 'Asc. crossbows', 'ne'], [every(UP + 19, DEAD_2 - 4, 2), 'Asc. crossbows', 'boss'], [DEAD_2 - 2, 'Tbow', 'boss']],
      },
    },
    steps: [
      [0, 'Entry', 'Start'], [27, 'Entry', 'Shield'], [DOWN, '1-Down', 'Down'], [UP - 1, '1-Down', '<34%'],
      [LASER_2 - 4, '1-Down', 'Laser', 'frz'], [SHIELD_2, '1-Down', 'End'],
    ],
    events: [
      [5, 7, 'He wakes up'], [13, 13, 'His first hit: {frz}'], [29, 30, 'SW inert is dead'], [31, 33, 'NW inert is dead'],
      [DOWN, DOWN + 3, 'He is down'], [UP, UP + 3, 'He gets up'], [LASER_2, LASER_2 + 1, 'The laser hits {frz}'], [LASER_2 + 3, LASER_2 + 5, 'NE and SE inerts are dead'],
      [SHIELD_2, SHIELD_2 + 3, 'His shield is gone'], [DEAD_2, DEAD_2 + 3, 'He is dead'],
    ],
    beams: [[LASER_2, LASER_2 + 1, 'boss', 'se']],
  });
})();

/* ── Dagon'hai, 2s and 3s Efficient ───────────────────────────────────────────────
   Six versions: the table the staff monk starts at, and the one he goes to.
   His routes are from logged rooms. The Elder walks as the rules read from
   those rooms say, the players follow the guide's steps. No imps, no tomes. The staff monk
   moves the same in 2s and 3s. 3s has one pull tile for every start, 2s a path per start. */
(() => {
  const END = 70;
  const TABLE = { 1: '33,38', 2: '38,36', 3: '41,31' };   // where the staff monk stands
  const STAFF_TO = {   // his way from one table to the next
    '1-2': '43:34,37 44:35,36 45:36,36 46:37,36 47:38,36', '1-3': '43:34,37 44:35,36 45:36,35 46:37,34 47:38,33 48:39,32 49:40,31 50:41,31',
    '2-1': '44:37,37 45:36,38 46:35,38 47:34,38 48:33,38', '2-3': '44:39,35 45:40,34 46:41,33 47:41,32 48:41,31',
    '3-2': '44:40,32 45:39,33 46:38,34 47:38,35 48:38,36', '3-1': '44:40,32 45:39,33 46:38,34 47:37,35 48:36,36 49:35,37 50:34,38 51:33,38',
  };
  const IN = '1:27,33 2:28,34 3:29,35 4:30,36 5:31,36 6:32,36 7:33,36 ';
  const STAFF = { 1: IN + '8:33,37 9:33,38', 2: IN + '8:34,36 9:35,36 10:36,36 11:37,36 12:38,36',
    3: IN + '8:34,35 9:35,34 10:36,33 11:37,32 12:38,31 13:39,31 14:40,31 15:41,31' };
  const ELDER = '0:25,31 1:26,32 2:27,33 3:28,34 4:29,35 8:30,36 9:31,36 13:32,36 14:33,36 ';   // home, next to Table 1

  /* Both at once: from the Elder's free side, through him to the staff monk */
  const both = ticks => [ticks, 'Obligator', 'elder', 'staff'], bow = ticks => [ticks, 'Tbow', 'elder'];

  /* Up to the moment the staff monk leaves his first table. The Mage is one tick later than the others.
     start = from the table on: two is everyone but the Mage */
  const OPEN = {
    frz:  { go: [[0, '37,31'], [1, '35,33'], [3, 'start']], hit: [[1, 'Thrall'], [2, 'Ralos', 'staff'], [8, 'Ralos', 'elder'], [24, 'Elemental spell', 'elder']] },
    horn: { go: [[0, '37,31'], [1, '35,33'], [3, 'start']], hit: [[1, 'Thrall'], [2, 'Ralos', 'staff'], [8, 'ZCB Spec', 'staff'], bow(13)] },
    dps:  { go: [[0, '37,31'], [2, 'start']], hit: [[1, 'Thrall'], [3, 'Tbow', 'staff'], bow(8), bow(13)] },
  };
  const PULL = [[40, '36,32'], [41, '34,34'], [42, '34,36']];      // path A: 1 step south, past him to the west
  const NORTH = [[41, '38,37'], [42, 'stay 1'], [46, 'end']];      // path B
  const start = TWO => ({
    1: { frz: { go: [[11, '34,35'], [35, 'path A'], ...PULL], hit: [both([14, 19, 29, 34]), bow([39, 44])] },
      two: { go: [[14, '34,35'], [39, 'path A'], ...PULL], hit: [both(every(18, 38, 5)), bow(43)] },
      steps: [[12, 'Table 1 start', 'Start', TWO, 'Table 1'], [11, 'Table 1 start', 'Stun', 'frz'], [25, 'Table 1 start', 'Lure', 'frz'], [39, 'Table 1 start', 'Lure', TWO]] },
    2: { frz: { go: [[21, '35,35'], [25, 'mage'], [40, '34,35']], hit: [bow([14, 19, 29, 34, 39, 44])] },
      two: { go: [[39, '34,35']], hit: [bow(every(18, 43, 5))] },
      steps: [[12, 'Table 2 start', 'Start', TWO, 'Table 2'], [12, 'Table 2 start', 'Stun', 'frz'], [39, 'Table 2 start', 'Zamorak']] },
    3: { frz: { go: [[21, '35,35'], [25, 'path B'], ...NORTH], hit: [bow([14, 19, 29, 34, 39, 44])] },
      two: { go: [[39, 'path B'], ...NORTH], hit: [bow(every(18, 43, 5))] },
      steps: [[12, 'Table 3 start', 'Start', TWO, 'Table 3'], [12, 'Table 3 start', 'Stun', 'frz'], [39, 'Table 3 start', 'Lure'], [44, 'Table 3 start', 'Watch']] },
  });

  /* 3s: everyone back on the start tile, then all to the pull tile, 1 south of it. The Mage has a shot due on 39 and follows a tick later */
  const PAIR = ['horn', 'dps'], PULLED = [[39, 'Pull', 'Pull'], [42, 'Pull', 'Watch']];
  const OFF_TABLE = n => ({ frz: { go: [[21, '35,35'], [25, 'start'], [40, 'pull']], hit: [bow([14, 19, 29, 34, 39, 44])] },
    two: { go: [[39, 'pull']], hit: [bow(every(18, 43, 5))] },
    steps: [[12, 'Table 2 or 3 start', 'Start', PAIR, `Table ${n}`], [12, 'Table 2 or 3 start', 'Stun', 'frz'], ...PULLED] });
  const TRIO = { roles: ['horn', 'frz', 'dps'], open: OPEN, surge: [[3, 7, 'Surge potion: {horn}']], section: () => 'Pull', start: {
    1: { frz: { go: [[11, '34,35'], [35, 'start'], [40, 'pull']], hit: [both([14, 19, 29, 34]), bow([39, 44])] },
      two: { go: [[14, '34,35'], [39, 'pull']], hit: [both(every(18, 38, 5)), bow(43)] },
      steps: [[12, 'Table 1 start', 'Start', PAIR, 'Table 1'], [11, 'Table 1 start', 'Stun', 'frz'], ...PULLED] },
    2: OFF_TABLE(2), 3: OFF_TABLE(3),
  } };

  /* 2s: the Mage's Ralos go the other way round and Mage stuns with the tome on. From Table 1 both
     step 1 tile south of the start tile on the same tick: the Elder follows whoever is closest */
  const DUO = {
    roles: ['frz', 'dps'], start: start(['dps']), surge: [], section: from => `Table ${from} start`,
    open: {
      frz: { go: OPEN.frz.go, hit: [[1, 'Thrall'], [2, 'Ralos', 'elder'], [8, 'Ralos', 'staff'], [24, 'Elemental spell', 'elder']] },
      dps: { go: OPEN.dps.go, hit: [[1, 'Thrall'], bow([3, 8, 13])] },
    },
  };
  DUO.start[1].frz.go = [[11, '34,35'], [35, 'start'], [40, '37,32']];
  DUO.start[1].two.go = [[14, '34,35'], [39, '37,32']];

  /* go and hit = everyone but the Mage, who does the same a tick later, unless there is a go of its own */
  const version = team => (from, to, { elder, there, line, go, mageGo, hit, steps }) => {
    const s = team.start[from], later = ([ticks, ...what]) => [[].concat(ticks).map(t => t + 1).filter(t => t <= END), ...what];
    const plan = r => { const o = r === 'frz' ? s.frz : s.two;
      return { go: [...team.open[r].go, ...o.go, ...(r === 'frz' && mageGo || go)], hit: [...team.open[r].hit, ...o.hit, ...(r === 'frz' ? hit.map(later) : hit)] }; };
    return {
      label: `${from} → ${to}`,
      roles: Object.fromEntries(team.roles.map(r => [r, plan(r)])),
      npcs: {
        elder: { name: 'Elder', label: 'Elder', size: 2, path: ELDER + elder },
        staff: { name: 'staff monk', label: 'Staff', size: 2, path: `0:26,32 ${STAFF[from]} ${STAFF_TO[`${from}-${to}`]}` },
      },
      steps: [[0, 'Entry', 'Pre'], [1, 'Entry', 'Start'], [9, 'Entry', 'Table'], ...s.steps, ...steps.map(([t, label]) => [t, team.section(from), label])].sort((a, b) => a[0] - b[0]),
      events: [
        ...team.surge, [9, 16, `The staff monk goes to Table ${from}`], [24, 25, '{frz} stuns the Elder'], [26, 37, 'The Elder is stunned'],
        [43, there - 1, 'The staff monk leaves'], ...(line > there ? [[there, line - 1, `The staff monk goes to Table ${to}`]] : []), [line, line + 7, 'Lined up'],
      ],
    };
  };
  const LURED = '40:34,35 41:35,34 42:36,34 43:37,34', NORTHWARD = '39:34,35 40:35,34 41:36,34 42:37,34 43:38,34 47:37,35 48:36,36';

  /* 3s: from the pull tile he walks the same way after every start, so only the next table counts */
  const to1 = { go: [[45, 'pull 1'], [52, '32,36'], [56, '34,35']], hit: [bow([48, 53]), both([58, 63, 68])], steps: [[45, 'To 1']], line: 53, elder: LURED + ' 48:36,35 52:35,36 53:34,36' };
  const to2 = { go: [[45, '38,33']], hit: [both(every(48, 68, 5))], steps: [[45, 'To 2']], elder: LURED };
  const to3 = { go: [[45, 'pull 3'], [54, '38,31']], hit: [bow([48, 53]), both([58, 63, 68])], steps: [[45, 'To 3']], line: 53, elder: LURED + ' 48:38,33 52:39,32 53:39,31' };

  const ROOM = {
    mode: 'efficient', end: END,
    area: [24.7, 26.7, 42.3, 40.3],
    floor: [[27, 27, 42, 27], [25, 28, 42, 29], [26, 30, 41, 30], [24, 31, 41, 32], [24, 33, 42, 35], [27, 36, 39, 36], [28, 37, 38, 38], [29, 39, 31, 39], [36, 39, 38, 39], [30, 40, 31, 40], [36, 40, 37, 40]],
    spots: { 1: '33.5,38.5', 2: '38.5,36.5', 3: '41.5,31.5' },
    areas: [[0, END, 'place', Object.values(TABLE).map(at => { const [x, y] = at.split(',').map(Number); return [x, y, x + 1, y + 1].join(); }).join(' ')]],
    pick: { label: 'Tables' },
  };
  registerSim('dagonhai', {
    ...ROOM, sizes: '3s',
    tiles: { start: '37,33', pull: '37,32', 'pull 1': '31,37', 'pull 3': '40,28' },
    versions: {
      '1-2': version(TRIO)(1, 2, { ...to2, there: 47, line: 47 }),
      '1-3': version(TRIO)(1, 3, { ...to3, there: 50 }),
      '2-1': version(TRIO)(2, 1, { ...to1, there: 48 }),
      '2-3': version(TRIO)(2, 3, { ...to3, there: 48 }),
      '3-2': version(TRIO)(3, 2, { ...to2, there: 48, line: 48 }),
      '3-1': version(TRIO)(3, 1, { ...to1, there: 51 }),
    },
  });
  registerSim('dagonhai', {
    ...ROOM, sizes: '2s',
    tiles: { start: '37,33', 'path A': '36,33', 'path B': '38,35', 'stay 1': '38,38', end: '37,39', mage: '36,34', 'pull 1': '31,37', 'pull 3': '41,28' },
    versions: {
      '1-2': version(DUO)(1, 2, { elder: LURED, there: 47, line: 47,
        go: [[45, '38,33']], hit: [both(every(48, 68, 5))], steps: [[47, 'To 2']] }),
      '1-3': version(DUO)(1, 3, { elder: LURED + ' 53:38,33 57:39,32 58:39,31', there: 50, line: 58,
        go: [[45, '36,34'], [49, 'pull 3'], [59, '38,31']], mageGo: [[45, '36,34'], [50, 'pull 3'], [60, '38,31']],
        hit: [[48, 'Obligator', 'elder'], bow([53, 58]), both([63, 68])], steps: [[49, 'To 3']] }),
      '2-1': version(DUO)(2, 1, { elder: '', there: 48, line: 48,
        go: [], hit: [both(every(48, 68, 5))], steps: [[44, 'To 1']] }),
      '2-3': version(DUO)(2, 3, { elder: '47:34,35 48:35,34 52:36,34 53:37,33 57:38,32 58:39,31', there: 48, line: 58,
        go: [[45, 'pull 3'], [59, '38,31']], mageGo: [[45, 'pull 3'], [60, '38,31']], hit: [bow([48, 53, 58]), both([63, 68])], steps: [[44, 'To 3']] }),
      '3-2': version(DUO)(3, 2, { elder: NORTHWARD, there: 48, line: 48,
        go: [[49, '35,36']], mageGo: [[50, '35,36']], hit: [bow(48), both(every(53, 68, 5))], steps: [[48, 'To 2']] }),
      '3-1': version(DUO)(3, 1, { elder: NORTHWARD + ' 52:35,35 53:34,36', there: 51, line: 53,
        go: [[48, 'pull 1'], [52, '32,36'], [56, '34,35']], hit: [bow([48, 53]), both(every(58, 68, 5))], steps: [[48, 'To 1']] }),
    },
  });
})();

/* ── Ocellus P1, 2s and 3s Efficient ─────────────────────────────────────────────
   One corner, the middle at 67%, the middle again at 25%. When he walks, cracks
   and slams is from logged rooms. The players follow the guide's steps. In 2s the
   Mage opens like Horn and DPS like Frz. On the Dagon'hai route they are on Lunar
   and take slams on Venge too. */
(() => {
  const MID = 40, MID2 = 99, DEAD = 130;

  /* Cracks, on the tick they go off: stand there the tick before. The corner has
     three tiles that take turns, the middle two per side and then a slam */
  const CORNER = '36,45 35,46 35,47 36,45 35,46 35,47 36,45'.split(' ').map((at, i) => [20 + 2 * i, at]);
  const SIDES = { n: ['30,43', '32,43', '34,45'], e: ['33,42', '33,40', '35,38'], s: ['32,39', '30,39', '28,37'], w: ['29,40', '29,42', '27,44'] };
  const turns = (start, order) => [...order].map((s, i) => [start + 8 + 8 * i, ...SIDES[s]]);
  const MIDDLE = [turns(MID, 'nesw'), turns(MID2, 'wne')], ALL = MIDDLE.flat();
  const CRACKS = [...CORNER, ...ALL.flatMap(([t, a, b]) => [[t, a], [t + 2, b]])];
  const SLAMS = [[34, '34,44'], ...ALL.map(([t]) => [t + 3, '28,38'])];   // two tiles around him
  const shown = (key, list, size) => Object.fromEntries(list.map(([t, at]) => [key + t, { name: key, label: '', size, look: key, path: `${t - 2}:${at} ${t}:x` }]));

  /* Both cracks of a side, out of the slam and back in. venge = the slams taken on Venge, 34 = the corner */
  const around = (side, venge) => side.flatMap(([t, a, b, out]) => [[t - 3, a], [t, b], ...(venge.includes(t + 3) ? [] : [[t + 2, out], [t + 3, b]])]);
  const plan = (p, venge) => ({
    go: [...p.go, ...CORNER.map(([t, at]) => [t - 1, at]), ...(venge.includes(34) ? [] : [[33, '36,43'], [34, '36,45']]), ...p.toMid, ...around(MIDDLE[0], venge), ...p.follow, [MID2, '29,42'], ...around(MIDDLE[1], venge), ...p.end],
    hit: [[0, 'Thrall'], ...p.hit, [DEAD + 7, 'Thrall']],
  });

  /* Horn and DPS: a slam on Venge keeps them a tick ahead of Frz */
  const VENGE = [MID + 27, MID2 + 27], VENGE_3 = [34, ...VENGE];   // 3s: the corner slam too
  const vengers = [
    [every(41, 76, 5), 'Obligator', 'boss'], [[81, 90, 95], 'Tbow', 'boss'], [[86, 88], 'Asc. crossbows', 'boss'], [every(100, 125, 5), 'Obligator', 'boss'],
  ];
  /* Without a Venge: out of every slam */
  const dodges = [
    [[41, 46, 51, 56, 61, 67, 72, 77], 'Obligator', 'boss'], [[82, 91, 96], 'Tbow', 'boss'], [[87, 89], 'Asc. crossbows', 'boss'], [every(101, 126, 5), 'Obligator', 'boss'],
  ];

  const ROOM = {
    mode: 'efficient', end: DEAD + 10,
    area: [22.7, 32.7, 40.3, 50.3],
    floor: [[23, 33, 40, 50]],
    tiles: {},
    npcs: {
      ...shown('slam', SLAMS, 7), ...shown('crack', CRACKS, 1),
      boss: { name: 'boss', label: 'Ocellus', size: 3, path: '0:30,37 4:30,38 5:30,39 6:30,40 7:31,41 8:32,42 9:33,43 10:34,44 11:35,45 12:36,46 '
        + `${MID}:30,40 85:29,41 86:28,42 87:27,43 88:26,44 89:25,45 90:24,46 ${MID2}:30,40` },
    },
  };
  const RALOS = {
    go: [[0, '36,34'], [8, '36,40'], [13, '36,45']], toMid: [[38, '31,43']],
    hit: [[1, 'Ralos', 'boss'], [7, 'ZCB Spec', 'boss'], [12, 'Tbow', 'boss'], [every(16, 36, 5), 'Obligator', 'boss']],
  };
  const ZCB = {
    go: [[0, '29,41'], [3, '31,45'], [7, '33,47'], [12, '35,47']], toMid: [[37, '30,43']],
    hit: [[[1, 6], 'ZCB Spec', 'boss'], [11, 'Tbow', 'boss'], [every(15, 35, 5), 'Obligator', 'boss']],
  };
  const venger = (open, venge = VENGE) => plan({ follow: [[84, '27,42']], end: [[DEAD + 1, '36,37']], ...open, hit: [...open.hit, ...vengers] }, venge);
  const dodger = open => plan({ ...open, follow: [[84, '26,43']], end: [[DEAD + 1, '35,36']], hit: [...open.hit, ...dodges] }, []);
  const steps = who => [
    [0, 'Entry', 'Start'], [13, 'Corner', 'Melee', null, 'Corner'], [32, 'Corner', 'Slam', who, 'Slam 1'],
    [MID, 'Middle — 67% and 25%', 'Melee', null, '67%'], [MID + 24, 'Middle — 67% and 25%', 'Slam', who, 'Slam 2'], [MID + 38, 'Middle — 67% and 25%', 'After'],
    [MID2, 'Middle — 67% and 25%', 'Melee', null, '25%'], [MID2 + 24, 'Middle — 67% and 25%', 'Slam', who, 'Slam 3'], [DEAD, 'Middle — 67% and 25%', 'End'],
  ];
  const events = (venge, surge, on = VENGE) => [
    [2, 5, 'Ancient censer'], [8, 10, 'Armadylean censer'], ...surge, [13, 15, 'He drops melee prayer'],
    [35, 39, 'He is under 67%'], [MID + 38, MID + 39, 'Green special'], [95, 98, 'He is under 25%'],
    ...SLAMS.map(([t]) => [t - 2, t - 1, on.includes(t) ? `Venge: ${venge}` : 'Slam']),
    [DEAD, DEAD + 3, 'His shield is gone'], [DEAD + 4, DEAD + 10, 'Bandosian censer: NW'],
  ];

  const vengeOf = who => who.map(r => `{${r}}`).join(' ');
  for (const [i, venge] of [['horn', 'dps'], ['horn', 'frz', 'dps']].entries()) registerSim('p1', {
    ...ROOM, sizes: '3s', route: TFA_GUNS[i][0],
    roles: {
      horn: venger(RALOS, VENGE_3),
      frz: TFA_GUNS[i][1](venge.includes('frz') ? venger({ ...ZCB, follow: [[84, '26,43']], end: [[DEAD + 1, '35,36']] }, VENGE_3) : dodger(ZCB)),
      dps: plan({
        go: [[0, '36,36'], [2, '35,40'], [7, '37,44'], [13, '37,45']], toMid: [[37, '32,43']], follow: [[83, '28,41']], end: [[DEAD + 1, '37,36']],
        hit: [[[1, 6], 'ZCB Spec', 'boss'], [11, 'Tbow', 'boss'], [every(15, 35, 5), 'Obligator', 'boss'], ...vengers],
      }, VENGE_3),
    },
    steps: steps(venge), events: events(vengeOf(venge), [[11, 12, 'Surge potion: {frz} {dps}']], VENGE_3),
  });
  registerSim('p1', { ...ROOM, sizes: '2s', route: 'xarth', roles: { frz: TFA_BLOWPIPE(dodger(RALOS)), dps: venger(ZCB) }, steps: steps('dps'), events: events('{dps}', []) });
  registerSim('p1', { ...ROOM, sizes: '2s', route: 'dagonhai', roles: { frz: TFA_BLOWPIPE(venger(RALOS)), dps: venger(ZCB) }, steps: steps(['frz', 'dps']), events: events('{frz} {dps}', [[11, 12, 'Surge potion: {frz}']]) });
})();

/* ── Ocellus P2, 2s and 3s Efficient ─────────────────────────────────────────────
   Three quadrants, five waves in each. The ticks are the same in every logged
   room. Which portals are safe and where the way out opens is one logged room.
   The players follow the guide's steps. */
(() => {
  /* The four rows of portals around him, counted from the middle. Each is two tiles wide */
  const PORTAL = {
    s: i => [31, 39 - 2 * i, 31, 40 - 2 * i], n: i => [31, 42 + 2 * i, 31, 43 + 2 * i],
    e: i => [32 + 2 * i, 41, 33 + 2 * i, 41], w: i => [29 - 2 * i, 41, 30 - 2 * i, 41],
  };
  const TILES = { 'skip SE': '37,35', 'skip SW': '25,35', 'skip NW': '25,47' };
  const SIX = [0, 1, 2, 3, 4, 5], rects = list => list.map(r => r.join()).join(' ');

  /* A quadrant: its two rows, the skip tile and one tile in, and per wave the tick
     and the safe portal of each row */
  const QUADRANTS = [
    { rows: 'se', x: [32, 43], y: [40, 29], out: 'skip SE', in: '36,36', waves: [[11, 1, 1], [16, 3, 1], [21, 1, 3], [26, 1, 1], [31, 2, 2]] },
    { rows: 'ws', x: [30, 19], y: [40, 29], out: 'skip SW', in: '26,36', waves: [[48, 2, 2], [53, 3, 2], [58, 4, 1], [63, 2, 2], [68, 4, 2]] },
    { rows: 'nw', x: [30, 19], y: [42, 53], out: 'skip NW', in: '26,46', waves: [[85, 1, 0], [90, 1, 3], [95, 1, 5], [100, 3, 3], [105, 2, 2]] },
  ];
  /* A wave: five tiles deep on the 3rd tick after the portals fire, the rest on the 4th */
  const wave = ({ rows, x, y }, [t, ...safe]) => {
    const box = (x1, x2, y1, y2) => [Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)];
    const dx = Math.sign(x[1] - x[0]), dy = Math.sign(y[1] - y[0]);
    const half = (from, to) => rects([...rows].flatMap((row, k) => SIX.filter(i => i !== safe[k]).map(i => {
      const p = PORTAL[row](i);
      return 'sn'.includes(row) ? box(x[0] + from * dx, x[0] + to * dx, p[1], p[3]) : box(p[0], p[2], y[0] + from * dy, y[0] + to * dy);
    })));
    return [
      [t, t + 3, 'firing', rects([...rows].flatMap((row, k) => SIX.filter(i => i !== safe[k]).map(PORTAL[row])))],
      [t, t + 3, 'safe', rects([...rows].map((row, k) => PORTAL[row](safe[k])))],
      [t + 3, t + 3, 'wave', half(0, 4)], [t + 4, t + 4, 'wave', half(5, 11)],
    ];
  };
  /* After the 5th wave all portals of the quadrant fire and a way out opens on the skip tile */
  const CHANGES = [37, 74];
  const change = (t, { rows, out }) => [[t, t + 8, 'firing', rects([...rows].flatMap(row => SIX.map(PORTAL[row])))], [t + 4, t + 6, 'safe', `${TILES[out]},${TILES[out]}`]];

  /* In on the 4th tick of every wave, back out on the next. The last time everyone
     stays in, steps through the way out and lands somewhere around the next skip tile */
  const skip = ({ out, in: inside, waves }) => waves.flatMap(([t], i) => [[t + 4, inside], ...(i < 4 ? [[t + 5, out]] : [])]);
  const plan = ({ go, hit, land }) => ({
    go: [...go, ...skip(QUADRANTS[0]), ...CHANGES.flatMap((t, i) => [
      [t + 5, QUADRANTS[i].out], [t + 6, land[i], 'jump'], [t + 10, QUADRANTS[i + 1].out], ...skip(QUADRANTS[i + 1])]), [110, 'skip NW']],
    hit: [...hit, [[every(14, 34, 5), every(41, 71, 5), every(78, 108, 5)].flat(), 'Tbow', 'boss'], [[39, 76], 'Asc. crossbows', 'boss']],
  });

  const ROOM = {
    mode: 'efficient', end: 116,
    area: [20.7, 30.7, 41.3, 51.3],
    floor: [[21, 31, 41, 51]],
    tiles: TILES,
    npcs: { boss: { name: 'boss', label: 'Ocellus', size: 3, path: '0:30,40' } },
    areas: [
      [2, 116, 'portal', rects([...'nesw'].flatMap(row => SIX.map(PORTAL[row])))],
      ...QUADRANTS.flatMap(q => q.waves.flatMap(w => wave(q, w))), ...CHANGES.flatMap((t, i) => change(t, QUADRANTS[i])),
    ],
    steps: [
      [0, 'Entry', 'Start'], [11, 'Portals', 'Skip', null, 'Skip 1'], [36, 'Portals', 'New set', null, 'Set 2'], [47, 'Portals', 'Skip', null, 'Skip 2'], [73, 'Portals', 'New set', null, 'Set 3'], [84, 'Portals', 'Skip', null, 'Skip 3'],
    ],
    events: [
      [7, 9, 'You can hit him'], ...QUADRANTS.flatMap(q => q.waves.flatMap(([t], i) => [[t, t + 3, `Wave ${i + 1} of 5`], [t + 4, t + 4, 'Move in']])),
      ...CHANGES.flatMap(t => [[t, t + 4, 'Purple pools'], [t + 5, t + 6, 'Through the portal']]), [110, 116, 'P3 is next'],
    ],
  };
  const horn = plan({ go: [[0, '36,37'], [4, '34,39'], [8, '33,40'], [9, '34,38'], [10, '36,36'], [11, 'skip SE']], hit: [[8, 'Elder Maul Spec', 'boss']], land: ['27,37', '23,48'] });
  const frz = plan({ go: [[0, '35,36'], [2, 'skip SE']], hit: [[8, 'Tbow', 'boss']], land: ['25,37', '24,48'] });
  const dps = plan({ go: [[0, '37,36'], [2, 'skip SE']], hit: [[8, 'Tbow', 'boss']], land: ['23,33', '25,49'] });
  for (const [route, gun] of TFA_GUNS) registerSim('p2', { ...ROOM, sizes: '3s', route, roles: { horn, frz: gun(frz), dps } });
  registerSim('p2', { ...ROOM, sizes: '2s', roles: { frz: TFA_BLOWPIPE(frz), dps } });   // no spec
})();

/* ── Ocellus P3, 2s and 3s Efficient ─────────────────────────────────────────────
   Northwest, southwest, southeast. His attacks and specials come on the same
   ticks of a quadrant in every logged room. How long a quadrant takes is one
   fast room. The players follow the guide's steps. */
(() => {
  /* Everything is written for the northwest quadrant and turned for the next ones */
  const turn = (q, place) => {
    let [x, y] = place.split(',').map(Number);
    for (let i = 0; i < q; i++) [x, y] = [31 - (y - 41), 41 + (x - 31)];
    return `${x},${y}`;
  };
  const area = (q, a, b) => {
    const [x1, y1, x2, y2] = [turn(q, a), turn(q, b)].join().split(',').map(Number);
    return [Math.min(x1, x2), Math.min(y1, y2), Math.max(x1, x2), Math.max(y1, y2)];
  };
  const ROCKS = ['27,41', '24,41', '21,41'];
  const platform = q => [area(q, '19,43', '29,53'), ...ROCKS.map(r => area(q, r, r))];

  /* The tick he lands in each quadrant. The last one is P4 */
  const LAND = [6, 60, 150, 245], END = 251;
  const WAIT = ['1', '2', '3'];
  const TILES = {
    'tank Q1': turn(0, '23,48'), 1: turn(0, '29,44'), 'tank Q2': turn(1, '23,48'), 2: turn(1, '29,45'), 'tank Q3': turn(2, '23,48'), 3: turn(2, '29,46'),
  };

  /* Off the quadrant: a shot on the way, one from the 1st rock, then around to the next spot */
  const leave = (q, next) => {
    const e = LAND[q + 1], at = list => list.map(([t, place, how]) => [e + t, turn(q, place), how]);
    return [...at([[-12, '27,41'], [-7, '24,41', 'hop'], [-6, '21,41', 'hop'], [-5, '21,39']]),
      ...(next === 'tank' ? [...at([[-4, '21,37'], [-3, '22,35']]), [e - 2, `tank Q${q + 2}`]] : next === 'wait' ? [[e - 4, WAIT[q + 1]]] : at([[-4, '25,37']]))];
  };
  /* The tank: one tile out of every sweep and back, one tile on for every Insolence */
  const out = (t, away, back) => [[t, away], [t + 1, back]];
  const TANK = [
    [...out(10, '22,48', '23,48'), ...out(20, '22,48', '23,48'), [31, '24,49'], [37, '23,47'], [38, '23,45'], [39, '25,44'], [40, '27,43']],
    ...[[71, 73], [73, 78]].map(([saw, go]) => [...out(10, '22,48', '23,48'), ...out(20, '22,48', '23,48'), [28, '24,49'], [33, '26,49'], [38, '27,48'],
      ...out(50, '28,48', '27,48'), ...out(60, '28,48', '27,48'), [saw, '26,49'], [go, '27,47'], [go + 1, '27,45'], [go + 2, '27,43']]),
  ];
  /* The others: a hit, back to the edge for the pools, then opposite the tank */
  const REST = [
    [[2, '27,46'], [3, '29,44'], [6, '27,46'], [30, '26,45'], [38, '27,43']],
    ...[['29,45', 71, 74], ['29,46', 73, 79]].map(([edge, saw, go]) => [[2, '27,46'], [3, edge], [6, '27,46'], [28, '26,45'], [33, '24,45'], [38, '23,46'], [saw, '24,45'], [go, '27,43']]),
  ];

  /* Voids: one on tick 3 and one on tick 51 of Q2 and of Q3, both the same colour.
     The next quadrant always has the next colour, only the first one is luck.
     by and by2 = who kills it in each quadrant, 3s and 2s */
  const VOIDS = {
    green: { step: 'Green', by: ['', 'horn', 'horn'], by2: ['', 'frz', 'dps'], at: ['28,43', '19,44'], dies: 3, hits: [[0, 'Tbow']], skip: [0], go: [[8, '27,45'], [15, '27,46']] },
    blue: { step: 'Blue', by: ['', 'frz', 'frz'], by2: ['', 'frz', 'frz'], at: ['21,44', '28,51'], dies: 4, hits: [[0, 'Shadow']], skip: [0], go: [] },
    purple: { step: 'Purple', by: ['', 'dps', 'horn'], by2: ['', 'frz', 'dps'], at: ['29,50', '20,43'], dies: 4, hits: [[0, 'Asc. crossbows'], [2, 'Asc. crossbows']], skip: [0], extra: [4], go: [] },
  };
  /* Mage on Lunar has the tome in place of the Shadow: two hits */
  const TOME = { ...VOIDS.blue, dies: 9, hits: [[0, 'Tome'], [5, 'Tome']], skip: [0, 5] };
  const SHOTS = [12, 57];

  /* What differs per size: who tanks each quadrant, who casts Venge */
  /* 3s: in Q1 the tank takes an auto on Venge, the others the sawblade, in Q2 and Q3 everyone Insolence. No second one is ready
     for the sawblade there. exit = the last shot out of Q3: 75 spec by then in about 4 of 10 rooms, after Q2 in 1 of 4 */
  const TRIO = { roles: ['horn', 'frz', 'dps'], tanks: ['horn', 'frz', 'dps'], by: 'by', venge: ['horn', 'dps'], insolence: true, exit: 'ZCB Spec' };
  const DUO = { roles: ['frz', 'dps'], tanks: ['frz', 'dps', 'frz'], by: 'by2', venge: ['dps'], exit: 'Tbow', guns: { frz: TFA_BLOWPIPE } };
  const TRIO_LUNAR = { ...TRIO, venge: TRIO.roles };
  const DUO_LUNAR = { ...DUO, venge: ['frz', 'dps'], voids: { ...VOIDS, blue: TOME } };

  const plan = (team, role, colours) => {
    const TANKS = team.tanks, go = [[0, '25,47'], [1, role === TANKS[0] ? 'tank Q1' : '1']];
    const hit = [[LAND[0] - 3, 'Thrall'], [LAND[0] + 2, role === 'horn' ? 'Kisten' : 'Elder Maul Spec', 'boss'], [LAND[0] + 17, 'Death Charge']];
    [0, 1, 2].forEach(q => {
      const s = LAND[q], e = LAND[q + 1], tank = TANKS[q] === role, last = e - 18;
      const v = q && (team.voids || VOIDS)[colours[q - 1]], mine = v && v[team.by][q] === role;
      const moves = [...(tank ? TANK : REST)[q], ...(mine ? v.go : [])].map(([t, place]) => [s + t, turn(q, place)]);
      go.push(...moves.sort((a, b) => a[0] - b[0]), ...leave(q, q === 2 ? '' : TANKS[q + 1] === role ? 'tank' : 'wait'));
      const melee = every(q ? s + 2 : s + 6, last, 5).filter(t => !mine || !SHOTS.some(shot => v.skip.includes(t - s - shot)));
      if (mine) SHOTS.forEach((shot, i) => {
        melee.push(...(v.extra || []).map(t => s + shot + t));
        hit.push(...v.hits.map(([t, item]) => [s + shot + t, item, `q${q + 1}void${i + 1}`]));
      });
      if (q) hit.push([s + 8, 'Thrall'], [s + 10, 'Death Charge']);
      hit.push([melee, 'Obligator', 'boss'], [e - 13, 'Tbow', 'boss'], [e - 8, q === 2 ? team.exit : 'Tbow', 'boss']);
      if (team.by === 'by2' && role === 'dps' && q === 1) hit.push([last, 'Kisten', 'boss']);   // the spec has to be used before the end of Q2
    });
    return { go, hit };
  };

  const version = (team, label, ...colours) => {
    const others = team.roles.filter(r => !team.venge.includes(r));   // no Venge step. An empty list would mean everyone
    const TANKS = team.tanks, named = list => `Venge: ${list.map(r => `{${r}}`).join(' ')}`, VENGE = named(team.venge);
    const SAW = named(team.insolence ? team.venge.filter(r => r !== TANKS[0]) : team.venge);
    const each = f => colours.flatMap((c, i) => f((team.voids || VOIDS)[c], LAND[i + 1], i + 1, c));
    return {
      label,
      npcs: {
        boss: { name: 'boss', label: 'Ocellus', size: 3, path: `0:30,40 ${LAND.map((t, q) => `${t}:${area(q, '24,46', '26,48').slice(0, 2).join()}`).join(' ')}` },
        ...Object.fromEntries(each((v, s, q, c) => SHOTS.map((shot, i) => [`q${q + 1}void${i + 1}`,
          { name: 'void', label: '', size: 1, look: c, path: `${s + [3, 51][i]}:${turn(q, v.at[i])} ${s + shot + v.dies}:x` }]))),
      },
      roles: Object.fromEntries(team.roles.map(role => [role, (team.guns?.[role] || TFA_CROSSBOWS)(plan(team, role, colours))])),
      steps: [
        [0, 'Quadrants', 'Tank', null, 'Q1'], [LAND[0], 'Quadrants', 'Start'], [LAND[0] + 22, 'Venge', team.insolence ? 'Q1' : 'Prio', team.venge, 'Venge'], [LAND[1] - 17, 'Quadrants', 'Rotate', null, 'To Q2'],
        ...each((v, s, q) => [
          [s - 2, 'Quadrants', 'Tank', null, `Q${q + 1}`], [s + 6, 'Voids', v.step, v[team.by][q], v.step + ' 1'], ...(team.insolence ? [[s + 22, 'Venge', 'Q2–3', team.venge, 'Venge'], [s + 26, 'Quadrants', 'Insolence', team.venge]] : []),
          ...(!team.insolence ? [[s + 22, 'Quadrants', 'Insolence']] : others.length ? [[s + 22, 'Quadrants', 'Insolence', others]] : []), [s + 41], [s + 51, 'Voids', v.step, v[team.by][q], v.step + ' 2'],
          ...(team.insolence ? [[s + 62]] : [[s + 62, 'Venge', 'Prio', team.venge, 'Venge'], ...(others.length ? [[s + 62, null, null, others]] : [])]), [LAND[q + 1] - 17, 'Quadrants', 'Rotate', null, q === 2 ? 'To P4' : 'To Q3'],
        ]),
      ],
      events: [
        ...LAND.slice(0, 3).flatMap((s, q) => [
          [s - 2, s + 2, `Q${q + 1}: {${TANKS[q]}} tanks`], [s + 3, s + 5, 'Drop your void pools'], [s + 9, s + 10, 'Sweep'], [s + 19, s + 20, 'Sweep'],
          [LAND[q + 1] - 17, LAND[q + 1] - 13, `He is under ${75 - 25 * q}%`], [LAND[q + 1] - 7, LAND[q + 1] - 3, q < 2 ? 'To the next quadrant' : 'P4 is next'],
        ]),
        ...[[22, 23, 'Sawblade'], [24, 25, SAW], [26, 28, 'Prayer off'], [29, 30, 'Pray melee']].map(([a, b, text]) => [LAND[0] + a, LAND[0] + b, text]),
        ...each((v, s, q) => [
          ...[[6, 8], [11, 15], [51, 58]].map(([a, b]) => [a, b, `${v.step} void: {${v[team.by][q]}}`]),
          [22, 23, 'Insolence'], [24, 26, VENGE], [27, 28, 'Insolence 1 of 3'], [32, 33, 'Insolence 2 of 3'], [37, 38, 'Insolence 3 of 3'],
          [49, 50, 'Sweep'], [59, 60, 'Sweep'], [62, 65, 'Sawblade'], [66, 68, 'Prayer off'], [69, 69, 'Pray melee'], [70, 71, 'Prayer off'],
          [72, 72, 'Pray melee'], ...(q === 2 ? [[73, 74, 'Prayer off'], [75, 77, 'Pray melee']] : []),
        ].map(([a, b, text]) => [s + a, s + b, text])),
      ],
    };
  };

  for (const [sizes, team, route] of [['3s', TRIO, 'xarth'], ['3s', TRIO_LUNAR, 'dagonhai'], ['2s', DUO, 'xarth'], ['2s', DUO_LUNAR, 'dagonhai']]) registerSim('p3', {
    sizes, route, mode: 'efficient', end: END,
    area: [18.7, 28.7, 43.3, 53.3],
    floor: [0, 1, 2, 3].flatMap(platform),
    tiles: TILES,
    areas: [0, 1, 2].map(q => [LAND[q + 1], END, 'gone', platform(q).map(r => r.join()).join(' ')]),
    pick: { label: 'Voids in Q2 → Q3' },
    versions: {
      green: version(team, 'Green → Blue', 'green', 'blue'),
      blue: version(team, 'Blue → Purple', 'blue', 'purple'),
      purple: version(team, 'Purple → Green', 'purple', 'green'),
    },
  });
})();

/* ── Ocellus P4, 2s and 3s Efficient ─────────────────────────────────────────────
   Northeast, where P3 ends. The blasts, the halved HP and the chains come on the
   same ticks in every logged room. He dies as in a fast one. The players follow
   the guide's steps, on routes and to fragments from logged rooms. In 2s he dies on
   the small platform, before the 2nd ranged part. */
(() => {
  /* Written for the northwest quadrant, moved to the northeast */
  const turn = place => { const [x, y] = place.split(',').map(Number); return `${y - 10},${72 - x}`; };
  const at = list => list.map(([t, place]) => [t, turn(place)]);
  const box = (x1, y1, x2, y2) => { const [a, b, c, d] = [turn(`${x1},${y1}`), turn(`${x2},${y2}`)].join().split(',').map(Number); return [Math.min(a, c), Math.min(b, d), Math.max(a, c), Math.max(b, d)].join(); };

  const HALVED = [8, 39, 68], BLAST = [33, 61], DEAD = 72, END = 76;
  const WALK = every(13, 23, 2), WALK2 = every(44, 54, 2);   // out of the way of six chains

  /* The way around him in both walks, one tile per chain. The fragment lies at the end */
  const ROUTES = {
    horn: { from: '28,48', walk: ['28,47', '28,46', '28,45', '27,44', '26,43', '26,44'], fragment: ['26,43', 22], back: [[28, '26,45']],
      stand: '26,45', walk2: ['27,46', '27,47', '27,48', '26,49', '25,49', '24,49'], away: '24,50' },
    frz: { from: '28,47', walk: ['28,48', '28,49', '28,50', '27,51', '27,52', '27,53'], fragment: ['27,53', 24], back: [[25, '27,51'], [27, '26,50'], [28, '26,49']],
      stand: '26,49', walk2: ['25,49', '24,49', '23,48', '23,47', '23,46', '24,45'], away: '24,44' },
    dps: { from: '28,49', walk: ['28,48', '28,47', '28,46', '28,45', '28,44', '27,43'], fragment: ['27,43', 24], back: [[25, '27,44'], [28, '27,46']],
      stand: '27,46', walk2: ['27,47', '27,48', '26,49', '25,49', '24,49', '23,48'], away: '22,48' },
  };
  const chains = (role, start, tiles, ticks) => ticks.map((t, i) => [t, t + 1, 'chain', `${turn([start, ...tiles][i])},${turn([start, ...tiles][i])}`, role]);

  const allChains = roles => roles.flatMap(r => [...chains(r, ROUTES[r].from, ROUTES[r].walk, WALK), ...chains(r, ROUTES[r].stand, ROUTES[r].walk2, WALK2)]);
  const fragments = roles => Object.fromEntries(roles.map(r => [`${r}Fragment`, { name: 'fragment', label: '', size: 1, look: 'green', only: r,
    path: `${HALVED[0] + 1}:${turn(ROUTES[r].fragment[0])} ${ROUTES[r].fragment[1]}:x ${HALVED[1] + 1}:${turn(ROUTES[r].walk2[5])} 55:x` }]));
  const moves = r => {
    const { from, walk, back, walk2, away } = ROUTES[r];
    return at([[0, '27,47'], [4, from], ...walk.map((place, i) => [WALK[i], place]), ...back, ...walk2.map((place, i) => [WALK2[i], place]), [66, away]]);
  };
  const boss = dead => ({ name: 'boss', label: 'Ocellus', size: 3, path: `0:36,46 ${dead}:x` });
  const NEAR = box(23, 45, 27, 49), FAR = [box(19, 43, 29, 44), box(19, 50, 29, 53), box(19, 45, 22, 49), box(28, 45, 29, 49)].join(' ');
  const ROOM = { mode: 'efficient', area: [32.7, 42.7, 43.3, 53.3], floor: [[33, 43, 43, 53]], tiles: {} };
  const TRIO = ['horn', 'frz', 'dps'], DUO = ['frz', 'dps'];

  for (const [route, venge] of [['xarth', '{horn} {dps}'], ['dagonhai', '{horn} {frz} {dps}']]) registerSim('p4', {
    ...ROOM, sizes: '3s', route, end: END,
    npcs: {
      boss: boss(DEAD),
      void1: { name: 'void', label: '', size: 1, look: 'purple', path: `63:${turn('29,48')}` },
      void2: { name: 'void', label: '', size: 1, look: 'purple', path: `63:${turn('21,43')}` },
      ...fragments(TRIO),
    },
    areas: [
      ...[[HALVED[0], 25], [HALVED[2], END]].map(([from, to]) => [from, to, 'wave', NEAR]),
      [HALVED[1], 56, 'wave', FAR], ...allChains(TRIO),
    ],
    roles: Object.fromEntries(TRIO.map(r => [r, {
      go: moves(r),
      hit: [[2, 'Obligator', 'boss'], [[7, 12, ...every(14, 24, 2)], 'Tbow', 'boss'], [9, 'Thrall'],   // the ZCB spec went out of Q3
        [29, 'Kisten', 'boss'], [[33, 38, 43, ...every(45, 55, 2), 60], 'Obligator', 'boss'], [[65, 70], 'Tbow', 'boss']],
    }])),
    steps: [
      [0, 'Procedure', 'Pre', ['horn', 'dps', 'frz@dagonhai']], [0, 'Procedure', 'Melee', 'frz@xarth'], [2, 'Procedure', 'Melee', ['horn', 'dps', 'frz@dagonhai']], [4, 'Procedure', 'Range'],
      [25, 'Procedure', 'Melee|2', null, 'Melee 2'], [44, 'Procedure', 'Walk'], [62, 'Procedure', 'Again'],
    ],
    events: [
      [0, 2, `Venge: ${venge}`], [4, 6, 'Off his tiles'], ...HALVED.map(t => [t, t + 2, 'Your HP is halved']),
      [13, 24, 'Walk to your fragment'], [25, 28, 'Surge potion'], [44, 55, 'Walk to your fragment'],
      ...BLAST.flatMap(t => [[t - 4, t - 1, 'Pray against the blast'], [t, t + 1, 'Void Blast']]),
      [63, 65, 'Purple voids'], [DEAD, END, 'He is dead'],
    ],
  });

  /* 2s: the Mage has the spec for the ZCB, DPS for the horn and a Kisten */
  const DEAD_2 = 57, END_2 = 60, SHOTS = [every(14, 24, 2), 'Tbow', 'boss'], PLATFORM = every(45, 55, 2);
  for (const [route, venge] of [['xarth', '{dps}'], ['dagonhai', '{frz} {dps}']]) registerSim('p4', {
    ...ROOM, sizes: '2s', route, end: END_2,
    npcs: { boss: boss(DEAD_2), ...fragments(DUO) },
    areas: [[HALVED[0], 25, 'wave', NEAR], [HALVED[1], 56, 'wave', FAR], ...allChains(DUO)],
    roles: {
      frz: { go: moves('frz'), hit: [[3, 'Obligator', 'boss'], [8, 'ZCB Spec', 'boss'], [9, 'Thrall'], SHOTS, [[29, 34, 39, ...PLATFORM], 'Obligator', 'boss']] },
      dps: { go: moves('dps'), hit: [[3, 'Obligator', 'boss'], [8, 'Tbow', 'boss'], [9, 'Thrall'], SHOTS, [[29, 34, 43, ...PLATFORM], 'Obligator', 'boss'], [32, 'Horn'], [39, 'Kisten', 'boss']] },
    },
    steps: [
      [0, 'Procedure', 'Pre', ['dps', 'frz@dagonhai']], [0, 'Procedure', 'Melee', 'frz@xarth'], [2, 'Procedure', 'Melee', ['dps', 'frz@dagonhai']], [4, 'Procedure', 'Range'], [25, 'Procedure', 'Melee|2', null, 'Melee 2'], [44, 'Procedure', 'Walk'],
    ],
    events: [
      [0, 2, `Venge: ${venge}`], [4, 6, 'Off his tiles'], ...HALVED.slice(0, 2).map(t => [t, t + 2, 'Your HP is halved']), [13, 24, 'Walk to your fragment'],
      [BLAST[0] - 4, BLAST[0] - 1, 'Pray against the blast'], [BLAST[0], BLAST[0] + 1, 'Void Blast'], [44, 55, 'Walk to your fragment'], [DEAD_2, END_2, 'He is dead'],
    ],
  });
})();
