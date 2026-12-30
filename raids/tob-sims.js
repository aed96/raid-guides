/* ═══ Theatre of Blood: simulations ══════════════════════════════════════
   The format is explained at the top of sim.js. The text of every step
   comes from raids/tob.js: change it there, not here. */

/* ── Verzik P1, 4s Efficient ──────────────────────────────────────────────
   Every hit is on the tick the guide's own chart gives it. Where to stand
   and the way behind the pillar and back are from logged rooms. */
(() => {
  const pillar = at => ({ name: 'pillar', label: '', size: 3, look: 'pillar', path: `0:${at}` });
  const IN = '30,34', SHOOT = '28,29';   // next to her · where the ranged hits are taken from
  const out = t => [[t, '30,32'], [t + 1, '29,30'], [t + 2, '27,29'], [t + 3, 'Pillar']];   // hides 3 ticks later
  const run = t => [[t, '30,32'], [t + 1, '28,30'], [t + 2, 'Pillar']];                      // the same in 2
  const back = t => [[t, '28,31'], [t + 1, '29,33'], [t + 2, IN]];
  const ATTACKS = [19, 33, 47, 61];

  registerSim('verzik', {
    sizes: '4s', mode: 'efficient', part: 'P1', end: 62,
    area: [21.7, 22.7, 42.3, 40.3],
    floor: [[20, 15, 44, 34]],
    tiles: { Pillar: '26,29' },
    npcs: { nw: pillar('25,30'), w: pillar('25,24'), ne: pillar('37,30'), e: pillar('37,24'), verzik: { name: 'Verzik', size: 5, path: '0:30,35' } },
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
      [0, 'P1', 'Start'], [16, 'P1', 'Pillar'],
      [21, 'P1', 'After', ['mage', 'mdps']], [23, 'P1', 'After', 'rdps'], [25, 'P1', 'After', 'mfrz'],
    ],
    events: ATTACKS.map(t => [t, t + 1, 'Verzik attacks']),
  });
})();

/* ── Verzik P2, 4s Efficient ──────────────────────────────────────────────
   She attacks every 4 ticks. Crabs, purple crab and red crabs are from logged
   rooms, and so are the two routes, one tile a tick. When the crabs come and who
   is on which side differs per raid: here on tick 19, a freezer and a melee each side. */
(() => {
  const CRABS = 19, REDS = 83, REDS2 = REDS + 44, DEAD = REDS2 + 21;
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
  const plan = (side, role) => {
    const lunar = role === 'rdps' || role === 'mdps', red = side === west ? 'redW' : 'redE';
    const first = role === 'mdps' ? [[40, 45, 51, 56, 61, 67, 72, 77]] : [[39, 44, 49, 55, 60, 65, 71, 76, 81]];
    return {
      go: [[0, side.out], [1, side.in], ...cycle(side, 2, 18), ...side.boak, [39, side.in], ...cycle(side, 42, 78),
        [82, side.out], [83, side.in], [85, side.red], [92, side.in], [94, side.out], [95, side.in], ...cycle(side, 102, 118), [122, side.late], [123, side.in],
        [REDS2 + 1, lunar ? side.red : side.out], [REDS2 + 9, side.in], [REDS2 + 11, side.out], [REDS2 + 12, side.in], [REDS2 + 19, side.out], [REDS2 + 20, side.in]],
      hit: [
        ...(lunar ? [[3, 'Thrall']] : []), ...(role === 'mdps' ? [[9, 'Death Charge'], [38, 'BP', 'purple']] : []),
        [[1, 7, 12, 17, 23, 28, 33, ...first[0]], 'Scythe', 'verzik'],
        [REDS + 3, 'Scythe', red], [[93, 98, 103], 'Scythe', 'verzik'], [108, 'Claw', 'verzik'], [[112, 117], 'Scythe', 'verzik'], [122, 'Scythe', red],
        ...(lunar ? [[REDS2 + 3, 'Scythe', red + '2'], [REDS2 + 8, 'Death Charge']] : []),
        [[REDS2 + 10, REDS2 + 15, REDS2 + 20], 'Scythe', 'verzik'],
      ],
    };
  };
  const red = path => ({ name: 'red crab', label: 'Red', size: 2, look: 'bomb', path });
  const crab = (look, path) => ({ name: 'crab', label: '', look, path });
  const NPCS = {
    redW: red('83:27,26 95:27,27 96:28,27 102:29,26 103:29,25 110:28,24 117:28,25 118:28,26 119:28,27 120:28,28 125:x'),
    redE: red('83:35,26 87:36,27 88:37,28 89:38,28 121:37,28 122:36,28 127:x'),
    redW2: red(`${REDS2}:27,26 ${DEAD}:x`), redE2: red(`${REDS2}:35,26 ${DEAD}:x`),
    verzik: { name: 'Verzik', size: 3, path: `0:31,25 ${DEAD}:x` },
    c1: crab('', '19:43,22 22:42,23 23:41,24 24:40,25 25:39,26 26:38,26 27:37,25 32:x'),
    c2: crab('green', '19:21,27 22:22,27 23:23,26 24:24,26 25:25,26 26:26,26 27:27,25 28:28,24 29:29,24 30:30,24 31:31,23 36:x'),
    c3: crab('', '19:40,27 22:39,27 23:38,26 24:37,26 25:36,26 26:35,26 31:x'),
    c4: crab('blue', '19:31,32 22:30,31 23:29,31 29:x'),
  };
  const version = (label, w, e) => ({
    label,
    // the purple crab spawns on either side: here on the side of {mdps}, whose kill it is
    npcs: { ...NPCS, purple: { name: 'purple crab', label: '', look: 'purple', path: `25:${w.includes('mdps') ? '27,28' : '35,28'} 39:x` } },
    roles: Object.fromEntries(['mage', 'mfrz', 'rdps', 'mdps'].map(r => [r, plan(w.includes(r) ? west : east, r)])),
    steps: [
      [0, 'P2', 'Spells', ['rdps', 'mdps']], [0, 'P2', 'Side', ['mage', 'mfrz']], [4, 'P2', 'Side', ['rdps', 'mdps']], [7, 'P2', 'Cycle'],
      [15, 'P2 — West Boak', 'Wait', w], [CRABS, 'P2 — West Boak', '1', w, 'Boak 1'], [24, 'P2 — West Boak', '2–4', w, 'Boak 2–4'], [29, 'P2 — West Boak', '5–6', w, 'Boak 5–6'],
      [15, 'P2 — East Boak', 'Wait', e], [CRABS, 'P2 — East Boak', '1', e, 'Boak 1'], [24, 'P2 — East Boak', '2–3', e, 'Boak 2–3'], [29, 'P2 — East Boak', '4–5', e, 'Boak 4–5'],
      [36, 'P2', 'Cycle'], [REDS, 'P2 — Reds Skip', 'Bouncetech'], [99, 'P2 — Reds Skip', 'Spec'], [109, 'P2 — Reds Skip', 'Over 4%'], [REDS2, 'P2 — Reds Skip', '2nd reds'],
    ],
  });

  registerSim('verzik', {
    sizes: '4s', mode: 'efficient', part: 'P2', end: DEAD + 1,
    area: [20.7, 20.7, 43.3, 33.3],
    floor: [[20, 15, 44, 34]],
    tiles: TILES,
    pick: { label: 'Who goes west?' },
    versions: {
      mage: version('SFrz + MDPS', ['mage', 'mdps'], ['mfrz', 'rdps']),
      mfrz: version('NFrz + RDPS', ['mfrz', 'rdps'], ['mage', 'mdps']),
    },
    events: [
      [CRABS, CRABS + 2, 'Crabs spawn'], [25, 27, 'The purple crab spawns'], [REDS, REDS + 9, 'Red crabs: she stops attacking'], [REDS2, REDS2 + 9, 'Red crabs again'],
      ...[every(3, 79, 4), every(REDS + 12, 123, 4), every(REDS2 + 12, REDS2 + 20, 4)].flat().map(t => [t, t, 'Verzik attacks']),
    ],
  });
})();

