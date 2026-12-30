/* ═══ The Fractured Archive: simulations ═════════════════════════════════
   The format is explained at the top of sim.js. The text of every step
   comes from raids/tfa.js: change it there, not here. */

/* ── Moia, 3s Efficient ───────────────────────────────────────────────────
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

  registerSim('moia', {
    sizes: '3s', mode: 'efficient', end: 129,
    area: [22.7, 22.7, 39.3, 39.3],
    floor: [[27, 27, 35, 35]],
    tiles: { A: '28,31', B: '28,35', C: '32,35', D: '34,31', E: '35,30', F: '32,27', cough: '35,28', 'cough 2': '30,27' },
    spots: SPOTS,
    npcs: {
      moia: { name: 'Moia', size: 3, path: `3:23,30 29:30,37 54:37,30 94:30,23 ${ENRAGE}:x ${ENRAGE + 10}:30,30` },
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
      frz: pair('u1b'),
      dps: pair('u9b'),
    },
    pick: { label: 'Who coughs?', from: 76, to: 102, at: [78, 86, 94, 102], word: 'Cough' },
    steps: [
      [0, 'Entry', 'A'], [28, 'Rotation', 'B'], [43, 'Rotation', 'C'], [53, 'Rotation', 'D'], [73, 'Rotation', 'E'],
      [78, 'Cough', 'Cure', 'picked'], [88, 'Rotation', 'F'], [ENRAGE, 'Enrage', '<34%'], [110, 'Enrage', 'Clear'], [119, 'Enrage', 'Skip'],
    ],
    events: [
      [6, 8, 'The undead rise'], ...TURNS.map(t => [t, t + 3, 'The undead rotate']), [53, 55, 'Undead #4 respawns'],
      [29, 31, 'Moia goes north'], [54, 57, 'Moia goes east'], [94, 97, 'Moia goes south'],
      [ENRAGE, ENRAGE + 9, 'Enrage: Moia is gone for 10 ticks'], [ENRAGE + 10, ENRAGE + 13, 'Moia is back, in the middle'],
    ],
  });
})();

/* ── Xarth, 3s Efficient ──────────────────────────────────────────────────
   Binds, explosions, corpses and fires are from logged rooms, the players
   follow the guide's steps. Two pairs of corpses: the 1st is killed, the 2nd
   ignored. The guide names no tiles here, so where to stand is from the logs. */
(() => {
  const pillar = (n, at, gone) => ({ name: `Pillar ${n}`, label: n, size: 2, look: 'pillar', path: `0:${at} ${gone}:x` });
  const corpse = (n, path) => ({ name: 'corpse', label: n, path });
  const FIRES = {
    94: '27,35 29,27 29,34 32,26 33,36 34,27 36,31', 121: '26,31 36,27 37,34', 143: '33,26 28,34 29,26',
  };
  const fires = Object.fromEntries(Object.entries(FIRES).flatMap(([t, all]) =>
    all.split(' ').map((at, i) => [`fire${t}-${i}`, { name: 'fire', label: '', look: 'fire', path: `${t}:${at}` }])));

  /* Obligator-flinch: next to him on the tick of the hit, a tile back on the others */
  const flinch = (ticks, near, back) => ticks.flatMap(t => [[t, near], [t + 1, back]]);
  /* Horn and DPS take the 1st explosion in the open */
  const OPEN = [[29, '31,25'], [33, '33,25'], [34, '35,26'], [36, '36,27'], [38, '37,29'], [40, '38,31'], [60, '38,32'], [61, '38,33']];
  const NORTH = [[64, '37,34'], [66, '36,35'], [69, '35,38'], [71, '32,38'], [91, '33,38']];   // around the 3rd pillar
  const TO_MELEE = [[95, '32,37'], [96, '32,35']];
  const HITS = [100, 105, 110, 115], BOW = [every(37, 57, 5), every(64, 89, 5), 95].flat();

  registerSim('xarth', {
    sizes: '3s', mode: 'efficient', end: 144,
    area: [22.7, 22.7, 39.3, 39.3],
    floor: [[23, 23, 39, 39]],
    tiles: {},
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
          ...flinch(HITS, '31,33', '31,34'), [118, '29,34'], [119, '28,33'], [120, '28,32'], ...flinch([135, 139, 144], '29,32', '28,32')],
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
      [0, 'Entry', 'Start'], [10, 'Pillars', 'Boss'], [26, 'Pillars', 'Bind 1', ['horn', 'dps']], [26, 'Pillars', 'Binds', 'frz'],
      [33, 'Pillars', 'Tank'], [57, 'Pillars', 'Bind 2–3', ['horn', 'dps']], [57, 'Pillars', 'Binds', 'frz'], [62, 'Pillars', 'Pillar 2'],
      [70, 'Pillars', 'Repot'], [88, 'Pillars', 'Bind 2–3', ['horn', 'dps']], [88, 'Pillars', 'Binds', 'frz'],
      [94, 'Melee', 'Start'], [116, 'Melee', 'Corpses', ['horn', 'dps']], [116, 'Melee', 'Freeze', 'frz'], [121, 'Melee', 'Corpses', 'frz'],
      [132, 'Skip', '<500', ['horn', 'dps']], [132, 'Skip', 'Freeze', 'frz'], [137, 'Skip', '<500', 'frz'],
    ],
    events: [
      [10, 25, '{horn} tanks'], [36, 56, '{frz} tanks'], [67, 87, '{dps} tanks'],
      ...[26, 57, 88].flatMap((t, i) => [[t, t + 2, 'He binds everyone'], [t + 3, t + 5, 'Fireballs'], [t + 6, t + 8, `Explosion: pillar ${i + 1} is gone`]]),
      [112, 115, 'Two corpses walk in'], [133, 136, 'Two more corpses'],
    ],
  });
})();

