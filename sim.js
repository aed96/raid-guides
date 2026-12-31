/* ═══ Simulation ═════════════════════════════════════════════════════════
   A room played out tick by tick, for the role picked in the guide.
   One player for every raid. The data sits in raids/<id>-sims.js, one
   registerSim(room, {...}) per version; guide.html calls the functions here.

     draft: true            shows on the localhost preview only
     sizes, mode, route     as on a section: the views it belongs to
     part: 'P1'             a long room in parts: one registerSim each, picked by name above the clock
     end: 129               last tick
     area: [x1, y1, x2, y2] what the map shows, in tiles (region tiles, y goes up)
     floor: [[x1, y1, x2, y2], ...]
     tiles: { A: '28,31' }  the tile names the guide's steps use. 'west:1' shows as 1: for when two
                            routes number their tiles the same way
     spots: { 1: '27,31' }  numbered places on the floor. Whoever stops there takes the number
     npcs: { moia: { name: 'Moia', size: 3, path: '3:23,30 104:x 114:30,30' } }
                            path = tick:x,y (south-west tile), x = gone. numbered: true shows
                            the number of its last spot. label: what it says on the map when
                            that is not its name. look: 'pillar', 'fire', 'bomb', 'crack', 'slam', 'grey', 'green', 'blue' or 'purple'.
                            only: 'horn' = on the map for that role alone
     roles: { horn: { go: [[0, '34,31'], [4, 'A']], hit: [[every(16, 56, 5), 'Tbow', 'moia']] } }
                            go = from this tick run there, 2 tiles a tick. 'E|cough' = the
                            second one if this role is the one picked. A 3rd value 'jump' =
                            there at once, through a portal, 'hop' = there at once, over a gap.
                            hit = tick(s), item, target. A 4th value is what the hit goes through
                            to. No target = a spell or a potion, shown as text only.
                            picked: { go, hit } = another plan for the role picked
     pick: { label: 'Who coughs?', from: 76, to: 104, at: [78, 86], word: 'Cough' }
                            one role something happens to. at = the ticks it happens, shown as a
                            ring one tile wide. roles: only these can be picked
     versions: { green: { label: 'Green → Blue', roles, npcs, steps, events } }
                            what differs by luck, picked by name instead of by role. Each holds
                            the parts that differ; pick needs only its label. only: 'horn' =
                            that role alone gets the buttons, for the others nothing changes
     steps: [[28, 'Rotation', 'B']]
                            from this tick show that step: section title + step label
                            ('Melee|2' = the 2nd step with that label). The
                            text comes from the guide itself, so it is never written twice.
                            4th value: a role or a list of roles, 'picked' = only for the role
                            picked, 'unpicked' = only for the others, ['dps', 'picked'] = only when both
                            are true, 'frz@dagonhai' = that role on that route. A tick alone, [41] = no step.
                            5th value: what its button says, if not the step label
     events: [[13, 16, 'The undead rotate']]   {horn} in the text = the role's label
     beams: [[89, 90, 'boss', 'se']]           from tick, to tick: a beam from one npc to another
     areas: [[14, 14, 'wave', '32,29,36,40']]  from tick, to tick: rectangles on the floor (x1,y1,x2,y2,
                            space between). look: 'portal' (closed), 'firing', 'safe', 'wave', 'chain', 'place'
                            'line' or 'gone'. 5th value: a role or a list, only they see it. 6th: a name */

const SIMS = {};
function registerSim(room, sim) { (SIMS[room] = SIMS[room] || []).push({ ...(sim.versions && Object.values(sim.versions)[0]), ...sim }); }
const every = (from, to, step) => Array.from({ length: Math.floor((to - from) / step) + 1 }, (_, i) => from + i * step);

const SIM_TILE = 30;       // drawing size of one tile
const SIM_WIDE = 18;       // a map wider than this many tiles draws players and names larger
const SIM_TICK = 600;      // ms
const SIM_RUN = 2;         // tiles a player runs in a tick
/* Where the markers go inside a tile, by how many teammates share it: alone in the middle,
   together each with a spot of its own, around you when you are there too */
