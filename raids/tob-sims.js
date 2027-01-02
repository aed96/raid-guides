/* ═══ Theatre of Blood: simulations ══════════════════════════════════════
   The format is explained at the top of sim.js. The text of every step
   comes from raids/tob.js: change it there, not here. */

const TOB_3S = { sizes: '3s', mode: 'efficient' };
const TOB_4S = { sizes: '4s', mode: 'efficient' };
const TOB_5S = { sizes: '5s', mode: 'efficient' };

/* ── Verzik P1, 3s to 5s Efficient ────────────────────────────────────────
   Every hit is on the tick the guide's own chart gives it. Where to stand
   and the way behind the pillar and back are from logged rooms. */
(() => {
  const pillar = at => ({ name: 'pillar', label: '', size: 3, look: 'pillar', path: `0:${at}` });
  const IN = '30,34', SHOOT = '28,29';   // next to her · where the ranged hits are taken from
  const out = t => [[t, '30,32'], [t + 1, '29,30'], [t + 2, '27,29'], [t + 3, 'Pillar']];   // hides 3 ticks later
  const run = t => [[t, '30,32'], [t + 1, '28,30'], [t + 2, 'Pillar']];                      // the same in 2
  const back = t => [[t, '28,31'], [t + 1, '29,33'], [t + 2, IN]];
  const nearer = at => [[at - 1, '28,31'], [at + 1, '29,33'], [at + 2, IN]];         // the BP reaches 5 tiles
  const ATTACKS = [19, 33, 47, 61];
  const ROOM = {
    part: 'P1', end: 62,
    area: [21.7, 22.7, 42.3, 40.3],
    floor: [[20, 15, 44, 34]],
    tiles: { Pillar: '26,29' },
    npcs: { nw: pillar('25,30'), w: pillar('25,24'), ne: pillar('37,30'), e: pillar('37,24'), verzik: { name: 'Verzik', size: 5, path: '0:30,35' } },
    events: ATTACKS.map(t => [t, t + 1, 'Verzik attacks']),
  };

  registerSim('verzik', {
    ...TOB_3S, ...ROOM,
    roles: {
      mage: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(25), ...out(44), [48, SHOOT], ...back(49)],
        hit: [[[11, 20, 24], 'Dawnbringer', 'verzik'], [48, 'Tome', 'verzik'], [[1, 6, 15, 28, 33, 38, 43, 51, 56, 61], 'Scythe', 'verzik']] },
      rdps: { go: [[0, IN], ...out(30), [34, SHOOT], ...back(35), ...out(44), [48, SHOOT], ...back(49)],
        hit: [[[6, 30, 34, 56], 'Dawnbringer', 'verzik'], [48, 'Tome', 'verzik'], [[1, 10, 15, 20, 25, 38, 43, 51, 60], 'Scythe', 'verzik']] },
      mdps: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(21)],
        hit: [[[1, 43, 47, 51], 'Dawnbringer', 'verzik'], [20, 'Tome', 'verzik'], [[5, 10, 15, 23, 28, 33, 38, 55, 60], 'Scythe', 'verzik']] },
    },
    steps: [
      [0, 'P1', 'Start'], [16, 'P1', 'Pillar', ['mage', 'mdps']], [16, 'P1', 'Tank', 'rdps'], [21, 'P1', 'After', 'mdps'],
      [30, 'P1', 'Pillar', 'rdps'], [44, 'P1', '2nd pillar', ['mage', 'rdps']],
    ],
  });

  registerSim('verzik', {
    ...TOB_4S, ...ROOM,
    roles: {
      mage: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(21)],
        hit: [[[1, 43, 47], 'Dawnbringer', 'verzik'], [20, 'Ayak', 'verzik'], [[5, 10, 15, 23, 28, 33, 38, 51, 56, 61], 'Scythe', 'verzik']] },
      mfrz: { go: [[0, IN], ...out(15), [20, SHOOT], ...back(25), ...run(59)],
        hit: [[[16, 20, 24], 'Dawnbringer', 'verzik'], [[1, 6, 11, 28, 33, 38, 43, 48, 53, 58], 'Scythe', 'verzik']] },
      rdps: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(22), ...out(58)],
        hit: [[[11, 29, 33], 'Dawnbringer', 'verzik'], [[20, 22], 'Asc. crossbows', 'verzik'], [[1, 6, 15, 24, 37, 42, 47, 52, 57], 'Scythe', 'verzik']] },
      mdps: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(21)],
        hit: [[[6, 38, 52, 56], 'Dawnbringer', 'verzik'], [20, 'Ayak', 'verzik'], [[1, 10, 15, 23, 28, 33, 42, 47, 60], 'Scythe', 'verzik']] },
    },
    steps: [
      [0, 'P1', 'Start'], [16, 'P1', 'Pillar', ['mage', 'rdps', 'mdps']], [17, 'P1', 'Pillar', 'mfrz'],
      [21, 'P1', 'After', ['mage', 'mdps']], [23, 'P1', 'After', 'rdps'], [25, 'P1', 'After', 'mfrz'], [47, 'P1', 'Tank', 'mfrz'],
    ],
  });

  registerSim('verzik', {
    ...TOB_5S, ...ROOM,
    roles: {
      mage: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(21), ...out(30), ...nearer(35)],
        hit: [[[1, 47, 51], 'Dawnbringer', 'verzik'], [20, 'Ayak', 'verzik'], [35, 'BP', 'verzik'], [[5, 10, 15, 24, 29, 37, 42, 55, 60], 'Scythe', 'verzik']] },
      mfrz: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(21), ...out(58)],
        hit: [[[11, 29, 33], 'Dawnbringer', 'verzik'], [20, 'Ayak', 'verzik'], [[1, 6, 15, 24, 37, 42, 47, 52, 57], 'Scythe', 'verzik']] },
      rdps: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(25), ...out(44), [48, SHOOT], ...back(49), ...out(58)],
        hit: [[[16, 20, 24], 'Dawnbringer', 'verzik'], [48, 'Ayak', 'verzik'], [[1, 6, 11, 28, 33, 38, 43, 52, 57], 'Scythe', 'verzik']] },
      mdps: { go: [[0, IN], ...out(16), ...nearer(21)],
        hit: [[[6, 38, 42], 'Dawnbringer', 'verzik'], [21, 'BP', 'verzik'], [[1, 10, 15, 23, 28, 33, 46, 51, 56, 61], 'Scythe', 'verzik']] },
      mdps2: { go: [[0, IN], ...out(16), [20, SHOOT], ...back(21), ...out(30), [34, SHOOT], ...back(35), ...out(44), ...nearer(49), ...run(59)],
        hit: [[1, 'Claw', 'verzik'], [[20, 34], 'Ayak', 'verzik'], [49, 'BP', 'verzik'], [[56, 60], 'Dawnbringer', 'verzik'], [[5, 10, 15, 24, 29, 38, 43, 51], 'Scythe', 'verzik']] },
    },
    steps: [
      [0, 'P1', 'Start'], [16, 'P1', 'Pillar', ['mage', 'mfrz', 'mdps', 'mdps2']], [17, 'P1', 'Pillar', 'rdps'], [25, 'P1', 'After', 'mfrz'],
      [30, 'P1', '2nd pillar', ['mage', 'mdps2']], [44, 'P1', '2nd pillar', 'rdps'], [44, 'P1', '3rd pillar', 'mdps2'], [47, 'P1', 'Tank', 'mdps'],
    ],
  });
})();

/* ── Verzik P2, 3s to 5s Efficient ────────────────────────────────────────
   She attacks every 4 ticks. Crabs, purple crab and red crabs are from logged
   rooms, and so are the two routes, one tile a tick. When the crabs come and who
   is on which side differs per raid: here on tick 19, a freezer on each side.
   DC = who kills the purple crab for Death Charge: {mdps} in 3s and 4s, {mdps2} in 5s.
   late = how many ticks later than in 4s the 1st reds come: in 3s one of her attacks. */
const verzikP2 = (size, late, versions) => {
  const CRABS = 19, REDS = 83 + late, REDS2 = REDS + 44, DEAD = REDS2 + 21;
  const then = ticks => ticks.map(t => t + late);
  const TILES = {
    'w:0': '28,29', 'w:1': '31,29', 'w:2': '30,26', 'w:3': '28,27', 'w:4': '30,29', 'w:5': '28,31', 'w:6': '29,26',
    'e:0': '36,29', 'e:1': '35,26', 'e:2': '36,25', 'e:3': '34,23', 'e:4': '32,22', 'e:5': '36,25',
  };
  const west = { in: '30,27', out: 'w:0', red: '29,27', late: '29,27', boak: [
    [22, 'w:1'], [23, '31,28'], [25, 'w:2'], [26, 'w:3'], [27, 'w:4'], [28, '31,28'],
    [29, '29,30'], [30, 'w:5'], [31, '30,29'], [32, '31,28'], [34, 'w:6'], [35, '30,27'], [38, 'w:0'],
  ] };
  const east = { in: '34,27', out: 'e:0', red: '34,27', late: '35,27', boak: [
    [22, 'e:1'], [23, '34,26'], [26, 'e:2'], [27, 'e:3'], [28, '33,24'],
    [30, 'e:4'], [31, '34,23'], [32, 'e:5'], [33, '34,25'], [34, '36,23'], [35, '34,25'], [38, '36,27'],
  ] };
  /* Away on the tick before each of her attacks, back in on the attack */
  const cycle = (side, from, to) => every(from, to, 4).flatMap(t => [[t, side.out], [t + 1, side.in]]);
  const plan = (side, role, DC) => {
    const lunar = /dps/.test(role), red = side === west ? 'redW' : 'redE';
    const first = role === DC ? [40, 45, 51, 56, 61, 67, 72, 77] : [39, 44, 49, 55, 60, 65, 71, 76, 81];
    if (late) first.push(first[first.length - 1] + 6);
    return {
      go: [[0, side.out], [1, side.in], ...cycle(side, 2, 18), ...side.boak, [39, side.in], ...cycle(side, 42, REDS - 1),
        [REDS + 2, side.red], [REDS + 9, side.in], [REDS + 11, side.out], [REDS + 12, side.in], ...cycle(side, REDS + 19, REDS + 35), [REDS + 39, side.late], [REDS + 40, side.in],
        [REDS2 + 1, lunar ? side.red : side.out], [REDS2 + 9, side.in], [REDS2 + 11, side.out], [REDS2 + 12, side.in], [REDS2 + 19, side.out], [REDS2 + 20, side.in]],
      hit: [
        ...(lunar ? [[3, 'Thrall']] : []), ...(role === DC ? [[9, 'Death Charge'], [38, 'BP', 'purple']] : []),
        [[1, 7, 12, 17, 23, 28, 33, ...first], 'Scythe', 'verzik'],
        [REDS + (late && role !== DC ? 5 : 3), 'Scythe', red], [then([93, 98, 103]), 'Scythe', 'verzik'], [108 + late, 'Claw', 'verzik'], [then([112, 117]), 'Scythe', 'verzik'], [122 + late, 'Scythe', red],
        ...(lunar ? [[REDS2 + 3, 'Scythe', red + '2'], [REDS2 + 8, 'Death Charge']] : []),
        [[REDS2 + 10, REDS2 + 15, REDS2 + 20], 'Scythe', 'verzik'],
      ],
    };
  };
  const red = path => ({ name: 'red crab', label: 'Red', size: 2, look: 'bomb', path: path.replace(/\d+(?=:)/g, t => +t + late) });
  const crab = (look, path) => ({ name: 'crab', label: '', look, path });
  const NPCS = {
    redW: red('83:27,26 95:27,27 96:28,27 102:29,26 103:29,25 110:28,24 117:28,25 118:28,26 119:28,27 120:28,28 125:x'),
    redE: red(late ? '83:35,26 92:36,27 93:37,28 94:38,28 121:37,28 122:36,28 127:x' : '83:35,26 87:36,27 88:37,28 89:38,28 121:37,28 122:36,28 127:x'),
    redW2: red('127:27,26 148:x'), redE2: red('127:35,26 148:x'),
    verzik: { name: 'Verzik', size: 3, path: `0:31,25 ${DEAD}:x` },
    ...(size !== TOB_3S && { c1: crab('', '19:43,22 22:42,23 23:41,24 24:40,25 25:39,26 26:38,26 27:37,25 32:x') }),   // 3 crabs at most in 3s
    c2: crab('green', '19:21,27 22:22,27 23:23,26 24:24,26 25:25,26 26:26,26 27:27,25 28:28,24 29:29,24 30:30,24 31:31,23 36:x'),
    c3: crab('', '19:40,27 22:39,27 23:38,26 24:37,26 25:36,26 26:35,26 31:x'),
    c4: crab('blue', '19:31,32 22:30,31 23:29,31 29:x'),
  };
  const version = (label, w, e, DC) => {
    const all = ['mage', 'mfrz', 'rdps', 'mdps', 'mdps2'].filter(r => [...w, ...e].includes(r)), lunar = all.filter(r => /dps/.test(r));
    return {
      label,
      // the purple crab spawns on either side: here on the side of the one who kills it
      npcs: { ...NPCS, purple: { name: 'purple crab', label: '', look: 'purple', path: `25:${w.includes(DC) ? '27,28' : '35,28'} 39:x` } },
      roles: Object.fromEntries(all.map(r => [r, plan(w.includes(r) ? west : east, r, DC)])),
      steps: [
        [0, 'P2', 'Spells', lunar], [0, 'P2', 'Side', ['mage', 'mfrz']], [4, 'P2', 'Side', lunar], [7, 'P2', 'Cycle'],
        [15, 'P2 — West Boak', 'Wait', w], [CRABS, 'P2 — West Boak', '1', w, 'Boak 1'], [24, 'P2 — West Boak', '2–4', w, 'Boak 2–4'], [29, 'P2 — West Boak', '5–6', w, 'Boak 5–6'],
        [15, 'P2 — East Boak', 'Wait', e], [CRABS, 'P2 — East Boak', '1', e, 'Boak 1'], [24, 'P2 — East Boak', '2–3', e, 'Boak 2–3'], [29, 'P2 — East Boak', '4–5', e, 'Boak 4–5'],
        [36, 'P2', 'Cycle'], [REDS, 'P2 — Reds Skip', 'Bouncetech'], [99 + late, 'P2 — Reds Skip', 'Spec'], [109 + late, 'P2 — Reds Skip', 'Over 4%'], [REDS2, 'P2 — Reds Skip', '2nd reds'],
      ],
    };
  };

  const ROOM = {
    part: 'P2', end: DEAD + 1,
    area: [20.7, 20.7, 43.3, 33.3],
    floor: [[20, 15, 44, 34]],
    tiles: TILES,
    pick: { label: 'Who goes west?' },
    events: [
      [CRABS, CRABS + 2, 'Crabs spawn'], [25, 27, 'The purple crab spawns'], [REDS, REDS + 9, 'Red crabs: she stops attacking'], [REDS2, REDS2 + 9, 'Red crabs again'],
      ...[every(3, REDS - 4, 4), every(REDS + 12, REDS + 40, 4), every(REDS2 + 12, REDS2 + 20, 4)].flat().map(t => [t, t, 'Verzik attacks']),
    ],
  };

  registerSim('verzik', { ...size, ...ROOM, versions: Object.fromEntries(Object.entries(versions).map(([id, v]) => [id, version(...v)])) });
};
verzikP2(TOB_3S, 4, {
  mdps: ['MDPS', ['mdps'], ['mage', 'rdps'], 'mdps'],
  mage: ['Mage + MDPS', ['mage', 'mdps'], ['rdps'], 'mdps'],
});
verzikP2(TOB_4S, 0, {
  mage: ['SFrz + MDPS', ['mage', 'mdps'], ['mfrz', 'rdps'], 'mdps'],
  mfrz: ['NFrz + RDPS', ['mfrz', 'rdps'], ['mage', 'mdps'], 'mdps'],
});
verzikP2(TOB_5S, 0, {
  mage: ['SFrz + MDPS 1', ['mage', 'mdps'], ['mfrz', 'rdps', 'mdps2'], 'mdps2'],
  mfrz: ['NFrz + RDPS + MDPS 2', ['mfrz', 'rdps', 'mdps2'], ['mage', 'mdps'], 'mdps2'],
});

/* ── Verzik P3, 3s to 5s Efficient ────────────────────────────────────────
   Crabs on tick 34, webs on tick 70: the same in every logged room. Both routes
   and the lap around her during webs are from those rooms, tick by tick.
   5s runs the webs counter-clockwise. No logged raid did, so from tile 3 (tank) and
   tile 6 (the others) on, tiles and ticks are from the user's two videos. */
(() => {
  const CRABS = 34, WEBS = 70, DEAD = 95;
  const MELEE = every(71, 86, 5), LAST = [91, 'Claw', 'verzik'];
  const DUCK = [...[5, 12, 19, 26, 33].flatMap(t => [[t, '35,27'], [t + 1, 'duck']]), [39, '36,25'], [40, 'd:1'], [41, '34,22'], [43, 'd:2'], [44, 'd:3']];
  const BOAK = [[7, 'b:1'], [39, '29,28'], [40, 'b:2'], [42, '30,28'], [43, 'b:3'], [44, '30,30'], [45, 'b:4'], [46, '29,30'], [47, 'b:5'], [48, '29,29'], [49, 'b:6']];

  const LAP = [[72, '28,20'], [74, '28,24'], [77, '28,28'], [79, '32,28'], [82, '36,28'], [84, '36,24'], [87, '36,20'], [89, '32,20'], [92, '28,20']];
  const REGULAR = {
    her: '47:30,22 48:30,21 69:29,21',
    tank: [[46, '32,20'], [47, '3t'], [48, '30,20'], [50, '32,20'], [54, '32,21'], [55, '32,20'], [61, '32,21'], [62, '32,20'], [68, '32,21'], [69, '32,20'], ...LAP],
    team: [[50, '29,26'], [52, '29,22'], [55, '31,20'], [57, '32,20'], ...LAP],
    scythe: [63], fill: [68, 'Ayak', 'verzik'],
    tankSteps: [[43, 'P3 — Ducktank', '2–3', 'picked', 'Duck 2–3'], [59, 'P3 — Ducktank', 'Fill', 'picked']],
    teamSteps: [[WEBS]],
  };

  /* One hit on the middle tile of each side: south, east, north, west. The tank joins on the east side */
  const ROUND = [[57, '28,20'], [59, '32,20'], [62, '36,20'], [64, '36,24'], [67, '36,28'], [69, '32,28'], [72, '28,28'], [74, '28,24'],
    [77, '28,20'], [79, '32,20'], [82, '36,20'], [84, '36,24'], [87, '36,28'], [89, '32,28'], [92, '28,28']];
  const CCW = {
    her: '47:29,22 48:29,21',
    tank: [[46, '31,20'], [47, 'drag'], [48, '29,20'], [50, '33,20'], [54, '34,21'], [55, '34,20'], [61, '35,21'], [62, '36,21'], ...ROUND.filter(([t]) => t >= 64)],
    team: [[52, '28,24'], ...ROUND],
    scythe: [66], fill: [63, 'Ayak', 'verzik'],
    tankSteps: [[43, 'P3 — CCW Webs, Tank', 'Drag', 'picked'], [48, 'P3 — CCW Webs, Tank', 'East', 'picked'], [56, 'P3 — CCW Webs, Tank', 'Fill', 'picked'], [64, 'P3 — CCW Webs, Tank', 'Webs', 'picked']],
    teamSteps: [[50, 'P3 — CCW Webs, Non-Tank', 'Boak', 'unpicked', 'After boak'], [52, 'P3 — CCW Webs, Non-Tank', 'Start', 'unpicked', 'West side'], [57, 'P3 — CCW Webs, Non-Tank', 'Webs', 'unpicked']],
  };

  const player = (start, webs) => ({
    go: [[0, start], ...BOAK, ...webs.team],
    hit: [[[...every(1, 66, 5), ...MELEE], 'Scythe', 'verzik'], LAST],
    picked: {
      go: [[0, start], [2, 'duck'], ...DUCK, ...webs.tank],
      hit: [[[1, 6, 11, 16, 21, 27, 32, 37, 42, 48, 53, 58, ...webs.scythe, ...MELEE], 'Scythe', 'verzik'], webs.fill, LAST],
    },
  });
  const crab = (look, path) => ({ name: 'crab', label: '', look, path });

  const START = { mage: '28,25', mfrz: '31,30', rdps: '34,30', mdps: '36,26' };

  const THREE = { ...REGULAR, fill: [68, 'Tome', 'verzik'] };

  for (const [size, start, webs] of [[TOB_3S, { mage: '36,28', rdps: '36,26', mdps: '28,25' }, THREE], [TOB_4S, START, REGULAR], [TOB_5S, { ...START, mdps2: '33,22' }, CCW]]) registerSim('verzik', {
    ...size, part: 'P3', end: DEAD,
    roles: Object.fromEntries(Object.entries(start).map(([r, at]) => [r, player(at, webs)])),
    area: [20.7, 15.7, 43.3, 33.3],
    floor: [[20, 15, 44, 34]],
    tiles: {
      'b:1': '31,30', 'b:2': '28,27', 'b:3': '32,30', 'b:4': '28,30', 'b:5': '31,30', 'b:6': '28,27',
      duck: '36,27', 'd:1': '34,23', 'd:2': '35,22', 'd:3': '32,22', ...(webs === CCW ? { drag: '29,18' } : { '3t': '30,18' }),
    },
    npcs: {
      verzik: { name: 'Verzik', size: 7, path: `0:29,23 ${webs.her} ${DEAD - 1}:x` },
      // 1 or 2 crabs in 3s
      ...(size !== TOB_3S && { c1: crab('blue', '34:43,22 37:42,23 38:41,24 39:40,25 40:39,26 41:38,27 42:37,27 43:36,28 44:35,29 45:34,30 46:33,30 47:32,30 52:x'),
      c2: crab('', '34:40,27 37:39,27 38:38,28 39:37,29 40:36,28 41:35,27 42:34,27 43:33,28 44:32,28 49:x') }),
      c3: crab('blue', '34:41,31 37:40,30 38:39,30 40:37,30 41:36,29 42:35,28 43:34,27 44:33,28 45:32,28 46:31,28 47:30,29 52:x'),
      c4: crab('', '34:31,32 37:32,31 38:31,31 44:x'),
    },
    pick: { label: 'Who tanks?' },
    steps: [
      [0, 'P3', 'Start'],
      [9, 'P3 — Ducktank', 'Tank', 'picked'], [CRABS + 4, 'P3 — Ducktank', '1', 'picked', 'Duck 1'], ...webs.tankSteps,
      [9, 'P3 — Non-Tank Boak', '1', 'unpicked', 'Boak 1'], [CRABS + 4, 'P3 — Non-Tank Boak', '2', 'unpicked', 'Boak 2'], [42, 'P3 — Non-Tank Boak', '3–4', 'unpicked', 'Boak 3–4'], [47, 'P3 — Non-Tank Boak', '5–6', 'unpicked', 'Boak 5–6'],
      ...webs.teamSteps,
    ],
    events: [
      ...every(6, 62, 7).filter(t => t !== CRABS).map(t => [t, t, 'Verzik attacks']),
      [CRABS, CRABS + 2, 'Verzik attacks, crabs spawn'], [CRABS + 3, CRABS + 4, 'The crabs start moving'], [WEBS, DEAD - 2, 'Webs'],
    ],
  });
})();