/* ── Bork & Smorks, 3s Efficient ──────────────────────────────────────────
   Bork's route, the fires, the bombs and the stomps are from logged rooms on
   the fire and bomb tiles, the players follow the guide's steps. Horn has Bork
   first; after the 1st stomps he goes to Frz or DPS: pick who. */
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

  registerSim('bork', {
    sizes: '3s', mode: 'efficient', end: 150,
    area: [22.7, 22.7, 39.3, 39.3],
    floor: [[24, 23, 38, 39]],
    tiles: { 'fire 1': '27,28', 'bomb 1': '32,28', 'fire 2': '33,32', 'bomb 2': '30,34' },
    npcs: {
      ...fires(26, 50, '27,28 28,28 28,29 28,30 29,29 29,30 27,27 26,27 25,26 25,25 24,26 24,25'),
      ...fires(101, 125, '33,32 34,32 34,33 34,34 35,34 35,35 36,34 36,35 33,31'),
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
        go: [[0, '19,31'], [1, '27,31'], [5, '29,30'], [8, 'fire 1'], ...TO_BOMB_1, ...flinch(STOMPS, '33,29', '33,31')],
        hit: [[5, 'Thrall'], [7, 'Elder Maul', 'smorks'], [13, 'Ralos', 'smorks'], SMORKS, ...DOWN, [[73, 78], 'Obligator', 'bork']],
      }),
      dps: either({
        go: [[0, '15,31'], [1, '27,31'], [7, '29,30'], [9, 'fire 1'], ...TO_BOMB_1, ...flinch(STOMPS.slice(0, 3), '33,29', '33,31')],
        hit: [[8, 'Elder Maul', 'smorks'], [14, 'ZCB Spec', 'smorks'], SMORKS, ...DOWN, [[72, 77], 'Obligator', 'bork']],
      }),
    },
    pick: { label: 'Who tanks 2nd?', roles: ['frz', 'dps'] },
    steps: [
      [0, 'Entry', 'Start'], [15, '1st Bomb', 'Fire'], [22, '1st Bomb', 'Bomb'], [44, '1st Bomb', 'Down'], [62, '1st Bomb', 'Stomp'],
      [79, '2nd Bomb', 'Tank', 'picked'], [79, '2nd Bomb', 'Others', 'unpicked'], [115, '2nd Bomb', 'Down'], [134, '2nd Bomb', 'Smorks'], [145, '2nd Bomb', 'End'],
    ],
    events: [
      [21, 25, 'The fire is thrown'], [42, 45, 'The bomb is thrown'], [46, 61, 'Bork is stunned'], ...STOMPS.map((t, i) => [t, t, `Stomp ${i + 1} of 4`]),
      [74, 78, 'Bork names his next target'], [96, 100, 'The fire is thrown'], [113, 116, 'The bomb is thrown'], [117, 133, 'Bork is stunned'],
      ...STOMPS2.map((t, i) => [t, t, `Stomp ${i + 1} of 4`]),
    ],
  });
})();