const SIM_ALONE = [[], [[0, 0]], [[-7.5, 0], [7.5, 0]], [[-8, -6], [8, -6], [0, 7]], [[-8, -8], [8, -8], [-8, 8], [8, 8]]];
const SIM_WITH_YOU = [[], [[0, -11]], [[-9, -9], [9, -9]], [[-13, -5], [0, -12], [13, -5]], [[-14, 0], [-7, -12], [7, -12], [14, 0]]];
const SIM_COLOR = { range: 'var(--green)', melee: 'var(--melee)', magic: 'var(--range)', spec: 'var(--accent)' };
const simXY = s => s.split(',').map(Number);
const simNow = { room: null, part: null, tick: 0, pick: null, half: false, timer: null };

/* ── Working it out ─────────────────────────────────────────────────── */
/* Distance in tiles from a player to an npc that covers size x size tiles */
const simGap = (p, e, size) => Math.max(e[0] - p[0], p[0] - e[0] - size + 1, e[1] - p[1], p[1] - e[1] - size + 1, 0);

function simPlace(sim, place, picked) {
  const name = place.split('|')[picked && place.includes('|') ? 1 : 0];
  return { name: sim.tiles[name] ? name.split(':').pop() : '', at: simXY(sim.tiles[name] || name) };
}

/* What a role does: its plan, or its other one when it is the role picked */
const simPlan = (sim, role, pick) => ({ ...sim.roles[role], ...(role === pick ? sim.roles[role].picked : null) });
const simPicks = sim => !sim.pick ? [] : sim.versions ? Object.keys(sim.versions) : sim.pick.roles || Object.keys(sim.roles);
const simVersion = (sim, pick) => sim.versions && sim.versions[pick] ? { ...sim, ...sim.versions[pick] } : sim;

/* One entry per tick: where everyone stands and what they do */
function simFrames(all, pick) {
  const sim = simVersion(all, pick);
  const frames = Array.from({ length: sim.end + 1 }, (_, t) => ({ t, npcs: {}, players: {} }));
  const spotAt = Object.fromEntries(Object.entries(sim.spots || {}).map(([n, at]) => [at, n]));
  for (const [id, npc] of Object.entries(sim.npcs)) {
    const path = Object.fromEntries(npc.path.split(' ').map(s => s.split(':')));
    let at = null, spot = '';
    for (const f of frames) {
      const was = at;
      if (path[f.t]) at = path[f.t] === 'x' ? null : simXY(path[f.t]);
      if (at && spotAt[at.join()]) spot = spotAt[at.join()];
      f.npcs[id] = { at, spot, jump: !was || !at || simGap(at, was, 1) > 2 };
    }
  }
  for (const role of Object.keys(sim.roles)) {
    const plan = simPlan(sim, role, pick);
    let at = simPlace(sim, plan.go[0][1]).at, to = at;
    const hits = {};
    for (const [ticks, item, target, through] of plan.hit) for (const t of [].concat(ticks)) hits[t] = { item, target, through };
    for (const f of frames) {
      let jump = false, there = false;
      for (const [t, place, how] of plan.go) if (t === f.t) { to = simPlace(sim, place, role === pick).at; if (how) { at = to; there = true; jump = how === 'jump'; } }
      if (f.t && !there) for (let i = 0; i < SIM_RUN; i++) at = [at[0] + Math.sign(to[0] - at[0]), at[1] + Math.sign(to[1] - at[1])];
      f.players[role] = { at, jump, tile: simPlace(sim, plan.go.filter(g => g[0] <= f.t).pop()[1], role === pick), hit: hits[f.t] || null };
    }
  }
  return frames;
}

/* "undead #5", or just "Moia" */
const simName = (sim, f, id) => !id ? '' : sim.npcs[id].name + (sim.npcs[id].numbered && f.npcs[id].spot ? ' #' + f.npcs[id].spot : '');