/* ── Verzik P3, 4s Efficient ──────────────────────────────────────────────
   Crabs on tick 34, webs on tick 70: the same in every logged room. Both routes
   and the lap around her during webs are from those rooms, tick by tick. */
(() => {
  const CRABS = 34, WEBS = 70, DEAD = 95;
  const LAP = [[72, '28,20'], [74, '28,24'], [77, '28,28'], [79, '32,28'], [82, '36,28'], [84, '36,24'], [87, '36,20'], [89, '32,20'], [92, '28,20']];
  const MELEE = every(71, 86, 5), LAST = [91, 'Claw', 'verzik'];
  const duck = {
    go: [[0, 'duck'], ...[5, 12, 19, 26, 33].flatMap(t => [[t, '35,27'], [t + 1, 'duck']]),
      [39, '36,25'], [40, 'd:1'], [41, '34,22'], [43, 'd:2'], [44, 'd:3'], [46, '32,20'], [47, '3t'], [48, '30,20'], [50, '32,20'],
      [54, '32,21'], [55, '32,20'], [61, '32,21'], [62, '32,20'], [68, '32,21'], [69, '32,20'], ...LAP],
    hit: [[[1, 6, 11, 16, 21, 27, 32, 37, 42, 48, 53, 58, 63, ...MELEE], 'Scythe', 'verzik'], [68, 'Ayak', 'verzik'], LAST],
  };
  const boak = start => ({
    go: [[0, start], [7, 'b:1'], [39, '29,28'], [40, 'b:2'], [42, '30,28'], [43, 'b:3'], [44, '30,30'], [45, 'b:4'], [46, '29,30'],
      [47, 'b:5'], [48, '29,29'], [49, 'b:6'], [50, '29,26'], [52, '29,22'], [55, '31,20'], [57, '32,20'], ...LAP],
    hit: [[[...every(1, 66, 5), ...MELEE], 'Scythe', 'verzik'], LAST],
    picked: { ...duck, go: [[0, start], [2, 'duck'], ...duck.go.slice(1)] },
  });
  const crab = (look, path) => ({ name: 'crab', label: '', look, path });

  registerSim('verzik', {
    sizes: '4s', mode: 'efficient', part: 'P3', end: DEAD,
    area: [20.7, 15.7, 43.3, 33.3],
    floor: [[20, 15, 44, 34]],
    tiles: {
      'b:1': '31,30', 'b:2': '28,27', 'b:3': '32,30', 'b:4': '28,30', 'b:5': '31,30', 'b:6': '28,27',
      duck: '36,27', 'd:1': '34,23', 'd:2': '35,22', 'd:3': '32,22', '3t': '30,18',
    },
    npcs: {
      verzik: { name: 'Verzik', size: 7, path: `0:29,23 47:30,22 48:30,21 69:29,21 ${DEAD - 1}:x` },
      c1: crab('blue', '34:43,22 37:42,23 38:41,24 39:40,25 40:39,26 41:38,27 42:37,27 43:36,28 44:35,29 45:34,30 46:33,30 47:32,30 52:x'),
      c2: crab('', '34:40,27 37:39,27 38:38,28 39:37,29 40:36,28 41:35,27 42:34,27 43:33,28 44:32,28 49:x'),
      c3: crab('blue', '34:41,31 37:40,30 38:39,30 40:37,30 41:36,29 42:35,28 43:34,27 44:33,28 45:32,28 46:31,28 47:30,29 52:x'),
      c4: crab('', '34:31,32 37:32,31 38:31,31 44:x'),
    },
    roles: { mage: boak('28,25'), mfrz: boak('31,30'), rdps: boak('34,30'), mdps: boak('36,26') },
    pick: { label: 'Who tanks?' },
    steps: [
      [0, 'P3', 'Start'],
      [9, 'P3 — Ducktank', 'Tank', 'picked'], [CRABS + 4, 'P3 — Ducktank', '1', 'picked', 'Duck 1'], [43, 'P3 — Ducktank', '2–3', 'picked', 'Duck 2–3'], [59, 'P3 — Ducktank', 'Fill', 'picked'],
      [9, 'P3 — Non-Tank Boak', '1', 'unpicked', 'Boak 1'], [CRABS + 4, 'P3 — Non-Tank Boak', '2', 'unpicked', 'Boak 2'], [42, 'P3 — Non-Tank Boak', '3–4', 'unpicked', 'Boak 3–4'], [47, 'P3 — Non-Tank Boak', '5–6', 'unpicked', 'Boak 5–6'],
      [WEBS],
    ],
    events: [
      ...every(6, 62, 7).filter(t => t !== CRABS).map(t => [t, t, 'Verzik attacks']),
      [CRABS, CRABS + 2, 'Verzik attacks, crabs spawn'], [CRABS + 3, CRABS + 4, 'The crabs start moving'], [WEBS, DEAD - 2, 'Webs'],
    ],
  });
})();