/* ── Xarpus, 3s to 5s Efficient ───────────────────────────────────────────
   The exhumeds are those of one logged room per size, and the players take them by
   the guide's rules. In 5s there are 3 more, so he stands up 12 ticks later. In 3s there
   are 12, one every 8 ticks instead of 4, and the three walk as they did in that room.
   He spits every 4 ticks, from 9 ticks after he stands up. */
(() => {
  /* Where each side stands: next to him, away from the acid (one tile over each time it lands
     there: acid stays), and the tile for the 4th hit.
     Then the safe tile per quarter, for when he stares */
  const north = { in: '36,38', out: ['37,40', '36,40', '35,40', '34,40'], rag: '34,38', ne: '35,38', nw: '33,38', sw: '31,34', se: '35,32' };
  const west = { in: '31,33', out: ['29,31', '29,32', '29,33', '29,34'], rag: '31,35', ne: '35,38', nw: '31,36', sw: '31,34', se: '35,32' };
  const south = { in: '32,32', out: ['31,30', '32,30', '33,30', '34,30'], rag: '34,32', ne: '37,36', nw: '31,36', sw: '33,32', se: '35,32' };
  const east = { in: '37,33', out: ['39,33', '39,32', '38,31'], rag: '37,35', ne: '37,36', nw: '33,38', sw: '33,32', se: '37,34' };
  const northWest = { in: '31,37', out: ['29,37', '29,38', '29,39'], rag: '31,35', ne: '36,38', nw: '32,38', sw: '31,33', se: '36,32' };
  /* gap = ticks between exhumeds. ralos = who adds one. claw = who claws after the screech. hit5 = the quick hit of Hit 5 */
  const THREE = {
    ...TOB_3S, side: { mage: north, rdps: west, mdps: south }, up: 116, gap: 8,
    maul: ['mage', 'rdps', 'mdps'], ralos: ['mage', 'mdps'], claw: ['rdps'], hit5: {},
    exhumed: '40,41 38,34 28,30 27,28 36,31 31,28 37,42 38,32 29,30 32,40 35,39 39,28',
    go: {
      mage: [[2, '35,36'], [8, '37,36'], [9, '40,41'], [20, '34,40'], [24, '32,39'], [33, '34,40'], [41, '32,39'], [42, '35,38'], [48, '37,38'], [54, '38,35'], [58, '37,42'], [70, '34,39'], [75, '32,40'], [90, '34,39'], [91, '35,39']],
      rdps: [[2, '27,28'], [6, '28,32'], [8, '30,37'], [13, '30,34'], [20, '30,36'], [21, '29,33'], [25, '28,30'], [34, '27,28'], [44, '30,35'], [50, '30,33'], [51, '31,38'], [59, '31,36'], [61, '30,34'], [73, '29,30'], [85, '32,30'], [97, '30,31'], [99, '34,32'], [101, '31,35']],
      mdps: [[2, '35,34'], [5, '36,31'], [16, '35,30'], [17, '38,34'], [29, '37,31'], [34, '33,30'], [37, '37,31'], [39, '38,32'], [41, '36,31'], [50, '34,31'], [51, '31,28'], [60, '35,30'], [64, '36,30'], [65, '38,32'], [74, '39,35'], [90, '37,37'], [91, '39,35'], [98, '39,28']],
    },
    steps: [[0, 'P1 — Exhumed', 'Position']],
  };
  const FOUR = {
    ...TOB_4S, gap: 4, ralos: ['mage', 'mfrz'], claw: ['mfrz', 'rdps', 'mdps'], hit5: { rdps: 'Asc. crossbows' }, side: { mfrz: north, mage: south, mdps: east, rdps: west }, up: 84,
    maul: ['mage', 'rdps', 'mdps'],
    exhumed: '40,37 38,33 30,36 32,42 28,40 36,41 30,38 28,37 31,29 35,38 41,28 28,40 27,30 28,31 41,39',
    go: {
      mage: [[3, '37,38'], [9, '40,37'], [19, '37,38'], [21, '32,42'], [31, '31,32'], [33, '30,38'], [43, '37,38'], [45, '35,38'], [55, '37,38'], [61, '28,31'], [71, '31,32']],
      mfrz: [[3, '30,39'], [17, '30,36'], [27, '31,32'], [29, '36,41'], [39, '37,38'], [41, '35,36'], [44, '37,38'], [45, '37,32'], [49, '41,28'], [59, '37,32'], [61, '35,34'], [64, '37,32'], [65, '41,39'], [75, '37,38']],
      rdps: [[3, '31,32'], [25, '28,40'], [35, '31,32'], [37, '28,37'], [47, '30,39'], [53, '28,40'], [63, '30,39']],
      mdps: [[3, '37,32'], [13, '38,33'], [23, '37,32'], [25, '35,34'], [28, '37,32'], [29, '35,34'], [32, '37,32'], [41, '31,29'], [51, '31,32'], [57, '27,30'], [67, '37,32']],
    },
    steps: [[0, 'P1 — Exhumed', 'Start'], [24, 'P1 — Exhumed', '1st'], [28, 'P1 — Exhumed', '2nd'], [35, 'P1 — Exhumed', 'Swap']],
  };
  /* The floater was middle at Sotetseg: {mdps} here, as in the Sotetseg simulation */
  const FIVE = {
    ...TOB_5S, gap: 4, ralos: ['mage', 'mfrz'], claw: ['mage', 'mfrz', 'rdps', 'mdps', 'mdps2'], hit5: { rdps: 'Asc. crossbows' }, side: { mfrz: northWest, mage: east, mdps: south, rdps: west, mdps2: north }, up: 96,
    maul: ['rdps', 'mdps', 'mdps2'],
    exhumed: '39,28 35,39 27,34 36,30 36,28 33,39 29,42 37,34 27,40 39,40 38,37 29,42 33,28 41,30 34,32 27,29 35,31 37,33',
    go: {
      mage: [[3, '37,38'], [13, '35,39'], [23, '37,38'], [45, '39,40'], [55, '34,32'], [77, '37,33']],
      mfrz: [[3, '31,38'], [17, '27,34'], [27, '31,38'], [29, '33,39'], [39, '34,32'], [41, '27,40'], [51, '31,38'], [53, '29,42'], [63, '31,38']],
      rdps: [[3, '31,32'], [17, '27,34'], [19, '31,32'], [57, '33,28'], [67, '34,32'], [69, '27,29'], [79, '31,32']],
      mdps: [[3, '34,32'], [25, '36,28'], [35, '37,32'], [37, '37,34'], [47, '37,32'], [57, '33,28'], [59, '37,32'], [61, '41,30'], [71, '37,32'], [73, '35,31'], [83, '34,32']],
      mdps2: [[3, '37,32'], [9, '39,28'], [19, '37,32'], [21, '36,30'], [31, '34,32'], [33, '29,42'], [43, '34,32'], [49, '38,37'], [59, '37,38']],
    },
    steps: [[0, 'P1 — Exhumed', 'Start'], [8, 'P1 — Exhumed', '1st'], [16, 'P1 — Exhumed', 'Between 2'], [20, 'P1 — Exhumed', '3rd'], [24, 'P1 — Exhumed', '2nd', null, 'Same corner']],
  };

  /* Everyone steps away 2 ticks after every spit, or stays when a hit falls on that tick. The acid
     lands 2 ticks later where one of them stood, here each in turn. ticks = when they step away */
  const spits = (side, ticks, hits) => ticks.map((t, i) => {
    const role = Object.keys(side)[i % Object.keys(side).length];
    return { t, role, rag: hits[role].includes(t) };
  });
  const away = (side, acid, role, t) => side[role].out[acid.filter(a => a.role === role && !a.rag && a.t < t).length];
  const dodge = (side, acid, role, hits, from, to) => every(from, to, 4).flatMap(t =>
    hits.includes(t) ? [[t - 2, side[role].rag], [t + 1, side[role].in]] : [[t, away(side, acid, role, t)], [t + 1, side[role].in]]);
  const pools = (side, acid, first) => Object.fromEntries(acid.map(a => ['acid' + a.t, {
    name: 'acid', label: '', look: 'green', path: `${a.t + (a.t === first ? 4 : 2)}:${a.rag ? side[a.role].rag : away(side, acid, a.role, a.t)}`,
  }]));

  /* The screech is on tick 20 here. From 8 ticks after it he stares at a quarter of the
     room and turns every 8 ticks: which quarter is random. Everyone goes to the quarter he
     stares at now, because his next one is always another. */
  const SCREECH = 20, STARE = ['ne', 'nw', 'sw', 'se', 'ne'];
  const QUARTER = { ne: '35,36,41,42', nw: '27,36,33,42', sw: '27,28,33,34', se: '35,28,41,34' };

  for (const { side, up, gap, maul, ralos, claw: claws, hit5, exhumed, go, steps, ...size } of [THREE, FOUR, FIVE]) {
    const ROLES = Object.keys(side), ROOM = { ...size, area: [25.7, 26.7, 42.3, 43.3], floor: [[27, 28, 41, 42]], tiles: {} };
    const SPIT = up + 9, second = r => up + (maul.includes(r) ? 7 : 6);   // the maul is 6 ticks, the Scythe 5
    const RALOS = Object.fromEntries(ralos.map(r => [r, second(r)])), LUNAR = ROLES.filter(r => /dps/.test(r));
    const HITS = Object.fromEntries(ROLES.map(r => [r, every(RALOS[r] ? RALOS[r] + 6 : up + 7, up + 43, 5)]));
    const acid = spits(side, every(up + 7, up + 39, 4), Object.fromEntries(ROLES.map(r => [r, [up + 7, ...HITS[r]]])));

    registerSim('xarpus', {
      ...ROOM, part: 'P1–P2', end: up + 44,
      npcs: {
        ...Object.fromEntries(exhumed.split(' ').map((at, i) => ['ex' + i, { name: 'exhumed', label: '', look: 'crack', path: `${8 + gap * i}:${at} ${19 + gap * i}:x` }])),
        ...pools(side, acid, up + 7),
        p1: { name: 'Xarpus', size: 3, path: `0:33,34 ${up}:x` }, xarpus: { name: 'Xarpus', size: 5, path: `${up}:32,33` },
      },
      roles: Object.fromEntries(ROLES.map(r => [r, {
        go: [[0, '34,30'], ...go[r], [up - 7, side[r].rag], [up + 8, side[r].in], ...dodge(side, acid, r, HITS[r], up + 11, up + 43)],
        hit: [...(LUNAR.includes(r) ? [[up - 5, 'Thrall']] : []), [up + 1, maul.includes(r) ? 'Elder Maul' : 'Scythe', 'xarpus'], ...(RALOS[r] ? [[RALOS[r], 'Ralos', 'xarpus']] : []), [HITS[r], 'Scythe', 'xarpus']],
      }])),
      // the Thrall as the exhumed phase ends
      steps: [...steps, [up - 12, 'P1 — Exhumed', 'Thrall', LUNAR], [up - 8, null, null, ROLES.filter(r => !LUNAR.includes(r))], [up]],
      events: [[8, 10, 'The 1st exhumed'], [up - 20, up - 18, 'The last exhumed'], [up, up + 2, 'Xarpus stands up'], ...every(SPIT, up + 41, 4).map(t => [t, t, 'Xarpus spits'])],
    });

    const hitVersion = (n, title) => {
      const before = every(n - 1, SCREECH - 1, 5), acid = spits(side, every(3, 15, 4), Object.fromEntries(ROLES.map(r => [r, before]))), first = n < 4 ? n - 1 : n === 4 ? 7 : 6;
      const after = every(SCREECH + first, SCREECH + 47, 5), spec = SCREECH + { 1: 20, 2: 11, 3: 12, 4: 3, 5: 11 }[n];
      const roles = Object.fromEntries(['mage', 'mfrz', 'rdps', 'mdps', 'mdps2'].filter(r => side[r]).map(role => {
        const claw = claws.includes(role) || n === 4, all = [...after, ...(n === 4 ? [spec] : [])];
        const moves = STARE.map((q, i) => {
          const from = SCREECH + 8 + 8 * i, last = all.filter(t => t >= from && t < from + 8).pop();
          return [(last ?? from + 7) + 1, side[role][q]];
        });
        return [role, {
          go: [[0, side[role].in], ...dodge(side, acid, role, before, 3, 19), ...(side[role] === north ? [[SCREECH + 9, north.nw]] : []), ...moves],
          hit: [[before, 'Scythe', 'xarpus'], ...(n === 5 ? [[SCREECH + 4, hit5[role] || 'BP', 'xarpus']] : []),
            ...(claw ? [[spec, 'Claw', 'xarpus']] : []), [after.filter(t => !claw || t !== spec), 'Scythe', 'xarpus']],
        }];
      }));
      return { label: `Hit ${n}`, roles, steps: [[0], [SCREECH, 'P3 — 22121', title]],
        npcs: { ...pools(side, acid), xarpus: { name: 'Xarpus', size: 5, path: `0:32,33 ${SCREECH + 48}:x` } } };
    };

    registerSim('xarpus', {
      ...ROOM, part: 'P3', end: SCREECH + 48,
      pick: { label: 'Your hit at the screech' },
      versions: Object.fromEntries(['Hit 1', 'Hit 2', 'Hit 3', 'Hit 4 (rag hit)', 'Hit 5'].map((title, i) => ['hit' + (i + 1), hitVersion(i + 1, title)])),
      areas: STARE.map((q, i) => [SCREECH + 8 + 8 * i, SCREECH + 15 + 8 * i, 'chain', QUARTER[q]]),
      events: [...every(1, 17, 4).map(t => [t, t, 'Xarpus spits']), [SCREECH, SCREECH + 3, 'Screech'], [SCREECH + 8, SCREECH + 10, 'Xarpus stares'],
        ...every(SCREECH + 16, SCREECH + 40, 8).map(t => [t, t + 1, 'Xarpus turns'])],
    });
  }
})();

/* ── Sotetseg, 3s to 5s Efficient ─────────────────────────────────────────
   Corners, the run in and both mazes are from logged rooms. The path differs
   every time: one that starts on the right side and one that starts on the left.
   In 5s one player stands in the middle, here {mdps}. */
(() => {
  const FLOOR = [[8, 37, 22, 45], [9, 22, 22, 36], [8, 15, 22, 21]];
  const boss = path => ({ name: 'Sotetseg', size: 5, path }), asleep = path => ({ name: 'Sotetseg', size: 5, look: 'pillar', path });
  const TBOW = [5, 'Tbow', 'sotetseg'], MAUL = at => [at, 'Elder Maul', 'sotetseg'], scythe = (from, to) => [every(from, to, 5), 'Scythe', 'sotetseg'];

  const FOUR = {
    size: { ...TOB_4S, tiles: {} }, lunar: ['rdps', 'mdps'], end: 41,
    roles: {
      mage: { go: [[0, '17,20'], [1, '17,34'], [9, '17,37'], [11, '18,38'], [12, '18,40'], [13, '18,42']], hit: [TBOW, MAUL(10), scythe(16, 41)] },
      mfrz: { go: [[0, '14,20'], [1, '14,34'], [9, '14,37'], [11, '12,37'], [12, '12,43'], [15, '13,43']], hit: [TBOW, scythe(10, 40)] },
      rdps: { go: [[0, '15,20'], [1, '15,34'], [9, '13,36'], [10, '13,37'], [12, '12,38']], hit: [TBOW, scythe(11, 41), [12, 'Thrall']] },
      mdps: { go: [[0, '16,20'], [1, '16,34'], [9, '17,37']], hit: [TBOW, MAUL(10), scythe(16, 41), [17, 'Thrall']] },
    },
    steps: [[0, 'Boss', 'Start'], [18, 'Boss', 'Late maul', ['mage', 'mdps']], [18, 'Boss', 'Venge', 'rdps'], [24, 'Boss', 'Venge', 'mdps'], [30, 'Boss', 'Heal Other', ['rdps', 'mdps']]],
    corner: { mage: '18,42', mfrz: '13,43', rdps: '12,38', mdps: '17,37' },
    /* From the maze to the corners */
    way: {
      mage: [[1, '14,37'], [2, '16,37'], [3, '18,38'], [4, '18,42']], mfrz: [[1, '12,37'], [2, '12,43'], [5, '13,43']],
      rdps: [[1, '12,37'], [2, '12,38']], mdps: [[1, '14,37'], [2, '17,37']],
    },
    p2: { mauls: ['rdps', 'mdps'], end: 48 }, p3: { mauls: ['mage', 'rdps'], claws: ['mfrz'], end: 62 },
  };
  /* 3s has the same corners, without the north-west one */
  const THREE = {
    size: { ...TOB_3S, tiles: {} }, lunar: FOUR.lunar, end: 45,
    roles: {
      mage: { go: FOUR.roles.mage.go, hit: [[5, 'Shadow Barrage', 'sotetseg'], scythe(10, 45)] },
      rdps: { go: FOUR.roles.rdps.go, hit: [TBOW, scythe(11, 45), [12, 'Thrall']] },
      mdps: { go: FOUR.roles.mdps.go, hit: [TBOW, MAUL(10), scythe(16, 45), [17, 'Thrall']] },
    },
    steps: [[0, 'Boss', 'Start'], [18, 'Boss', 'Venge', 'rdps'], [24, 'Boss', 'Venge', 'mdps'], [30, 'Boss', 'Heal Other', ['rdps', 'mdps']]],
    corner: { mage: FOUR.corner.mage, rdps: FOUR.corner.rdps, mdps: FOUR.corner.mdps }, way: FOUR.way,
    p2: { mauls: ['rdps', 'mdps'], end: 48 }, p3: { mauls: ['mage', 'rdps'], claws: [], end: 52 },
  };
  const FIVE = {
    size: { ...TOB_5S, tiles: {} }, lunar: ['rdps', 'mdps', 'mdps2'], end: 45,
    roles: {
      mage: { go: [[0, '18,20'], [1, '18,34'], [9, '18,38'], [11, '18,42']], hit: [TBOW, scythe(11, 41)] },
      mfrz: { go: FOUR.roles.mfrz.go, hit: [TBOW, scythe(10, 45)] },
      rdps: { go: FOUR.roles.rdps.go, hit: [TBOW, scythe(11, 41), [12, 'Thrall']] },
      mdps: { go: [[0, '16,20'], [1, '16,34'], [9, '15,37']], hit: [TBOW, MAUL(10), scythe(16, 41), [17, 'Thrall']] },
      mdps2: { go: [[0, '17,20'], [1, '17,34'], [9, '18,38']], hit: [TBOW, MAUL(11), scythe(17, 42), [18, 'Thrall']] },
    },
    steps: [[0, 'Boss', 'Start'], [18, 'Boss', 'Late maul', 'mdps'], [19, 'Boss', 'Late maul', 'mdps2'], [18, 'Boss', 'Venge', 'rdps'], [24, 'Boss', 'Venge', ['mdps', 'mdps2']], [30, 'Boss', 'Heal Other', ['rdps', 'mdps', 'mdps2']]],
    corner: { ...FOUR.corner, mdps: '15,37', mdps2: '18,38' },
    way: { ...FOUR.way, mdps: [[1, '14,37'], [2, '15,37']], mdps2: [[1, '14,37'], [2, '16,37'], [3, '18,38']] },
    p2: { mauls: ['rdps', 'mdps'], end: 42 }, p3: { mauls: ['rdps', 'mdps2'], claws: ['mage', 'mfrz'], end: 47 },
  };

  for (const { size, lunar, end, roles, steps, corner, way, p2, p3 } of [THREE, FOUR, FIVE]) {
    const ROLES = Object.keys(corner);
    registerSim('sotetseg', {
      ...size, part: 'P1', end, area: [6.7, 26.7, 23.3, 45.3], floor: FLOOR,
      npcs: { sotetseg: boss('0:13,38') }, roles, steps,
      events: every(6, end, 5).map(t => [t, t, 'Sotetseg attacks']),
    });

    /* The one who runs the maze goes ahead, the others follow the path they see light up */
    const OFF = 33;
    const maze = (part, step, path, run, follow, last) => registerSim('sotetseg', {
      ...size, part, end: OFF + 3, area: [3.7, 16.7, 27.3, 45.3], floor: FLOOR,
      npcs: { sotetseg: asleep('0:13,38') },
      roles: Object.fromEntries(ROLES.map(r => {
        const off = [[OFF, last.replace(/\d+$/, '37')]];
        return [r, { go: [[0, corner[r]], [3, '10,19', 'jump'], ...follow, ...off], hit: [], picked: { go: [[0, corner[r]], [3, run[0], 'jump'], ...run.slice(1).map((at, i) => [4 + i, at]), ...off] } }];
      })),
      pick: { label: 'Who runs the maze?' },
      steps: [[0], [3, 'Maze', step, 'unpicked'], [12, 'Maze', 'On the way'], [27, 'Maze', 'End']],
      areas: [[3, OFF + 3, 'safe', path.split(' ').map(at => `${at},${at}`).join(' ')]],
      events: [[3, 5, 'The maze starts'], [OFF, OFF + 1, 'Tick 3']],
    });
    maze('Maze right', 'Right side', '19,22 19,24 18,26 18,28 17,29 15,29 14,30 15,32 14,33 12,34 12,36',
      ['19,20', '19,22', '19,24', '18,26', '18,28', '17,29', '15,29', '14,30', '15,32', '14,33', '12,34', '12,36'],
      [[5, '12,20'], [6, '14,20'], [7, '16,21'], [9, '18,21'], [10, '19,22'], [11, '19,24'], [12, '18,26'], [13, '18,28'], [14, '17,29'], [15, '15,29'], [16, '14,30'], [17, '15,32'], [18, '14,33'], [19, '12,34'], [20, '12,36']], '12,36');
    maze('Maze left', 'Left side', '13,22 12,23 10,23 9,24 10,25 12,25 14,27 16,27 17,28 16,29 14,30 14,32 14,34 13,35 11,35 10,36',
      ['13,20', '13,22', '12,23', '10,23', '9,24', '10,25', '12,25', '14,27', '16,27', '17,28', '16,29', '14,30', '14,32', '14,34', '13,35', '11,35', '10,36'],
      [[5, '12,20'], [6, '14,20'], [7, '16,21'], [9, '14,21'], [10, '13,22'], [12, '12,23'], [13, '10,23'], [14, '9,24'], [16, '10,25'], [17, '12,25'], [18, '14,27'], [20, '16,27'], [21, '17,28'], [22, '16,29'],
        [23, '14,30'], [24, '14,32'], [25, '14,34'], [27, '13,35'], [28, '11,35'], [29, '10,36']], '10,36');

    /* After a maze he can be hit again 3 ticks after everyone steps off. claws = he dies in this one */
    const phase = (part, { mauls, claws, end }) => registerSim('sotetseg', {
      ...size, part, end, area: [6.7, 33.7, 23.3, 45.3], floor: FLOOR,
      npcs: { off: asleep('0:13,38 4:x'), sotetseg: boss(`4:13,38${claws ? ` ${end - 1}:x` : ''}`) },
      roles: Object.fromEntries(ROLES.map(r => {
        const claw = claws && claws.includes(r), maul = mauls.includes(r);
        return [r, { go: [[0, '12,36'], ...way[r]], hit: [...(maul ? [MAUL(5)] : claw ? [[5, 'Claw', 'sotetseg']] : []), scythe(maul ? 11 : claw ? 9 : 5, claws ? end - 2 : end)] }];
      })),
      steps: [[0, 'Maze', 'End'], ...(size.sizes === '3s' ? [] : [[6, 'Boss', 'Late maul', mauls]]), [12, 'Boss', 'Venge', lunar], [24, 'Boss', 'Heal Other', lunar]],
      events: every(5, claws ? end - 2 : end, 5).map(t => [t, t, 'Sotetseg attacks']),
    });
    phase('P2', p2);
    phase('P3', p3);
  }
})();