/* The guide's own step for a role: section title + step label */
function simStep(room, role, title, label) {
  let [name, nth = 1] = label.split('|');
  for (const sec of room.sections) if (sec.title === title && inScope(sec, role))
    for (const b of sec.blocks) if (b.step === name && inScope(b, role) && !--nth) return b;
  return null;
}
const simSteps = (sim, role, picked) => sim.steps.filter(s => {
  const who = list(s[3]) || [], roles = who.filter(r => !r.endsWith('picked'));
  return (!roles.length || roleIn(roles, role)) && (!who.includes('picked') || picked) && (!who.includes('unpicked') || !picked);
});

const simParts = room => (SIMS[room.id] || []).filter(s => (SHOW_DRAFTS || !s.draft) && s.roles[state.role] && inScope({ ...s, roles: null }, state.role));
const simFor = room => { const all = simParts(room); return all.find(s => s.part && s.part === simNow.part) || all[0]; };

/* Mistakes in the data, drafts included. Called by the guide's validate() */
function simValidate(rooms) {
  for (const [id, sims] of Object.entries(SIMS)) {
    const room = rooms.find(r => r.id === id);
    if (!room) { if (SHOW_DRAFTS) warn(`Simulation for unknown room '${id}'`); continue; }
    for (const all of sims) for (const pick of [...(all.versions ? [] : [null]), ...simPicks(all)]) {
      const sim = simVersion(all, pick), frames = simFrames(all, pick);
      for (const [from, to, , rects] of sim.areas || []) if (!(from <= to) || rects.split(' ').some(r => simXY(r).length !== 4 || simXY(r).some(isNaN))) warn(`Bad area on tick ${from} in the ${id} simulation`);
      for (const [from, to, ...ends] of sim.beams || []) for (const n of ends) if (!((frames[to] || { npcs: {} }).npcs[n] || {}).at) warn(`No ${n} for the beam on tick ${from} in the ${id} simulation`);
      for (const role of Object.keys(sim.roles)) {
        if (!raid.roles[role]) { warn(`Unknown role '${role}' in the ${id} simulation`); continue; }
        for (const f of frames) {
          const { at, hit } = f.players[role], where = `${id} simulation, ${role}, tick ${f.t}`;
          if (at.some(isNaN)) { warn(`No such tile in the ${where}`); break; }
          if (!hit) continue;
          const type = ITEMS[hit.item.toLowerCase()], npc = sim.npcs[hit.target];
          if (!type) warn(`Unknown item [${hit.item}] in the ${where}`);
          if (!hit.target) continue;
          if (hit.through && !(f.npcs[hit.through] || {}).at) warn(`Nothing behind it (${hit.through}) in the ${where}`);
          if (!npc || !f.npcs[hit.target].at) warn(`Nothing to hit (${hit.target}) in the ${where}`);
          else if (type === 'melee' && simGap(at, f.npcs[hit.target].at, npc.size || 1) !== 1) warn(`${hit.item} out of reach in the ${where}`);
        }
        const keep = { ...state };
        for (const route of list(sim.route) || list(room.route) || (raid.routes || [{}]).map(r => r.id)) {
          Object.assign(state, { size: list(sim.sizes)[0], mode: list(sim.mode)[0], room: id, route });
          if ((simSteps(sim, role, role === pick)[0] || [])[0] !== 0) warn(`No step on tick 0 for ${role}: ${id} simulation`);   // the player needs one from the start
          for (const s of simSteps(sim, role, role === pick)) if (s[1] && !simStep(room, role, s[1], s[2])) warn(`No step '${s[2]}' under ${s[1]} for ${role}: ${id} simulation`);
        }
        state = keep;
      }
    }
  }
}