/* ── Xarpus, 4s Efficient ─────────────────────────────────────────────────
   The exhumeds are those of one logged room, and the players take them by the
   guide's rules. He spits every 4 ticks from tick 93 and stands up on 84. */
(() => {
  /* Where each side stands: next to him, away from the acid, and the tile for the 4th hit */
  const SIDE = {
    mfrz: { in: '36,38', out: '37,40', rag: '34,38' }, rdps: { in: '31,33', out: '29,31', rag: '31,35' },
    mage: { in: '32,32', out: '31,30', rag: '34,32' }, mdps: { in: '37,33', out: '39,33', rag: '37,35' },
  };
  const ROLES = ['mfrz', 'mage', 'mdps', 'rdps'];
  /* He spits on every 4th tick: away 2 ticks before it, or stay when a hit falls on that tick */
  const dodge = (role, hits, from, to) => every(from, to, 4).flatMap(t => {
    const s = SIDE[role];
    return hits.includes(t) ? [[t - 2, s.rag], [t + 1, s.in]] : [[t, s.out], [t + 1, s.in]];
  });
  const acid = (from, to, hits) => Object.fromEntries(every(from, to, 4).map((t, i) => {
    const role = ROLES[i % 4], s = SIDE[role];
    return ['acid' + t, { name: 'acid', label: '', look: 'green', path: `${t + 4}:${hits[role].includes(t) ? s.rag : s.out}` }];
  }));

  const EXHUMED = '40,37 38,33 30,36 32,42 28,40 36,41 30,38 28,37 31,29 35,38 41,28 28,40 27,30 28,31 41,39'.split(' ');
  const exhumeds = Object.fromEntries(EXHUMED.map((at, i) => ['ex' + i, { name: 'exhumed', label: '', look: 'crack', path: `${8 + 4 * i}:${at} ${19 + 4 * i}:x` }]));
  const HITS = { mage: every(97, 127, 5), mfrz: every(96, 126, 5), rdps: every(91, 126, 5), mdps: every(91, 126, 5) };
  const early = (role, go) => ({
    go: [[0, '34,30'], ...go, [77, SIDE[role].rag], [92, SIDE[role].in], ...dodge(role, HITS[role], 95, 127)],
    hit: [[85, role === 'mfrz' ? 'Scythe' : 'Elder Maul', 'xarpus'], ...(role === 'mage' ? [[91, 'Ralos', 'xarpus']] : role === 'mfrz' ? [[90, 'Ralos', 'xarpus']] : []), [HITS[role], 'Scythe', 'xarpus']],
  });
  const ROOM = { sizes: '4s', mode: 'efficient', area: [25.7, 26.7, 42.3, 43.3], floor: [[27, 28, 41, 42]], tiles: {} };

  registerSim('xarpus', {
    ...ROOM, part: 'P1–P2', end: 128,
    npcs: {
      ...exhumeds, ...acid(91, 123, { ...HITS, mfrz: [91, ...HITS.mfrz], mage: [91, ...HITS.mage] }),
      p1: { name: 'Xarpus', size: 3, path: '0:33,34 84:x' }, xarpus: { name: 'Xarpus', size: 5, path: '84:32,33' },
    },
    roles: {
      mage: early('mage', [[3, '37,38'], [9, '40,37'], [19, '37,38'], [21, '32,42'], [31, '31,32'], [33, '30,38'], [43, '37,38'], [45, '35,38'], [55, '37,38'], [61, '28,31'], [71, '31,32']]),
      mfrz: early('mfrz', [[3, '30,39'], [17, '30,36'], [27, '31,32'], [29, '36,41'], [39, '37,38'], [41, '35,36'], [44, '37,38'], [45, '37,32'], [49, '41,28'], [59, '37,32'], [61, '35,34'], [64, '37,32'], [65, '41,39'], [75, '37,38']]),
      rdps: early('rdps', [[3, '31,32'], [25, '28,40'], [35, '31,32'], [37, '28,37'], [47, '30,39'], [53, '28,40'], [63, '30,39']]),
      mdps: early('mdps', [[3, '37,32'], [13, '38,33'], [23, '37,32'], [25, '35,34'], [28, '37,32'], [29, '35,34'], [32, '37,32'], [41, '31,29'], [51, '31,32'], [57, '27,30'], [67, '37,32']]),
    },
    steps: [[0, 'P1 — Exhumed', 'Start'], [24, 'P1 — Exhumed', '1st'], [28, 'P1 — Exhumed', '2nd'], [35, 'P1 — Exhumed', 'Swap'], [76]],
    events: [[8, 10, 'The 1st exhumed'], [64, 66, 'The last exhumed'], [84, 86, 'Xarpus stands up'], ...every(93, 125, 4).map(t => [t, t, 'Xarpus spits'])],
  });

  /* The screech is on tick 20 here. From 8 ticks after it he stares at a quarter of the
     room and turns every 8 ticks: which quarter is random. Everyone goes to the quarter he
     stares at now, because his next one is always another. */
  const SCREECH = 20, STARE = ['ne', 'nw', 'sw', 'se', 'ne'];
  const QUARTER = { ne: '35,36,41,42', nw: '27,36,33,42', sw: '27,28,33,34', se: '35,28,41,34' };
  const SAFE = {
    mfrz: { ne: '35,38', nw: '33,38', sw: '31,34', se: '35,32' }, rdps: { ne: '35,38', nw: '31,36', sw: '31,34', se: '35,32' },
    mage: { ne: '37,36', nw: '31,36', sw: '33,32', se: '35,32' }, mdps: { ne: '37,36', nw: '33,38', sw: '33,32', se: '37,34' },
  };
  const hitVersion = (n, title) => {
    const before = every(n - 1, SCREECH - 1, 5), first = n < 4 ? n - 1 : n === 4 ? 7 : 6;
    const after = every(SCREECH + first, SCREECH + 47, 5), spec = SCREECH + { 1: 20, 2: 11, 3: 12, 4: 3, 5: 11 }[n];
    const roles = Object.fromEntries(['mage', 'mfrz', 'rdps', 'mdps'].map(role => {
      const claw = role !== 'mage' || n === 4, all = [...after, ...(n === 4 ? [spec] : [])];
      const moves = STARE.map((q, i) => {
        const from = SCREECH + 8 + 8 * i, last = all.filter(t => t >= from && t < from + 8).pop();
        return [(last ?? from + 7) + 1, SAFE[role][q]];
      });
      return [role, {
        go: [[0, SIDE[role].in], ...dodge(role, before, 3, 19), ...(role === 'mfrz' ? [[SCREECH + 9, SAFE.mfrz.nw]] : []), ...moves],
        hit: [[before, 'Scythe', 'xarpus'], ...(n === 5 ? [[SCREECH + 4, role === 'rdps' ? 'Asc. crossbows' : 'BP', 'xarpus']] : []),
          ...(claw ? [[spec, 'Claw', 'xarpus']] : []), [after.filter(t => !claw || t !== spec), 'Scythe', 'xarpus']],
      }];
    }));
    return { label: `Hit ${n}`, roles, steps: [[0], [SCREECH, 'P3 — 22121', title]],
      npcs: { ...acid(3, 15, Object.fromEntries(ROLES.map(r => [r, before]))), xarpus: { name: 'Xarpus', size: 5, path: `0:32,33 ${SCREECH + 48}:x` } } };
  };

  registerSim('xarpus', {
    ...ROOM, part: 'P3', end: SCREECH + 48,
    pick: { label: 'Your hit at the screech' },
    versions: Object.fromEntries(['Hit 1', 'Hit 2', 'Hit 3', 'Hit 4 (rag hit)', 'Hit 5'].map((title, i) => ['hit' + (i + 1), hitVersion(i + 1, title)])),
    areas: STARE.map((q, i) => [SCREECH + 8 + 8 * i, SCREECH + 15 + 8 * i, 'chain', QUARTER[q]]),
    events: [...every(1, 17, 4).map(t => [t, t, 'Xarpus spits']), [SCREECH, SCREECH + 3, 'Screech'], [SCREECH + 8, SCREECH + 10, 'Xarpus stares'],
      ...every(SCREECH + 16, SCREECH + 40, 8).map(t => [t, t + 1, 'Xarpus turns'])],
  });
})();