/* ── Bloat, 3s to 5s Efficient ────────────────────────────────────────────
   His round, the down on tick 39 and the 2nd lap are from one logged room, clockwise.
   The ZCB rag spots are from logged rooms too, the two necks follow the guide: one stays
   right behind him, the other right in front: in 5s {mdps2} does the same as {mdps}.
   3s has no necks: all three walk as in one logged room, with the same round of his. */
(() => {
  const DOWN = 39, UP = 72, DOWN2 = 108;
  const step = (from, x, y, dx, dy, n) => Array.from({ length: n }, (_, i) => `${from + i}:${x + dx * i},${y + dy * i}`).join(' ');
  const ROUND = [step(0, 27, 24, -1, 0, 3), step(3, 24, 24, 0, 1, 11), step(14, 24, 35, 1, 0, 11), step(25, 35, 35, 0, -1, 11), step(36, 35, 24, -1, 0, 3)].join(' ');
  const LAP2 = [step(UP, 32, 24, -1, 0, 8), step(80, 24, 24, 0, 1, 8), '88:24,33 89:24,35 90:26,35 91:28,35 92:30,35 93:32,35 94:34,35 95:33,35 96:32,35 97:31,35 98:29,35 99:27,35 100:25,35 101:24,35 102:24,33 103:24,31 104:24,29 105:24,27 106:24,25 107:24,24 126:x'].join(' ');
  /* The 2nd lap: everyone together, on the other side of the pillar */
  const AWAY = [[66, '30,28'], [67, '28,28'], [69, '28,30'], [74, '28,31'], [75, '28,33'], [76, '28,35'], [77, '29,35'], [78, '31,35'], [79, '33,35'], [80, '34,35'], [81, '35,34'], [82, '35,33'], [84, '35,32'], [85, '35,31'], [86, '35,30'],
    [89, '35,29'], [90, '34,28'], [91, '33,28'], [95, '31,28'], [96, '29,28'], [97, '28,29'], [98, '28,31'], [99, '28,29'], [100, '29,28'], [101, '30,28'], [103, '32,28'], [104, '34,28'], [105, '35,29'], [109, '35,28'], [110, '33,28'], [111, '31,28'], [112, '29,28']];
  const RAG = [[22, '28,32'], [23, '28,34'], [24, '29,35'], [25, '28,34'], [26, '28,33'], [29, '28,35'], [30, '28,33'], [31, '28,31'], [32, '28,30']];
  const ENTRY = {
    mage: { go: [[0, '41,33'], [1, '39,33'], [2, '37,33'], [3, '36,31'], [4, '35,30'], [7, '35,28'], [8, '35,30'], [9, '35,28'], [10, '29,28'], [13, '28,29'], [14, '29,28'], [15, '30,28'], [18, '28,28'], [19, '30,28'], [20, '28,28'], [21, '28,30'], ...RAG, [33, '28,28'], [40, '32,28']],
      hit: [[[7, 13, 18, 24, 29, 34], 'ZCB rag', 'bloat'], [DOWN, 'ZCB Spec', 'bloat']], down: 44 },
    mfrz: { go: [[0, '39,33'], [1, '37,33'], [2, '35,35'], [3, '29,35'], [6, '28,34'], [7, '28,33'], [14, '28,34'], [19, '28,32'], [20, '28,30'], ...RAG, [40, '32,28']],
      hit: [[[7, 18], 'BGS', 'bloat'], [13, 'Scythe', 'bloat'], [[24, 29], 'ZCB rag', 'bloat']], down: 42 },
    rdps: { go: [[0, '39,33'], [1, '37,33'], [2, '35,32'], [3, '35,30'], [7, '35,28'], [8, '35,30'], [9, '35,28'], [10, '28,28'], [14, '28,31'], [19, '28,33'], [20, '29,35'], [21, '30,35'], [22, '31,35'], [23, '32,35'], [24, '33,35'], [25, '34,35'],
      [31, '35,34'], [32, '35,33'], [33, '35,32'], [34, '35,31'], [35, '35,30'], [36, '35,29']],
      hit: [[7, 'Tbow', 'bloat'], [[20, 25, 30, 35], 'Scythe', 'bloat'], [40, 'Claw', 'bloat']], down: 44 },
    mdps: { go: [[0, '39,33'], [2, '37,32'], [3, '35,30'], [7, '35,28'], [8, '35,33'], [12, '35,35'], [13, '35,33'], [17, '35,35'], [18, '35,33'], [27, '35,32'], [28, '35,31'], [29, '35,30'], [30, '35,29'], [31, '35,28'], [32, '34,28'], [37, '33,28'], [38, '32,28']],
      hit: [[[7, 12, 17, 22], 'ZCB rag', 'bloat'], [[27, 32, 37], 'Scythe', 'bloat'], [42, 'Claw', 'bloat']], down: 46 },
  };
  ENTRY.mdps2 = ENTRY.mdps;
  const version = (label, stays, lunar) => ({
    label, end: stays ? 72 : 126,
    npcs: { pillar: { name: 'Pillar', label: '', size: 6, look: 'pillar', path: '0:29,29' }, bloat: { name: 'Bloat', size: 5, path: stays ? `${ROUND} 71:x` : `${ROUND} ${LAP2}` } },
    roles: Object.fromEntries(['mage', 'mfrz', ...lunar].map(r => [r, ENTRY[r]]).map(([r, p]) => [r, {
      go: stays ? p.go : [...p.go, ...(r === 'rdps' ? [[65, '34,28']] : []), ...AWAY],
      hit: [...p.hit, [every(p.down, stays ? 70 : 64, 5), 'Scythe', 'bloat'], ...(stays ? [] : [[[112, 117, 122], 'Scythe', 'bloat']])],
    }])),
    steps: [
      [0, 'Entry', 'SBS', lunar], [2, 'Entry', 'Start', lunar], [0, 'Entry', 'Timing', 'mfrz'], [3, 'Entry', 'Start', 'mfrz'], [0, 'Entry', 'Start', 'mage'],
      [DOWN, 'Down', 'DPS'], ...(stays ? [[62, 'Down', '<10%']] : [[62, 'Down', '10%+'], [DOWN2, 'Down', '2nd down']]),
    ],
    events: [[DOWN, DOWN + 3, 'Bloat goes down'], ...(stays ? [] : [[UP - 1, UP + 1, 'Bloat gets up'], [DOWN2, DOWN2 + 3, 'Down again']])],
  });

  for (const [size, lunar] of [[TOB_4S, ['rdps', 'mdps']], [TOB_5S, ['rdps', 'mdps', 'mdps2']]]) registerSim('bloat', {
    ...size,
    area: [22.7, 22.7, 41.3, 40.3],
    floor: [[24, 24, 39, 28], [24, 35, 39, 39], [24, 29, 28, 34], [35, 29, 39, 34], [40, 30, 41, 33]],
    tiles: {},
    pick: { label: 'HP when his head moves' },
    versions: { stay: version('Under 10%', true, lunar), run: version('10% or more', false, lunar) },
  });

  /* 3s: everyone hits with the Chally on the 1st down. late = the other plan of the guide, for one of the three:
     at him 4 ticks later with a Claw, so its last Chally is for the 2nd down */
  const TO_RAGS = [[0, '39,33'], [1, '37,33'], [3, '35,30'], [7, '35,28'], [8, '35,30'], [9, '35,28'], [10, '30,28'], [18, '28,28'], [19, '30,28'], [20, '28,28'], [21, '28,33'], [29, '28,35']];
  const trio = ({ there, late, out, first, claw }) => {
    const plan = (go, hit) => ({ go: [...TO_RAGS, ...go, ...out], hit: [[[7, 18, 29], 'ZCB rag', 'bloat'], ...hit] });
    return {
      ...plan(there, [[[first, first + 27], 'Chally', 'bloat'], [every(first + 7, first + 22, 5), 'Scythe', 'bloat'], [claw, 'Claw', 'bloat'], [[claw + 4, claw + 9], 'Scythe', 'bloat']]),
      picked: plan(late, [[47, 'Claw', 'bloat'], [[51, 56, 61], 'Scythe', 'bloat'], [66, 'Chally', 'bloat'], [[claw, claw + 5], 'Scythe', 'bloat'], [claw + 10, 'Chally', 'bloat']]),
    };
  };
  registerSim('bloat', {
    ...TOB_3S, end: 128, area: [22.7, 22.7, 41.3, 40.3], tiles: {},
    floor: [[24, 24, 39, 28], [24, 35, 39, 39], [24, 29, 28, 34], [35, 29, 39, 34], [40, 30, 41, 33]],
    pick: { label: 'Who is late on the 1st down?' },
    npcs: { pillar: { name: 'Pillar', label: '', size: 6, look: 'pillar', path: '0:29,29' }, bloat: { name: 'Bloat', size: 5, path: `${ROUND} 39:32,24 73:31,24 74:30,24 75:29,24 76:28,24 77:27,24 78:26,24 79:25,24 80:24,24 81:24,25 82:24,26 83:24,27 84:24,28 85:24,29 86:24,30 87:24,32 88:24,34 89:24,35 90:26,35 91:25,35 92:24,35 93:24,34 94:24,32 95:24,30 96:24,28 97:24,26 98:24,24 99:26,24 100:28,24 101:30,24 102:32,24 103:34,24 104:35,24 105:35,26 106:35,27 107:35,28 108:35,29 109:35,30 127:x` } },
    roles: {
      mage: trio({ first: 43, claw: 115,
        there: [[30, '28,33'], [34, '28,34'], [35, '29,35'], [36, '34,35'], [41, '35,34'], [42, '35,28'], [45, '31,28']],
        late: [[30, '28,33'], [37, '28,34'], [38, '29,35'], [39, '34,35'], [44, '35,34'], [45, '35,29'], [48, '35,28'], [49, '31,28']],
        out: [[67, '35,28'], [69, '35,30'], [71, '35,31'], [79, '35,30'], [83, '35,28'], [84, '35,30'], [89, '35,29'], [92, '34,28'], [93, '32,28'], [94, '34,28'], [95, '35,29'], [96, '35,34'], [101, '34,35'], [102, '29,35'], [106, '28,34'], [107, '28,29'], [111, '29,28'], [112, '35,28'], [115, '35,29']] }),
      rdps: trio({ first: 44, claw: 114,
        there: [[30, '28,30'], [42, '28,28'], [43, '31,28']],
        late: [[30, '28,30'], [45, '28,28'], [46, '31,28']],
        out: [[62, '35,28'], [64, '35,29'], [68, '35,30'], [72, '35,34'], [74, '34,35'], [79, '35,34'], [82, '35,32'], [85, '35,30'], [90, '35,29'], [91, '34,28'], [94, '35,29'], [95, '35,30'], [96, '35,34'], [100, '34,35'], [104, '33,35'], [107, '29,35'], [109, '28,34'], [111, '29,35'], [112, '35,35']] }),
      mdps: trio({ first: 43, claw: 116,
        there: [[30, '28,34'], [34, '29,35'], [35, '34,35'], [41, '35,34'], [42, '35,29']],
        late: [[30, '28,34'], [37, '29,35'], [38, '34,35'], [44, '35,34'], [45, '35,29']],
        out: [[66, '35,30'], [71, '35,34'], [73, '34,35'], [79, '35,34'], [90, '35,29'], [93, '34,28'], [95, '35,29'], [98, '35,34'], [103, '34,35'], [104, '29,35'], [108, '28,34'], [111, '28,33'], [112, '28,34'], [113, '29,35'], [114, '36,35']] }),
    },
    steps: [
      [0, 'Entry', 'SBS', ['rdps', 'mdps']], [2, 'Entry', 'Start', ['rdps', 'mdps']], [0, 'Entry', 'Start', 'mage'],
      [DOWN, '1st Down', 'DPS', 'unpicked', '1st down'], [DOWN, '1st Down', 'Late', 'picked', '1st down'], [71, '1st Down', 'Out'],
      [109, '2nd Down', 'DPS', 'unpicked', '2nd down'], [109, '2nd Down', 'Late on 1st', 'picked', '2nd down'],
    ],
    events: [[DOWN, DOWN + 3, 'Bloat goes down'], [73, 75, 'Bloat gets up'], [109, 112, 'Down again']],
  });
})();

/* ── Maiden, 3s to 5s Efficient ───────────────────────────────────────────
   Procs 25 and 36 ticks apart, the crabs' walk and the players' tiles are from logged
   rooms; the freezes and hits follow the guide. S1 is frozen 1 tick after a proc, N1 2.
   In 5s every group of 4s has 2 more crabs. In 3s only 6 of them spawn: here those of logged rooms. */