/* ── Archive Guardian, 3s Efficient ───────────────────────────────────────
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

  /* Horn and Frz: NE inert until dead, then him, on the way to the next door */
  const pair = plan => ({
    go: [...plan.go, ...LAP, [UP - 1, '39,36'], [DOWN2 + 1, '39,23'], [DEAD - 1, '44,19']],
    hit: [...plan.hit, ...LAP_HITS, [every(UP + 3, UP + 15, 2), 'Asc. crossbows', 'ne'], [every(UP + 17, DEAD - 4, 2), 'Asc. crossbows', 'boss'], [DEAD - 2, 'Tbow', 'boss']],
  });

  registerSim('guardian', {
    sizes: '3s', mode: 'efficient', end: DEAD + 5,
    area: [17.7, 18.7, 44.3, 39.3],
    floor: [[18, 24, 44, 39], [28, 19, 44, 23]],
    tiles: { 'west start': '28,31' },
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
      frz: pair({
        go: [[0, '22,31'], [9, '20,29'], [25, '24,31'], [33, '26,31']],
        hit: [[6, 'Ralos', 'boss'], [7, 'Thrall'], [every(12, 24, 2), 'Asc. crossbows', 'sw'], [every(26, 34, 2), 'Asc. crossbows', 'boss']],
      }),
      dps: {
        go: [[0, '21,31'], [25, '23,31'], [33, '26,31'], ...LAP, [UP - 1, '36,28'], [DOWN2 + 1, '37,23'], [DEAD - 1, '44,19']],
        hit: [[3, 'Thrall'], [every(6, 14, 2), 'Asc. crossbows', 'sw'], [every(16, 24, 2), 'Asc. crossbows', 'nw'], [every(26, 34, 2), 'Asc. crossbows', 'boss'],
          ...LAP_HITS, [every(UP + 3, DEAD - 2, 5), 'Tbow', 'boss']],
      },
    },
    steps: [
      [0, 'Entry', 'Start'], [26, 'Entry', 'Shield'], [DOWN, '1-Down', 'Down'], [UP - 1, '1-Down', '<34%'],
      [LASER - 4, '1-Down', 'Laser', 'dps'], [DOWN2, '1-Down', 'End'],
    ],
    events: [
      [5, 7, 'He wakes up'], [13, 13, 'His first hit'], [27, 28, 'SW inert is dead'], [29, 31, 'NW inert is dead'],
      [DOWN, DOWN + 3, 'He is down'], [UP, UP + 3, 'He gets up'], [LASER, LASER + 1, 'The laser hits {dps}'], [UP + 19 + 2, UP + 23, 'NE and SE inerts are dead'],
      [DOWN2, DOWN2 + 3, 'He is down again'], [DEAD, DEAD + 3, 'He is dead'],
    ],
    beams: [[LASER, LASER + 1, 'boss', 'se']],
  });
})();