/* ── Sotetseg, 4s Efficient ───────────────────────────────────────────────
   Corners, the run in and both mazes are from logged rooms. The path differs
   every time: one that starts on the right side and one that starts on the left. */
(() => {
  const ROOM = { sizes: '4s', mode: 'efficient', tiles: {} };
  const FLOOR = [[8, 37, 22, 45], [9, 22, 22, 36], [8, 15, 22, 21]];
  const boss = path => ({ name: 'Sotetseg', size: 5, path }), asleep = path => ({ name: 'Sotetseg', size: 5, look: 'pillar', path });
  const ROLES = ['mage', 'mfrz', 'rdps', 'mdps'];

  registerSim('sotetseg', {
    ...ROOM, part: 'P1', end: 41, area: [6.7, 26.7, 23.3, 45.3], floor: FLOOR,
    npcs: { sotetseg: boss('0:13,38') },
    roles: {
      mage: { go: [[0, '17,20'], [1, '17,34'], [9, '17,37'], [11, '18,38'], [12, '18,40'], [13, '18,42']],
        hit: [[5, 'Tbow', 'sotetseg'], [10, 'Elder Maul', 'sotetseg'], [every(16, 41, 5), 'Scythe', 'sotetseg']] },
      mfrz: { go: [[0, '14,20'], [1, '14,34'], [9, '14,37'], [11, '12,37'], [12, '12,43'], [15, '13,43']],
        hit: [[5, 'Tbow', 'sotetseg'], [every(10, 40, 5), 'Scythe', 'sotetseg']] },
      rdps: { go: [[0, '15,20'], [1, '15,34'], [9, '13,36'], [10, '13,37'], [12, '12,38']],
        hit: [[5, 'Tbow', 'sotetseg'], [every(11, 41, 5), 'Scythe', 'sotetseg'], [12, 'Thrall']] },
      mdps: { go: [[0, '16,20'], [1, '16,34'], [9, '17,37']],
        hit: [[5, 'Tbow', 'sotetseg'], [10, 'Elder Maul', 'sotetseg'], [every(16, 41, 5), 'Scythe', 'sotetseg'], [17, 'Thrall']] },
    },
    steps: [[0, 'Boss', 'Start'], [18, 'Boss', 'Late maul', ['mage', 'mdps']], [18, 'Boss', 'Venge', 'rdps'], [24, 'Boss', 'Venge', 'mdps'], [30, 'Boss', 'Heal Other', ['rdps', 'mdps']]],
    events: every(6, 41, 5).map(t => [t, t, 'Sotetseg attacks']),
  });

  /* The one who runs the maze goes ahead, the others follow the path they see light up */
  const OFF = 33;
  const CORNER = { mage: '18,42', mfrz: '13,43', rdps: '12,38', mdps: '17,37' };
  const maze = (part, step, path, run, follow, last) => registerSim('sotetseg', {
    ...ROOM, part, end: OFF + 3, area: [3.7, 16.7, 27.3, 45.3], floor: FLOOR,
    npcs: { sotetseg: asleep('0:13,38') },
    roles: Object.fromEntries(ROLES.map(r => {
      const end = [[OFF, last.replace(/\d+$/, '37')]];
      return [r, { go: [[0, CORNER[r]], [3, '10,19', 'jump'], ...follow, ...end], hit: [], picked: { go: [[0, CORNER[r]], [3, run[0], 'jump'], ...run.slice(1).map((at, i) => [4 + i, at]), ...end] } }];
    })),
    pick: { label: 'Who runs the maze?' },
    steps: [[0], [3, 'Maze', step, 'unpicked'], [12, 'Maze', 'On the way'], [27, 'Maze', 'End']],
    areas: [[3, OFF + 3, 'safe', path.split(' ').map(at => `${at},${at}`).join(' ')]],
    events: [[3, 5, 'The maze starts'], [OFF, OFF + 1, 'Tick 3']],
  });
  maze('Maze right', 'Right side', '19,22 19,24 18,26 18,28 17,29 15,29 14,30 15,32 14,33 12,34 12,36',
    ['19,20', '19,22', '19,24', '18,26', '18,28', '17,29', '15,29', '14,30', '15,32', '14,33', '12,34', '12,36'],
    [[5, '12,20'], [6, '14,20'], [7, '16,21'], [9, '18,21'], [10, '19,22'], [12, '19,24'], [14, '18,26'], [15, '18,28'], [16, '17,29'], [17, '15,29'], [18, '14,30'], [19, '15,32'], [20, '14,33'], [21, '12,34'], [22, '12,36']], '12,36');
  maze('Maze left', 'Left side', '13,22 12,23 10,23 9,24 10,25 12,25 14,27 16,27 17,28 16,29 14,30 14,32 14,34 13,35 11,35 10,36',
    ['13,20', '13,22', '12,23', '10,23', '9,24', '10,25', '12,25', '14,27', '16,27', '17,28', '16,29', '14,30', '14,32', '14,34', '13,35', '11,35', '10,36'],
    [[5, '12,20'], [6, '14,20'], [7, '16,21'], [9, '14,21'], [10, '13,22'], [12, '12,23'], [13, '10,23'], [14, '9,24'], [16, '10,25'], [17, '12,25'], [18, '14,27'], [20, '16,27'], [21, '17,28'], [22, '16,29'],
      [23, '14,30'], [24, '14,32'], [25, '14,34'], [27, '13,35'], [28, '11,35'], [29, '10,36']], '10,36');

  /* After a maze he can be hit again 3 ticks after everyone steps off */
  const WAY = {
    mage: [[1, '14,37'], [2, '16,37'], [3, '18,38'], [4, '18,42']], mfrz: [[1, '12,37'], [2, '12,43'], [5, '13,43']],
    rdps: [[1, '12,37'], [2, '12,38']], mdps: [[1, '14,37'], [2, '17,37']],
  };
  const phase = (part, mauls, end, dead) => registerSim('sotetseg', {
    ...ROOM, part, end, area: [6.7, 33.7, 23.3, 45.3], floor: FLOOR,
    npcs: { off: asleep('0:13,38 4:x'), sotetseg: boss(`4:13,38${dead ? ` ${dead}:x` : ''}`) },
    roles: Object.fromEntries(ROLES.map(r => {
      const claw = dead && r === 'mfrz', first = mauls.includes(r) ? 11 : claw ? 9 : 5;
      return [r, { go: [[0, '12,36'], ...WAY[r]], hit: [...(first === 11 ? [[5, 'Elder Maul', 'sotetseg']] : claw ? [[5, 'Claw', 'sotetseg']] : []), [every(first, (dead || end + 1) - 1, 5), 'Scythe', 'sotetseg']] }];
    })),
    steps: [[0, 'Maze', 'End'], [5, 'Boss', 'Late maul', mauls], [12, 'Boss', 'Venge', ['rdps', 'mdps']], [24, 'Boss', 'Heal Other', ['rdps', 'mdps']]],
    events: every(5, dead ? dead - 1 : end, 5).map(t => [t, t, 'Sotetseg attacks']),
  });
  phase('P2', ['rdps', 'mdps'], 48);
  phase('P3', ['mage', 'rdps'], 62, 61);
})();