/* ── Drawing ────────────────────────────────────────────────────────── */
const simEl = (tag, attrs, text) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}>${text || ''}</${tag}>`;
const simOpen = () => { try { const v = localStorage.getItem('guide-sim-open'); if (v) return v === '1'; } catch (e) {} return innerWidth > 560; };

function simHTML(room) {
  if (simNow.room !== room.id) Object.assign(simNow, { room: room.id, part: null, tick: 0, pick: null });
  const sim = simFor(room), parts = simParts(room).filter(s => s.part);
  if (!sim) return '';
  const roles = [state.role, ...Object.keys(sim.roles).filter(r => r !== state.role)];
  const badge = r => `<span class="role c-${raid.roles[r].color}">${esc(roleLabel(r, state.size))}</span>`;
  return `<section class="sec sim-card"><details class="sim" id="sim"${simOpen() ? ' open' : ''}><summary class="section-head">Play it out${sim.draft ? '<span class="sim-draft">Draft · only on this computer</span>' : ''}</summary>
    <div class="sim-body"><div class="sim-left">
      <svg id="sim-map" role="img" aria-label="Map of the room: where everyone stands at this moment"></svg>
      <div class="sim-bar"><button type="button" class="sim-play" id="sim-play">Play</button><button type="button" id="sim-back" aria-label="One tick back">‹</button><button type="button" id="sim-next" aria-label="One tick on">›</button>
        <input type="range" id="sim-seek" min="0" max="${sim.end}" value="0" aria-label="Tick"><button type="button" id="sim-half" aria-pressed="false">Half speed</button></div>
    </div><div class="sim-right">
      ${parts.length > 1 ? `<div class="sim-pick" id="sim-part">${parts.map(s => `<button type="button" data-part="${s.part}" aria-pressed="${s === sim}">${esc(s.part)}</button>`).join('')}</div>` : ''}
      ${sim.pick && (!sim.pick.only || list(sim.pick.only).includes(state.role)) ? `<div class="sim-pick" id="sim-pick"><span>${esc(sim.pick.label)}</span>${simPicks(sim).map(r => `<button type="button" data-pick="${r}">${esc(sim.versions ? sim.versions[r].label : roleLabel(r, state.size))}</button>`).join('')}</div>` : ''}
      <div class="sim-clock"><b id="sim-clock"></b><span id="sim-event"></span></div>
      <div class="sim-step" id="sim-step"></div>
      <div class="sim-who">${roles.map((r, i) => `<div${i ? '' : ' class="you"'}>${badge(r)}<span id="sim-do-${r}"></span></div>`).join('')}</div>
      <div class="sim-steps" id="sim-steps"></div>
    </div></div></details></section>`;
}

/* Fill the card in once it is on the page. The tick, the pick and whether it
   was playing stay when only the role changes */
function simMount(room) {
  const all = simFor(room), playing = !!simNow.timer;
  clearInterval(simNow.timer); simNow.timer = null;
  if (!all) return;
  // Nobody picked yet: a teammate, so you see your own normal route first
  const picks = simPicks(all);   // another size can have other players: a pick it doesn't know is dropped
  const pick = !all.pick ? null : picks.includes(simNow.pick) ? simNow.pick : all.versions ? picks[0] : picks.filter(r => r !== state.role).pop();
  const sim = simVersion(all, pick);
  const $ = id => document.getElementById(id), S = SIM_TILE, [x0, y0, x1, y1] = sim.area, me = state.role;
  const px = x => (x - x0) * S, py = y => (y1 - y) * S;   // left and top of a tile
  const roles = Object.keys(sim.roles), color = r => `var(--${raid.roles[r].color})`;
  const frames = simFrames(all, pick), steps = simSteps(sim, me, pick === me);
  const K = Math.max(1, (x1 - x0 + 1) / SIM_WIDE);
  // On their way in from outside the map: shown at its edge
  const seenAt = ([x, y]) => [Math.min(Math.max(x, Math.ceil(x0)), Math.floor(x1)), Math.min(Math.max(y, Math.ceil(y0)), Math.floor(y1))];
  const spread = f => {   // everyone's place inside their tile on this tick
    const at = Object.fromEntries(roles.map(r => [r, seenAt(f.players[r].at).join()])), off = {};
    for (const r of roles) {
      const mates = roles.filter(o => o !== me && at[o] === at[r]), with_ = at[me] === at[r];
      off[r] = (r === me ? [0, mates.length ? 5 : 0] : (with_ ? SIM_WITH_YOU : SIM_ALONE)[mates.length][mates.indexOf(r)]).map(v => v * K);
    }
    return off;
  };
  const letter = r => roleLabel(r, state.size).replace(/^.*(?=\d$)/, '')[0];   // MDPS 2: 2
  const mid = (id, at) => { const n = (sim.npcs[id].size || 1) * S / 2; return [px(at[0]) + n, py(at[1]) + S - n]; };   // middle of an npc

  let map = '';
  for (const [a, b, c, d] of sim.floor) for (let x = a; x <= c; x++) for (let y = b; y <= d; y++)
    map += simEl('rect', { x: px(x) + .5, y: py(y) + .5, width: S - 1, height: S - 1, class: 'sim-floor' });
  for (const [n, at] of Object.entries(sim.spots || {})) { const [x, y] = simXY(at); map += simEl('text', { x: px(x) + S / 2, y: py(y) + S / 2 + 6.5, class: 'sim-spot' }, n); }
  map += '<g id="sim-areas"></g><g id="sim-tile"></g><g id="sim-ring" class="sim-move">' + simEl('rect', { x: -S + 2, y: -S + 2, width: 3 * S - 4, height: 3 * S - 4, rx: 7 }) + '</g>';
  const seen = Object.entries(sim.npcs).filter(([, npc]) => !npc.only || npc.only === me);
  for (const [id, npc] of seen) {
    const n = (npc.size || 1) * S, label = String(npc.label ?? npc.name);
    const fit = npc.size > 1 ? { style: `font-size:${Math.min(26, Math.floor((n - 14) / label.length / .56))}px` } : {};
    map += `<g id="sim-n-${id}" class="sim-move sim-npc${npc.size > 1 ? ' big' : ''}${npc.look ? ' ' + npc.look : ''}">` + simEl('rect', { x: 2, y: S - n + 2, width: n - 4, height: n - 4, rx: 5 })
      + simEl('text', { x: n / 2, y: S - n / 2 + (npc.size > 1 ? 8 : 6.5), ...fit }, npc.numbered ? '' : esc(label)) + '</g>';
  }
  map += '<g id="sim-beams"></g><g id="sim-names"></g><g id="sim-hits"></g>';
  for (const r of [...roles.filter(r => r !== me), me]) map += `<g id="sim-p-${r}" class="sim-move sim-player${r === me ? ' you' : ''}">`
    + simEl('g', { class: 'sim-move' },
      simEl('circle', { r: r === me ? 11.5 : 8, fill: color(r) }) + simEl('text', { y: r === me ? 5.5 : 4 }, esc(letter(r)))) + '</g>';
  const svg = $('sim-map');
  svg.setAttribute('viewBox', `0 0 ${(x1 - x0 + 1) * S} ${(y1 - y0 + 1) * S}`);
  svg.innerHTML = map;
  $('sim-seek').max = sim.end;   // a version can be shorter

  document.querySelectorAll('#sim-pick button').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.pick === pick);
    b.onclick = () => { simNow.pick = b.dataset.pick; simMount(room); document.querySelector(`#sim-pick [data-pick="${b.dataset.pick}"]`).focus(); };
  });
  document.querySelectorAll('#sim-part button').forEach(b => b.onclick = () => {   // another part: its own map, clock and steps
    stop0(); Object.assign(simNow, { part: b.dataset.part, tick: 0, pick: null });
    $('sim').parentElement.outerHTML = simHTML(room);
    simMount(room); document.querySelector(`#sim-part [data-part="${b.dataset.part}"]`).focus();
  });
  const stepName = s => s[4] || s[2].split('|')[0];
  $('sim-steps').innerHTML = steps.filter(s => s[1]).map(s => `<button type="button" data-tick="${s[0]}" title="${esc(s[1])}">${esc(stepName(s))}</button>`).join('');

  const move = (el, at, jump) => { el.classList.toggle('jump', !!jump); if (at) el.style.transform = `translate(${px(at[0])}px,${py(at[1])}px)`; };
  let shownStep = null;
  function show(tick, jump) {
    const t = simNow.tick = Math.max(0, Math.min(sim.end, tick)), f = frames[t], you = f.players[me];
    svg.style.setProperty('--sim-t', jump || !simNow.timer ? '0s' : SIM_TICK * (simNow.half ? 2 : 1) + 'ms');
    for (const [id] of seen) {
      const n = f.npcs[id], el = $('sim-n-' + id);
      move(el, n.at, n.jump);
      el.classList.toggle('gone', !n.at);
      el.classList.toggle('target', !!(you.hit && [you.hit.target, you.hit.through].includes(id)));
      if (sim.npcs[id].numbered) el.lastElementChild.textContent = n.spot;
    }
    const off = spread(f);
    for (const r of roles) {
      const el = $('sim-p-' + r), { at, jump } = f.players[r];
      move(el, seenAt(at), jump);
      el.firstElementChild.classList.toggle('jump', jump);
      el.firstElementChild.style.transform = `translate(${S / 2 + off[r][0]}px,${S / 2 + off[r][1]}px) scale(${K})`;
    }
    $('sim-areas').innerHTML = (sim.areas || []).filter(a => t >= a[0] && t <= a[1] && (!a[4] || list(a[4]).includes(me))).map(([, , look, rects, , name]) => simEl('g', { class: 'sim-area ' + look },
      rects.split(' ').map(simXY).map(([a, b, c, d]) => simEl('rect', { x: px(a) + 1, y: py(d) + 1, width: (c - a + 1) * S - 2, height: (d - b + 1) * S - 2, rx: 3 }) + (name ? simEl('text', { x: px(a) + (c - a + 1) * S / 2, y: py(b) + S / 2 + 6 * K }, esc(name)) : '')).join(''))).join('');

    // Your tile, and dashed the one this step sends you to
    const i = steps.filter(s => s[0] <= t).length, step = steps[i - 1], until = steps[i] ? steps[i][0] : sim.end;
    const next = simPlan(sim, me, pick).go.find(g => g[0] > t && g[0] < until && simPlace(sim, g[1], me === pick).name);
    const tiles = [[you.tile, ''], ...(next ? [[simPlace(sim, next[1], me === pick), ' next']] : [])].filter(([tile]) => tile.name);
    const nameHTML = ({ name, at: [x, y] }) => {
      const w = name.length * 9.5 + 14, low = y - 1 >= y0 + 1;
      const cy = low ? py(y) + S + 13 * K : py(y) - 9 * K;
      return simEl('g', { transform: `translate(${px(x) + S / 2} ${cy}) scale(${K})` },
        simEl('rect', { x: -w / 2, y: -11, width: w, height: 22, rx: 3, class: 'sim-chip' }) + simEl('text', { y: 6, class: 'sim-name' }, esc(name)));
    };
    $('sim-tile').innerHTML = tiles.map(([{ at: [x, y] }, cls]) => simEl('rect', { x: px(x) + 1.5, y: py(y) + 1.5, width: S - 3, height: S - 3, rx: 3, class: 'sim-here' + cls })).join('');
    $('sim-names').innerHTML = tiles.map(([tile]) => nameHTML(tile)).join('');   // above the bosses, so they stay readable

    // The ring around the role picked
    const ring = $('sim-ring'), p = sim.pick, on = p && p.at && t >= p.from && t <= p.to, now = on && p.at.includes(t);
    ring.style.display = on ? '' : 'none';
    if (on) { move(ring, f.players[pick].at); ring.classList.toggle('now', now); }

    $('sim-beams').innerHTML = (sim.beams || []).filter(b => t >= b[0] && t <= b[1]).map(([, , from, to]) => {
      const [a, b] = [mid(from, f.npcs[from].at), mid(to, f.npcs[to].at)];
      return simEl('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], 'stroke-width': 9 * K });
    }).join('');

    // Hits: a line from the player to what they hit, yours on top
    let hits = '';
    for (const r of [...roles.filter(r => r !== me), me]) {
      const h = f.players[r].hit, to = h && (h.through || h.target), n = to && f.npcs[to];
      if (!n || !n.at) continue;
      const a = seenAt(f.players[r].at), b = mid(to, n.at);
      hits += simEl('line', { x1: px(a[0]) + S / 2 + off[r][0], y1: py(a[1]) + S / 2 + off[r][1], x2: b[0], y2: b[1],
        stroke: SIM_COLOR[ITEMS[h.item.toLowerCase()]], class: r === me ? 'you' : '' });
    }
    $('sim-hits').innerHTML = hits;

    for (const r of roles) {
      const last = frames.slice(0, t + 1).filter(x => x.players[r].hit).pop();
      const h = last && last.players[r].hit;
      $('sim-do-' + r).innerHTML = h ? `${inline(`[${h.item}]`, room.id, true)} ${esc(simName(sim, last, h.target))}` : frames.some(x => x.players[r].hit) ? 'Walks in' : 'Walks';
      $('sim-do-' + r).classList.toggle('now', !!f.players[r].hit);
    }
    $('sim-clock').textContent = `Tick ${t} · ${(t * .6).toFixed(1)} s`;
    $('sim-event').innerHTML = [...(sim.events || []).filter(e => t >= e[0] && t <= e[1]).map(e => inline(e[2], room.id)),
      ...(now ? [`${p.word} ${p.at.indexOf(t) + 1} of ${p.at.length}`] : [])].join(' · ');

    if (step !== shownStep) {
      shownStep = step;
      const b = step[1] && simStep(room, me, step[1], step[2]);
      $('sim-step').innerHTML = b ? `<span class="step-label">${esc(stepName(step))}</span><span class="step-action">${inline(b.do, room.id, true)}</span>` : '';
      document.querySelectorAll('#sim-steps button').forEach(x => {
        const on = +x.dataset.tick === step[0];
        x.classList.toggle('on', on);
        on ? x.setAttribute('aria-current', 'step') : x.removeAttribute('aria-current');
      });
    }
    $('sim-seek').value = t;
    if (simNow.timer && t >= sim.end) stop();
  }
  function stop() { clearInterval(simNow.timer); simNow.timer = null; label(); }
  function label() { $('sim-play').textContent = simNow.timer ? 'Pause' : simNow.tick >= sim.end ? 'Play again' : 'Play'; $('sim-half').setAttribute('aria-pressed', simNow.half); }
  function play() {
    if (simNow.tick >= sim.end) show(0, true);
    simNow.timer = setInterval(() => {
      if (!svg.isConnected) return stop0();
      show(simNow.tick + 1);
    }, SIM_TICK * (simNow.half ? 2 : 1));
    show(simNow.tick + 1); label();
  }
  function stop0() { clearInterval(simNow.timer); simNow.timer = null; }   // the page moved on
  const go = t => { if (simNow.timer) stop(); show(t, true); label(); };

  $('sim-play').onclick = () => simNow.timer ? stop() : play();
  $('sim-back').onclick = () => go(simNow.tick - 1);
  $('sim-next').onclick = () => go(simNow.tick + 1);
  $('sim-seek').oninput = e => go(+e.target.value);
  $('sim-steps').onclick = e => { const b = e.target.closest('button'); if (b) go(+b.dataset.tick); };
  $('sim-half').onclick = () => { simNow.half = !simNow.half; if (simNow.timer) { stop0(); play(); } label(); };
  $('sim').ontoggle = e => {
    const box = e.currentTarget;
    if (!box.isConnected) return;   // comes a moment later: the page may have moved on
    if (!box.open && simNow.timer) stop();
    try { localStorage.setItem('guide-sim-open', box.open ? '1' : '0'); } catch (e) {}
  };
  show(simNow.tick, true);
  if (playing) play(); else label();
}