/* ── Ocellus P1, 3s Efficient ─────────────────────────────────────────────
   One corner, the middle at 67%, the middle again at 25%. When he walks, cracks
   and slams is from logged rooms. The players follow the guide's steps. */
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

  /* Both cracks of a side, out of the slam and back in. venge = the slams taken on Venge */
  const around = (side, venge) => side.flatMap(([t, a, b, out]) => [[t - 3, a], [t, b], ...(venge.includes(t + 3) ? [] : [[t + 2, out], [t + 3, b]])]);
  const plan = (p, venge) => ({
    go: [...p.go, ...CORNER.map(([t, at]) => [t - 1, at]), [33, '36,43'], [34, '36,45'], ...p.toMid, ...around(MIDDLE[0], venge), ...p.follow, [MID2, '29,42'], ...around(MIDDLE[1], venge), ...p.end],
    hit: [[0, 'Thrall'], ...p.hit, [DEAD + 7, 'Thrall']],
  });

  /* Horn and DPS: a slam on Venge keeps them a tick ahead of Frz */
  const VENGE = [MID + 27, MID2 + 27];
  const vengers = [
    [every(41, 76, 5), 'Obligator', 'boss'], [[81, 90, 95], 'Tbow', 'boss'], [[86, 88], 'Asc. crossbows', 'boss'], [every(100, 125, 5), 'Obligator', 'boss'],
  ];

  registerSim('p1', {
    sizes: '3s', mode: 'efficient', end: DEAD + 10,
    area: [22.7, 32.7, 40.3, 50.3],
    floor: [[23, 33, 40, 50]],
    tiles: {},
    npcs: {
      ...shown('slam', SLAMS, 7), ...shown('crack', CRACKS, 1),
      boss: { name: 'boss', label: 'Ocellus', size: 3, path: '0:30,37 4:30,38 5:30,39 6:30,40 7:31,41 8:32,42 9:33,43 10:34,44 11:35,45 12:36,46 '
        + `${MID}:30,40 85:29,41 86:28,42 87:27,43 88:26,44 89:25,45 90:24,46 ${MID2}:30,40` },
    },
    roles: {
      horn: plan({
        go: [[0, '36,34'], [8, '36,40'], [13, '36,45']], toMid: [[38, '31,43']], follow: [[84, '27,42']], end: [[DEAD + 1, '36,37']],
        hit: [[1, 'Ralos', 'boss'], [7, 'ZCB Spec', 'boss'], [12, 'Tbow', 'boss'], [every(16, 36, 5), 'Obligator', 'boss'], ...vengers],
      }, VENGE),
      frz: plan({
        go: [[0, '29,41'], [3, '31,45'], [7, '33,47'], [12, '35,47']], toMid: [[37, '30,43']], follow: [[84, '26,43']], end: [[DEAD + 1, '35,36']],
        hit: [[[1, 6], 'ZCB Spec', 'boss'], [11, 'Tbow', 'boss'], [every(15, 35, 5), 'Obligator', 'boss'], [[41, 46, 51, 56, 61, 67, 72, 77], 'Obligator', 'boss'],
          [[82, 91, 96], 'Tbow', 'boss'], [[87, 89], 'Asc. crossbows', 'boss'], [every(101, 126, 5), 'Obligator', 'boss']],
      }, []),
      dps: plan({
        go: [[0, '36,36'], [2, '35,40'], [7, '37,44'], [13, '37,45']], toMid: [[37, '32,43']], follow: [[83, '28,41']], end: [[DEAD + 1, '37,36']],
        hit: [[[1, 6], 'ZCB Spec', 'boss'], [11, 'Tbow', 'boss'], [every(15, 35, 5), 'Obligator', 'boss'], ...vengers],
      }, VENGE),
    },
    steps: [
      [0, 'Entry', 'Start'], [13, 'Corner', 'Melee'], [32, 'Corner', 'Slam', ['horn', 'dps']],
      [MID, 'Middle — 67% and 25%', 'Melee'], [MID + 24, 'Middle — 67% and 25%', 'Slam', ['horn', 'dps']], [MID + 38, 'Middle — 67% and 25%', 'After'],
      [MID2, 'Middle — 67% and 25%', 'Melee'], [MID2 + 24, 'Middle — 67% and 25%', 'Slam', ['horn', 'dps']], [DEAD, 'Middle — 67% and 25%', 'End'],
    ],
    events: [
      [2, 5, 'Ancient censer'], [8, 10, 'Armadylean censer'], [11, 12, '{frz} {dps} Surge'], [13, 15, 'He drops melee prayer'],
      [35, 39, 'He is under 67%'], [MID + 38, MID + 39, 'Green special'], [95, 98, 'He is under 25%'],
      ...SLAMS.map(([t]) => [t - 2, t - 1, VENGE.includes(t) ? 'Venge: {horn} {dps}' : 'Slam']),
      [DEAD, DEAD + 3, 'His shield is gone'], [DEAD + 4, DEAD + 10, 'Bandosian: NW'],
    ],
  });
})();