/* ── Bloat, 4s Efficient ──────────────────────────────────────────────────
   His round, the down on tick 39 and the 2nd lap are from one logged room, clockwise.
   The ZCB rag spots are from logged rooms too, the two necks follow the guide: one stays
   right behind him, the other right in front. */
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
  const version = (label, stays) => ({
    label, end: stays ? 72 : 126,
    npcs: { pillar: { name: 'Pillar', label: '', size: 6, look: 'pillar', path: '0:29,29' }, bloat: { name: 'Bloat', size: 5, path: stays ? `${ROUND} 71:x` : `${ROUND} ${LAP2}` } },
    roles: Object.fromEntries(Object.entries(ENTRY).map(([r, p]) => [r, {
      go: stays ? p.go : [...p.go, ...(r === 'rdps' ? [[65, '34,28']] : []), ...AWAY],
      hit: [...p.hit, [every(p.down, stays ? 70 : 64, 5), 'Scythe', 'bloat'], ...(stays ? [] : [[[112, 117, 122], 'Scythe', 'bloat']])],
    }])),
    steps: [
      [0, 'Entry', 'SBS', ['rdps', 'mdps']], [2, 'Entry', 'Start', ['rdps', 'mdps']], [0, 'Entry', 'Timing', 'mfrz'], [3, 'Entry', 'Start', 'mfrz'], [0, 'Entry', 'Start', 'mage'],
      [DOWN, 'Down', 'DPS'], ...(stays ? [[62, 'Down', '<10%']] : [[62, 'Down', '10%+'], [DOWN2, 'Down', '2nd down']]),
    ],
    events: [[DOWN, DOWN + 3, 'Bloat goes down'], ...(stays ? [] : [[UP - 1, UP + 1, 'Bloat gets up'], [DOWN2, DOWN2 + 3, 'Down again']])],
  });

  registerSim('bloat', {
    sizes: '4s', mode: 'efficient',
    area: [22.7, 22.7, 41.3, 40.3],
    floor: [[24, 24, 39, 28], [24, 35, 39, 39], [24, 29, 28, 34], [35, 29, 39, 34], [40, 30, 41, 33]],
    tiles: {},
    pick: { label: 'HP when his head moves' },
    versions: { stay: version('Under 10%', true), run: version('10% or more', false) },
  });
})();