(() => {
  const PROC = { a: 35, b: 60, c: 96 }, DEAD = 129;
  /* Every crab walks straight in: diagonally to her height, then west. at = ticks after the proc on which it is frozen */
  const crab = (label, x, y, proc, at, dead, more = '') => {
    let [cx, cy] = [x, y]; const path = [`${proc}:${x},${y}`];
    for (let t = 1; t <= at; t++) { cx--; if (cy !== 28) cy += y < 28 ? 1 : -1; path.push(`${proc + t}:${cx},${cy}`); }
    return { name: `${label} crab`.trim(), label, size: 2, look: 'crack', path: `${path.join(' ')} ${more}${more && ' '}${dead}:x` };
  };
  const EXTRA = [['S5', 49, 22, 16, ' '], ['N5', 49, 38, 16, ' ']];
  const wave = (k, dead, more = {}, extra = []) => Object.fromEntries([
    ['S1', 37, 20, 1], ['N1', 37, 40, 2], ['N2', 41, 40, 6], ['S2', 41, 20, 7], ['S3', 45, 20, 11, '3s'], ['N3', 45, 40, 11, '3s'], ['S4', 49, 20, 16, '4s'], ['N4', 49, 40, 16, '4s'], ...extra,
  ].map(([n, x, y, at, label]) => [n + k, crab(label || n, x, y, PROC[k], at, dead[n] || dead.all, more[n])]));

  const ROLES = {
    mage: { go: [[0, '46,32'], [1, '38,32'], [12, '41,35'], [38, '39,33'], [44, '41,35'], [63, '39,33'], [79, '41,33'], [99, '39,33'], [104, '32,31']],
      hit: [[[3, 15, 21, 26, 31, 47, 52, 81, 86], 'Tbow', 'maiden'], [9, 'Ralos', 'maiden'], [37, 'Freeze', 'N1a'], [42, 'Freeze', 'S2a'], [62, 'Freeze', 'N1b'], [67, 'Freeze', 'S2b'],
        [72, 'Chin', 'S3b'], [[75, 78], 'Chin', 'S4b'], [98, 'Freeze', 'N1c'], [103, 'Freeze', 'S2c'], [every(108, 128, 5), 'Scythe', 'maiden']] },
    mfrz: { go: [[0, '46,30'], [1, '40,29'], [5, '36,29'], [12, '41,26'], [35, '41,25'], [38, '41,27'], [54, '41,26'], [62, '41,27'], [90, '39,27'], [92, '41,27'], [95, '41,26'], [98, '41,27'], [113, '32,30']],
      hit: [[[3, 16, 21, 26, 31, 56, 81, 86], 'Tbow', 'maiden'], [8, 'BP', 'maiden'], [10, 'Ralos', 'maiden'], [36, 'Freeze', 'S1a'], [41, 'Freeze', 'N2a'], [46, 'Freeze', 'S3a'], [51, 'Freeze', 'S4a'],
        [61, 'Freeze', 'S1b'], [66, 'Freeze', 'N2b'], [71, 'Freeze', 'S3b'], [76, 'Freeze', 'S4b'], [91, 'ZCB Spec', 'maiden'],
        [97, 'Freeze', 'S1c'], [102, 'Freeze', 'N2c'], [107, 'Freeze', 'S3c'], [112, 'Freeze', 'S4c'], [every(117, 127, 5), 'Scythe', 'maiden']] },
    rdps: { go: [[0, '47,29'], [1, '33,29'], [8, '32,29'], [11, '32,27'], [12, '30,27'], [61, '35,22'], [69, '30,27'], [97, '33,24'], [99, '30,27']],
      hit: [[3, 'Tbow', 'maiden'], [8, 'Elder Maul', 'maiden'], [12, 'Thrall'], [[...every(14, 59, 5), ...every(73, 93, 5), ...every(102, 127, 5)], 'Scythe', 'maiden'],
        [34, 'Death Charge'], [64, 'Claw', 'S1a'], [68, 'Scythe', 'S1a'], [98, 'Claw', 'S1b']] },
    mdps: { go: [[0, '45,31'], [1, '32,31'], [9, '31,34'], [61, '35,37'], [66, '37,35'], [67, '36,33'], [75, '37,35'], [76, '35,37'], [79, '31,34']],
      hit: [[3, 'ZCB rag', 'maiden'], [[...every(8, 58, 5), ...every(83, 128, 5)], 'Scythe', 'maiden'], [15, 'Thrall'], [40, 'Death Charge'],
        [63, 'Scythe', 'N1a'], [68, "Dinh's", 'N2a'], [73, 'ZCB Spec', 'maiden'], [78, 'Scythe', 'N1b']] },
  };

  /* Only SFrz differs: the ZCB Spec before the 30s, or before the 50s and then keep bowing */
  const version = (label, tbow, zcb, y) => ({ label, roles: { ...ROLES, mage: {
    go: [...ROLES.mage.go, [zcb - 1, `39,${y}`], [zcb + 1, `41,${y}`]].sort((a, b) => a[0] - b[0]),   // the ZCB reaches 8 tiles: 2 in, 2 back
    hit: [[tbow, 'Tbow', 'maiden'], [zcb, 'ZCB Spec', 'maiden'], ...ROLES.mage.hit] } } });

  const room = (proc, dead) => ({
    end: dead, area: [23.7, 18.7, 51.3, 42.3], floor: [[24, 19, 50, 41]], tiles: {},
    areas: [[0, dead, 'line', '41,19,41,41', ['mage', 'mfrz'], 'Tbow line']],   // 10 tiles from her
    events: [[proc.a, proc.a + 2, '70s proc: crabs spawn'], [proc.b, proc.b + 2, '50s proc: crabs spawn'], [proc.c, proc.c + 2, '30s proc: crabs spawn'], ...every(7, dead - 2, 10).map(t => [t, t, 'Maiden attacks'])],
  });
  const her = dead => ({ name: 'Maiden', size: 6, path: `0:26,28 ${dead}:x` });
  const ROOM = room(PROC, DEAD), MAIDEN = her(DEAD);

  /* 3s: one freezer, so S1 or nothing, then S2 or N2 on tick 6, the 3s on 11 and the 4s on 16. Both melees leave
     Maiden for N1 and N2. The 30s come 45 ticks after the 50s */
  {
    const TRIO = { a: 35, b: 60, c: 105 }, END = 139, BOTH = ['rdps', 'mdps'];
    const SPAWN = { S1: [37, 20, 1], N1: [37, 40, 4], S2: [41, 20, 6], N2: [41, 40, 6], S3: [45, 20, 11, '3s'], N3: [45, 40, 11, '3s'], S4: [49, 20, 16, '4s'], N4: [49, 40, 16, '4s'], S5: [49, 22, 16, ' '], N5: [49, 38, 16, ' '] };
    const spawn = (k, names, dead, more = {}) => Object.fromEntries(names.split(' ').map(n => {
      const [x, y, at, label] = SPAWN[n];
      return [n + k, crab(label || n, x, y, TRIO[k], at, dead[n] || dead.all, more[n])];
    }));
    registerSim('maiden', {
      ...TOB_3S, ...room(TRIO, END),
      npcs: {
        maiden: her(END),
        ...spawn('a', 'S1 N1 S2 S3 N4 S5', { N1: 42, S1: 76, S2: 82, all: 85 }, { S1: '72:35,22 73:34,23 74:33,24 75:32,25', S2: '77:34,27 78:33,28 79:32,28' }),
        ...spawn('b', 'N1 N2 S3 N4 S5 N5', { N1: 67, N2: 72, all: 87 }),
        ...spawn('c', 'S1 N1 S2 S3 S4 N4', { N1: 112, all: END }),
      },
      roles: {
        mage: { go: [[0, '46,29'], [1, '37,28'], [10, '41,26'], [37, '40,28'], [52, '41,28'], [60, '38,29'], [87, '41,28'], [110, '38,29'], [122, '32,30']],
          hit: [[[3, 15, 21, 26, 31, 56, 91, 96, 101], 'Tbow', 'maiden'], [9, 'Ralos', 'maiden'],
            [36, 'Freeze', 'S1a'], [41, 'Freeze', 'S2a'], [46, 'Freeze', 'S3a'], [51, 'Freeze', 'N4a'],
            [61, 'Tome', 'S3a'], [66, 'Freeze', 'N2b'], [71, 'Freeze', 'S3b'], [76, 'Freeze', 'N4b'], [81, 'Barrage', 'N4b'], [86, 'ZCB Spec', 'maiden'],
            [106, 'Freeze', 'S1c'], [111, 'Freeze', 'S2c'], [116, 'Freeze', 'S3c'], [121, 'Freeze', 'S4c'], [[126, 131, 136], 'Scythe', 'maiden']] },
        rdps: { go: [[0, '46,31'], [1, '32,30'], [9, '32,34'], [11, '31,34'], [36, '35,36'], [40, '31,34'], [61, '35,36'], [70, '31,34']],
          hit: [[3, 'Tbow', 'maiden'], [8, 'Elder Maul', 'maiden'], [11, 'Thrall'], [[14, 19, 24, 29, 34, 44, 54, 59, ...every(74, 134, 5)], 'Scythe', 'maiden'], [32, 'Death Charge'],
            [39, 'Scythe', 'N1a'], [49, 'ZCB Spec', 'maiden'], [64, 'Scythe', 'N1b'], [69, 'Scythe', 'N2b']] },
        mdps: { go: [[0, '46,32'], [1, '32,32'], [9, '32,33'], [36, '34,35'], [40, '32,33'], [61, '34,35'], [70, '35,26'], [75, '33,27'], [85, '32,31'], [106, '34,35'], [110, '32,33']],
          hit: [[3, 'Tbow', 'maiden'], [6, 'Thrall'], [8, 'Ralos', 'maiden'], [[14, 19, 24, 29, 34, 44, 49, 54, 59, 89, 94, 99, 104, ...every(113, 138, 5)], 'Scythe', 'maiden'], [32, 'Death Charge'],
            [39, 'Scythe', 'N1a'], [64, 'Scythe', 'N1b'], [69, 'Scythe', 'N2b'], [74, "Dinh's", 'S1a'], [79, 'Scythe', 'S2a'], [84, 'Scythe', 'N4b'], [109, 'Claw', 'N1c']] },
      },
      steps: [
        [0, 'Entry', 'Pre', BOTH], [2, 'Entry', 'Start', BOTH], [0, 'Entry', 'Start', 'mage'], [14, 'Entry', 'DPS', BOTH], [28, 'Entry', 'SBS', BOTH],
        [TRIO.a, '70s Proc', 'Freeze', 'mage', '70s Freeze'], [52, '70s Proc', 'DPS', 'mage', '70s DPS'],
        [TRIO.a, 'Crab Procedure', 'Look', BOTH, '70s Look'], [37, 'Crab Procedure', 'N1', BOTH, '70s N1'], [40, '70s Proc', 'DPS', 'mdps', '70s DPS'], [45, '70s Proc', 'Push', 'rdps', '70s Push'], [50, '70s Proc', 'DPS', 'rdps', '70s DPS'], [55, 'Venge', 'Venge', BOTH],
        [TRIO.b, '50s Proc', 'Freeze', 'mage', '50s Freeze'], [77, '50s Proc', 'Push', 'mage', '50s Push'],
        [TRIO.b, 'Crab Procedure', 'N1', BOTH, '50s N1'], [65, '50s Proc', 'Crabs', 'rdps', '50s N2'], [70, '50s Proc', 'Push', 'rdps', '50s Push'],
        [65, 'Crab Procedure', 'N2', 'mdps', '50s N2'], [70, '50s Proc', 'Crabs', 'mdps', "50s Dinh's"], [75, '50s Proc', 'Then', 'mdps', '50s Crabs'], [85, '50s Proc', 'DPS', 'mdps', '50s DPS'],
        [TRIO.c, '30s Proc', 'Freeze', 'mage', '30s Freeze'], [122, '30s Proc', 'DPS', 'mage', '30s DPS'], [131, '30s Proc', 'Venge', 'mage', '30s Venge'],
        [TRIO.c, '30s Proc', 'Crabs', 'rdps', '30s Crabs'], [113, '30s Proc', 'DPS', 'rdps', '30s DPS'], [TRIO.c, '30s Proc', 'ZCB not back', 'mdps', '30s Claw'], [110, '30s Proc', 'DPS', 'mdps', '30s DPS'],
      ],
    });
  }

  registerSim('maiden', {
    ...TOB_4S, ...ROOM,
    pick: { label: 'Her HP after your 2 bows', only: 'mage' },
    versions: { under: version('Under 53.5%', [], 91, 33), over: version('Over 53.5%', 91, 57, 35) },
    npcs: {
      maiden: MAIDEN,
      ...wave('a', { N1: 64, S1: 69, N2: 69, S2: 77, all: 79 }),
      ...wave('b', { N1: 79, S1: 99, N2: 79, S2: 79, all: 82 }, { S1: '97:35,22 98:34,23' }),
      ...wave('c', { all: DEAD }),
    },
    steps: [
      [0, 'Entry', 'Pre', ['rdps', 'mdps']], [2, 'Entry', 'Start', ['rdps', 'mdps']], [0, 'Entry', 'Start', ['mage', 'mfrz']],
      [14, 'Entry', 'DPS', ['rdps', 'mdps']], [28, 'Entry', 'SBS', ['rdps', 'mdps']],
      [PROC.a, '70s Proc', 'Freeze', ['mage', 'mfrz'], '70s Freeze'], [PROC.a, '70s Proc', 'DPS', ['rdps', 'mdps'], '70s DPS'], [43, '70s Proc', 'Push', 'mage', '70s Push'], [52, '70s Proc', 'DPS', 'mfrz', '70s DPS'], [46, 'Venge', 'Venge', ['rdps', 'mdps']],
      [PROC.b, '50s Proc', 'Freeze', ['mage', 'mfrz'], '50s Freeze'], [PROC.b, '50s Proc', 'Crabs', ['rdps', 'mdps'], '50s Crabs'], [68, '50s Proc', 'Chins', 'mage', '50s Chins'], [69, '50s Proc', 'DPS', 'rdps', '50s DPS'], [69, '50s Proc', 'Push', 'mdps', '50s Push'],
      [74, '50s Proc', 'DPS', 'mdps', '50s DPS'], [77, '50s Proc', 'Push', 'mfrz', '50s Push'], [79, '50s Proc', 'Push', 'mage', '50s Push'],
      [PROC.c, '30s Proc', 'Freeze', ['mage', 'mfrz'], '30s Freeze'], [PROC.c, '30s Proc', 'Crabs', 'rdps', '30s Crabs'], [PROC.c, '30s Proc', 'DPS', 'mdps', '30s DPS'], [99, '30s Proc', 'DPS', 'rdps', '30s DPS'], [104, '30s Proc', 'DPS', 'mage', '30s DPS'], [113, '30s Proc', 'DPS', 'mfrz', '30s DPS'], [117, '30s Proc', 'Venge', ['mage', 'mfrz'], '30s Venge'],
    ],
  });

  /* 5s: both freezers send their ZCB Spec right after the crabs of the 50s, and two players send a
     Dinh's: {mdps2} right away, {mdps} one hit later. The 1st one lands on the 70s N2 */
  const freeze = r => ROLES[r].hit.filter(h => h[1] === 'Freeze' || h[1] === 'Chin');
  const FIVE = bad => ({
    mage: { go: [[0, '46,32'], [1, '38,32'], [12, '41,35'], [38, '39,33'], [44, '41,35'], ...(bad ? [[56, '39,35'], [58, '41,35']] : []), [63, '39,33'], [bad ? 79 : 82, '41,33'], [99, '39,33'], [104, '32,31']],
      hit: [[[3, 15, 21, 26, 31, 47, 52, ...(bad ? [81] : [57]), 86, 91], 'Tbow', 'maiden'], [9, 'Ralos', 'maiden'], [bad ? 57 : 81, 'ZCB Spec', 'maiden'], ...freeze('mage'), [every(108, 128, 5), 'Scythe', 'maiden']] },
    mfrz: { go: [...ROLES.mfrz.go.filter(g => g[0] < 90), [80, '39,27'], [82, '41,27'], ...ROLES.mfrz.go.filter(g => g[0] > 92)],
      hit: [[[3, 16, 21, 26, 31, 56, 86, 91], 'Tbow', 'maiden'], [8, 'BP', 'maiden'], [10, 'Ralos', 'maiden'], [81, 'ZCB Spec', 'maiden'], ...freeze('mfrz'), [every(117, 127, 5), 'Scythe', 'maiden']] },
    rdps: { go: [[0, '47,29'], [1, '33,29'], [8, '32,29'], [48, '30,27'], [61, '35,22'], [65, '30,27'], [97, '33,24'], [99, '30,27']],
      hit: [[3, 'Tbow', 'maiden'], [8, 'Elder Maul', 'maiden'], [12, 'Thrall'], [[...every(14, 59, 5), ...every(68, 93, 5), ...every(102, 127, 5)], 'Scythe', 'maiden'],
        [46, 'Death Charge'], [64, 'Claw', 'S1a'], [98, 'Claw', 'S1b']] },
    mdps: { go: [[0, '46,31'], [1, '32,31'], [10, '31,34'], [55, '32,33'], [65, '35,33'], [70, '33,33'], [75, '35,37'], [80, '32,33']],
      hit: [[3, 'Tbow', 'maiden'], [[...every(9, 64, 5), ...every(84, 124, 5)], 'Scythe', 'maiden'], [10, 'Thrall'], [51, 'Death Charge'],
        [69, "Dinh's", 'N2a'], [74, 'ZCB Spec', 'maiden'], [79, 'Scythe', 'N1b']] },
    mdps2: { go: [[0, '47,31'], [1, '32,32'], [10, '29,34'], [60, '35,33'], [65, '33,33'], [70, '29,34']],
      hit: [[3, 'Tbow', 'maiden'], [[...every(9, 59, 5), ...every(74, 124, 5)], 'Scythe', 'maiden'], [10, 'Thrall'], [64, "Dinh's", 'N2a'], [69, 'ZCB Spec', 'maiden']] },
  });
  const LUNAR = ['rdps', 'mdps', 'mdps2'];

  registerSim('maiden', {
    ...TOB_5S, ...ROOM,
    pick: { label: 'Your damage after the 70s', only: 'mage' },
    versions: { good: { label: 'Good', roles: FIVE(false) }, bad: { label: 'Bad', roles: FIVE(true) } },
    npcs: {
      maiden: MAIDEN,
      ...wave('a', { S1: 65, N2: 70, N1: 72, S2: 76, all: 79 }, {}, EXTRA),
      ...wave('b', { N1: 80, S1: 99, N2: 79, S2: 79, all: 82 }, { S1: '97:35,22 98:34,23' }, EXTRA),
      ...wave('c', { all: DEAD }, {}, EXTRA),
    },
    steps: [
      [0, 'Entry', 'Pre', LUNAR], [2, 'Entry', 'Start', LUNAR], [0, 'Entry', 'Start', ['mage', 'mfrz']], [14, 'Entry', 'DPS', LUNAR], [28, 'Entry', 'SBS', LUNAR], [28, 'Entry', 'Switch', ['mage', 'mfrz']],
      [PROC.a, '70s Proc', 'Freeze', ['mage', 'mfrz'], '70s Freeze'], [PROC.a, '70s Proc', 'DPS', LUNAR, '70s DPS'], [43, '70s Proc', 'Push', 'mage', '70s Push'], [52, '70s Proc', 'DPS', 'mfrz', '70s DPS'],
      [41, 'Venge', 'Venge', LUNAR], [48, '70s Proc', 'Position', 'rdps'], [54, '70s Proc', 'Tank', 'mdps'],
      [PROC.b, '50s Proc', 'Freeze', ['mage', 'mfrz'], '50s Freeze'], [PROC.b, '50s Proc', 'Crabs', LUNAR, '50s Crabs'], [68, '50s Proc', 'Chins', 'mage', '50s Chins'], [65, '50s Proc', 'DPS', 'rdps', '50s DPS'],
      [65, '50s Proc', 'Push', 'mdps2', '50s Push'], [70, '50s Proc', 'Push', 'mdps', '50s Push'], [70, '50s Proc', 'DPS', 'mdps2', '50s DPS'], [75, '50s Proc', 'DPS', 'mdps', '50s DPS'], [77, '50s Proc', 'Push', 'mfrz', '50s Push'], [79, '50s Proc', 'Push', 'mage', '50s Push'],
      [PROC.c, '30s Proc', 'Freeze', ['mage', 'mfrz'], '30s Freeze'], [PROC.c, '30s Proc', 'Crabs', ['rdps', 'mdps'], '30s Crabs'], [PROC.c, '30s Proc', 'DPS', 'mdps2', '30s DPS'], [99, '30s Proc', 'DPS', ['rdps', 'mdps'], '30s DPS'], [104, '30s Proc', 'DPS', 'mage', '30s DPS'], [113, '30s Proc', 'DPS', 'mfrz', '30s DPS'], [117, '30s Proc', 'Venge', ['mage', 'mfrz'], '30s Venge'],
    ],
  });
})();

/* ── Nylocas, 3s to 5s Efficient ──────────────────────────────────────────
   The waves, colours, ways and splits are from one logged room per size (W29 stalls once in the 4s one). The hits
   follow the guide wave by wave; a nylo dies on its last hit, and its splits come 6 ticks later.
   One line per nylo: wave + lane + type (big in capitals), "/" for a split · its colours, with the
   tick each starts · its way, one tile a tick ("from tick t on, to x,y") · its last tick.
   e melee, r range, m mage. */