/* ── Ocellus P2, 3s Efficient ─────────────────────────────────────────────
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

  registerSim('p2', {
    sizes: '3s', mode: 'efficient', end: 116,
    area: [20.7, 30.7, 41.3, 51.3],
    floor: [[21, 31, 41, 51]],
    tiles: TILES,
    npcs: { boss: { name: 'boss', label: 'Ocellus', size: 3, path: '0:30,40' } },
    areas: [
      [2, 116, 'portal', rects([...'nesw'].flatMap(row => SIX.map(PORTAL[row])))],
      ...QUADRANTS.flatMap(q => q.waves.flatMap(w => wave(q, w))), ...CHANGES.flatMap((t, i) => change(t, QUADRANTS[i])),
    ],
    roles: {
      horn: plan({ go: [[0, '36,37'], [4, '34,39'], [8, '33,40'], [9, '34,38'], [10, '36,36'], [11, 'skip SE']], hit: [[8, 'Elder Maul Spec', 'boss']], land: ['27,37', '23,48'] }),
      frz: plan({ go: [[0, '35,36'], [2, 'skip SE']], hit: [[8, 'Tbow', 'boss']], land: ['25,37', '24,48'] }),
      dps: plan({ go: [[0, '37,36'], [2, 'skip SE']], hit: [[8, 'Tbow', 'boss']], land: ['23,33', '25,49'] }),
    },
    steps: [
      [0, 'Entry', 'Start'], [11, 'Portals', 'Skip'], [36, 'Portals', 'New set'], [47, 'Portals', 'Skip'], [73, 'Portals', 'New set'], [84, 'Portals', 'Skip'],
    ],
    events: [
      [7, 9, 'You can hit him'], ...QUADRANTS.flatMap(q => q.waves.flatMap(([t], i) => [[t, t + 3, `Wave ${i + 1} of 5`], [t + 4, t + 4, 'Move in']])),
      ...CHANGES.flatMap(t => [[t, t + 4, 'Purple pools'], [t + 5, t + 6, 'Through the portal']]), [110, 116, 'P3 is next'],
    ],
  });
})();

/* ── Ocellus P3, 3s Efficient ─────────────────────────────────────────────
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
  const TANKS = ['horn', 'frz', 'dps'], WAIT = ['1', '2', '3'];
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
     The next quadrant always has the next colour, only the first one is luck */
  const VOIDS = {
    green: { step: 'Green', by: ['', 'horn', 'horn'], at: ['28,43', '19,44'], dies: 3, hits: [[0, 'Tbow']], skip: [0], go: [[8, '27,45'], [15, '27,46']] },
    blue: { step: 'Blue', by: ['', 'frz', 'frz'], at: ['21,44', '28,51'], dies: 4, hits: [[0, 'Shadow']], skip: [0], go: [] },
    purple: { step: 'Purple', by: ['', 'dps', 'horn'], at: ['29,50', '20,43'], dies: 4, hits: [[0, 'Asc. crossbows'], [2, 'Asc. crossbows']], skip: [0], extra: [4], go: [] },
  };
  const SHOTS = [12, 57];

  const plan = (role, colours) => {
    const go = [[0, '25,47'], [1, role === TANKS[0] ? 'tank Q1' : '1']];
    const hit = [[LAND[0] - 3, 'Thrall'], [LAND[0] + 2, role === 'horn' ? 'Kisten' : 'Elder Maul Spec', 'boss'], [LAND[0] + 17, 'Death Charge']];
    [0, 1, 2].forEach(q => {
      const s = LAND[q], e = LAND[q + 1], tank = TANKS[q] === role, last = e - 18;
      const v = q && VOIDS[colours[q - 1]], mine = v && v.by[q] === role;
      const moves = [...(tank ? TANK : REST)[q], ...(mine ? v.go : [])].map(([t, place]) => [s + t, turn(q, place)]);
      go.push(...moves.sort((a, b) => a[0] - b[0]), ...leave(q, q === 2 ? '' : TANKS[q + 1] === role ? 'tank' : 'wait'));
      const melee = every(q ? s + 2 : s + 6, last, 5).filter(t => !mine || !SHOTS.some(shot => v.skip.includes(t - s - shot)));
      if (mine) SHOTS.forEach((shot, i) => {
        melee.push(...(v.extra || []).map(t => s + shot + t));
        hit.push(...v.hits.map(([t, item]) => [s + shot + t, item, `q${q + 1}void${i + 1}`]));
      });
      if (q) hit.push([s + 8, 'Thrall'], [s + 10, 'Death Charge']);
      hit.push([melee, 'Obligator', 'boss'], [[e - 13, e - 8], 'Tbow', 'boss']);
    });
    return { go, hit };
  };

  const version = (label, ...colours) => {
    const each = f => colours.flatMap((c, i) => f(VOIDS[c], LAND[i + 1], i + 1, c));
    return {
      label,
      npcs: {
        boss: { name: 'boss', label: 'Ocellus', size: 3, path: `0:30,40 ${LAND.map((t, q) => `${t}:${area(q, '24,46', '26,48').slice(0, 2).join()}`).join(' ')}` },
        ...Object.fromEntries(each((v, s, q, c) => SHOTS.map((shot, i) => [`q${q + 1}void${i + 1}`,
          { name: 'void', label: '', size: 1, look: c, path: `${s + [3, 51][i]}:${turn(q, v.at[i])} ${s + shot + v.dies}:x` }]))),
      },
      roles: Object.fromEntries(TANKS.map(role => [role, plan(role, colours)])),
      steps: [
        [0, 'Quadrants', 'Tank', null, 'Q1'], [LAND[0], 'Quadrants', 'Start'], [LAND[0] + 22, 'Venge', 'Prio', ['horn', 'dps']], [LAND[1] - 17, 'Quadrants', 'Rotate'],
        ...each((v, s, q) => [
          [s - 2, 'Quadrants', 'Tank', null, `Q${q + 1}`], [s + 6, 'Voids', v.step, v.by[q]], [s + 22, 'Quadrants', 'Insolence'], [s + 41], [s + 51, 'Voids', v.step, v.by[q]],
          [s + 62, 'Venge', 'Prio', ['horn', 'dps']], [LAND[q + 1] - 17, 'Quadrants', 'Rotate'],
        ]),
      ],
      events: [
        ...LAND.slice(0, 3).flatMap((s, q) => [
          [s - 2, s + 2, `Q${q + 1}: {${TANKS[q]}} tanks`], [s + 3, s + 5, 'Drop your pools'], [s + 9, s + 10, 'Sweep'], [s + 19, s + 20, 'Sweep'],
          [LAND[q + 1] - 17, LAND[q + 1] - 13, `He is under ${75 - 25 * q}%`], [LAND[q + 1] - 7, LAND[q + 1] - 3, q < 2 ? 'To the next quadrant' : 'P4 is next'],
        ]),
        ...[[22, 23, 'Sawblade'], [24, 25, 'Venge: {horn} {dps}'], [26, 28, 'Prayer off'], [29, 30, 'Pray melee']].map(([a, b, text]) => [LAND[0] + a, LAND[0] + b, text]),
        ...each((v, s, q) => [
          [6, 8, `${v.step} void: {${v.by[q]}}`], [11, 15, `${v.step} void: {${v.by[q]}}`], [51, 58, `${v.step} void: {${v.by[q]}}`],
          [22, 23, 'Insolence'], [24, 26, 'Venge: {horn} {dps}'], [27, 28, 'Insolence 1 of 3'], [32, 33, 'Insolence 2 of 3'], [37, 38, 'Insolence 3 of 3'],
          [49, 50, 'Sweep'], [59, 60, 'Sweep'], [62, 65, 'Sawblade'], [66, 68, 'Prayer off'], [69, 69, 'Pray melee'], [70, 71, 'Prayer off'],
          [72, 72, 'Pray melee'], ...(q === 2 ? [[73, 74, 'Prayer off'], [75, 77, 'Pray melee']] : []),
        ].map(([a, b, text]) => [s + a, s + b, text])),
      ],
    };
  };

  registerSim('p3', {
    sizes: '3s', mode: 'efficient', end: END,
    area: [18.7, 28.7, 43.3, 53.3],
    floor: [0, 1, 2, 3].flatMap(platform),
    tiles: TILES,
    areas: [0, 1, 2].map(q => [LAND[q + 1], END, 'gone', platform(q).map(r => r.join()).join(' ')]),
    pick: { label: 'Voids in Q2 → Q3' },
    versions: {
      green: version('Green → Blue', 'green', 'blue'),
      blue: version('Blue → Purple', 'blue', 'purple'),
      purple: version('Purple → Green', 'purple', 'green'),
    },
  });
})();