/* ── Maiden, 4s Efficient ─────────────────────────────────────────────────
   Procs 25 and 36 ticks apart, the crabs' walk and the players' tiles are from logged
   rooms; the freezes and hits follow the guide. S1 is frozen 1 tick after a proc, N1 2. */
(() => {
  const PROC = { a: 35, b: 60, c: 96 }, DEAD = 129;
  /* Every crab walks straight in: diagonally to her height, then west. at = ticks after the proc on which it is frozen */
  const crab = (label, x, y, proc, at, dead, more = '') => {
    let [cx, cy] = [x, y]; const path = [`${proc}:${x},${y}`];
    for (let t = 1; t <= at; t++) { cx--; if (cy !== 28) cy += y < 28 ? 1 : -1; path.push(`${proc + t}:${cx},${cy}`); }
    return { name: `${label} crab`, label, size: 2, look: 'crack', path: `${path.join(' ')} ${more}${more && ' '}${dead}:x` };
  };
  const wave = (k, dead, more = {}) => Object.fromEntries([
    ['S1', 37, 20, 1], ['N1', 37, 40, 2], ['N2', 41, 40, 6], ['S2', 41, 20, 7], ['S3', 45, 20, 11, '3s'], ['N3', 45, 40, 11, '3s'], ['S4', 49, 20, 16, '4s'], ['N4', 49, 40, 16, '4s'],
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

  registerSim('maiden', {
    sizes: '4s', mode: 'efficient', end: DEAD, area: [23.7, 18.7, 51.3, 42.3],
    floor: [[24, 19, 50, 41]], tiles: {},
    areas: [[0, DEAD, 'line', '41,19,41,41', ['mage', 'mfrz'], 'Tbow line']],   // 10 tiles from her
    pick: { label: 'Her HP after your 2 bows', only: 'mage' },
    versions: { under: version('Under 53.5%', [], 91, 33), over: version('Over 53.5%', 91, 57, 35) },
    npcs: {
      maiden: { name: 'Maiden', size: 6, path: `0:26,28 ${DEAD}:x` },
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
    events: [[PROC.a, PROC.a + 2, '70s proc: crabs spawn'], [PROC.b, PROC.b + 2, '50s proc: crabs spawn'], [PROC.c, PROC.c + 2, '30s proc: crabs spawn'], ...every(7, 127, 10).map(t => [t, t, 'Maiden attacks'])],
  });
})();

/* ── Nylocas, 4s Efficient ────────────────────────────────────────────────
   The waves, colours, ways and splits are from one logged room (W29 stalls once in it). The hits
   follow the guide wave by wave; a nylo dies on its last hit, and its splits come 6 ticks later.
   One line per nylo: wave + lane + type (big in capitals), "/" for a split · its colours, with the
   tick each starts · its way, one tile a tick ("from tick t on, to x,y") · its last tick.
   e melee, r range, m mage. */
(() => {
  const NYLOS = `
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
23SR/e e196 196:31,11 197:31,19 205:37,28 245 | 23SR/r r196 196:32,12 197:32,19 204:26,28 215 | 24SM/m m207 207:31,14 208:31,19 212
24SM/m2 m207 207:32,15 208:32,19 212:31,20 213:28,19 228 | 24EE/r r211 211:37,24 212:37,22 213
24EE/m m211 211:37,25 212:37,27 214:37,26 215:36,27 216:37,27 217:36,28 240 | 26SE e212m217e219 212:31,9 213:31,19 222 | 26WM m212 212:17,24 213:24,24 219
26EM m212 212:45,24 213:37,24 221:36,27 224 | 24WR/m m213 213:26,24 214:26,21 234 | 24WR/m2 m213 213:27,25 214:35,20 231 | 25SR/e e217 217:31,14 218:31,19 223:28,20 227
25SR/m m217 217:32,15 218:32,19 222:37,23 237 | 27SE e216m221r223 216:31,9 217:31,19 228 | 27WM m216 216:17,24 217:26,24 225 | 27EM m216e221 216:45,24 217:40,24 221
25EM/e e215 215:40,24 216:37,24 219:37,21 271 | 25EM/m m215 215:40,25 216:37,25 219:36,21 230 | 28We e224m229e231 224:17,25 225:26,25 234:26,28 261
28Wr r224e229m231 224:17,24 225:26,24 235:27,24 237:28,25 237 | 28Sm m224e229r231 224:31,9 225:31,17 232 | 28Se e224r229 224:32,9 225:32,15 230
28Er r224m229e231 224:46,24 225:37,24 234:37,23 234 | 28Em m224 224:46,25 225:43,25 227 | 25WE/e e225 225:26,25 226:30,21 230:31,22 231:34,19 234:35,20 242
25WE/e2 e225 225:27,26 226:35,30 233 | 26WM/e e225 225:24,24 226:26,24 228:35,29 236 | 26WM/e2 e225 225:25,25 226:26,25 227:30,22 230
26SE/r r228 228:30,19 229:36,28 251 | 26SE/e e228 228:31,20 229:27,28 239 | 26EM/r r230 230:36,27 231:28,30 243 | 26EM/m m230 230:37,28 231:29,30 243
27WM/r r231 231:26,24 232:31,20 237:32,19 237 | 27WM/r2 r231 231:27,25 232:31,21 235 | 27SE/m m234 234:31,19 235:28,19 252 | 27SE/m2 m234 234:32,20 235:35,20 240
27EM/e e227 227:40,24 228:37,24 231:37,22 255 | 27EM/r r227 227:41,25 228:37,25 232:29,19 239 | 29We e240r245m247 240:17,25 241:24,25 247
29Wr r240e245r247 240:17,24 241:26,24 250:26,22 252:27,21 258 | 29SE e240 240:31,9 241:31,19 251:32,19 251 | 29Er r240e245m247 240:46,24 241:37,24 249
29Em m240 240:46,25 241:42,25 244 | 30WR r244e249r251 244:17,24 245:26,24 253 | 30Sm m244r249e251 244:31,9 245:31,19 255:28,19 261
30Se e244r249e251 244:32,9 245:32,19 255:34,19 256 | 30EM m244 244:46,24 245:38,24 252 | 31We e248r253m255 248:17,25 249:26,25 258:26,27 259
31Wr r248e253r255 248:17,24 249:26,24 257 | 31Sm m248e253r255 248:31,9 249:31,19 259:30,19 259 | 31Se e248m253r255 248:32,9 249:32,19 259:35,19 262
31Er r248e253r255 248:46,24 249:37,24 258:37,22 260:36,23 261:37,22 262:36,23 263:37,23 264:37,22 265:36,22 265 | 31Em m248r253m255 248:46,25 249:38,25 256
30EM/r r258 258:37,24 259:37,23 266 | 30EM/r2 r258 258:37,25 259:37,28 268 | 29SE/m m257 257:32,19 258:37,24 262 | 29SE/r r257 257:33,20 258:27,28 267
30WR/r r259 259:26,24 260:35,19 271 | 30WR/r2 r259 259:27,25 260:35,30 267`;
  const ITEM = { T: 'Tbow', X: 'Asc. crossbows', C: 'Chin', A: 'Ayak', P: 'BP', M: 'Melee', S: 'Scythe', B: 'Barrage' };
  const TYPE = { e: ['melee', 'grey'], r: ['range', 'green'], m: ['mage', 'blue'] };
  const PLAN = {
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
      steps: '0|Early Waves|1–4 · 24|Early Waves|5 · 38|Early Waves|6 · 46|Early Waves|7 · 50|Early Waves|8 · 62|Early Waves|9 · 67|Early Waves|10 · 75|Mid Waves|11 · 88|Mid Waves|12 · 95|Mid Waves|13–14 · 111|Mid Waves|15 · 116|Mid Waves|16 · 120|Mid Waves|17 · 127|Mid Waves|18 · 141|Mid Waves|19 · 155|Post-Cap|20 · 164|Post-Cap|21 · 175|Post-Cap|22 · 188|Post-Cap|23 · 201|Post-Cap|24 · 207|Post-Cap|25 · 213|Post-Cap|26–27 · 225|Post-Cap|28–29 · 247|Cleanup|Splits · 264|Cleanup|Few mages',
      hit: `7 A 1Sm, 12 M 1Ee, 16 A 3Em, 19 A 4SM, 22 A 4SM, 25 A 5Em, 28 M 4Ee, 35 A 4SM/m, 43 S 6EE, 48 M 7Ee, 54 A 6EE/m, 58 P 6EE/r, 61 P 8Er, 63 A 9Em,
        69 T 10ER, 74 P 10Er, 77 B 11Em, 82 A 10ER/m, 85 A 10ER/m, 92 S 12Ee2, 99 S 13EE, 107 P 13EE/r, 109 P 13EE/r, 113 A 15Em, 118 A 16Em, 121 A 17EM,
        124 A 17EM, 130 P 15SM/r, 135 A 17EM/m, 138 A 17EM/m2, 143 A 19EM, 146 P 18ER, 148 P 18ER, 150 A 19EM, 153 A 18SR/m, 158 P 20EE, 161 S 20EE,
        166 A 19EM/m, 169 M 20EE/e, 172 M 20EE/e2, 177 A 22EM, 180 A 22EM, 183 A 20WE/m, 186 A 19EM/m2, 189 A 23EM, 192 A 23EM, 195 A 22EM/m, 198 M 22EM/e,
        202 P 23EM/r, 204 S 24EE, 209 A 23EM/m, 214 A 26EM, 217 A 27EM, 220 A 27EM, 223 A 26EM, 226 A 28Em, 229 A 25EM/m, 233 M 28Er, 236 A 25SR/m,
        239 A 27SE/m2, 243 A 29Em, 248 A 29Er, 251 A 27SE/m, 254 M 27EM/e, 257 P 29Wr, 260 M 28We, 266 P 30WR/r2`,
      go: `0:32,30 2:32,28 3:32,26 4:32,24 5:32,22 6:33,20 9:35,22 10:37,24 14:35,22 17:36,23 19:36,21 20:36,23 38:37,24 51:35,23 56:37,25 105:35,27 108:35,25
        115:36,24 146:35,25 169:35,26 170:35,25 172:36,27 173:36,26 179:35,24 181:34,22 182:34,20 186:34,22 189:36,22 190:34,23 194:35,25 196:34,27 197:32,28
        198:30,29 199:32,27 200:34,25 204:36,24 234:35,24 235:33,24 242:35,24 254:36,23 256:34,23 257:32,23 258:31,23 259:29,25 260:27,27 261:29,26 262:31,25
        263:32,25 270:33,26`,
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
        191:27,24 201:29,22 203:30,20 207:31,22 211:32,23 217:30,24 218:29,24 222:31,22 227:31,20 233:30,22 234:29,24 243:28,24 250:29,24 263:31,26 272:30,25`,
    },
    mdps: {
      steps: '0|Early Waves|1 · 8|Early Waves|2 · 19|Early Waves|3 · 23|Early Waves|4–5 · 33|Early Waves|6–7 · 49|Early Waves|8 · 55|Early Waves|9 · 60|Early Waves|10 · 75|Mid Waves|11 · 88|Mid Waves|12 · 95|Mid Waves|13 · 105|Mid Waves|14 · 112|Mid Waves|15–16 · 120|Mid Waves|17 · 126|Mid Waves|18 · 141|Mid Waves|19 · 153|Post-Cap|20 · 176|Post-Cap|21 · 179|Post-Cap|22 · 188|Post-Cap|23 · 192|Post-Cap|24 · 209|Post-Cap|25–26 · 224|Post-Cap|27–28 · 247|Post-Cap|29 · 254|Post-Cap|30 · 263|Post-Cap|31 · 269|Cleanup|Prio',
      hit: `5 T 1Wr, 10 T 2Er, 17 M 2Se, 21 M 3We, 24 P 5WR, 26 P 4Wr, 28 P 4Wr, 31 M 5Se, 35 M 5WR/e, 38 M 5WR/e2, 42 T 7SR, 53 A 8WM, 57 T 9WR, 62 M 8Se,
        65 M 8Se, 68 M 9We, 71 M 9WR/e, 77 A 11WM, 80 A 11WM, 83 A 11WM, 92 S 12We2, 99 P 13Wr, 102 M 13Se, 108 M 14We, 114 P 15Wr, 117 M 15We, 121 A 17WM,
        124 A 17WM, 128 M 14ER/e, 131 M 15SM/e, 135 M 14ER/e2, 138 M 17SM/e, 143 A 19WM, 148 A 19WM, 151 A 19WM, 155 A 18WR/m, 158 P 20WE, 161 S 20WE,
        166 M 19WM/e, 170 M 20SM/e, 173 A 19SM/m2, 177 S 21Se2, 182 T 22WE, 189 T 23SR, 194 P 22WE/r, 196 A 22WE/m, 199 P 24WR, 201 A 24WR, 206 M 24WR,
        211 P 24EE/r, 213 S 25WE, 218 M 25WE, 221 S 26SE, 226 M 25SR/e, 229 M 26WM/e2, 232 M 25WE/e2, 235 M 26WM/e, 238 M 26SE/e, 241 M 25WE/e, 244 M 23SR/e,
        250 S 29SE, 255 S 30Se, 260 S 30Sm, 265 P 30EM/r, 267 P 30EM/r2, 270 M 25EM/e`,
      go: `0:32,30 2:32,28 3:30,26 5:28,24 6:30,22 7:32,21 8:34,22 9:36,24 13:35,23 14:33,21 15:31,19 19:29,21 21:27,23 22:29,23 24:27,24 25:29,26 28:30,24
        29:31,22 30:32,20 33:30,21 34:28,23 35:27,25 37:29,27 38:30,29 39:32,28 40:33,26 41:34,24 42:35,22 43:36,24 49:34,24 50:32,24 51:30,24 52:28,24
        53:27,24 54:29,24 58:29,22 60:30,20 63:29,22 66:27,24 68:28,26 74:29,24 77:27,23 78:29,23 83:27,23 89:26,23 94:28,23 95:30,23 99:29,21 100:30,20
        103:29,22 104:28,23 105:26,23 110:28,24 113:27,24 126:28,22 127:29,20 129:30,20 130:32,20 131:34,20 132:32,21 133:32,23 134:34,25 135:36,27 136:34,25
        137:32,23 138:30,22 143:29,23 144:31,25 145:33,25 148:32,23 152:30,23 156:28,24 163:30,24 164:32,24 165:34,26 166:36,24 170:34,22 173:32,20 174:31,19
        178:31,21 179:29,23 180:27,23 189:29,21 193:31,21 195:32,21 197:30,21 198:28,21 199:26,21 200:28,23 201:29,24 204:28,26 210:30,26 211:32,26 212:30,26
        213:28,26 218:28,24 219:30,22 220:30,20 222:29,21 228:29,23 230:29,25 231:31,27 232:33,29 233:31,27 235:33,28 236:31,27 237:30,27 238:28,27 239:30,25
        240:32,23 241:34,21 242:34,23 243:34,25 244:36,27 245:34,25 246:32,24 247:30,24 248:29,23 250:31,21 252:33,20 258:31,20 259:29,20 264:31,20 265:33,21
        267:33,23 268:35,21 270:36,22 271:34,22 272:32,22`,
    },
  };

  /* A nylo changes colour, so it is one square per colour: 17SM, 17SM~1, ... */
  const nylos = NYLOS.trim().split(/ \| |\n/).map(row => {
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

  const part = (label, from, to) => {
    const npcs = {}, waves = {};
    for (const n of nylos) n.looks.forEach(([type, start], i) => {
      const a = Math.max(start, from), b = Math.min(i + 1 < n.looks.length ? n.looks[i + 1][1] - 1 : n.end, to);
      if (!n.split) waves[n.wave] = n.looks[0][1];
      if (a > b) return;
      const path = []; for (let t = a; t <= b; t++) if (t === a || n.at[t] !== n.at[t - 1]) path.push(`${t - from}:${n.at[t]}`);
      npcs[id(n, i)] = { name: `W${n.wave} ${TYPE[type][0]} ${n.split ? 'split' : n.big ? 'big' : 'small'}`, label: String(n.wave), size: n.big ? 2 : 1, look: TYPE[type][1], path: `${path.join(' ')} ${b + 1 - from}:x` };
    });
    const roles = {}, steps = [];
    for (const [role, p] of Object.entries(PLAN)) {
      const go = p.go.split(/\s+/).map(g => { const [t, at] = g.split(':'); return [+t, at]; });
      roles[role] = {
        go: [[0, go.filter(g => g[0] <= from).pop()[1]], ...go.filter(g => g[0] > from && g[0] <= to).map(g => [g[0] - from, g[1]])],
        hit: p.hit.split(/,\s+/).map(h => h.split(' ')).filter(h => h[0] >= from && h[0] <= to).map(([t, item, key]) => { const n = nylos.find(n => n.key === key); return [t - from, ITEM[item], id(n, look(n, +t))]; }),
      };
      const own = p.steps.split(' · ').map(s => s.split('|')), first = own.filter(s => +s[0] <= from).pop();
      for (const [t, title, step] of [first, ...own.filter(s => s[0] > from && s[0] < to)]) steps.push([Math.max(t - from, 0), title, step, role]);
    }
    registerSim('nylocas', {
      sizes: '4s', mode: 'efficient', part: label, end: to - from, area: [16.7, 8.7, 47.3, 31.3],
      floor: [[26, 19, 37, 30], [17, 24, 25, 25], [31, 9, 32, 18], [38, 24, 47, 25]], tiles: {}, roles, steps,
      npcs: { ...Object.fromEntries([[26, 19], [36, 19], [26, 29], [36, 29]].map((at, i) => [`pillar${i}`, { name: 'pillar', label: '', size: 2, look: 'pillar', path: `0:${at}` }])), ...npcs },
      events: Object.entries(waves).filter(([, t]) => t >= from && t <= to).map(([w, t]) => [t - from, t - from + 2, `Wave ${w}`]),
    });
  };
  part('Waves 1–10', 0, 83);
  part('Waves 11–19', 75, 152);
  part('Waves 20–31', 152, 274);
})();