(() => {
  const ITEM = { T: 'Tbow', X: 'Asc. crossbows', C: 'Chin', A: 'Ayak', P: 'BP', M: 'Melee', S: 'Scythe', B: 'Barrage', O: 'Tome' };
  const TYPE = { e: ['melee', 'grey'], r: ['range', 'green'], m: ['mage', 'blue'] };
  const THREE = {
    size: TOB_3S, end: 282,
    nylos: `
1Wr r4 4:17,24 5:19,24 6 | 1Sm m4 4:32,9 5:32,13 8 | 1Ee e4 4:46,25 5:37,25 13 | 2Wm m8 8:17,25 9:23,25 15:26,28 34 | 2Se e8 8:31,9 9:31,19 19:28,19 28
2Er r8 8:46,24 9:43,24 11 | 3We e12 12:17,24 13:26,24 22:31,29 27:28,30 63 | 3Sr r12 12:32,9 13:32,13 16 | 3Em m12 12:46,25 13:43,25 15 | 4Wr r16 16:17,25 17:22,25 21
4SM m16 16:31,9 17:31,14 21 | 4Ee e16 16:46,24 17:37,24 26:37,28 33 | 5WR r20 20:17,24 21:20,24 23 | 5Se e20 20:32,9 21:32,19 31:35,19 37 | 5Em m20 20:46,25 21:38,25 28
4SM/m m27 27:31,14 28:31,18 31 | 4SM/r r27 27:32,15 28:32,17 29 | 5WR/r r29 29:20,24 30:24,24 33 | 5WR/e e29 29:21,25 30:26,25 35:34,30 42 | 6Wm m36 36:17,25 37:20,25 39
6Sr r36 36:31,9 37:31,11 38 | 6EE e36 36:45,24 37:37,24 45:36,21 47 | 7SR r40 40:31,9 41:31,14 46:28,17 48 | 7Sm m40 40:32,9 41:32,12 43
7Ee e40 40:46,25 41:37,25 50:34,28 52 | 7SR/m m54 54:28,17 55:28,19 57:35,23 64:37,21 88 | 7SR/e e54 54:29,18 55:29,19 56:28,19 57 | 8WM m52 52:17,24 53:22,24 57
8Se e52 52:31,9 53:31,19 63:29,21 64 | 8Er r52 52:46,24 53:37,24 62:37,21 64 | 6EE/m m53 53:36,21 54:28,19 104 | 6EE/r r53 53:37,22 54:28,19 66
9We e56 56:17,24 57:26,24 66:29,27 68 | 9WR r56 56:17,24 57:21,24 60 | 9Em m56 56:46,25 57:37,25 65 | 8WM/e e63 63:23,24 64:26,24 67:26,28 74
8WM/r r63 63:24,25 64:26,25 66:26,28 68 | 9WR/r r66 66:22,24 67:26,24 71:32,19 76 | 9WR/e e66 66:23,25 67:26,25 70:26,23 71 | 10Wr r68 68:17,25 69:19,25 70
10Wr2 r68 68:17,24 69:19,24 70 | 10Sr r68 68:31,9 69:31,14 73 | 10Sr2 r68 68:32,9 69:32,14 73 | 10ER r68 68:45,24 69:37,24 77:36,27 83
10Er r68 68:46,25 69:41,25 74:39,23 75 | 11WM m76 76:17,24 77:22,24 81 | 11Sm m76 76:31,9 77:31,16 83 | 11Sm2 m76 76:32,9 77:32,16 83 | 11Em m76 76:46,24 77:45,24 78
11Em2 m76 76:46,25 77:45,25 78 | 12We e84 84:17,25 85:26,25 93 | 12We2 e84 84:17,24 85:26,24 93 | 12SE e84 84:31,9 85:31,19 95:29,19 97:28,20 98
12Ee e84 84:46,24 85:37,24 93 | 12Ee2 e84 84:46,25 85:37,25 93 | 10ER/m m89 89:36,27 90:36,28 91 | 10ER/r r89 89:37,28 90:36,27 90
11WM/e e87 87:23,24 88:26,24 91:26,28 120 | 11WM/r r87 87:23,25 88:26,25 91:27,24 91 | 13Wr r92 92:17,25 93:25,25 100 | 13Wm m92 92:17,24 93:23,24 98
13Se e92 92:31,9 93:31,19 103:28,19 105 | 13Sr r92 92:32,9 93:32,19 103:34,19 105:35,20 105 | 13EE e92 92:45,24 93:37,24 102:36,22 115 | 14Wm m100 100:17,25 101:20,25 103
14We e100 100:17,24 101:26,24 111:27,23 111 | 14Sr r100 100:31,9 101:31,19 111:28,19 131 | 14Sm m100 100:32,9 101:32,16 107
14ER r100 100:45,24 101:37,24 110:36,23 111:34,24 115:35,24 116:36,22 123 | 12SE/e e104 104:28,20 105:28,21 106:31,24 108 | 12SE/r r104 104:29,21 105:28,19 109
13EE/r r121 121:36,22 122:37,21 172 | 13EE/m m121 121:36,23 122:28,19 135 | 15We e112 112:17,25 113:26,25 122:26,27 124:27,28 125:26,28 132
15Wr r112 112:17,24 113:26,24 123:26,21 125 | 15SM m112 112:31,9 113:31,19 123:28,19 164 | 15Er r112 112:46,24 113:41,24 117 | 15Em m112 112:46,25 113:43,25 115
16Wr r120m125r127 120:17,25 121:26,25 130:26,28 135 | 16Se e120m125r127 120:31,9 121:31,19 131:29,19 133:28,20 133 | 16Em m120 120:46,24 121:44,24 122
14ER/r r129 129:36,22 130:29,30 138:28,30 146 | 14ER/m m129 129:37,23 130:28,30 141 | 17WM m124e129 124:17,24 125:22,24 129
17SM m124e129m131e150 124:31,9 125:31,19 135:34,19 178 | 17EM m124e129m131 124:45,24 125:37,24 132 | 15SM/e e170 170:28,19 171:36,28 180:37,28 221
15SM/e2 e170 170:29,20 171:37,28 221 | 18ER r136m141r143 136:45,24 137:37,24 145:31,30 151:28,29 154:26,27 160 | 18WR r136m141r143 136:17,24 137:22,24 142:26,22 152
18SR r136m141r143 136:31,9 137:31,19 147:28,19 160 | 19SM m144e149m151 144:31,9 145:31,19 155:32,19 155 | 19WM m144e149m151 144:17,24 145:25,24 152
19EM m144e149 144:45,24 145:40,24 149 | 18WR/e e158 158:27,22 159:29,27 164:26,28 171 | 18WR/e2 e158 158:28,23 159:33,30 166:35,30 209 | 18SR/e e166 166:28,19 217
18SR/r r166 166:29,20 167:26,28 181 | 19EM/r r155 155:39,24 156:37,24 158:28,30 167
19EM/r2 r155 155:40,25 156:37,25 159:31,30 165:32,29 166:32,30 167:31,29 168:30,30 169 | 20WE e156r161 156:17,24 157:23,24 162 | 20SM m156r161 156:31,9 157:31,14 161
20EE e156r161e163 156:45,24 157:37,24 165:36,26 166 | 18ER/e e166 166:26,27 167:34,30 174 | 18ER/r r166 166:27,28 167:27,23 171 | 19SM/m m161 161:32,19 162:26,25 167
19SM/r r161 161:33,20 162:28,20 167:28,19 179 | 19WM/r r158 158:25,24 159:26,24 160:35,29 169:35,30 209 | 19WM/e e158 158:26,25 159:37,21 178
17EM/r r138 138:37,24 139:31,19 144 | 17EM/e e138 138:38,25 139:33,30 143 | 20SM/r r167 167:31,14 168:31,19 173:37,28 218 | 20SM/e e167 167:32,15 168:32,19 172:35,19 188
17SM/e e179 179:34,19 180:28,19 230 | 17SM/m m179 179:35,20 180:37,28 188 | 21Wm m172 172:17,24 173:18,24 174 | 21Wm2 m172 172:17,25 173:18,25 174
21Er r172 172:46,24 173:44,24 174 | 21Er2 r172 172:46,25 173:44,25 174 | 21Se e172r177e179 172:31,9 173:31,19 183 | 21Se2 e172m177e179 172:32,9 173:32,19 183:33,19 183
20WE/r r168 168:23,24 169:26,24 172:26,21 191 | 20WE/e e168 168:24,25 169:26,25 171:27,28 174:26,28 219 | 20EE/m m172 172:36,26 173:29,29 179
20EE/r r172 172:37,27 173:36,28 174:37,28 177 | 17WM/m m135 135:22,24 136:25,24 138 | 17WM/r r135 135:23,25 136:26,25 139:26,26 139
22EM m180r185 180:45,24 181:40,24 185 | 22WE e180r185 180:17,24 181:23,24 186 | 22Sm m180r185e187 180:31,9 181:31,19 191:29,19 192
22Sr r180m185e187 180:32,9 181:32,19 191:34,19 192 | 23EM m192r197 192:45,24 193:40,24 197 | 23Wm m192r197e199 192:17,25 193:24,25 199
23Wr r192m197r199 192:17,24 193:24,24 200:26,22 201 | 23SR r192 192:31,9 193:31,11 194 | 22EM/r r191 191:40,24 192:37,24 195:37,28 242
22EM/r2 r191 191:41,25 192:37,25 196:36,21 200:37,21 242 | 24SM m200 200:31,9 201:31,14 205 | 24WR r200 200:17,24 201:21,24 204 | 24EE e200 200:45,24 201:37,24 210
22WE/e e192 192:23,24 193:26,24 196:37,21 243 | 22WE/m m192 192:24,25 193:26,25 195:35,20 204:35,19 243 | 23EM/e e203 203:39,24 204:37,24 206:35,26 207
23EM/r r203 203:40,25 204:37,25 207:37,27 209:36,28 210:37,28 215 | 25SR r208 208:31,9 209:31,11 210 | 25WE e208 208:17,24 209:26,24 218
25EM m208e213 208:45,24 209:40,24 213 | 23SR/e e200 200:31,11 201:31,19 209:37,21 230 | 23SR/r r200 200:32,12 201:32,19 208:35,20 211:35,19 217
24SM/m m211 211:31,14 212:31,19 217:37,27 224 | 24SM/e e211 211:32,15 212:32,19 216:28,19 229 | 26SE e216m221e223 216:31,9 217:31,19 227:28,19 232
26WM m216 216:17,24 217:19,24 218 | 26EM m216 216:45,24 217:37,24 225:36,27 237 | 24EE/e e216 216:37,24 217:28,29 226:28,30 267 | 24EE/r r216 216:37,25 217:31,20 222
27SE e220m225r227 220:31,9 221:31,19 232 | 27WM m220 220:17,24 221:22,24 225 | 27EM m220e225m227 220:45,24 221:37,24 229:36,22 231:35,23 231
24WR/m m210 210:21,24 211:26,24 216:26,21 261 | 24WR/e e210 210:22,25 211:26,25 215:26,28 223 | 25SR/e e216 216:31,11 217:31,19 225:29,20 226
25SR/e2 e216 216:32,12 217:32,19 224:26,21 267
28We e228m233e235r254 228:17,25 229:26,25 238:26,26 239:27,27 240:26,27 241:27,26 242:26,27 243:26,26 244:26,27 245:26,26 246:26,27 247:27,28 255:26,28 279
28Wr r228e233m235 228:17,24 229:26,24 239:27,24 240:28,25 242:29,25 243 | 28Sm m228e233r235 228:31,9 229:31,19 239:29,19 240
28Se e228r233e235 228:32,9 229:32,19 239:35,19 248 | 28Er r228m233e235 228:46,24 229:37,24 238:37,22 240:36,21 241:37,21 243
28Em m228e233m235 228:46,25 229:37,25 238:37,28 240 | 25WE/r r224 224:26,24 225:28,22 226 | 25WE/m m224 224:27,25 225:34,30 231
26WM/e e224 224:20,24 225:26,24 231:27,28 235:26,28 251 | 26WM/m m224 224:20,25 225:26,25 231:35,30 265 | 26SE/r r238 238:28,19 239:26,28 248
26SE/m m238 238:29,20 239:36,28 247:37,28 250 | 27WM/e e231 231:22,24 232:26,24 236:29,21 238 | 27WM/m m231 231:23,25 232:26,25 235:27,26 235
27SE/r r238 238:31,19 239:28,19 244 | 27SE/m m238 238:32,20 239:28,19 272 | 29We e244r249 244:17,25 245:23,25 250 | 29Wr r244e249r251 244:17,24 245:24,24 252
29SE e244 244:31,9 245:31,19 255:32,19 255 | 29Er r244e249m251 244:46,24 245:37,24 255:36,25 256 | 29Em m244r249e251 244:46,25 245:37,25 254:37,27 256:36,28 265
25EM/r r219 219:40,24 220:37,24 223:35,19 253 | 27EM/m m237 237:35,23 238:33,21 239 | 27EM/e e237 237:35,23 238:37,28 243 | 27EM/e2 e237 237:36,24 238:28,20 246:28,19 247
30WR r252 252:17,24 253:21,24 256 | 30Sm m252r257 252:31,9 253:31,15 258 | 30Se e252r257 252:32,9 253:32,15 258 | 30EM m252 252:46,24 253:41,24 257
26EM/m m243 243:36,27 244:34,29 245 | 26EM/r r243 243:37,28 244:37,21 261 | 31We e256r261 256:17,25 257:23,25 262 | 31Wr r256e261r263 256:17,24 257:25,24 264
31Sm m256e261r263 256:31,9 257:31,19 266 | 31Se e256m261r263 256:32,9 257:32,19 266
31Er r256e261r263 256:46,24 257:37,24 266:37,22 268:37,23 269:37,22 270:37,23 271:37,22 271 | 31Em m256r261m263 256:46,25 257:37,25 266:37,27 267
30WR/r r262 262:22,24 263:26,24 267:35,19 275 | 30WR/r2 r262 262:23,25 263:26,25 266:26,28 271 | 30EM/m m263 263:41,24 264:40,24 264
30EM/e e263 263:42,25 264:37,25 269:37,26 269 | 29SE/r r261 261:32,19 262:28,19 267 | 29SE/m m261 261:33,20 262:36,28 270`,
    plan: {
      mage: {
        steps: '0|Early Waves|1–3 · 16|Early Waves|4 · 22|Early Waves|5 · 36|Early Waves|6–7 · 51|Early Waves|8 · 58|Early Waves|9 · 67|Early Waves|10 · 76|Mid Waves|11 · 88|Mid Waves|12 · 92|Mid Waves|13–14 · 112|Mid Waves|15 · 120|Mid Waves|16–18 · 143|Mid Waves|19 · 155|Post-Cap|20 · 171|Post-Cap|21 · 180|Post-Cap|22 · 192|Post-Cap|23 · 200|Post-Cap|24 · 207|Post-Cap|25 · 215|Post-Cap|26–27 · 238|Post-Cap|28–29 · 252|Post-Cap|30–31 · 262|Cleanup|Prio',
        hit: `7 O 1Sm, 14 O 3Em, 17 O 4SM, 20 O 4SM, 24 O 5Em, 27 O 5Em, 30 O 4SM/m, 33 O 2Wm, 38 O 6Wm, 42 O 7Sm, 45 P 7SR, 47 P 7SR, 53 O 8WM, 56 O 8WM, 59 T 9WR,
          64 O 9Em, 69 T 10ER, 74 P 10Er, 77 B 11Em, 82 B 11Sm, 87 O 7SR/m, 90 O 10ER/m, 94 O 13Wm, 97 O 13Wm, 102 O 14Wm, 106 O 14Sm, 114 O 15Em, 121 O 16Em,
          125 O 17EM, 128 O 17EM, 131 O 17EM, 134 O 13EE/m, 137 O 17WM/m, 140 O 14ER/m, 145 O 19EM, 148 O 19EM, 152 O 19SM, 157 O 20SM, 160 O 20SM, 163 O 15SM,
          166 O 19SM/m, 173 B 21Wm, 178 O 20EE/m, 181 O 22EM, 184 O 22EM, 187 O 17SM/m, 193 O 23EM, 196 O 23EM, 201 O 24SM, 204 O 24SM, 209 O 25EM, 212 O 25EM,
          217 O 26WM, 221 O 27WM, 224 O 27WM, 227 O 27EM, 230 O 27EM, 233 O 26EM, 236 O 26EM, 239 B 28Em, 244 B 26EM/m, 249 O 26SE/m, 253 O 30EM, 256 O 30EM,
          259 O 31Em, 263 O 30EM/m, 266 O 31Em, 269 O 29SE/m`,
        go: `0:31,30 2:31,28 3:31,26 4:31,24 5:30,22 6:30,20 8:28,21 9:28,23 11:30,23 12:32,23 13:34,23 14:36,23 16:34,21 17:32,19 18:32,21 24:34,23 25:32,24
          32:30,22 37:29,23 38:27,23 41:27,21 42:28,19 43:30,20 46:29,22 49:27,24 55:29,24 57:31,24 60:33,24 61:35,24 64:36,24 78:34,24 79:32,24 80:30,24
          88:28,24 91:27,24 95:29,24 102:27,24 103:29,24 104:31,24 106:31,23 108:33,24 113:34,24 114:36,24 117:34,23 120:35,23 121:37,23 122:35,24 125:36,24
          126:34,24 127:33,24 129:31,24 130:30,24 132:28,24 133:27,24 139:29,23 140:31,23 141:33,23 143:35,23 144:36,23 148:34,22 149:32,21 153:31,19 158:31,21
          161:31,23 162:29,25 167:27,25 175:29,25 176:31,25 179:32,24 180:34,24 181:36,24 182:34,24 183:33,24 189:35,24 193:36,24 194:34,22 197:32,20 200:32,19
          202:32,21 208:34,21 209:36,21 210:34,21 211:33,21 213:31,21 214:29,21 215:27,23 222:29,23 227:31,25 251:33,25 252:35,25 253:37,25 254:35,25 255:34,25
          257:33,25 259:35,25 260:33,25`,
      },
      rdps: {
        steps: '0|Early Waves|1–3 · 18|Early Waves|4–5 · 35|Early Waves|6–7 · 51|Early Waves|8–9 · 68|Early Waves|10 · 76|Mid Waves|11 · 85|Mid Waves|12 · 94|Mid Waves|13 · 111|Mid Waves|14–15 · 123|Mid Waves|16–17 · 130|Mid Waves|18–19 · 160|Post-Cap|20 · 171|Post-Cap|21 · 181|Post-Cap|22 · 191|Post-Cap|23 · 197|Post-Cap|24 · 207|Post-Cap|25 · 213|Post-Cap|26–27 · 232|Post-Cap|28–29 · 252|Post-Cap|30 · 260|Post-Cap|31 · 267|Cleanup|1st · 272|Cleanup|Then',
        hit: `5 T 1Wr, 10 T 2Er, 15 T 3Sr, 20 P 4Wr, 22 T 5WR, 28 P 4SM/r, 30 P 5WR/r, 32 P 5WR/r, 37 C 6Sr, 41 T 7SR, 53 O 8WM, 57 C 9WR, 61 P 8Er, 63 P 8Er,
          65 P 6EE/r, 67 P 8WM/r, 69 C 10Wr2, 72 C 10Sr2, 75 P 9WR/r, 77 O 11WM, 80 P 10ER, 82 P 10ER, 88 P 11WM/r, 90 P 11WM/r, 92 S 12We, 97 P 13Wr, 99 P 13Wr,
          102 P 13Sr, 104 P 13Sr, 106 P 12SE/r, 108 P 12SE/r, 110 P 14Sr, 113 O 15Em, 116 P 15Er, 118 P 14ER, 120 P 14ER, 122 P 14ER, 124 P 15Wr, 126 O 17WM,
          130 P 14Sr, 132 P 16Se, 134 P 16Wr, 136 P 17WM/r, 138 P 17WM/r, 141 P 17EM/r, 143 P 17EM/r, 145 P 14ER/r, 149 P 18WR, 151 P 18WR, 153 P 18ER,
          155 P 18ER, 157 P 18SR, 159 P 18SR, 161 T 20WE, 166 P 19EM/r, 168 P 19EM/r2, 170 P 18ER/r, 173 C 21Er, 176 P 20EE/r, 178 P 19SM/r, 180 P 18SR/r,
          185 T 22WE, 190 P 20WE/r, 193 T 23SR, 198 P 23Wm, 200 P 23Wr, 203 T 24WR, 209 T 25SR, 214 P 23EM/r, 216 P 23SR/r, 219 P 24EE/r, 221 P 24EE/r,
          225 P 25WE/r, 227 P 27SE, 229 P 27SE, 231 P 27SE, 234 O 27WM/m, 238 O 27EM/m, 241 P 27SE/r, 243 P 27SE/r, 245 P 26SE/r, 247 P 26SE/r, 249 P 29We,
          251 P 29Wr, 255 P 30WR, 257 C 30Se, 261 P 31We, 263 P 31Wr, 265 C 31Sm, 268 P 31Er, 270 P 31Er, 272 P 30WR/r, 274 P 30WR/r, 276 P 28We, 278 P 28We`,
        go: `0:32,30 2:30,28 4:28,26 8:30,24 9:32,24 10:34,24 13:32,24 14:30,22 18:28,24 20:26,24 21:27,24 27:27,23 28:27,21 29:26,23 31:28,23 33:30,21 34:30,19
          42:30,20 43:30,22 46:32,24 48:30,24 50:29,24 51:27,23 59:29,23 60:30,23 61:32,23 64:31,23 65:29,23 67:27,23 71:29,22 77:27,22 78:29,23 79:31,24
          83:29,22 86:27,23 90:26,24 94:27,24 95:29,24 97:27,24 98:29,24 110:31,24 111:33,24 112:35,24 113:37,24 114:35,24 116:37,24 117:35,24 118:33,24
          119:31,24 124:29,24 126:28,24 127:29,24 128:31,24 135:29,24 139:31,24 140:32,24 145:30,25 147:29,25 151:31,25 153:29,24 162:27,24 166:29,25 169:31,26
          171:32,26 172:34,25 173:36,24 174:34,24 175:33,24 180:31,24 192:30,23 193:28,21 194:28,23 195:27,24 207:29,23 208:31,23 209:32,21 214:32,23 215:31,22
          238:31,24 240:29,24 244:27,24 252:29,24 254:27,24 255:26,23 257:28,23 260:27,23 263:28,23 265:30,23 268:32,23 271:31,23`,
      },
      mdps: {
        steps: '0|Early Waves|1–4 · 20|Early Waves|5 · 42|Early Waves|6 · 53|Early Waves|7 · 60|Early Waves|8–9 · 69|Early Waves|10 · 76|Mid Waves|11 · 84|Mid Waves|12 · 96|Mid Waves|13 · 109|Mid Waves|14–15 · 118|Mid Waves|16–17 · 135|Mid Waves|18 · 143|Mid Waves|19 · 161|Post-Cap|20 · 179|Post-Cap|21–22 · 195|Post-Cap|23 · 206|Post-Cap|24 · 215|Post-Cap|25–26 · 233|Post-Cap|27–28 · 250|Post-Cap|29 · 262|Cleanup|Prio',
        hit: `6 O 1Sm, 12 M 1Ee, 19 O 4SM, 22 T 5WR, 27 M 2Se, 32 M 4Ee, 36 M 5Se, 41 M 5WR/e, 46 S 6EE, 51 M 7Ee, 56 M 7SR/e, 63 M 8Se, 67 M 9We, 70 M 9WR/e,
          73 M 8WM/e, 77 O 11WM, 80 O 11WM, 89 P 10ER/r, 92 S 12Ee, 97 S 12SE, 104 M 13Se, 107 M 12SE/e, 110 M 14We, 114 S 13EE, 119 M 11WM/e, 125 O 17WM,
          128 O 17WM, 131 M 15We, 139 M 17EM/e, 142 M 17EM/e, 147 O 19WM, 151 O 19WM, 154 O 19SM, 157 P 18ER, 159 P 18ER, 165 S 20EE, 170 M 18WR/e, 173 M 18ER/e,
          177 M 19WM/e, 182 S 21Se2, 187 M 20SM/e, 191 S 22Sm, 206 M 23EM/e, 209 S 24EE, 214 M 24WR/e, 217 S 25WE, 222 M 24WR/e, 225 M 25SR/e, 231 S 26SE,
          237 M 27WM/e, 242 M 27EM/e, 246 M 27EM/e2, 254 S 29SE, 259 M 29Em, 264 M 29Em, 268 M 30EM/e`,
        go: `0:32,30 1:32,29 2:32,27 3:32,25 4:32,23 5:32,21 6:32,19 8:34,21 9:35,22 10:37,24 14:35,22 15:33,20 16:31,20 18:29,21 20:27,23 22:29,24 26:29,22
          27:29,20 28:31,22 29:33,23 30:35,25 32:36,27 33:35,25 34:34,23 35:34,21 36:34,20 37:32,22 38:32,23 39:32,25 40:32,27 41:32,29 43:32,27 45:33,25
          46:35,24 48:34,26 53:32,24 54:31,22 56:29,20 57:31,21 58:33,22 61:31,21 65:29,23 67:29,25 70:27,25 73:27,27 78:28,25 83:30,25 85:32,25 90:34,25
          91:36,24 92:37,24 93:36,24 94:34,23 95:32,22 96:30,21 99:32,21 100:34,22 103:32,22 104:30,20 107:29,22 110:27,23 111:29,24 112:31,25 113:33,24
          114:35,24 115:33,24 116:31,24 118:29,25 119:27,27 132:29,25 133:30,24 134:32,22 138:34,24 139:36,26 142:34,28 143:33,26 146:31,25 147:29,25 153:30,26
          154:32,28 158:34,26 159:32,24 160:34,24 161:34,22 165:35,24 166:33,24 168:31,24 169:29,25 170:27,27 171:29,27 172:30,27 173:32,29 174:31,27 175:32,26
          176:34,24 177:36,22 178:34,24 181:33,22 182:33,20 183:33,22 184:33,24 186:33,22 187:34,20 188:32,20 189:31,20 193:30,22 199:32,20 203:34,22 204:36,22
          206:36,24 210:35,24 211:33,24 212:31,24 213:29,24 214:27,24 215:29,24 217:28,25 222:27,27 223:29,25 224:29,23 225:31,21 229:30,20 234:31,21 237:29,21
          238:31,23 239:33,23 240:35,23 241:35,25 242:36,27 243:34,25 244:32,23 245:31,21 246:29,20 247:31,20 248:33,22 249:35,24 251:35,25 253:33,23 254:31,21
          255:31,23 256:31,25 258:33,25 259:35,27 260:33,27 261:31,27 263:33,27 264:35,27 265:34,25 266:34,23 268:36,24 269:34,22 270:32,21 274:31,22 276:33,23
          277:35,25 280:33,24 281:31,22`,
      },
    },
  };
  const FOUR = {
    size: TOB_4S, end: 274,
    nylos: `
1Wr r4 4:17,24 5:19,24 6 | 1Sm m4 4:32,9 5:32,13 8 | 1Ee e4 4:46,25 5:37,25 13 | 2Wm m8 8:17,25 9:21,25 12 | 2Se e8 8:31,9 9:31,19 18 | 2Er r8 8:46,24 9:43,24 11
3We e12 12:17,24 13:26,24 22:27,25 22 | 3Sr r12 12:32,9 13:32,13 16 | 3Em m12 12:46,25 13:41,25 17 | 4Wr r16 16:17,25 17:26,25 26:26,28 29 | 4SM m16 16:31,9 17:31,16 23
4Ee e16 16:46,24 17:37,24 29 | 5WR r20 20:17,24 21:22,24 25 | 5Se e20 20:32,9 21:32,19 31:34,19 32 | 5Em m20 20:46,25 21:37,25 29
5WR/e e31 31:23,24 32:26,24 35:26,26 36 | 5WR/e2 e31 31:24,25 32:26,25 34:32,30 39 | 4SM/m m29 29:31,16 30:31,19 33:28,19 36 | 4SM/r r29 29:32,17 30:32,19 32:28,20 38
6Wm m36 36:17,25 37:21,25 40 | 6Sr r36 36:31,9 37:31,14 41 | 6EE e36 36:45,24 37:37,24 44 | 7SR r40 40:31,9 41:31,12 43 | 7Sm m40 40:32,9 41:32,13 44
7Ee e40 40:46,25 41:37,25 49 | 6EE/r r50 50:37,24 51:36,28 69 | 6EE/m m50 50:37,25 51:37,28 55 | 8WM m52 52:17,24 53:22,24 57 | 8Se e52 52:31,9 53:31,19 63:27,23 66
8Er r52 52:46,24 53:37,24 62:37,23 62 | 7SR/r r49 49:31,12 50:31,19 57:35,20 63 | 7SR/r2 r49 49:32,13 50:32,19 56:35,19 65 | 9We e56 56:17,24 57:26,24 66:30,28 69
9WR r56 56:17,24 57:21,24 60 | 9Em m56 56:46,25 57:37,25 65 | 8WM/m m63 63:23,24 64:26,24 67:28,26 68 | 8WM/m2 m63 63:24,25 64:26,25 66:32,30 71
9WR/r r66 66:22,24 67:26,24 71:27,23 71 | 9WR/e e66 66:23,25 67:26,25 70:29,28 72 | 10Wr r68 68:17,25 69:23,25 74 | 10Wr2 r68 68:17,24 69:23,24 74
10Sr r68 68:31,9 69:31,19 79:29,19 80 | 10Sr2 r68 68:32,9 69:32,19 79:34,19 80 | 10ER r68 68:45,24 69:43,24 70 | 10Er r68 68:46,25 69:37,25 79:36,25 80:34,24 83
11WM m76 76:17,24 77:26,24 85 | 11Sm m76 76:31,9 77:31,17 84 | 11Sm2 m76 76:32,9 77:32,17 84 | 11Em m76 76:46,24 77:45,24 78 | 11Em2 m76 76:46,25 77:45,25 78
10ER/m m76 76:41,24 77:37,24 81:28,30 89 | 10ER/r r76 76:42,25 77:37,25 82:32,20 88 | 12We e84 84:17,25 85:26,25 93 | 12We2 e84 84:17,24 85:26,24 93
12SE e84 84:31,9 85:31,18 93 | 12Ee e84 84:46,24 85:37,24 93 | 12Ee2 e84 84:46,25 85:37,25 93 | 13Wr r92 92:17,25 93:25,25 100 | 13Wm m92 92:17,24 93:26,24 101
13Se e92 92:31,9 93:31,19 103:30,19 103 | 13Sr r92 92:32,9 93:32,15 98 | 13EE e92 92:45,24 93:37,24 100 | 11WM/r r91 91:26,24 92:35,30 131
11WM/r2 r91 91:27,25 92:35,29 109 | 12SE/r r99 99:31,18 100:31,19 101:29,21 102 | 12SE/r2 r99 99:32,19 100:37,24 104 | 14Wm m100 100:17,25 101:26,25 110:26,28 128
14We e100 100:17,24 101:26,24 109 | 14Sr r100 100:31,9 101:31,19 111:28,19 129 | 14Sm m100 100:32,9 101:32,19 110
14ER r100 100:45,24 101:37,24 110:36,24 111:35,25 114:34,24 116:33,24 116 | 13EE/r r106 106:37,24 107:36,25 108:37,28 110 | 13EE/r2 r106 106:37,25 107:32,20 111
15We e108 108:17,25 109:26,25 118:26,26 118 | 15Wr r108 108:17,24 109:26,24 119:28,24 120 | 15SM m108 108:31,9 109:31,17 116 | 15Er r108 108:46,24 109:37,24 118:37,25 118
15Em m108 108:46,25 109:40,25 114 | 16Wr r116m121r123 116:17,25 117:26,25 126:26,27 127 | 16Se e116m121r123 116:31,9 117:31,19 127:28,19 139
16Em m116 116:46,24 117:43,24 119 | 17WM m120e125 120:17,24 121:22,24 125 | 17SM m120e125 120:31,9 121:31,14 125 | 17EM m120e125 120:45,24 121:40,24 125
14ER/e e122 122:33,24 123:28,20 129 | 14ER/e2 e122 122:34,25 123:37,28 136 | 15SM/e e122 122:31,17 123:31,19 125:35,19 132 | 15SM/r r122 122:32,18 123:32,19 124:36,27 131
17EM/m m131 131:39,24 132:37,24 134:37,21 136 | 17EM/m2 m131 131:40,25 132:37,25 135:32,30 139 | 18ER r132m137r139 132:45,24 133:37,24 141:31,30 147:28,29 149
18WR r132m137 132:17,24 133:22,24 137 | 18SR r132m137r139 132:31,9 133:31,19 143:30,19 143 | 19SM m140e145m147 140:31,9 141:31,19 151:32,19 151
19WM m140e145m147 140:17,24 141:26,24 150:29,27 152 | 19EM m140e145m147 140:45,24 141:37,24 151 | 18WR/r r143 143:23,24 144:26,24 147:26,28 153
18WR/m m143 143:24,25 144:26,25 146:27,24 147:26,21 156 | 17WM/m m131 131:22,24 132:26,24 136:28,22 137 | 17WM/m2 m131 131:23,25 132:26,25 135:32,30 140
18SR/r r149 149:30,19 150:28,19 163 | 18SR/m m149 149:31,20 150:28,20 154 | 20WE e152r157e159 152:17,24 153:26,24 162 | 20SM m152r157e159 152:31,9 153:31,17 161
20EE e152r157e159 152:45,24 153:37,24 161:36,26 162 | 19EM/m m157 157:37,24 158:37,21 167 | 19EM/m2 m157 157:37,25 158:30,30 187
17SM/e e131 131:31,14 132:31,19 137:28,22 139 | 17SM/m m131 131:32,15 132:32,18 134 | 19SM/m m157 157:32,19 158:35,20 166 | 19SM/m2 m157 157:33,20 158:27,28 174
18ER/r r155 155:28,29 156:36,21 165 | 18ER/r2 r155 155:29,30 156:28,30 167 | 19WM/e e158 158:30,27 159:37,23 167 | 19WM/r r158 158:31,28 159:28,30 173
20SM/m m167 167:31,17 168:31,19 170:37,25 175 | 20SM/e e167 167:32,18 168:32,19 169:35,22 171 | 20WE/m m168 168:26,24 169:35,19 184 | 20WE/r r168 168:27,25 169:26,21 175
20EE/e e168 168:36,26 169:34,28 170 | 20EE/e2 e168 168:37,27 169:37,28 173 | 21Wm m168 168:17,24 169:18,24 170 | 21Wm2 m168 168:17,25 169:18,25 170
21Er r168 168:46,24 169:44,24 170 | 21Er2 r168 168:46,25 169:44,25 170 | 21Se e168r173e175 168:31,9 169:31,19 178 | 21Se2 e168m173e175 168:32,9 169:32,19 178
22EM m176r181 176:45,24 177:40,24 181 | 22WE e176r181e183 176:17,24 177:24,24 183 | 22Sm m176r181e183 176:31,9 177:31,19 187:28,19 228
22Sr r176m181e183 176:32,9 177:32,19 187:35,19 228 | 22EM/m m187 187:39,24 188:37,24 190:37,21 196 | 22EM/e e187 187:40,25 188:37,25 191:29,30 199:28,29 199
23EM m188r193 188:45,24 189:40,24 193 | 23Wm m188r193e195 188:17,25 189:24,25 195 | 23Wr r188m193r195 188:17,24 189:26,24 197 | 23SR r188 188:31,9 189:31,11 190
22WE/r r189 189:24,24 190:26,24 192:26,21 195 | 22WE/m m189 189:25,25 190:26,25 191:28,20 197 | 24SM m196 196:31,9 197:31,14 201
24WR r196m201e203 196:17,24 197:26,24 207 | 24EE e196 196:45,24 197:37,24 205 | 23EM/r r199 199:40,24 200:37,24 203:37,22 204
23EM/m m199 199:40,25 200:37,25 203:29,19 210 | 25SR r204 204:31,9 205:31,14 211 | 25WE e204 204:17,24 205:26,24 216:26,25 219 | 25EM m204e209 204:45,24 205:40,24 209
23SR/e e196 196:31,11 197:31,19 205:37,28 247 | 23SR/r r196 196:32,12 197:32,19 204:26,28 215 | 24SM/m m207 207:31,14 208:31,19 212
24SM/m2 m207 207:32,15 208:32,19 212:31,20 213:28,19 228 | 24EE/r r211 211:37,24 212:37,22 213
24EE/m m211 211:37,25 212:37,27 214:37,26 215:36,27 216:37,27 217:36,28 240 | 26SE e212m217e219 212:31,9 213:31,19 222 | 26WM m212 212:17,24 213:24,24 219
26EM m212 212:45,24 213:37,24 221:36,27 224 | 24WR/m m213 213:26,24 214:26,21 234 | 24WR/m2 m213 213:27,25 214:35,20 231 | 25SR/e e217 217:31,14 218:31,19 223:28,20 227
25SR/m m217 217:32,15 218:32,19 222:37,23 237 | 27SE e216m221r223 216:31,9 217:31,19 228 | 27WM m216 216:17,24 217:26,24 225 | 27EM m216e221 216:45,24 217:40,24 221
25EM/e e215 215:40,24 216:37,24 219:37,21 271 | 25EM/m m215 215:40,25 216:37,25 219:36,21 230 | 28We e224m229e231 224:17,25 225:26,25 234:26,28 261
28Wr r224e229m231 224:17,24 225:26,24 235:27,24 237:28,25 237 | 28Sm m224e229r231 224:31,9 225:31,17 232 | 28Se e224r229 224:32,9 225:32,15 230
28Er r224m229e231 224:46,24 225:37,24 234:37,23 234 | 28Em m224 224:46,25 225:43,25 227 | 25WE/e e225 225:26,25 226:30,21 230:31,22 231:34,19 234:35,20 236
25WE/e2 e225 225:27,26 226:35,30 240 | 26WM/e e225 225:24,24 226:26,24 228:35,29 255 | 26WM/e2 e225 225:25,25 226:26,25 227:30,22 230
26SE/r r228 228:30,19 229:36,28 251 | 26SE/e e228 228:31,20 229:27,28 245 | 26EM/r r230 230:36,27 231:28,30 243 | 26EM/m m230 230:37,28 231:29,30 243
27WM/r r231 231:26,24 232:31,20 237:32,19 237 | 27WM/r2 r231 231:27,25 232:31,21 235 | 27SE/m m234 234:31,19 235:28,19 252 | 27SE/m2 m234 234:32,20 235:35,20 240
27EM/e e227 227:40,24 228:37,24 231:37,22 242 | 27EM/r r227 227:41,25 228:37,25 232:29,19 239 | 29We e240r245m247 240:17,25 241:24,25 247
29Wr r240e245r247 240:17,24 241:26,24 250:26,22 252:27,21 258 | 29SE e240 240:31,9 241:31,19 251:32,19 251 | 29Er r240e245m247 240:46,24 241:37,24 249
29Em m240 240:46,25 241:42,25 244 | 30WR r244e249r251 244:17,24 245:26,24 253 | 30Sm m244r249e251 244:31,9 245:31,19 255:28,19 261
30Se e244r249e251 244:32,9 245:32,19 255:34,19 256 | 30EM m244 244:46,24 245:38,24 252 | 31We e248r253m255 248:17,25 249:26,25 258:26,27 259
31Wr r248e253r255 248:17,24 249:26,24 257 | 31Sm m248e253r255 248:31,9 249:31,19 259:30,19 259 | 31Se e248m253r255 248:32,9 249:32,19 259:35,19 262
31Er r248e253r255 248:46,24 249:37,24 258:37,22 260:36,23 261:37,22 262:36,23 263:37,23 264:37,22 265:36,22 265 | 31Em m248r253m255 248:46,25 249:38,25 256
30EM/r r258 258:37,24 259:37,23 266 | 30EM/r2 r258 258:37,25 259:37,28 268 | 29SE/m m257 257:32,19 258:37,24 262 | 29SE/r r257 257:33,20 258:27,28 267
30WR/r r259 259:26,24 260:35,19 271 | 30WR/r2 r259 259:27,25 260:35,30 267`,
    plan: {
      mage: {
        steps: '0|Early Waves|1–4 · 24|Early Waves|5 · 38|Early Waves|6 · 42|Early Waves|7 · 49|Early Waves|8 · 58|Early Waves|9 · 66|Early Waves|10 · 75|Mid Waves|11 · 87|Mid Waves|12 · 95|Mid Waves|13 · 104|Mid Waves|14 · 111|Mid Waves|15 · 119|Mid Waves|17 · 126|Mid Waves|18 · 141|Mid Waves|19 · 152|Post-Cap|20 · 163|Post-Cap|21 · 175|Post-Cap|22 · 188|Post-Cap|23 · 195|Post-Cap|24 · 203|Post-Cap|25 · 214|Post-Cap|26–27 · 226|Post-Cap|28–30 · 253|Post-Cap|31 · 257|Cleanup|Prio',
        hit: `7 A 1Sm, 11 A 2Wm, 16 A 3Em, 19 A 4SM, 22 A 4SM, 25 A 5Em, 28 A 5Em, 35 A 4SM/m, 39 A 6Wm, 43 A 7Sm, 53 A 8WM, 56 A 8WM, 59 T 9WR, 64 A 9Em,
          67 A 8WM/m, 70 A 8WM/m2, 77 A 11WM, 80 A 11WM, 83 B 11Sm2, 88 A 10ER/m, 97 A 13Wm, 100 A 13Wm, 106 A 14Wm, 109 A 14Sm, 112 A 15SM, 115 A 15SM,
          121 A 17SM, 124 A 17SM, 127 A 14Wm, 133 A 17SM/m, 136 A 17WM/m, 139 A 17WM/m2, 143 A 19SM, 147 A 19SM, 150 A 19SM, 153 A 20SM, 156 A 20SM, 160 S 20SM,
          165 A 19SM/m, 169 B 21Wm2, 174 A 20SM/m, 177 A 22EM, 181 T 22WE, 189 A 23EM, 192 A 23EM, 197 A 24SM, 200 A 24SM, 205 A 25EM, 208 A 25EM, 211 A 24SM/m,
          215 A 26WM, 218 A 26WM, 221 A 27WM, 224 A 27WM, 227 A 24SM/m2, 230 A 24WR/m2, 233 A 24WR/m, 236 A 28Wr, 239 A 24EE/m, 242 A 26EM/m, 245 A 30EM,
          248 A 30EM, 251 A 30EM, 255 A 31Em, 258 A 31We, 261 A 29SE/m`,
        go: `0:32,30 2:32,28 3:32,26 4:32,24 5:31,22 6:31,20 8:29,22 9:27,24 13:29,24 14:31,24 15:33,24 16:34,24 17:33,23 19:33,21 23:33,23 26:31,23 29:29,23
          30:27,24 41:29,22 42:31,20 44:29,21 45:27,23 55:29,23 57:31,23 60:33,23 61:35,24 62:36,24 67:35,24 68:36,24 73:35,24 74:33,23 75:31,23 76:29,23
          77:27,23 78:29,23 79:30,23 81:32,23 85:30,23 90:28,23 108:30,21 116:32,23 120:32,21 121:32,19 122:33,21 125:31,23 142:30,21 146:30,22 152:30,21
          153:30,19 154:30,21 160:30,19 161:29,21 162:28,23 163:28,24 171:30,24 172:32,24 175:34,24 176:36,24 180:35,24 181:33,24 182:35,24 183:36,24 193:34,22
          194:33,21 195:33,19 199:35,21 201:35,23 202:36,24 209:34,24 210:32,24 211:30,24 213:28,24 214:27,24 223:29,24 224:31,24 226:33,24 227:35,24 229:36,24
          233:34,24 242:35,24 245:37,24 246:35,24 249:33,24`,
      },
      mfrz: {
        steps: '0|Early Waves|1–4 · 24|Early Waves|5 · 38|Early Waves|6 · 46|Early Waves|7 · 50|Early Waves|8 · 62|Early Waves|9 · 67|Early Waves|10 · 75|Mid Waves|11 · 88|Mid Waves|12 · 95|Mid Waves|13–14 · 111|Mid Waves|15 · 116|Mid Waves|16 · 120|Mid Waves|17 · 127|Mid Waves|18 · 141|Mid Waves|19 · 155|Post-Cap|20 · 164|Post-Cap|21 · 175|Post-Cap|22 · 188|Post-Cap|23 · 201|Post-Cap|24 · 207|Post-Cap|25 · 213|Post-Cap|26–27 · 225|Post-Cap|28–29 · 247|Cleanup|Splits · 264|Cleanup|Mages',
        hit: `7 A 1Sm, 12 M 1Ee, 16 A 3Em, 19 A 4SM, 22 A 4SM, 25 A 5Em, 28 M 4Ee, 35 A 4SM/m, 43 S 6EE, 48 M 7Ee, 54 A 6EE/m, 58 P 6EE/r, 61 P 8Er, 63 A 9Em,
          69 T 10ER, 74 P 10Er, 77 B 11Em, 82 A 10ER/m, 85 A 10ER/m, 92 S 12Ee, 99 S 13EE, 107 P 13EE/r, 109 P 13EE/r, 113 A 15Em, 118 A 16Em, 121 A 17EM,
          124 A 17EM, 130 P 15SM/r, 135 A 17EM/m, 138 A 17EM/m2, 143 A 19EM, 146 P 18ER, 148 P 18ER, 150 A 19EM, 153 A 18SR/m, 158 P 20EE, 161 S 20EE,
          166 A 19EM/m, 169 M 20EE/e, 172 M 20EE/e2, 177 A 22EM, 180 A 22EM, 183 A 20WE/m, 186 A 19EM/m2, 189 A 23EM, 192 A 23EM, 195 A 22EM/m, 198 M 22EM/e,
          202 P 23EM/r, 204 S 24EE, 209 A 23EM/m, 214 A 26EM, 217 A 27EM, 220 A 27EM, 223 A 26EM, 226 A 28Em, 229 A 25EM/m, 233 M 28Er, 236 A 25SR/m,
          239 A 27SE/m2, 243 A 29Em, 248 A 29Er, 251 A 27SE/m, 254 M 26WM/e, 257 P 29Wr, 260 M 28We, 266 P 30WR/r2`,
        go: `0:32,30 2:32,28 3:32,26 4:32,24 5:32,22 6:33,20 9:35,22 10:37,24 14:35,22 17:36,23 19:36,21 20:36,23 38:37,24 51:35,23 56:37,25 105:35,27 108:35,25
          115:36,24 146:35,25 169:35,26 170:35,25 172:36,27 173:36,26 179:35,24 181:34,22 182:34,20 186:34,22 189:36,22 190:34,23 194:35,25 196:34,27 197:32,28
          198:30,29 199:32,27 200:34,25 204:36,25 234:35,25 235:33,25 242:35,25 253:35,26 254:34,28 255:33,26 256:33,24 257:31,23 259:29,25 260:27,27 261:29,26
          262:31,25 263:32,25 270:33,26`,
      },
      rdps: {
        steps: '0|Early Waves|1–3 · 18|Early Waves|4–5 · 38|Early Waves|6–7 · 49|Early Waves|8 · 55|Early Waves|9 · 71|Early Waves|10 · 83|Mid Waves|11 · 89|Mid Waves|12 · 94|Mid Waves|13 · 104|Mid Waves|14 · 116|Mid Waves|15–16 · 120|Mid Waves|17 · 132|Mid Waves|18 · 139|Mid Waves|19 · 153|Post-Cap|20 · 168|Post-Cap|21 · 180|Post-Cap|22 · 188|Post-Cap|23 · 193|Post-Cap|24 · 204|Post-Cap|25–26 · 222|Post-Cap|27 · 228|Post-Cap|28 · 244|Post-Cap|29 · 247|Post-Cap|30 · 253|Post-Cap|31 · 263|Cleanup|1st · 266|Cleanup|Then',
        hit: `5 T 1Wr, 10 T 2Er, 15 T 3Sr, 21 T 5WR, 26 X 4Wr, 28 X 4Wr, 35 X 4SM/r, 37 X 4SM/r, 39 C 6Sr, 42 T 7SR, 53 A 8WM, 57 T 9WR, 62 X 7SR/r, 64 X 7SR/r2,
          66 X 6EE/r, 68 X 6EE/r, 70 X 9WR/r, 73 C 10Wr, 76 C 10Sr2, 79 C 10Sr2, 82 X 10Er, 84 A 11WM, 87 X 10ER/r, 92 S 12SE, 97 X 13Sr, 99 X 13Wr,
          101 X 12SE/r, 103 X 12SE/r2, 105 A 14Sm, 108 X 11WM/r2, 110 X 13EE/r2, 113 X 14ER, 115 X 14ER, 117 X 15Er, 119 X 15Wr, 121 A 17WM, 124 X 16Wr,
          126 X 16Wr, 128 X 14Sr, 130 X 11WM/r, 133 T 18WR, 138 X 16Se, 140 X 18SR, 142 X 18SR, 144 X 18ER, 146 X 18ER, 148 X 18ER, 150 X 18WR/r, 152 X 18WR/r,
          157 T 20WE, 162 X 18SR/r, 164 X 18ER/r, 166 X 18ER/r2, 169 C 21Er, 172 X 19WM/r, 174 X 20WE/r, 181 T 22WE, 189 T 23SR, 194 X 23Wm, 196 X 23Wr,
          198 T 24WR, 203 X 23EM/r, 205 T 25SR, 210 X 25SR, 212 X 24EE/r, 214 X 23SR/r, 223 X 27SE, 225 X 27SE, 227 X 27SE, 229 X 28Se, 231 X 28Sm,
          234 X 27WM/r2, 236 X 27WM/r, 238 X 27EM/r, 240 X 26EM/r, 242 X 26EM/r, 246 X 29We, 248 X 30WR, 250 X 26SE/r, 252 X 30WR, 254 X 31We, 256 X 31Wr,
          258 C 31Sm, 261 C 31Se, 264 X 31Er, 266 X 29SE/r, 268 X 30WR/r, 270 X 30WR/r`,
        go: `0:31,30 2:29,28 3:28,26 6:30,24 8:32,23 9:34,23 12:32,21 13:31,20 16:29,21 17:27,23 29:28,22 30:30,20 43:28,22 44:27,24 61:29,24 65:31,24 70:29,24
          72:27,23 77:29,23 78:31,23 90:31,21 91:31,19 98:31,20 99:31,22 100:31,24 105:32,22 106:33,24 118:31,24 120:29,24 121:27,25 130:29,25 133:27,24
          135:29,23 136:30,21 146:30,23 150:28,23 160:30,23 161:32,23 168:34,23 169:36,23 170:34,23 171:32,24 179:30,23 180:28,24 184:29,22 185:31,20 190:29,22
          191:27,24 201:29,22 203:30,20 207:31,22 211:32,23 217:30,24 218:29,24 222:31,22 223:31,21 233:30,23 243:28,24 250:29,24 263:31,26 272:30,25`,
      },
      mdps: {
        steps: '0|Early Waves|1 · 8|Early Waves|2 · 19|Early Waves|3 · 23|Early Waves|4–5 · 33|Early Waves|6–7 · 49|Early Waves|8 · 55|Early Waves|9 · 60|Early Waves|10 · 75|Mid Waves|11 · 88|Mid Waves|12 · 95|Mid Waves|13 · 105|Mid Waves|14 · 112|Mid Waves|15–16 · 120|Mid Waves|17 · 126|Mid Waves|18 · 141|Mid Waves|19 · 153|Post-Cap|20 · 176|Post-Cap|21 · 179|Post-Cap|22 · 188|Post-Cap|23 · 192|Post-Cap|24 · 209|Post-Cap|25–26 · 224|Post-Cap|27–28 · 247|Post-Cap|29 · 254|Post-Cap|30 · 263|Post-Cap|31 · 269|Cleanup|Prio',
        hit: `5 T 1Wr, 10 T 2Er, 17 M 2Se, 21 M 3We, 24 P 5WR, 26 P 4Wr, 28 P 4Wr, 31 M 5Se, 35 M 5WR/e, 38 M 5WR/e2, 42 T 7SR, 53 A 8WM, 57 T 9WR, 62 M 8Se,
          65 M 8Se, 68 M 9We, 71 M 9WR/e, 77 A 11WM, 80 A 11WM, 83 A 11WM, 92 S 12We2, 99 P 13Wr, 102 M 13Se, 108 M 14We, 114 P 15Wr, 117 M 15We, 121 A 17WM,
          124 A 17WM, 128 M 14ER/e, 131 M 15SM/e, 135 M 14ER/e2, 138 M 17SM/e, 143 A 19WM, 148 A 19WM, 151 A 19WM, 155 A 18WR/m, 158 P 20WE, 161 S 20WE,
          166 M 19WM/e, 170 M 20SM/e, 173 A 19SM/m2, 177 S 21Se2, 182 T 22WE, 189 T 23SR, 194 P 22WE/r, 196 A 22WE/m, 199 P 24WR, 201 A 24WR, 206 M 24WR,
          211 P 24EE/r, 213 S 25WE, 218 M 25WE, 221 S 26SE, 226 M 25SR/e, 229 M 26WM/e2, 232 M 25WE/e, 235 M 25WE/e, 238 M 27EM/e, 241 M 27EM/e, 250 S 29SE,
          255 S 30Se, 260 S 30Sm, 265 P 30EM/r, 267 P 30EM/r2, 270 M 25EM/e`,
        go: `0:32,30 2:32,28 3:30,26 5:28,24 6:30,22 7:32,21 8:34,22 9:36,24 13:35,23 14:33,21 15:31,19 19:29,21 21:27,23 22:29,23 24:27,24 25:29,26 28:30,24
          29:31,22 30:32,20 33:30,21 34:28,23 35:27,25 37:29,27 38:30,29 39:32,28 40:33,26 41:34,24 42:35,22 43:36,24 49:34,24 50:32,24 51:30,24 52:28,24
          53:27,24 54:29,24 58:29,22 60:30,20 63:29,22 66:27,24 68:28,26 74:29,24 77:27,23 78:29,23 83:27,23 89:26,23 94:28,23 95:30,23 99:29,21 100:30,20
          103:29,22 104:28,23 105:26,23 110:28,24 113:27,24 126:28,22 127:29,20 129:30,20 130:32,20 131:34,20 132:32,21 133:32,23 134:34,25 135:36,27 136:34,25
          137:32,23 138:30,22 143:29,23 144:31,25 145:33,25 148:32,23 152:30,23 156:28,24 163:30,24 164:32,24 165:34,26 166:36,24 170:34,22 173:32,20 174:31,19
          178:31,21 179:29,23 180:27,23 189:29,21 193:31,21 195:32,21 197:30,21 198:28,21 199:26,21 200:28,23 201:29,24 204:28,26 210:30,26 211:32,26 212:30,26
          213:28,26 218:28,24 219:30,22 220:30,20 222:29,21 231:30,21 232:32,21 235:34,21 238:36,21 242:34,21 243:33,20 258:31,20 259:29,20 264:31,20 265:33,21
          267:33,23 268:35,21 270:36,22 271:34,22 272:32,22`,
      },
    },
  };
  const FIVE = {
    size: TOB_5S, end: 270,
    nylos: `
1Wr r4 4:17,24 5:19,24 6 | 1Sm m4 4:32,9 5:32,13 8 | 1Ee e4 4:46,25 5:37,25 14:36,26 14 | 2Wm m8 8:17,25 9:21,25 12 | 2Se e8 8:31,9 9:31,19 18 | 2Er r8 8:46,24 9:43,24 11
3We e12 12:17,24 13:26,24 22:27,25 22 | 3Sr r12 12:32,9 13:32,13 16 | 3Em m12 12:46,25 13:41,25 17 | 4Wr r16 16:17,25 17:24,25 24:26,28 29 | 4SM m16 16:31,9 17:31,16 23
4Ee e16 16:46,24 17:37,24 26:37,25 26 | 5WR r20 20:17,24 21:22,24 25 | 5Se e20 20:32,9 21:32,19 31:34,19 32 | 5Em m20 20:46,25 21:37,25 29
4SM/e e29 29:31,17 30:31,19 32:35,19 37 | 4SM/e2 e29 29:32,18 30:32,19 31:28,19 40 | 5WR/m m31 31:23,24 32:26,24 34 | 5WR/r r31 31:24,25 32:26,25 34:29,28 36
6Wm m36 36:17,25 37:21,25 40 | 6Sr r36 36:31,9 37:31,17 45:28,19 48 | 6EE e36 36:45,24 37:37,24 45:36,21 47 | 7SR r40 40:31,9 41:31,12 43 | 7Sm m40 40:32,9 41:32,16 47
7Ee e40 40:46,25 41:37,25 50:35,27 51 | 8WM m52 52:17,24 53:22,24 57 | 8Se e52 52:31,9 53:31,19 63:27,23 66 | 8Er r52 52:46,24 53:37,24 62:37,21 66
7SR/m m49 49:31,12 50:31,19 57:37,28 69 | 7SR/r r49 49:32,13 50:32,16 52 | 6EE/e e53 53:36,21 54:34,19 56:33,20 57:30,19 59 | 6EE/r r53 53:37,22 54:28,30 67
9We e56 56:17,24 57:26,24 66:33,30 72 | 9WR r56 56:17,24 57:25,24 65 | 9Em m56 56:46,25 57:40,25 62 | 8WM/r r63 63:23,24 64:26,24 67:26,25 67
8WM/r2 r63 63:24,25 64:26,25 66:30,29 70:28,30 71 | 10Wr r68 68:17,25 69:22,25 74 | 10Wr2 r68 68:17,24 69:23,24 74 | 10Sr r68 68:31,9 69:31,18 78:28,19 80
10Sr2 r68 68:32,9 69:32,19 79:34,19 80 | 10ER r68 68:45,24 69:43,24 70 | 10Er r68 68:46,25 69:37,25 79:34,24 82:36,22 83 | 9WR/m m71 71:26,24 72:30,28 75
9WR/m2 m71 71:26,25 72:35,30 88 | 11WM m76 76:17,24 77:23,24 83:26,22 85 | 11Sm m76 76:31,9 77:31,16 84 | 11Sm2 m76 76:32,9 77:32,16 84 | 11Em m76 76:46,24 77:44,24 78
11Em2 m76 76:46,25 77:44,25 78 | 10ER/e e76 76:42,24 77:37,24 82:34,27 84 | 10ER/e2 e76 76:43,25 77:37,25 83:29,30 90 | 12We e84 84:17,25 85:26,25 93
12We2 e84 84:17,24 85:26,24 93 | 12SE e84 84:31,9 85:31,18 93 | 12Ee e84 84:46,24 85:37,24 94 | 12Ee2 e84 84:46,25 85:37,25 94 | 11WM/e e91 91:27,22 92:34,19 98
11WM/m m91 91:28,23 92:26,27 95 | 13Wr r92 92:17,25 93:26,25 102:26,26 102 | 13Wm m92 92:17,24 93:23,24 98 | 13Se e92 92:31,9 93:31,19 103:28,19 106
13Sr r92 92:32,9 93:32,19 103:33,19 103 | 13EE e92 92:45,24 93:37,24 102:36,24 103:35,23 104:35,24 105:34,23 107 | 12SE/m m99 99:31,18 100:31,19 101:27,23 104
12SE/e e99 99:32,19 100:35,19 115 | 14Wm m100 100:17,25 101:24,25 107 | 14We e100 100:17,24 101:26,24 111:27,24 112:26,22 113 | 14Sr r100 100:31,9 101:31,17 109:28,19 111
14Sm m100 100:32,9 101:32,19 110 | 14ER r100 100:45,24 101:37,24 110:36,22 116 | 15We e108 108:17,25 109:26,25 118:26,27 119 | 15Wr r108 108:17,24 109:26,24 119:26,22 120
15SM m108 108:31,9 109:31,17 116 | 15Er r108 108:46,24 109:39,24 116:37,21 118 | 15Em m108 108:46,25 109:38,25 116 | 16Wr r116m121r123 116:17,25 117:25,25 125:26,28 127
16Se e116m121r123 116:31,9 117:31,19 127:28,19 133 | 16Em m116e121r123 116:46,24 117:38,24 125:37,21 133 | 13EE/e e113 113:34,23 114:37,21 138
13EE/e2 e113 113:35,24 114:37,21 133 | 14ER/e e122 122:36,22 123:29,29 129 | 14ER/e2 e122 122:37,23 123:37,28 136 | 17WM m120e125 120:17,24 121:22,24 125
17SM m120e125m127 120:31,9 121:31,17 128 | 17EM m120e125m127 120:45,24 121:37,24 128 | 15SM/r r122 122:31,17 123:31,19 125:28,19 131
15SM/e e122 122:32,18 123:32,19 124:35,19 132 | 18ER r132m137r139 132:45,24 133:37,24 141:31,30 147:26,27 151 | 18WR r132m137r139 132:17,24 133:24,24 140:26,22 141
18SR r132m137r139 132:31,9 133:31,19 143:28,19 145 | 17WM/r r131 131:22,24 132:26,24 136:35,19 153 | 17WM/r2 r131 131:23,25 132:26,25 135:26,28 155
19SM m140e145m147 140:31,9 141:31,19 151:34,19 154 | 19WM m140e145m147 140:17,24 141:25,24 149:26,22 152 | 19EM m140e145m147 140:45,24 141:37,24 150:36,25 151
17SM/e e134 134:31,17 135:31,19 137:27,23 140 | 17SM/m m134 134:32,18 135:32,19 136:33,20 136 | 18WR/m m147 147:27,22 148:26,21 175 | 18WR/e e147 147:28,23 148:35,20 155
17EM/e e134 134:37,24 135:28,19 171 | 17EM/e2 e134 134:38,25 135:37,28 139 | 20WE e152r157e159 152:17,24 153:26,24 162:26,25 162
20SM m152r157e159 152:31,9 153:31,19 162 | 20EE e152r157e159 152:45,24 153:37,24 161:36,26 162 | 18ER/r r157 157:26,27 158:28,30 165 | 18ER/e e157 157:27,28 158:35,30 170
19WM/r r158 158:27,22 159:35,30 167 | 19WM/r2 r158 158:27,23 159:33,30 166:35,30 173 | 18SR/e e151 151:28,19 152:26,28 167 | 18SR/r r151 151:29,20 152:36,28 160:37,28 163
19EM/m m157 157:36,25 158:32,21 162:35,19 170 | 19EM/r r157 157:37,26 158:37,28 187 | 19SM/m m160 160:34,19 161:36,24 166:37,22 167
19SM/r r160 160:35,20 161:36,28 169:37,28 187 | 21Wm m168 168:17,24 169:19,24 170 | 21Wm2 m168 168:17,25 169:19,25 170 | 21Er r168 168:46,24 169:44,24 170
21Er2 r168 168:46,25 169:44,25 170 | 21Se e168r173e175 168:31,9 169:31,19 178 | 21Se2 e168m173e175 168:32,9 169:32,19 178 | 20SM/r r168 168:31,19 169:36,25 175:37,28 177
20SM/r2 r168 168:32,20 169:28,19 179 | 20EE/m m168 168:36,26 169:37,21 184 | 20EE/r r168 168:37,27 169:37,28 186 | 22EM m176r181 176:45,24 177:40,24 181
22WE e176r181e183 176:17,24 177:24,24 183 | 22Sm m176r181e183 176:31,9 177:31,19 187:28,19 228 | 22Sr r176m181e183 176:32,9 177:32,19 187:35,19 228
20WE/e e168 168:26,25 169:31,30 173 | 20WE/r r168 168:27,26 169:26,21 175 | 23EM m188r193 188:45,24 189:40,24 193 | 23Wm m188r193e195 188:17,25 189:24,25 195
23Wr r188m193r195 188:17,24 189:26,24 197 | 23SR r188 188:31,9 189:31,11 190 | 22WE/r r189 189:24,24 190:26,24 192:26,21 195
22WE/e e189 189:25,25 190:26,25 191:33,30 197 | 24SM m196 196:31,9 197:31,14 201 | 24WR r196m201e203 196:17,24 197:24,24 203 | 24EE e196 196:45,24 197:37,24 206
22EM/r r187 187:40,24 188:37,24 191:34,21 193 | 22EM/e e187 187:41,25 188:37,25 192:37,21 198 | 23SR/r r196 196:31,11 197:31,19 205:35,19 213
23SR/m m196 196:32,12 197:32,19 204:29,22 207:26,21 209 | 25SR r204 204:31,9 205:31,16 211 | 25WE e204 204:17,24 205:25,24 213:26,22 214
25EM m204e209 204:45,24 205:40,24 209 | 23EM/e e199 199:40,24 200:37,24 203:28,30 218 | 23EM/e2 e199 199:41,25 200:37,25 204:37,28 211
24SM/e e207 207:31,14 208:31,19 213:36,26 219 | 24SM/m m207 207:32,15 208:32,19 212:33,20 212 | 24WR/m m209 209:24,24 210:26,24 212:35,19 228
24WR/m2 m209 209:25,25 210:26,25 211:26,23 212 | 26SE e212m217e219 212:31,9 213:31,19 222 | 26WM m212 212:17,24 213:24,24 219 | 26EM m212 212:45,24 213:39,24 218
27SE e216m221r223 216:31,9 217:31,19 227:30,20 228 | 27WM m216 216:17,24 217:26,24 225 | 27EM m216e221m223 216:45,24 217:37,24 224 | 25SR/r r217 217:31,16 218:31,18 219
25SR/r2 r217 217:32,17 218:32,19 220:34,21 221 | 25WE/m m220 220:27,22 221:35,30 255 | 25WE/m2 m220 220:27,23 221:26,21 231 | 24EE/e e212 212:37,24 213:28,20 222
24EE/m m212 212:38,25 213:35,30 266 | 25EM/e e215 215:40,24 216:37,24 219:28,19 268 | 25EM/e2 e215 215:41,25 216:37,25 220:31,19 225
28We e224m229e231r250 224:17,25 225:26,25 234:26,27 236:27,28 251:26,28 253 | 28Wr r224e229m231 224:17,24 225:26,24 234 | 28Sm m224e229r231 224:31,9 225:31,17 232
28Se e224r229 224:32,9 225:32,15 230 | 28Er r224m229e231 224:46,24 225:37,24 233 | 28Em m224 224:46,25 225:43,25 227
26EM/m m224 224:38,24 225:37,24 226:28,20 235:28,19 261 | 26EM/r r224 224:39,25 225:37,25 227:28,30 267 | 29We e228r233 228:17,25 229:23,25 234
29Wr r228e233r235 228:17,24 229:26,24 238:26,21 265 | 29SE e228 228:31,9 229:31,19 238
29Er r228e233m235 228:46,24 229:37,24 239:36,24 240:35,23 241:34,24 243:33,24 244:37,21 257 | 29Em m228r233 228:46,25 229:41,25 233
26WM/e e225 225:24,24 226:26,24 228:37,28 264 | 26WM/e2 e225 225:25,25 226:26,25 227:35,30 261 | 26SE/e e228 228:30,19 229:28,19 233 | 26SE/m m228 228:31,20 229:26,28 243
27WM/e e231 231:26,24 232:26,25 233:34,30 241:34,29 242:34,30 243:34,29 244:34,30 245:33,29 246:34,30 247:34,29 248:34,30 249:34,29 250:34,30 251:33,29 252:34,30 253:33,29 254:34,30 255:33,30 255
27WM/r r231 231:27,25 232:26,28 243 | 27SE/m m234 234:30,20 235:26,28 246 | 27SE/m2 m234 234:31,21 235:30,19 237:28,19 252 | 27EM/m m230 230:37,24 231:37,28 263
27EM/e e230 230:38,25 231:37,28 236 | 30WR r236e241r243 236:17,24 237:26,24 245 | 30Sm m236r241e243 236:31,9 237:31,19 247:28,19 251
30Se e236r241e243 236:32,9 237:32,19 246 | 30EM m236 236:46,24 237:38,24 244 | 31We e240r245m247 240:17,25 241:26,25 249 | 31Wr r240e245r247 240:17,24 241:26,24 249
31Sm m240e245r247 240:31,9 241:31,19 251:30,19 251 | 31Se e240m245r247 240:32,9 241:32,19 251:35,19 254 | 31Er r240e245r247 240:46,24 241:37,24 250:36,23 251:37,21 259
31Em m240r245m247 240:46,25 241:37,25 250:37,27 252:36,28 254 | 29SE/e e244 244:32,19 245:35,19 262 | 29SE/m m244 244:33,20 245:37,28 258
30WR/m m251 251:26,24 252:26,21 264 | 30WR/r r251 251:27,25 252:33,29 258:35,30 263 | 30EM/e e250 250:38,24 251:37,24 252:32,19 256
30EM/m m250 250:38,25 251:37,25 252:37,21 260`,
    plan: {
      mage: {
        steps: '0|Early Waves|1–4 · 24|Early Waves|5 · 38|Early Waves|6 · 42|Early Waves|7 · 49|Early Waves|8 · 58|Early Waves|9 · 68|Early Waves|10 · 76|Mid Waves|11 · 93|Mid Waves|13 · 102|Mid Waves|14 · 111|Mid Waves|15 · 119|Mid Waves|17 · 129|Mid Waves|18 · 141|Mid Waves|19 · 152|Post-Cap|20 · 166|Post-Cap|21 · 176|Post-Cap|22 · 188|Post-Cap|23 · 195|Post-Cap|24 · 203|Post-Cap|25 · 213|Post-Cap|26–27 · 226|Post-Cap|28–30 · 242|Cleanup|Prio',
        hit: `7 A 1Sm, 11 A 2Wm, 16 A 3Em, 19 A 4SM, 22 A 4SM, 25 A 5Em, 28 A 5Em, 33 A 5WR/m, 39 A 6Wm, 43 A 7Sm, 46 A 7Sm, 53 A 8WM, 56 A 8WM, 59 T 9WR, 64 P 9WR,
          66 P 8WM/r2, 68 A 7SR/m, 71 A 9WR/m, 74 A 9WR/m, 77 A 11WM, 80 A 11WM, 83 B 11Sm2, 91 A 11WM/m, 94 A 13Wm, 97 A 13Wm, 100 A 12SE/m, 103 A 14Wm,
          106 A 14Wm, 109 A 14Sm, 112 A 15SM, 115 A 15SM, 121 A 17SM, 124 A 17SM, 127 A 17SM, 130 P 16Se, 132 P 16Se, 135 A 17SM/m, 143 A 19SM, 147 A 19SM,
          150 A 19SM, 153 A 20SM, 156 A 20SM, 161 S 20SM, 166 A 19SM/m, 169 B 21Wm2, 174 A 18WR/m, 177 A 22EM, 181 T 22WE, 186 P 19SM/r, 189 A 23EM, 192 A 23EM,
          197 A 24SM, 200 A 24SM, 205 A 25EM, 208 A 23SR/m, 211 A 24WR/m2, 215 A 26WM, 218 A 26WM, 221 A 27WM, 224 A 27WM, 227 A 24WR/m, 230 A 25WE/m2,
          233 A 28Wr, 237 T 30WR, 242 A 26SE/m, 245 A 27SE/m, 248 A 31We, 251 A 27SE/m2, 254 A 25WE/m, 257 A 29SE/m, 260 A 26EM/m, 263 A 30WR/m`,
        go: `0:31,30 2:31,28 3:31,26 4:31,24 5:30,22 6:30,20 8:28,22 10:28,24 14:30,22 15:32,20 16:34,20 17:32,20 20:31,22 25:33,22 26:31,22 27:30,22 29:28,23
          30:27,24 42:29,22 43:31,20 48:29,22 49:27,24 55:29,23 69:27,25 81:29,23 86:27,24 112:29,22 113:30,20 116:29,22 120:29,21 121:28,19 122:28,21 123:28,22
          127:27,24 138:28,23 143:28,21 144:28,23 152:28,21 153:28,19 154:29,21 155:29,22 161:30,20 168:29,22 169:28,23 174:30,23 175:32,23 176:34,23 177:36,23
          178:34,23 179:32,23 180:30,23 182:28,24 185:30,23 186:32,23 188:34,23 189:36,23 190:34,23 191:33,23 193:31,23 194:29,23 196:29,21 197:29,19 198:29,21
          199:28,22 202:30,22 203:32,22 204:34,22 205:36,22 206:34,20 207:32,20 211:30,22 213:29,23 219:27,23 225:29,23 240:28,24 253:29,24 258:29,25 266:30,27`,
      },
      mfrz: {
        steps: '0|Early Waves|1–4 · 24|Early Waves|5–6 · 41|Early Waves|7 · 51|Early Waves|8–9 · 66|Early Waves|10 · 76|Mid Waves|11 · 82|Mid Waves|12 · 97|Mid Waves|13–14 · 112|Mid Waves|15–16 · 120|Mid Waves|17 · 129|Mid Waves|18 · 141|Mid Waves|19 · 152|Post-Cap|20 · 165|Post-Cap|21 · 175|Post-Cap|22 · 188|Post-Cap|23 · 195|Post-Cap|24 · 203|Post-Cap|25 · 213|Post-Cap|26–27 · 225|Post-Cap|28–29 · 235|Post-Cap|30 · 245|Post-Cap|31 · 252|Cleanup|Prio',
        hit: `7 A 1Sm, 11 A 2Wm, 16 A 3Em, 19 A 4SM, 22 A 4SM, 25 A 5Em, 28 A 5Em, 33 A 5WR/m, 36 M 4SM/e, 43 A 7Sm, 46 S 6EE, 53 A 8WM, 56 A 7SR/m, 60 A 9Em,
          63 P 8Er, 65 P 8Er, 69 T 10ER, 74 P 10Er, 77 B 11Em, 82 A 9WR/m2, 85 A 9WR/m2, 94 A 11WM/m, 100 P 13Sr, 102 P 13Sr, 107 A 14Sm, 110 P 14Sr, 112 A 15SM,
          115 A 15Em, 118 A 16Em, 121 A 17EM, 124 A 17EM, 127 A 17EM, 130 P 16Em, 132 P 16Em, 134 A 17SM/m, 137 M 13EE/e, 143 A 19EM, 147 A 19EM, 150 A 19EM,
          153 A 20SM, 156 A 20SM, 161 S 20EE, 166 A 19EM/m, 169 A 19EM/m, 172 A 20EE/m, 177 A 22EM, 180 A 22EM, 183 A 20EE/m, 189 A 23EM, 192 A 23EM, 197 A 24SM,
          200 A 24SM, 205 A 25EM, 208 A 25EM, 211 A 24SM/m, 214 A 26EM, 217 A 26EM, 220 A 27EM, 223 A 27EM, 226 A 28Em, 229 A 29Em, 232 A 29Em, 237 A 30EM,
          240 A 30EM, 243 A 30EM, 246 P 31Em, 248 P 31Er, 250 P 31Er, 253 A 31Em, 256 A 29Er, 259 A 30EM/m, 262 A 27EM/m, 265 A 24EE/m`,
        go: `0:32,30 2:32,28 3:32,26 4:32,24 5:32,22 6:32,20 8:32,22 10:30,22 11:28,22 12:30,22 13:32,22 14:34,23 19:33,21 24:34,23 30:32,23 35:32,21 36:34,20
          37:32,21 38:30,22 39:28,24 42:29,22 43:30,20 44:31,22 45:33,24 46:35,23 47:33,23 51:31,23 52:29,23 53:27,23 54:29,23 55:30,23 57:32,23 58:34,23
          59:36,24 72:35,24 81:33,23 88:35,23 94:34,23 95:35,23 100:35,22 101:35,23 108:33,24 111:35,24 112:34,22 113:32,23 117:34,23 118:36,23 122:35,23
          133:36,23 137:36,22 138:36,23 145:34,23 150:36,23 152:35,21 153:34,19 154:32,20 158:33,22 159:35,24 165:34,24 166:32,24 167:30,24 172:32,23 176:34,23
          177:36,23 178:34,24 189:36,24 195:35,23 196:33,21 197:32,19 198:32,21 204:34,21 205:36,23 206:35,24 226:36,24 227:35,24 229:37,24 230:35,24 237:37,24
          238:35,24 247:33,24 266:33,26`,
      },
      rdps: {
        steps: '0|Early Waves|1–3 · 18|Early Waves|4–5 · 38|Early Waves|6–7 · 52|Early Waves|8 · 55|Early Waves|9 · 71|Early Waves|10 · 83|Mid Waves|11 · 89|Mid Waves|12 · 94|Mid Waves|13 · 105|Mid Waves|14 · 116|Mid Waves|15–16 · 120|Mid Waves|17 · 132|Mid Waves|18 · 139|Mid Waves|19 · 156|Post-Cap|20 · 168|Post-Cap|21 · 180|Post-Cap|22 · 188|Post-Cap|23 · 197|Post-Cap|24 · 204|Post-Cap|25–26 · 222|Post-Cap|27 · 228|Post-Cap|28 · 232|Post-Cap|29 · 237|Post-Cap|30 · 245|Post-Cap|31 · 256|Cleanup|1st · 260|Cleanup|Then',
        hit: `5 T 1Wr, 10 T 2Er, 15 T 3Sr, 21 T 5WR, 26 X 4Wr, 28 X 4Wr, 33 X 5WR/r, 35 X 5WR/r, 39 C 6Sr, 42 T 7SR, 47 X 6Sr, 49 X 7SR/r, 51 X 7SR/r, 53 A 8WM,
          57 T 9WR, 62 X 9WR, 64 X 8WM/r, 66 X 8WM/r, 68 X 8WM/r2, 70 X 8WM/r2, 73 C 10Wr, 76 C 10Sr2, 79 C 10Sr2, 82 X 10Er, 84 A 11WM, 87 A 9WR/m2, 92 S 12SE,
          97 X 13Sr, 99 X 13Wr, 101 X 13Wr, 103 A 12SE/m, 106 A 14Sm, 109 X 14Sr, 111 X 14ER, 113 X 14ER, 115 X 14ER, 117 X 15Er, 119 X 15Wr, 121 A 17WM,
          124 X 16Wr, 126 X 16Wr, 128 X 15SM/r, 130 X 15SM/r, 133 T 18WR, 138 X 17WM/r, 140 X 18WR, 142 X 18SR, 144 X 18SR, 146 X 18ER, 148 X 18ER, 150 X 18ER,
          152 X 17WM/r, 154 X 17WM/r2, 157 T 20WE, 162 X 18SR/r, 164 X 18ER/r, 166 X 19WM/r, 169 C 21Er, 172 X 19WM/r2, 174 X 20WE/r, 176 X 20SM/r,
          178 X 20SM/r2, 181 T 22WE, 186 X 19EM/r, 189 T 23SR, 194 X 23Wm, 196 X 23Wr, 198 T 24WR, 203 X 23SR/r, 205 T 25SR, 210 X 25SR, 212 X 23SR/r,
          218 X 25SR/r, 220 X 25SR/r2, 223 X 27SE, 225 X 27SE, 227 X 27SE, 229 X 28Se, 231 X 28Sm, 233 X 29We, 235 X 27WM/r, 238 X 30WR, 240 X 30WR,
          242 X 27WM/r, 244 X 30WR, 246 X 31We, 248 X 31Wr, 250 C 31Sm, 253 C 31Se, 256 X 31Er, 258 X 31Er, 260 X 30WR/r, 262 X 30WR/r, 264 X 29Wr, 266 X 26EM/r`,
        go: `0:31,30 2:29,28 3:28,26 6:30,24 8:32,23 9:34,23 11:32,21 16:30,21 17:28,23 18:27,24 24:29,24 25:31,24 37:31,22 38:31,20 45:31,22 49:29,20 50:27,22
          52:27,23 55:29,23 58:31,23 59:33,23 62:31,23 63:29,23 72:31,23 75:30,23 82:32,24 90:31,22 91:31,20 92:31,19 93:31,20 100:31,22 104:32,20 107:33,22
          110:35,23 114:33,23 115:31,23 120:29,23 121:27,23 122:29,23 125:31,23 133:29,24 135:31,25 166:33,24 167:35,23 169:36,23 172:34,23 174:32,23 183:30,21
          191:28,23 202:30,23 205:30,21 208:30,23 229:28,21 230:27,23 239:28,23 252:30,24 254:32,25 267:34,27 270:34,25`,
      },
      mdps: {
        steps: '0|Early Waves|1 · 8|Early Waves|2 · 19|Early Waves|3 · 23|Early Waves|4–5 · 33|Early Waves|6–7 · 50|Early Waves|8 · 55|Early Waves|9 · 61|Early Waves|10 · 75|Mid Waves|11 · 88|Mid Waves|12 · 95|Mid Waves|13 · 107|Mid Waves|14 · 113|Mid Waves|15–16 · 120|Mid Waves|17 · 126|Mid Waves|18 · 142|Mid Waves|19 · 153|Post-Cap|20 · 173|Post-Cap|21 · 179|Post-Cap|22 · 188|Post-Cap|23 · 192|Post-Cap|24 · 207|Post-Cap|25–26 · 224|Post-Cap|27–28 · 234|Post-Cap|29 · 242|Post-Cap|30 · 252|Post-Cap|31 · 260|Cleanup|Prio',
        hit: `5 T 1Wr, 10 T 2Er, 17 M 2Se, 21 M 3We, 24 P 5WR, 26 P 4Wr, 28 P 4Wr, 31 M 5Se, 34 P 5WR/r, 36 M 4SM/e2, 39 M 4SM/e2, 42 T 7SR, 47 P 6Sr, 53 A 8WM,
          57 T 9WR, 62 M 8Se, 65 M 8Se, 68 M 9We, 71 M 9We, 77 A 11WM, 80 A 11WM, 83 A 11WM, 92 S 12We2, 97 M 11WM/e, 100 P 13Wr, 102 M 13Se, 105 M 13Se,
          109 M 14We, 112 M 14We, 115 P 15Wr, 118 M 15We, 121 A 17WM, 124 A 17WM, 128 M 15SM/e, 131 M 15SM/e, 136 M 17SM/e, 139 M 17SM/e, 143 A 19WM, 148 A 19WM,
          151 A 19WM, 154 M 18WR/e, 158 P 20WE, 161 S 20WE, 166 M 18SR/e, 170 M 17EM/e, 177 S 21Se2, 182 T 22WE, 189 T 23SR, 194 P 22WE/r, 196 M 22WE/e,
          200 P 24WR, 202 A 24WR, 213 S 25WE, 218 M 24SM/e, 221 S 26SE, 226 M 26WM/e2, 229 M 26SE/e, 232 M 26SE/e, 237 S 29SE, 245 S 30Se, 250 S 30Sm,
          255 M 30EM/e, 258 A 30WR/m, 261 M 29SE/e, 264 M 25EM/e, 267 M 25EM/e`,
        go: `0:31,30 2:29,28 3:27,26 7:28,24 8:30,23 9:32,23 10:34,23 11:32,23 12:30,23 13:28,23 16:28,21 17:30,19 18:28,21 19:27,23 28:28,23 29:30,21 31:32,20
          32:30,21 33:28,22 36:28,20 37:28,22 39:28,20 40:27,22 42:27,21 46:27,23 59:28,21 60:30,20 64:29,22 66:27,24 68:28,26 70:30,28 71:32,29 75:30,27
          76:28,26 77:27,24 83:29,22 84:31,20 87:29,21 90:27,22 91:26,24 93:28,24 95:30,22 96:32,20 99:30,20 104:29,20 108:28,22 109:27,24 118:27,25 125:28,23
          126:30,22 127:32,21 128:34,20 132:32,21 135:30,20 137:28,21 138:27,23 148:28,25 152:30,23 153:32,22 154:34,21 156:32,21 157:30,21 158:29,21 161:28,23
          162:28,21 164:28,23 165:27,25 166:27,27 167:27,25 168:28,24 169:28,22 170:28,20 171:28,22 172:28,24 174:27,23 176:29,21 177:31,19 178:30,21 181:32,21
          191:31,22 192:29,24 194:28,25 195:29,27 196:31,29 199:29,27 200:27,25 215:29,24 216:31,24 217:33,24 218:35,24 219:33,22 220:31,22 221:31,20 222:29,22
          226:27,24 227:29,22 228:29,20 237:31,20 241:31,19 250:29,19 251:31,21 252:30,23 255:32,21 256:30,22 260:32,22 261:34,20 262:32,20 263:30,21 264:29,20
          265:29,22 267:29,20 268:29,22 269:30,24 270:32,26 271:31,27`,
      },
      mdps2: {
        steps: '0|Early Waves|1–2 · 15|Early Waves|3–4 · 24|Early Waves|5 · 38|Early Waves|6 · 47|Early Waves|7 · 52|Early Waves|8 · 60|Early Waves|9 · 68|Early Waves|10 · 76|Mid Waves|11 · 91|Mid Waves|12 · 97|Mid Waves|13–14 · 109|Mid Waves|15–16 · 120|Mid Waves|17 · 126|Mid Waves|18 · 141|Mid Waves|19 · 157|Post-Cap|20 · 165|Post-Cap|21 · 175|Post-Cap|22 · 188|Post-Cap|23 · 196|Post-Cap|24 · 208|Post-Cap|25 · 213|Post-Cap|26–27 · 226|Post-Cap|28–29 · 239|Post-Cap|30 · 245|Cleanup|Prio · 249|Cleanup|W28 west · 254|Cleanup|Prio',
        hit: `7 A 1Sm, 13 M 1Ee, 19 A 4SM, 22 A 4SM, 25 M 4Ee, 30 M 5Se, 33 M 4SM/e, 36 M 4SM/e, 45 S 6EE, 50 M 7Ee, 55 M 6EE/e, 58 M 6EE/e, 61 A 9Em, 64 P 6EE/r,
          66 P 6EE/r, 69 T 10ER, 74 P 10Er, 80 M 10ER/e, 83 M 10ER/e, 86 M 10ER/e2, 89 M 10ER/e2, 93 S 12Ee, 101 S 13EE, 106 S 13EE, 111 A 15Em, 114 M 12SE/e,
          118 A 16Em, 121 A 17EM, 124 A 17EM, 128 M 14ER/e, 132 M 13EE/e2, 135 M 14ER/e2, 138 M 17EM/e2, 143 A 19EM, 147 A 19EM, 150 A 19EM, 153 A 19SM,
          161 S 20EE, 166 M 18ER/e, 169 M 18ER/e, 172 M 20WE/e, 177 A 22EM, 180 A 22EM, 183 P 20EE/r, 185 P 20EE/r, 190 P 22EM/r, 192 P 22EM/r, 194 M 22EM/e,
          197 M 22EM/e, 205 S 24EE, 210 M 23EM/e2, 214 A 26EM, 217 M 23EM/e, 221 M 24EE/e, 224 M 25EM/e2, 228 P 28Er, 232 M 28Er, 235 M 27EM/e, 240 A 30EM,
          243 A 30EM, 246 M 27WM/e, 250 P 28We, 252 P 28We, 254 M 27WM/e, 257 M 26WM/e2, 260 M 26WM/e2, 263 M 26WM/e`,
        go: `0:31,30 2:32,28 3:34,26 4:35,24 6:35,22 7:35,20 8:35,22 9:36,24 15:34,22 17:32,21 23:34,22 24:36,24 29:34,22 30:33,20 31:33,22 33:33,20 34:33,22
          36:34,20 42:35,22 44:36,24 45:36,25 52:35,23 54:35,22 55:34,20 56:33,22 58:32,20 59:33,22 62:31,23 64:30,25 68:32,25 69:34,26 70:32,27 73:33,27
          74:35,28 75:35,26 76:35,24 80:37,25 81:35,27 85:33,28 87:33,27 89:31,29 90:33,27 91:35,26 92:36,24 94:35,24 100:36,23 102:34,22 103:32,22 105:33,24
          109:34,24 111:35,22 112:34,20 115:34,22 118:36,22 123:35,23 124:35,25 127:33,25 128:31,27 130:32,26 131:34,24 132:36,22 133:34,24 134:34,25 135:36,27
          136:36,25 138:36,27 139:34,25 145:32,25 146:30,25 148:28,27 152:30,27 153:32,27 154:34,29 157:35,28 161:35,27 162:34,29 167:32,29 169:34,29 170:32,28
          171:30,28 174:32,27 176:34,27 177:36,27 178:34,27 181:32,27 188:34,25 194:36,23 195:34,22 197:36,22 198:35,24 205:36,25 210:36,27 211:35,28 215:33,28
          216:31,28 217:29,29 218:29,27 219:29,25 220:30,23 221:29,21 222:31,23 224:33,21 225:35,23 228:37,23 229:35,23 232:37,23 233:35,25 235:36,27 236:34,25
          237:34,23 244:34,25 245:34,27 246:34,29 250:32,29 251:31,28 253:33,29 257:34,29 263:36,28 264:34,28 265:33,29`,
      },
    },
  };

  /* A nylo changes colour, so it is one square per colour: 17SM, 17SM~1, ... */
  const read = text => text.trim().split(/ \| |\n/).map(row => {
    const [key, colours, ...way] = row.split(' '), end = +way.pop(), big = /^\d+[WSE][ERM]\d?$/.test(key);
    const go = way.map(w => { const [t, at] = w.split(':'); return [+t, ...at.split(',').map(Number)]; });
    let [, x, y] = go[0], to = [x, y];
    const at = {};
    for (let t = go[0][0]; t <= end; t++) {
      for (const g of go) if (g[0] === t) to = [g[1], g[2]];
      x += Math.sign(to[0] - x); y += Math.sign(to[1] - y); at[t] = `${x},${y}`;
    }
    const looks = [...colours.matchAll(/([erm])(\d+)/g)].map(m => [m[1], +m[2]]);
    return { key, wave: parseInt(key, 10), split: key.includes('/'), big, at, end, looks };
  });
  const look = (n, t) => n.looks.filter(l => l[1] <= t).length - 1;
  const id = (n, i) => i ? `${n.key}~${i}` : n.key;

  const part = ({ size, plan }, nylos, label, from, to) => {
    const npcs = {}, waves = {};
    for (const n of nylos) n.looks.forEach(([type, start], i) => {
      const a = Math.max(start, from), b = Math.min(i + 1 < n.looks.length ? n.looks[i + 1][1] - 1 : n.end, to);
      if (!n.split) waves[n.wave] = n.looks[0][1];
      if (a > b) return;
      const path = []; for (let t = a; t <= b; t++) if (t === a || n.at[t] !== n.at[t - 1]) path.push(`${t - from}:${n.at[t]}`);
      npcs[id(n, i)] = { name: `W${n.wave} ${TYPE[type][0]} ${n.split ? 'split' : n.big ? 'big' : 'small'}`, label: String(n.wave), size: n.big ? 2 : 1, look: TYPE[type][1], path: `${path.join(' ')} ${b + 1 - from}:x` };
    });
    const roles = {}, steps = [];
    for (const [role, p] of Object.entries(plan)) {
      const go = p.go.split(/\s+/).map(g => { const [t, at] = g.split(':'); return [+t, at]; });
      roles[role] = {
        go: [[0, go.filter(g => g[0] <= from).pop()[1]], ...go.filter(g => g[0] > from && g[0] <= to).map(g => [g[0] - from, g[1]])],
        hit: p.hit.split(/,\s+/).map(h => h.split(' ')).filter(h => h[0] >= from && h[0] <= to).map(([t, item, key]) => { const n = nylos.find(n => n.key === key); return [t - from, ITEM[item], id(n, look(n, +t))]; }),
      };
      const own = p.steps.split(' · ').map(s => s.split('|')), first = own.filter(s => +s[0] <= from).pop();
      for (const [t, title, step] of [first, ...own.filter(s => s[0] > from && s[0] < to)]) steps.push([Math.max(t - from, 0), title, step, role]);
    }
    registerSim('nylocas', {
      ...size, part: label, end: to - from, area: [16.7, 8.7, 47.3, 31.3],
      floor: [[26, 19, 37, 30], [17, 24, 25, 25], [31, 9, 32, 18], [38, 24, 47, 25]], tiles: {}, roles, steps,
      npcs: { ...Object.fromEntries([[26, 19], [36, 19], [26, 29], [36, 29]].map((at, i) => [`pillar${i}`, { name: 'pillar', label: '', size: 2, look: 'pillar', path: `0:${at}` }])), ...npcs },
      events: Object.entries(waves).filter(([, t]) => t >= from && t <= to).map(([w, t]) => [t - from, t - from + 2, `Wave ${w}`]),
    });
  };
  for (const s of [THREE, FOUR, FIVE]) {
    const nylos = read(s.nylos);
    part(s, nylos, 'Waves 1–10', 0, 83);
    part(s, nylos, 'Waves 11–19', 75, 152);
    part(s, nylos, 'Waves 20–31', 152, s.end);
  }
})();