/* ── Ocellus P4, 3s Efficient ─────────────────────────────────────────────
   Northeast, where P3 ends. The blasts, the halved HP and the chains come on the
   same ticks in every logged room. He dies as in a fast one. The players follow
   the guide's steps, on routes and to fragments from logged rooms. */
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
  const roles = Object.keys(ROUTES);
  const chains = (role, start, tiles, ticks) => ticks.map((t, i) => [t, t + 1, 'chain', `${turn([start, ...tiles][i])},${turn([start, ...tiles][i])}`, role]);

  registerSim('p4', {
    sizes: '3s', mode: 'efficient', end: END,
    area: [32.7, 42.7, 43.3, 53.3],
    floor: [[33, 43, 43, 53]],
    tiles: {},
    npcs: {
      boss: { name: 'boss', label: 'Ocellus', size: 3, path: `0:36,46 ${DEAD}:x` },
      void1: { name: 'void', label: '', size: 1, look: 'purple', path: `63:${turn('29,48')}` },
      void2: { name: 'void', label: '', size: 1, look: 'purple', path: `63:${turn('21,43')}` },
      ...Object.fromEntries(roles.map(r => [`${r}Fragment`, { name: 'fragment', label: '', size: 1, look: 'green', only: r,
        path: `${HALVED[0] + 1}:${turn(ROUTES[r].fragment[0])} ${ROUTES[r].fragment[1]}:x ${HALVED[1] + 1}:${turn(ROUTES[r].walk2[5])} 55:x` }])),
    },
    areas: [
      ...[[HALVED[0], 25], [HALVED[2], END]].map(([from, to]) => [from, to, 'wave', box(23, 45, 27, 49)]),
      [HALVED[1], 56, 'wave', [box(19, 43, 29, 44), box(19, 50, 29, 53), box(19, 45, 22, 49), box(28, 45, 29, 49)].join(' ')],
      ...roles.flatMap(r => [...chains(r, ROUTES[r].from, ROUTES[r].walk, WALK), ...chains(r, ROUTES[r].stand, ROUTES[r].walk2, WALK2)]),
    ],
    roles: Object.fromEntries(roles.map(r => {
      const { from, walk, back, walk2, away } = ROUTES[r];
      return [r, {
        go: at([[0, '27,47'], [4, from], ...walk.map((place, i) => [WALK[i], place]), ...back, ...walk2.map((place, i) => [WALK2[i], place]), [66, away]]),
        hit: [[3, 'Obligator', 'boss'], [8, 'ZCB Spec', 'boss'], [9, 'Thrall'], [every(14, 24, 2), 'Tbow', 'boss'],
          [29, 'Kisten', 'boss'], [[33, 38, 43, ...every(45, 55, 2), 60], 'Obligator', 'boss'], [[65, 70], 'Tbow', 'boss']],
      }];
    })),
    steps: [
      [0, 'Procedure', 'Pre', ['horn', 'dps']], [0, 'Procedure', 'Melee', 'frz'], [2, 'Procedure', 'Melee', ['horn', 'dps']], [4, 'Procedure', 'Range'],
      [25, 'Procedure', 'Melee|2'], [62, 'Procedure', 'Again'],
    ],
    events: [
      [0, 2, 'Venge: {horn} {dps}'], [4, 6, 'Off his tiles'], ...HALVED.map(t => [t, t + 2, 'Your HP is halved']),
      [13, 24, 'Walk to your fragment'], [25, 28, 'Surge potion'], [44, 55, 'Walk to your fragment'],
      ...BLAST.flatMap(t => [[t - 4, t - 1, 'Pray against the blast'], [t, t + 1, 'Void Blast']]),
      [63, 65, 'Purple voids'], [DEAD, END, 'He is dead'],
    ],
  });
})();
