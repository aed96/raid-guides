/* ═══ The Fractured Archive ═══════════════════════════════════════════════

   HOW CONTENT IS WRITTEN
   Each room is a list of sections; each section a list of blocks. Any
   section or block can be narrowed with:
     sizes: '3s' or ['3s','4s']     roles: 'frz' or ['frz','dps']
     mode:  'casual' | 'efficient'
     notSizes: '3s'                 everyone except that size
     route: 'dagonhai'              one route only (routes: below). On a room too: it then shows on that
                                    route alone. roles: ['dps', 'frz@dagonhai'] = DPS always, Frz on that route
   Leave one out and it applies to all. A section whose blocks are all
   filtered out disappears, heading included.

   A room can have boss art: art: 'images/tfa/moia.webp', focus: '50% 8%'
   (the point that stays in frame when the image is cropped), and a square
   thumb: for the room list, which otherwise shows icon:.

   tiles: [{ label: 'Web run', url: 'https://...' }] on a room links ground
   markers (RuneLite import text) under the title. Add mode: 'efficient' to one that only fits that mode.

   videos: [{ roles: 'horn', mode: 'efficient', label: 'Horn POV', url: 'https://www.youtube.com/watch?v=...' }]
   links an example video of the whole room under the title.

   labels: { frz: 'Mage' } on a room renames a role there, on a size everywhere
   in that size. defaultSize: the size a first visit opens on. sheet: false keeps a
   room off the one-page sheets. draft: true hides a room from the site; the
   localhost preview still shows it.

   sheets: [{ label, url }] links one-page pictures the same way. Redraw them
   after changing a step they show (top of tools/check.mjs).

   Blocks:
     'plain text'                          tip
     { warn: '...' }                       orange "do NOT" tip
     { highlight: '...' }                  yellow key tip
     { step: 'Label', do: '...', notes: ['...'], tips: ['...', { highlight: '...' }] }
     { spec: 'main line', more: { Label: '...' } }   (inside box: true sections)
     { placeholder: 'Coming Soon', text: '5s Bloat · Mage write-up' }
     { maul: '13', label: 'Elder Maul' }        maul-phase badge
     { chart: { ticks: 61, key: { S: '[Scythe]', x: 'Behind the pillar' }, rows: { mage: '1S 6S 19x' } } }
                                           tick chart, one row per role: tick + letter. The letter is
                                           coloured like its item; x (grey stripes) has no letter.
                                           hits: { at: [19, 33], label: '...' } marks the boss's attacks in the top row
     { gear: '4s', label: '4s', slots: { 'Gear Setup': 'images/mage-4s-gear.png', Inventory: null } }
                                           (null = empty slot; a row shows only for its own size)
                                           setup: 'https://pastebin.com/...' links its Inventory Setups export
   strip: false on a block keeps its items out of "Used in this room" (for
   rankings and comparisons; warnings are left out already).
   Section-level box: true renders the section as a spec box titled by its title.
   A room with no content for the current view shows "Coming Soon" on its own.

   Inline shorthand (any text):
     [Obligator]     item tag, colour from data/items.js
     [y:ZCB]         force a colour: g range · m melee · mg magic · y spec
     {frz}           role badge, labelled for the current team size
     **bold**        `code` shown exactly as written, one click selects it
   Write < > & as-is; they are escaped for you.

   Credits: sources: names who each part comes from. The hub lists them
   all; a room shows every source of its raid unless the room or section
   narrows it with credit: 'trio' or credit: ['trio', 'efficient'].
   name: null = not known yet ("source to be added" on the hub).

   Written from: Resurgent TFA sheets - Procedure Standards, Trio Spec
   Procedure, 3s Efficient Procedure. For 3s the two trio sheets win: a
   Standards line that contradicts or repeats them has notSizes: ['2s', '3s'].
   2s is Efficient only. */

registerRaid({
  id: 'tfa',
  name: 'The Fractured Archive',
  short: 'TFA',

  // Placeholders: put the clan or author in name, and a link in url if there is one
  sources: {
    standards: { name: null, for: 'Procedure Standards',    url: null },
    trio:      { name: null, for: '3s Spec Procedure',    url: null },
    efficient: { name: null, for: '3s Efficient Procedure', url: null },
    dagonhai:  { name: null, for: "Dagon'hai, Efficient", url: null },
    duo:       { name: null, for: '2s Efficient Procedure', url: null },
  },

  roles: {
    horn: { label: 'Horn', color: 'warn',  book: 'lunar' },
    frz:  { label: 'Frz',  color: 'range', book: { xarth: 'arceuus', dagonhai: 'lunar' } },
    dps:  { label: 'DPS',  color: 'melee', book: 'lunar' },
  },
  sizes: {
    '2s': { roles: ['frz', 'dps'], labels: { frz: 'Mage' } },
    '3s': { roles: ['horn', 'frz', 'dps'] },
  },
  defaultSize: '3s',
  modes: [
    { id: 'casual',    label: 'Casual' },
    { id: 'efficient', label: 'Efficient' },
  ],
  defaultMode: 'efficient',
  // The 4th room is a choice. The first one is what a first visit opens on
  routes: [
    { id: 'xarth',    label: 'Xarth' },
    { id: 'dagonhai', label: "Dagon'hai" },
  ],

  rooms: [
    /* ── Gear & Inv ─────────────────────────────────────────────────── */
    {
      id: 'gear', title: ['Gear', '& Inventory'], nav: 'Gear & Inv', icon: '🎒', thumb: 'images/gear-thumb.png', group: 'Setup', kind: 'setup',
      sheets: [
        { sizes: '3s', label: 'Procedure standards', url: 'images/tfa/sheets/3s-standards.png' },
        { sizes: '3s', label: 'Efficient specs', url: 'images/tfa/sheets/3s-specs.png' },
      ],
      sections: [
        { roles: 'horn', blocks: [
          { gear: '3s', label: '3s', slots: { 'Gear Setup': 'images/tfa/gear/horn-3s-gear.png', Inventory: 'images/tfa/gear/horn-3s-inv.png', 'Rune Pouch': 'images/tob/gear/pouch-lunar.png' } },
        ]},
        { roles: 'frz', sizes: '2s', blocks: [
          { gear: '2s', label: '2s', route: 'xarth', slots: { 'Gear Setup': 'images/tfa/gear/frz-2s-gear.png', Inventory: 'images/tfa/gear/frz-2s-inv.png', 'Rune Pouch': 'images/tfa/gear/pouch-arceuus.png' } },
          { gear: '2s', label: '2s', route: 'dagonhai', slots: { 'Gear Setup': 'images/tfa/gear/frz-2s-dagonhai-gear.png', Inventory: 'images/tfa/gear/frz-2s-dagonhai-inv.png', 'Rune Pouch': 'images/tfa/gear/pouch-lunar-mage.png' } },
        ]},
        { roles: 'dps', sizes: '2s', blocks: [
          { gear: '2s', label: '2s', route: 'xarth', slots: { 'Gear Setup': 'images/tfa/gear/dps-2s-gear.png', Inventory: 'images/tfa/gear/dps-2s-inv.png', 'Rune Pouch': 'images/tob/gear/pouch-lunar.png' } },
          { gear: '2s', label: '2s', route: 'dagonhai', slots: { 'Gear Setup': 'images/tfa/gear/dps-2s-dagonhai-gear.png', Inventory: 'images/tfa/gear/dps-2s-dagonhai-inv.png', 'Rune Pouch': 'images/tob/gear/pouch-lunar.png' } },
        ]},
        { roles: 'frz', blocks: [
          { gear: '3s', label: '3s', route: 'xarth', slots: { 'Gear Setup': 'images/tfa/gear/frz-3s-gear.png', Inventory: 'images/tfa/gear/frz-3s-inv.png', 'Rune Pouch': 'images/tfa/gear/pouch-arceuus.png' } },
          { gear: '3s', label: '3s', route: 'dagonhai', slots: { 'Gear Setup': 'images/tfa/gear/frz-3s-dagonhai-gear.png', Inventory: 'images/tfa/gear/frz-3s-dagonhai-inv.png', 'Rune Pouch': 'images/tfa/gear/pouch-lunar-mage.png' } },
        ]},
        { roles: 'dps', blocks: [
          { gear: '3s', label: '3s', route: 'xarth', slots: { 'Gear Setup': 'images/tfa/gear/dps-3s-gear.png', Inventory: 'images/tfa/gear/dps-3s-inv.png', 'Rune Pouch': 'images/tob/gear/pouch-lunar.png' } },
          { gear: '3s', label: '3s', route: 'dagonhai', slots: { 'Gear Setup': 'images/tfa/gear/dps-3s-dagonhai-gear.png', Inventory: 'images/tfa/gear/dps-3s-dagonhai-inv.png', 'Rune Pouch': 'images/tob/gear/pouch-lunar.png' } },
        ]},
        { title: 'Notes', sizes: ['2s', '3s'], blocks: [
          { sizes: '3s', tip: 'Orb order: {horn} → {frz} → {dps}.' },
          { sizes: '2s', tip: 'Orb order: {frz} → {dps}.' },
          { sizes: '2s', tip: 'Both bring a [Horn], [Ralos] and [Elder Maul].' },
          { sizes: '2s', roles: 'frz', route: 'xarth', tip: 'Arceuus, with the [Shadow] and Purging staff.' },
          { sizes: '2s', roles: 'frz', route: 'dagonhai', tip: 'Lunar, with the [Tome]. Spellbook Swap for every [Thrall] and [Death Charge], and use your own Venge.' },
          { sizes: '2s', roles: 'dps', route: 'dagonhai', tip: "Bring the [Dinh's], Torva helm and top." },
          { sizes: '3s', roles: 'frz', route: 'dagonhai', tip: 'Lunar, with the [Shadow] and [BP]. Spellbook Swap for every [Thrall] and [Death Charge].' },
          { sizes: '3s', roles: 'dps', route: 'dagonhai', tip: "Bring the [Dinh's], Torva helm and top." },
          'Prepot with a chugging barrel, then bank it before entering.',
          { mode: 'casual', strip: false, tip: 'Without an [Obligator], use a [Scythe] instead.' },
          'Install **Better Party Def** (Plugin Hub).',
          { mode: 'efficient', tip: '**Custom Menu Swaps** (Moia): left-click attacks her first. Add under custom swaps: `attack,moia*,quick-use,archive transporter`' },
          { mode: 'efficient', route: 'xarth', tip: '**Custom Menu Swaps** (Xarth): left-click attacks corpses before him. Add under custom swaps: `attack,corpse*,attack,xarth*`' },
          '**Optional:** Radius Markers, to see the 5-tile range for purple voids in Ocellus P3.',
        ]},
      ],
    },


    /* ── Archive Guardian ───────────────────────────────────────────── */
    {
      id: 'guardian', art: 'images/tfa/guardian.webp', focus: '50% 18%', thumb: 'images/tfa/guardian-thumb.webp',
      title: ['Archive', 'Guardian'], subtitle: 'Room 1', icon: '💀', group: 'Rooms',
      tiles: [{ mode: 'efficient', label: 'Web run', url: 'https://pastebin.com/paBKsqqw' }],
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: ['horn', 'frz'], spec: '[Ralos] → Surge → [Death Charge] off your inert → 2× [Kisten] on the down' },
          { roles: 'dps', spec: 'Hold → [ZCB Spec] as he goes down → Surge → 1× [Kisten]', more: {
              'Ralos under 3 splats': 'backup [Ralos] → Surge → [ZCB Spec] as he goes down, no [Kisten]' } },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { roles: 'frz', spec: '[Ralos] → Surge → [Death Charge] off your inert → 2× [Kisten] on the down' },
          { roles: 'dps', spec: 'Hold → [ZCB Spec] as he goes down → Surge → 1× [Kisten]', more: {
              'Ralos under 2 splats': 'backup [Ralos] → Surge → [Death Charge] off your inert → [ZCB Spec] as he goes down → [Horn] before the last hit, no [Kisten]' } },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'dps', route: 'xarth', step: 'Pre', do: 'Venge {frz} + yourself → Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz', route: 'xarth', step: 'Pre', do: '[Death Charge] · [Thrall] ready' },
          { route: 'dagonhai', step: 'Pre', do: 'Venge yourself → Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          'Drop an angler near Bork door',
          { roles: 'dps', step: 'Start', do: '[Thrall] → [Asc. crossbows] SW inert until dead', notes: ['First shot on the same tick as the [Ralos] from {frz}.'] },
          { roles: 'frz', step: 'Start', do: 'Wake him from the NW corner: [Ralos] → [Thrall] + Surge → [BP] NW inert until dead' },
          { roles: 'frz', tip: 'His first hit is for you: take it on Venge with prayer off, then pray range.' },
          { step: 'Shield', do: '[Tbow] the boss until he goes down' },
        ]},
        { title: '1-Down', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'frz', step: 'Down', do: '5× [Obligator] → 2× [Kisten] → 1× [Obligator]', notes: [
            'Run clockwise from the west start tile: 2 hits west, then 1 each north, east and south.',
            '2nd lap: [Kisten] west and north, then the last hit.' ] },
          { roles: 'dps', step: 'Down', do: 'Stay in ranged gear: [ZCB Spec] as he goes down → Surge → 4× [Obligator] → 1× [Kisten] → 1× 3-tick [Obligator] → 1× [Obligator]', notes: [
            'Run clockwise from the west start tile: [ZCB Spec] and 1 hit west, then 1 each north, east and south.',
            '2nd lap: [Kisten] west, the 3-tick hit north, then the last hit.' ] },
          { roles: 'dps', tip: 'If you used your backup Ralos, Surge right after it and hit with the [Obligator] in place of the [Kisten]. [Horn] before the last hit and land it together with {frz}.' },
          { roles: 'frz', tip: 'If {dps} used the backup Ralos, land your last hit together for the [Horn].' },
          { roles: 'dps', route: 'xarth', step: '<34%', do: 'Venge {frz} for the laser → [Asc. crossbows] NE inert until dead → boss' },
          { roles: 'dps', route: 'dagonhai', step: '<34%', do: '[Asc. crossbows] NE inert until dead → boss' },
          { roles: 'frz', step: '<34%', do: '[BP] the boss from the SE inert · Venge up for the laser' },
          { roles: 'frz', step: 'Laser', do: 'Take it alone at the SE inert: prayer off, Venge on, tick-eat as he fires', notes: [
            'It comes 20 ticks after he gets up.',
            'Guthix rest at 103 HP or less, Armadyl brew at 109 or less.' ] },
          { roles: 'dps', tip: '{frz} takes the first laser alone at the SE inert. Stack for any additional lasers.' },
          { roles: 'dps', step: '34%+', do: 'No 1-down: [Asc. crossbows] the shield again', notes: ['Stand together for both lasers: NE inert first, then SE.'] },
          { roles: 'frz', step: '34%+', do: 'No 1-down: [BP] the shield again', notes: ['Stand together for both lasers: NE inert first, then SE.'] },
          { step: 'End', do: 'Move towards Bork door · [Tbow] the last hit under 60 HP', notes: ['Pick up your angler as he dies, then spam the door.'] },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', route: 'xarth', step: 'Pre', do: 'Venge yourself + {frz} → Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz', route: 'xarth', step: 'Pre', do: '[Death Charge] · [Thrall] ready' },
          { roles: ['horn', 'frz'], route: 'dagonhai', step: 'Pre', do: 'Venge yourself → Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'dps',  step: 'Pre', do: 'Venge yourself · Spellbook Swap for your [Thrall]' },
          'Drop an angler near Bork door',
          { roles: 'horn', step: 'Start', do: 'Wake him from the NW corner: [Ralos] → [Thrall] + Surge → [Asc. crossbows] NW inert until dead' },
          { roles: 'frz', route: 'xarth', step: 'Start', do: '[Ralos] → [Thrall] + Surge → [Asc. crossbows] SW inert until dead' },
          { roles: 'frz', route: 'dagonhai', step: 'Start', do: '[Ralos] → [Thrall] + Surge → [BP] SW inert until dead' },
          { roles: 'dps',  step: 'Start', do: '[Thrall] → chip both west inerts with [Asc. crossbows] → boss', notes: [
            'Leave both above half, and the last hit to {horn} and {frz}.' ] },
          'First boss hit: take it on Venge with prayer off, then pray range.',
          { roles: ['horn', 'dps', 'frz@xarth'], step: 'Shield', do: '[Asc. crossbows] the boss until he goes down' },
          { roles: 'frz', route: 'dagonhai', step: 'Shield', do: '[BP] the boss until he goes down' },
          { warn: 'Until he is down, keep your distance from him and the west start tile.' },
        ]},
        { title: '1-Down', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'frz'], step: 'Down', do: '5× [Obligator] → 2× [Kisten] → 1× [Obligator]', notes: [
            'Run clockwise from the west start tile: 2 hits west, then 1 each north, east and south.',
            '2nd lap: [Kisten] west and north, then the last hit.' ] },
          { roles: 'dps', step: 'Down', do: 'Stay in ranged gear: [ZCB Spec] as he goes down → Surge → 4× [Obligator] → 1× [Kisten] → 1× 3-tick [Obligator] → 1× [Obligator]', notes: [
            'Run clockwise from the west start tile: [ZCB Spec] and 1 hit west, then 1 each north, east and south.',
            '2nd lap: [Kisten] west, the 3-tick hit north, then the last hit.' ] },
          { roles: 'dps', tip: 'If you used your backup Ralos, Surge right after it and hit with the [Obligator] in place of the [Kisten].' },
          { roles: ['horn', 'frz@xarth'], step: '<34%', do: '[Asc. crossbows] NE inert until dead → boss' },
          { roles: 'frz', route: 'dagonhai', step: '<34%', do: '[BP] NE inert until dead → boss' },
          { roles: 'dps', step: '<34%', do: 'Range the boss from the SE inert · Venge up for the laser' },
          { roles: 'dps', step: 'Laser', do: 'Take it alone at the SE inert: prayer off, Venge on, tick-eat as he fires', notes: [
            'Guthix rest at 103 HP or less, Armadyl brew at 109 or less.' ] },
          { roles: ['horn', 'frz'], tip: '{dps} takes the first laser alone at the SE inert. Stack for any additional lasers.' },
          { roles: ['horn', 'dps', 'frz@xarth'], step: '34%+', do: 'No 1-down: [Asc. crossbows] the shield again', notes: ['Everyone stacks for both lasers, {dps} too.', 'On down, you will have time for at least 3 [Obligator] hits before he gets back up.'] },
          { roles: 'frz', route: 'dagonhai', step: '34%+', do: 'No 1-down: [BP] the shield again', notes: ['Everyone stacks for both lasers, {dps} too.', 'On down, you will have time for at least 3 [Obligator] hits before he gets back up.'] },
          { step: 'End', do: 'Move towards Bork door · [Tbow] the last hit under 100 HP', notes: ['Pick up your angler as he dies, then spam the door.'] },
        ]},
        { title: 'Team Specs', notSizes: ['2s', '3s'], blocks: [
          { notSizes: ['2s', '3s'], tip: 'Surge potion immediately after the start' },
          '4× [Ralos] hitsplats',
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '2× [Ralos] at the start: {horn} {frz}' },
          { spec: 'Backup [Ralos] from {dps} under 3 splats' },
          { spec: 'Surge right after your [Ralos]' },
          { spec: 'On the down: 2× [Kisten] from {horn} {frz}' },
          { spec: 'On the down: [ZCB Spec] → Surge → 1× [Kisten] from {dps}, no [Kisten] after the backup' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'Break his shield with range and he goes down. Melee him for 20 seconds, then he gets up with a new shield.',
          'A dead inert takes 40% off his shield.',
          { step: 'Laser', do: 'Under 34% HP he fires it at the player named in chat → pray mage → everyone stacks on them', notes: ['Alone, it kills.'] },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Inerts', do: '[Asc. crossbows]: the party leader kills NW, the others kill SW, then help finish NW', notes: ['Aim to kill both at the same time.'] },
          { step: 'Boss', do: '[Asc. crossbows] while he is up in the air · [Tbow] when you have to reposition, to lose fewer ticks' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: 'Solo Venge the fire beam onto the SE pillar with a tick-eat.' },
          { notSizes: ['2s', '3s'], step: '1-Down', do: '5× [Obligator] → 2× [Kisten]', notes: ['Ralos + Surge + Death Charge (100% spec).'] },
          { notSizes: ['2s', '3s'], step: '1-Down', do: '1× [ZCB Spec] → 4× [Obligator] (5t thrust) → 1× (3t smash) → 1× (5t thrust)', notes: ['Ralos + Surge (75–90% spec).'] },
        ]},
      ],
    },

    /* ── Bork & the Smorks ──────────────────────────────────────────── */
    {
      id: 'bork', art: 'images/tfa/bork.webp', focus: '50% 8%', thumb: 'images/tfa/bork-thumb.webp',
      title: ['Bork', '& the Smorks'], nav: 'Bork & Smorks', subtitle: 'Room 2', icon: '💣', group: 'Rooms',
      tiles: [{ mode: 'efficient', label: 'Fire and bomb tiles', url: 'https://pastebin.com/XkaRb2cb' }],
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Horn] both teammates → [Elder Maul] Bork', more: { 'Horn settings': 'players 2, radius 3' } },
          { roles: 'frz', spec: 'Get horned → [Elder Maul] Smorks → ranged gear → [Ralos] Smorks' },
          { roles: 'dps', spec: 'Get horned → [Elder Maul] Smorks → 1× [Kisten] Bork in the 1st stun' },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { spec: '[Horn] right before a hit you land together', more: { 'Order': '{frz} 4× → {dps} 4×', '25% again': '{dps}, to finish the Smorks' } },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'dps', step: 'Pre', do: 'Spellbook Swap while running to your angler after Archive Guardian dies · [Thrall] once inside' },
          { roles: 'frz', step: 'Pre', do: 'Go in first' },
          { step: 'Start', do: 'Stand next to each other in front of the Smorks → [Obligator] them on the same tick, all the way' },
          { roles: 'frz', route: 'xarth', step: 'Horn', do: '1× [Obligator] → [Horn] before each of your next 4 hits', notes: ['[Thrall] in between, early on.'] },
          { roles: 'frz', route: 'dagonhai', step: 'Horn', do: '1× [Obligator] → [Horn] before each of your next 4 hits', notes: ['Spellbook Swap for your [Thrall] in between, early on.'] },
          { roles: 'dps', step: 'Horn', do: '{frz} is out of spec: [Horn] before each of your next 3 hits · keep the 4th for Bork' },
          'Pray melee.',
        ]},
        { title: '1st Bomb', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'frz', step: 'Tank', do: 'Bork is on you: stay at the Smorks until the fire is thrown' },
          { roles: 'dps', step: 'Fire', do: 'Step to **fire 1** for the fire attack → back to the Smorks' },
          { step: 'Bomb', do: 'Along the south side of the Smorks to **bomb 1**, hitting them on the way → 1 tile on as the bomb is thrown' },
          { step: 'Smorks', do: 'Leave them once they are under 50 HP' },
          { step: 'Down', do: '[Obligator] Bork → flinch his stomps' },
          { roles: ['dps', 'frz@dagonhai'], step: 'Stomp', do: 'Tank one on Venge when flinching would cost you ticks' },
        ]},
        { title: '2nd Bomb', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'dps', step: 'Tank', do: 'Bork is on you: stay on him → **bomb 2** → 1 tile back as the bomb is thrown' },
          { roles: 'frz', step: 'Fire', do: '**fire 2** until the fire is thrown → **bomb 2** → 1 tile back as the bomb is thrown' },
          { step: 'Down', do: '[Obligator] Bork → flinch his stomps' },
          { roles: 'dps', step: 'Smorks', do: '[Horn] at 25% spec → finish them with the guaranteed hit, just before Bork dies' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Pre', do: 'Spellbook Swap while running to your angler after Archive Guardian dies · [Thrall] once inside' },
          { roles: 'horn', step: 'Start', do: 'Both teammates visible → start the room → 1× [Obligator] Smorks → [Horn] → [Elder Maul] Bork' },
          { roles: 'frz', route: 'xarth', step: 'Start', do: '[Thrall] · get horned → specs on the Smorks → melee gear → 1× [Obligator] Smorks' },
          { roles: 'frz', route: 'dagonhai', step: 'Start', do: 'Get horned → specs on the Smorks → melee gear → 1× [Obligator] Smorks' },
          { roles: 'dps', step: 'Start', do: 'Get horned → [Elder Maul] Smorks → 2× [Obligator] Smorks' },
          'Pray melee.',
        ]},
        { title: '1st Bomb', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Fire', do: '[Obligator] Smorks while dragging Bork toward **fire 1**' },
          { roles: ['frz', 'dps'], step: 'Fire', do: 'Flinch to **fire 1** and wait there for the fire attack' },
          { warn: 'Be away from the Smorks when they throw the fire.' },
          { roles: 'horn', step: 'Bomb', do: 'Fire is out: stop 1 tile before **bomb 1** → step back 2 tiles as the bomb is thrown', notes: [
            'If the bomb is sent a tile further by mistake, move Bork an additional tile and flinch from the other side.' ] },
          { roles: ['frz', 'dps'], step: 'Bomb', do: 'Fire is out: go to **bomb 1**, hitting the Smorks on the way' },
          { roles: ['horn', 'frz'], step: 'Down', do: '4× [Obligator] Bork → flinch his stomps → 1 more hit as they end', notes: [
            'Hit him on the 1st stunned tick. Hold your attack for 2–3 ticks if you have to.' ] },
          { roles: 'dps', step: 'Down', do: '1× [Kisten] → 3× [Obligator] Bork → flinch his stomps → 1 more hit as they end', notes: [
            'Hit him on the 1st stunned tick. Hold your attack for 2–3 ticks if you have to.' ] },
          { roles: ['horn', 'dps'], step: 'Stomp', do: 'Tank one on Venge when flinching would cost you ticks', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'If you are too low, moth first or Venge {frz} instead.' ] },
          { roles: 'frz', route: 'dagonhai', step: 'Stomp', do: 'Tank one on Venge when flinching would cost you ticks', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'If you are too low, moth first.' ] },
          { roles: 'frz', route: 'xarth', step: 'Stomp', do: 'If a teammate Venged you, tank one when flinching would cost you ticks', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'If you are too low, moth first.' ] },
        ]},
        { title: '2nd Bomb', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: 'Bork names his next target in chat after the stomps. That player tanks.' },
          { step: 'Tank', do: 'Stay on Bork and drag him through the fire → stop 1 tile before **bomb 2** → 2 tiles back as the bomb is thrown', notes: ['Under 90 HP: wear Blood fury.'] },
          { step: 'Others', do: '[Obligator] Smorks from **fire 2** → **bomb 2** once the fire is thrown → 1 tile back as the bomb is thrown', notes: [
            'Smorks under 50 HP: leave them and flinch Bork.' ] },
          { step: 'Down', do: '4× [Obligator] Bork → flinch his stomps' },
          { strip: false, step: 'Smorks', do: 'One player finishes the Smorks while Bork is stomping, just before he dies: agree who before the raid' },
          { roles: ['horn', 'dps'], route: 'xarth', step: 'Venge', do: 'If Bork is about to die, keep yours for Moia and Venge {frz}' },
          { step: 'End', do: 'Sip Divine ranging before he dies' },
        ]},
        { title: 'Team Specs', notSizes: ['2s', '3s'], blocks: [
          '**Bork** 1× [Elder Maul] — with the Soulflame horn spec',
          '**Smorks** 2× [Elder Maul] (1× in smaller scales) · 4× [Ralos] hitsplats',
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '[Horn] both teammates first' },
          { spec: '**Bork** 1× [Elder Maul]: {horn} · 1× [Kisten] in the 1st stun: {dps}' },
          { spec: '**Smorks** 2× [Elder Maul]: {frz} {dps} → 1× [Ralos]: {frz}' },
          { spec: 'No Surge here' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'The Smorks throw fire, then a big bomb. Get the bomb to hit Bork and he is stunned: that is when you damage him.',
          { step: 'Stomps', do: 'After the stun he stomps 4 times → stand behind the Smorks until it is over' },
          { warn: 'Never kill the Smorks first. Bork then stomps non-stop and there is nothing left to hide behind.' },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Spot', do: 'Stand so the Smorks\' fire attack damages Bork' },
          { step: 'Smorks', do: '[Asc. crossbows] them', notes: ['Aim to have them under 50% HP before the first bomb is thrown.'] },
          { step: 'Bork', do: 'While he is up: [g:ZCB] him, or [Asc. crossbows] the Smorks' },
          { warn: 'No [Scythe] on Bork while he is up.' },
          { warn: 'No [Tbow] on Bork or the Smorks.' },
          { step: 'Moths', do: 'After the 1st down, and after the Smorks\' fire attack, once you are grouped up' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: 'Flinch the Smorks with [Obligator] to speed up the bomb throw.' },
          { notSizes: ['2s', '3s'], tip: '{horn} horns the team (players 2, radius 3), then [Elder Maul] Bork once.' },
        ]},
      ],
    },

    /* ── Moia ───────────────────────────────────────────────────────── */
    {
      id: 'moia', art: 'images/tfa/moia.webp', focus: '50% 8%', thumb: 'images/tfa/moia-thumb.webp',
      title: ['', 'Moia'], subtitle: 'Room 3', icon: '🦴', group: 'Rooms',
      tiles: [{ mode: 'efficient', label: 'Rotation tiles', url: 'https://pastebin.com/jMKLWApq' }],
      videos: [{ roles: 'horn', mode: 'efficient', label: 'Horn POV', url: 'https://www.youtube.com/watch?v=FVkCYFkM5SA' }],
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] on entry → [Death Charge] off undead #5 → 2× [Kisten] at enrage', more: {
              'Under 2 splats': 'send the backup [Ralos] yourself',
              'Under 100 spec': '[ZCB Spec] at enrage instead' } },
          { roles: ['frz', 'dps'], spec: '[ZCB Spec] on entry → [Death Charge] off the undead you [Obligator] → [ZCB Spec] at enrage', more: {
              '100 spec': '2× [Kisten] at enrage instead' } },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { roles: 'frz', spec: '[Ralos] on entry → [ZCB Spec] at half her HP → [Horn] before a hit you land together at the end' },
          { roles: 'dps', spec: '[ZCB Spec] on entry → [ZCB Spec] at enrage', more: {
              '100 spec': '2× [Kisten] at enrage instead' } },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { roles: ['dps', 'frz@dagonhai'], step: 'Pre', do: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz', route: 'xarth', step: 'Pre', do: '[Thrall] · [Death Charge] right before the door' },
          { step: 'Start', do: 'Wait for each other, then fire your first shots on the same tick' },
          { roles: 'frz', step: 'A', do: '[Ralos] → 1× [BP] Moia → 1× [Tbow] Moia → **A**: 2× [Obligator] the undead on #1, with Moia behind it → back to [Tbow]' },
          { roles: 'dps', step: '#3', do: '[ZCB Spec] → 3× [Asc. crossbows] or [BP] undead #3 → [Tbow] Moia', notes: ['Kill it for [Death Charge].'] },
        ]},
        { title: 'Rotation', sizes: '2s', mode: 'efficient', blocks: [
          { highlight: '[Tbow] Moia the whole time. Move one tile each time the undead rotate, and only shoot the undead listed here.' },
          { step: 'B', do: 'Undead rotate → **B**' },
          { roles: 'frz', step: 'C', do: 'Undead rotate → **C** → 3× [BP] the undead walking from #4 to #5', notes: ['Kill it for [Death Charge].'] },
          { roles: 'dps', step: 'C', do: 'Undead rotate → **C**' },
          { step: '—', do: 'Undead rotate → NE corner' },
          { step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**' },
          { roles: 'frz', step: '50%', do: '[ZCB Spec] Moia' },
          { roles: 'dps', step: '#5', do: 'If the undead {frz} hit on #1 gets there: 1× [Asc. crossbows] to finish it' },
          { roles: 'frz', step: '#5', do: 'If the undead {frz} hit on #1 gets there: 1× [BP] to finish it' },
          { step: 'F', do: 'If she is still not enraged: undead rotate → **F**, or **cough 2** if still coughing' },
          { roles: 'frz', route: 'xarth', step: 'Charge', do: 'Before the enrage: [Death Charge] again' },
          { roles: ['dps', 'frz@dagonhai'], step: 'Charge', do: 'Before the enrage: Spellbook Swap → [Death Charge] again' },
          { roles: ['dps', 'frz@dagonhai'], step: 'Venge', do: 'Off cooldown · rotate as needed · take her mage attacks on it, prayer off' },
          { roles: 'frz', route: 'xarth', step: 'Venge', do: 'When Venged, take a mage attack on it, prayer off' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Pre', do: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz', route: 'xarth', step: 'Pre', do: '[Thrall] · [Death Charge] right before the door' },
          { step: 'Start', do: 'Wait for each other: all three fire their first shot on the same tick' },
          { roles: 'horn', step: 'A', do: '[Ralos] → 2× [Asc. crossbows] undead #2 → 1× [Asc. crossbows] Moia', notes: ['If the backup Ralos is needed, send it first and skip the shot on Moia.'] },
          { roles: ['dps', 'frz@xarth'], step: 'A', do: '[ZCB Spec] → 1× [Asc. crossbows] undead #9 → 1× [Tbow] Moia → 1× [Obligator] the same undead on #1 → back to [Tbow]' },
          { roles: 'frz', route: 'dagonhai', step: 'A', do: '[ZCB Spec] → 1× [BP] undead #9 → 1× [Tbow] Moia → 1× [Obligator] the same undead on #1 → back to [Tbow]' },
        ]},
        { title: 'Rotation', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: '[Tbow] Moia the whole time. Move one tile each time the undead rotate, and only shoot the undead listed here.' },
          { step: 'B', do: 'Undead rotate → **B**' },
          { step: 'C', do: 'Undead rotate → **C**' },
          { roles: 'horn', step: 'D', do: 'Undead #4 respawns → 1× [Tbow] → **D** → 5× [Asc. crossbows] undead #5', notes: ['Kill it for [Death Charge].'] },
          { roles: ['frz', 'dps'], step: 'D', do: 'Undead #4 respawns → 1× [Tbow] → **D** → 1× [Obligator] the undead walking from #5 to #6 → back to [Tbow]' },
          { roles: 'horn', step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**' },
          { roles: 'frz', route: 'xarth', step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**', notes: ['Either way: [Death Charge] again.'] },
          { roles: ['dps', 'frz@dagonhai'], step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**', notes: ['Either way: Spellbook Swap → [Death Charge] again.'] },
          { step: 'F', do: 'Undead rotate → **F**, or **cough 2** if still coughing', notes: ['Keep apart from a coughing teammate.'] },
          { step: '—', do: 'If she is still not enraged, kill any undead about to walk from #7 to #8' },
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Venge', do: 'Off cooldown · rotate as needed · take her mage attacks on it, prayer off' },
          { roles: 'frz', route: 'xarth', step: 'Venge', do: 'When Venged, take a mage attack on it, prayer off' },
          'Use all your moths in this room.',
          { roles: ['horn', 'dps', 'frz@xarth'], tip: 'If you are a tick behind, 2× [Asc. crossbows] on Moia puts you back on cycle.' },
          { roles: 'frz', route: 'dagonhai', tip: 'If you are a tick behind, 2× [BP] on Moia puts you back on cycle.' },
        ]},
        { title: 'Cough', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { step: 'You', do: 'Go to the **cough** tile', notes: [
            'It comes every 8 ticks, 4 at most. Uncured it ramps: 2 → 5 → 13 → 20.',
            'If the undead rotate before it ends, use **cough 2** instead of F.' ] },
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Cure', do: 'Every cough: Cure Me on yourself' },
          { sizes: '3s', roles: 'frz', route: 'xarth', step: 'Cure', do: 'Sip Sanfew on the 5', notes: ['{horn} and {dps} can also cast Cure Other on you.'] },
        ]},
        { title: 'Enrage', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'dps', step: '<34%', do: '2× [Asc. crossbows] undead #2', notes: ['Always the middle one first.'] },
          { roles: 'frz', step: '<34%', do: '2× [BP] undead #2', notes: ['Always the middle one first.'] },
          { roles: 'frz', step: 'Clear', do: 'Kill undead #8 → #7 together' },
          { roles: 'dps', step: 'Clear', do: 'Kill undead #6 → #7 together' },
          { roles: 'frz', route: 'xarth', step: 'Skip', do: '[Obligator] · [Horn] before a hit you land together' },
          { roles: 'frz', route: 'dagonhai', step: 'Skip', do: '[Obligator] · [Horn] before a hit you land together · every Venge you have' },
          { roles: 'dps', step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator] · every Venge you have' },
          { route: 'xarth', tip: 'Save your Surge potion for Xarth.' },
          { roles: 'dps', route: 'dagonhai', tip: "Save your Surge potion for the Dagon'hai." },
          { roles: 'frz', route: 'dagonhai', tip: 'Save your Surge potion for Ocellus P1.' },
        ]},
        { title: 'Enrage', sizes: '3s', mode: 'efficient', blocks: [
          { step: '37%', do: 'If you are a tick or two behind, stop hitting Moia and get ready for the undead' },
          { roles: ['horn', 'dps', 'frz@xarth'], step: '<34%', do: '2× [Asc. crossbows] undead #2', notes: ['Always the middle one first.'] },
          { roles: 'frz', route: 'dagonhai', step: '<34%', do: '2× [BP] undead #2', notes: ['Always the middle one first.'] },
          { roles: 'horn', step: 'Clear', do: 'Kill undead #8' },
          { roles: 'frz', step: 'Clear', do: 'Kill undead #7' },
          { roles: 'dps', step: 'Clear', do: 'Kill undead #6' },
          { roles: 'horn', step: 'Skip', do: '2× [Kisten], or [ZCB Spec] under 100 spec → [Obligator] · every Venge you have' },
          { roles: ['dps', 'frz@dagonhai'], step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator] · every Venge you have' },
          { roles: 'frz', route: 'xarth', step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator]' },
          { roles: ['horn', 'frz'], route: 'xarth', tip: 'Save your Surge potion for Xarth.' },
          { roles: 'horn', route: 'dagonhai', tip: "Save your Surge potion for the Dagon'hai." },
          { roles: ['dps', 'frz@dagonhai'], tip: 'Save your Surge potion for Ocellus P1.' },
          { step: 'End', do: 'Sip your divines before she dies' },
        ]},
        { title: 'Option: giga skip', sizes: '2s', mode: 'efficient', blocks: [
          'Agree on it before the raid. Everything not listed here stays the same.',
          { step: '#5', do: 'Leave the undead {frz} hit on #1 alive: flick melee against it' },
          { roles: 'frz', step: 'Charge', do: 'Skip it: the kill is for {dps}' },
          { roles: 'dps', step: '<34%', do: '2× [Asc. crossbows] undead #2: the last shot is yours, with [Death Charge] up' },
          { roles: 'frz', step: '<34%', do: '2× [BP] undead #2: the last shot is for {dps}' },
          { roles: 'dps', step: 'Skip', do: 'Leave the other undead alive, straight to Moia: [ZCB Spec] or 2× [Kisten] → [Obligator] · every Venge you have' },
          { roles: 'frz', route: 'xarth', step: 'Skip', do: 'Leave the other undead alive, straight to Moia: [Obligator], without the [Horn]' },
          { roles: 'frz', route: 'dagonhai', step: 'Skip', do: 'Leave the other undead alive, straight to Moia: [Obligator], without the [Horn] · every Venge you have' },
          { step: 'Pray', do: 'Flick melee against the undead until she is dead' },
        ]},
        { title: 'Option: giga skip', sizes: '3s', mode: 'efficient', blocks: [
          'Agree on it before the raid. Everything not listed here stays the same.',
          { roles: 'horn', step: 'D', do: 'Undead #4 respawns → 1× [Tbow] → **D** → keep on with the [Tbow]: undead #5 stays alive' },
          { roles: 'horn', step: '#5', do: 'Flick melee against it' },
          { roles: ['frz', 'dps'], step: '#5', do: '{horn} leaves it alive: flick melee against it · still hit the one walking to #6' },
          { roles: 'horn', step: 'E', do: 'As above, and either way: Spellbook Swap → [Death Charge] again' },
          { roles: 'horn', step: '<34%', do: '2× [Asc. crossbows] undead #2: the last shot is yours, with [Death Charge] up' },
          { roles: ['dps', 'frz@xarth'], step: '<34%', do: '2× [Asc. crossbows] undead #2: the last shot is for {horn}' },
          { roles: 'frz', route: 'dagonhai', step: '<34%', do: '2× [BP] undead #2: the last shot is for {horn}' },
          { roles: 'horn', step: 'Skip', do: 'Leave the other undead alive, straight to Moia: [ZCB Spec] → [Obligator] · every Venge you have' },
          { roles: ['dps', 'frz@dagonhai'], step: 'Skip', do: 'Leave the other undead alive, straight to Moia: [ZCB Spec] or 2× [Kisten] → [Obligator] · every Venge you have' },
          { roles: 'frz', route: 'xarth', step: 'Skip', do: 'Leave the other undead alive, straight to Moia: [ZCB Spec] or 2× [Kisten] → [Obligator]' },
          { step: 'Pray', do: 'Flick melee against the undead until she is dead' },
        ]},
        { title: 'Team Specs', notSizes: ['2s', '3s'], blocks: [
          '2× [Ralos] hitsplats',
          { notSizes: ['2s', '3s'], tip: 'Surge potion at the end of Moia (or save it for Xarth)' },
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '1× [Ralos] on entry: {horn}' },
          { spec: 'Backup [Ralos] from {horn} under 2 splats' },
          { spec: '2× [ZCB Spec] on entry: {frz} {dps}' },
          { spec: 'At enrage: 2× [Kisten] each, or [ZCB Spec] under 100 spec' },
          { spec: 'No Surge here' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'The undead walk clockwise around the room, one spot every 6 seconds.',
          { step: 'Blade', do: 'She teleports and attacks → pray mage for the blue blade → back to range' },
          { step: 'Cough', do: '4 coughs, and it spreads to anyone next to you → a gap of 1 tile is enough' },
          { step: 'Enrage', do: 'Under 34% HP a timer starts. When it runs out, every undead still alive hits you for about 25' },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Spot', do: '1 tile east of the most north-western tile', notes: ['So no undead spawns under you at enrage and damages you.'] },
          { step: 'Undead', do: 'Kill the middle one any time it is there' },
          { step: 'Cough', do: 'Step out, so you don\'t cough on your teammates' },
          { step: 'Enrage', do: 'Moia disappears for a moment → kill the middle undead straight away' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: "All {dps} roles [Dinh's] spec the middle skeleton once." },
          { notSizes: ['2s', '3s'], tip: "{dps} roles save spec to [Dinh's] Moia twice on the north or south side of her." },
          { notSizes: ['2s', '3s'], warn: "Never [Dinh's] a skeleton in the enrage phase." },
          { notSizes: ['2s', '3s'], highlight: '**Max efficiency:** clear 1–3 skeletons on one side, leave the rest alive, and use 2× [Kisten] to skip the enrage skeleton explosion.' },
        ]},
      ],
    },

    /* ── Xarth ──────────────────────────────────────────────────────── */
    {
      id: 'xarth', route: 'xarth', art: 'images/tfa/xarth.webp', focus: '50% 18%', thumb: 'images/tfa/xarth-thumb.webp',
      title: ['', 'Xarth'], subtitle: 'Room 4', icon: '🔥', group: 'Rooms',
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] on entry → Surge → [ZCB Spec]', more: {
              'Skip': '[Kisten] if Death Charge gave you the spec, otherwise [Horn]' } },
          { roles: 'frz', spec: '[ZCB Spec] on entry → [Kisten] for the skip', more: {
              'Ralos under 2 splats': 'Surge → backup [Ralos]. You then need a Death Charge for the [Kisten]' } },
          { roles: 'dps', spec: '[ZCB Spec] on entry → [Kisten] for the skip' },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { roles: 'frz', spec: '[Ralos] on entry → Surge → [ZCB Spec]', more: {
              'Melee': '[Horn] before a hit you land together, or [Kisten] at 50+ spec' } },
          { roles: 'dps', spec: '[ZCB Spec] on entry → Surge as soon as it is back', more: {
              'Ralos under 2 splats': 'backup [Ralos]',
              'Melee': '[Horn] before a hit you land together, or [Kisten] at 50+ spec' } },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'dps', step: 'Pre', do: 'Venge yourself → Spellbook Swap for your [Thrall]' },
          { roles: 'frz', step: 'Start', do: 'Enter first → [Ralos] → Surge → [ZCB Spec] · [Thrall] once it is up', notes: ['Tell {dps} how many splats you got.'] },
          { roles: 'dps', step: 'Start', do: 'Enter after {frz} → [ZCB Spec] → Surge as soon as it is back · [Thrall] once it is up', notes: ['Wait for {frz} to call the splats.'] },
        ]},
        { title: 'Pillars', sizes: '2s', mode: 'efficient', blocks: [
          { step: 'Boss', do: '[Tbow] Xarth · pray mage' },
          { step: 'Tank', do: 'Share it at every pillar', notes: ['Swap early if the tank reaches 3/4 burn.'] },
          { step: 'Binds', do: 'Get behind the pillar' },
          { roles: 'dps', step: 'Pillar 2', do: 'As it goes down: Spellbook Swap → [Death Charge]' },
        ]},
        { title: 'Melee', sizes: '2s', mode: 'efficient', blocks: [
          { step: 'Start', do: 'Melee gear as the 3rd pillar falls · pray range · [Obligator]-flinch Xarth' },
          { roles: 'frz', step: '1st pair', do: 'Just before it comes: Mark of Darkness + [Death Charge]' },
          { roles: 'frz', step: 'Freeze', do: '[Undead Grasp] every pair as it comes in → 3–4× [Obligator] until the next', notes: [
            '3-way on first: Purging staff, Ancestral robe top, Confliction gauntlets.' ] },
          { roles: 'dps', step: 'Corpses', do: 'Stay on Xarth: [Obligator] through the corpse so he takes the hit too' },
          { roles: 'dps', step: 'Skip', do: '3rd pair: every spec and Venge you have, dead before the 4th' },
          { roles: 'frz', step: 'Skip', do: '3rd pair: every spec you have, dead before the 4th' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself → Spellbook Swap for your [Thrall]' },
          { roles: 'frz', step: 'Pre', do: 'Mark of Darkness · set autocast to [Undead Grasp]' },
          { roles: 'horn', step: 'Start', do: '[Ralos] → Surge → [ZCB Spec] · [Thrall] once it is up', notes: ['Tell {frz} how many splats you got.'] },
          { roles: 'frz', step: 'Start', do: '[ZCB Spec] · [Thrall] once it is up', notes: ['Wait for {horn} to call the splats.'] },
          { roles: 'dps', step: 'Start', do: '[ZCB Spec] · [Thrall] once it is up' },
        ]},
        { title: 'Pillars', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Boss', do: '[Tbow] Xarth · pray mage' },
          { step: 'Tank', do: 'One player tanks at each pillar: {horn} → {frz} → {dps}', notes: [
            'The tank stands in front.',
            'Keep rotating the tank throughout the phase, so nobody takes too much burn damage.',
            'Swap early if the tank reaches 3/4 burn.' ] },
          { roles: ['horn', 'dps'], step: 'Bind 1', do: 'Venge as he binds you → dodge the fireballs → take the explosion', notes: [
            'Only when healthy. If you are low, use the pillar and take a mage hit on Venge later.',
            'Armadyl brew back up afterwards.' ] },
          { roles: 'frz', step: 'Binds', do: 'Get behind the pillar every time' },
          { roles: ['horn', 'dps'], step: 'Bind 2–3', do: 'Get behind the pillar' },
          { roles: ['horn', 'dps'], step: 'Pillar 2', do: 'As it goes down: Spellbook Swap → [Death Charge]' },
          { roles: 'frz', step: 'Pillar 2', do: 'As it goes down: [Death Charge]' },
          { step: 'Repot', do: 'Super restore + Divine super combat while the 3rd pillar still stands' },
          'Burn: 20 ticks, restarted by every new one. It never clears next to fire or a corpse.',
        ]},
        { title: 'Melee', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Start', do: 'Melee gear as the 3rd pillar falls · pray range · [Obligator]-flinch Xarth' },
          { roles: 'frz', step: 'Freeze', do: '[Undead Grasp] the 1st corpse as it gets into his melee range, the 2nd when it is 1 tile from him', notes: [
            '3-way on first: Purging staff, Ancestral robe top, Confliction gauntlets.',
            'Between sets: 3× [Obligator], then 1× 3-tick [Obligator].' ] },
          { step: 'Corpses', do: '[Obligator] through the corpse so Xarth takes the hit too' },
          { roles: ['horn', 'dps'], step: 'Melee hit', do: 'Above 50 HP: take it on Venge. Otherwise flick melee when his attack lines up with yours' },
          { roles: 'frz', step: 'Melee hit', do: 'Flick melee when his attack lines up with yours', notes: ['If a teammate Venged you and you are above 50 HP, take it.'] },
          { warn: 'After a melee hit, back off a single tile at most.' },
          'Rancour while healthy, Blood fury when low.',
          'Optional: if 2 corpses leaked, stand behind a teammate to block most of the damage. Everyone still burns.',
        ]},
        { title: 'Skip', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: '<500', do: 'Ignore the corpses: [Obligator] Xarth directly · every spec and Venge you have' },
          { roles: 'frz', step: '<500', do: 'Ignore the corpses: [Obligator] Xarth directly · every spec you have' },
          { roles: 'frz', step: 'Freeze', do: 'Freeze corpses wherever they stand, straight after an [Obligator] hit' },
          { step: 'Safe', do: 'If you are not sure, keep clearing every set until he is under 300' },
          { step: 'End', do: 'Above 10 HP with no burn: sip Divine ranging' },
        ]},
        { title: 'Team Specs', notSizes: ['2s', '3s'], blocks: [
          { notSizes: ['2s', '3s'], tip: 'Surge potion at the start of Xarth (if not used at Moia)' },
          '2× [Ralos] hitsplats',
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '1× [Ralos] on entry: {horn}' },
          { spec: 'Backup [Ralos] from {frz} under 2 splats, after a Surge' },
          { spec: '3× [ZCB Spec]: {horn} after the [Ralos] and Surge' },
          { spec: 'To finish him: [Kisten]. {horn} without the spec: [Horn]' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'He explodes 3 times. Hide behind a pillar each time: every explosion destroys the one you used, so all use the same one.',
          'After the 3rd you can melee him, and corpses start walking in to heal him.',
          'Every burn on you makes you take more damage, so share the tanking.',
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Tank', do: 'One player tanks at each pillar: {horn} → {frz} → {dps}', notes: [
            'The tank stands in front.',
            'Keep rotating the tank throughout the phase, so nobody takes too much burn damage.',
            'Swap early if the tank reaches 3/4 burn.' ] },
          { step: 'Corpses', do: '{frz} freezes them with [Undead Grasp] → everyone kills them first, with [Obligator] or [Venator bow]' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: 'Once Xarth is under 10% HP, kill the remaining corpses, then focus the boss ({frz} freezes the final corpses, then also attacks Xarth).' },
        ]},
      ],
    },

    /* ── Dagon'hai (the 4th room on the other route) ─────────────────── */
    {
      id: 'dagonhai', route: 'dagonhai', art: 'images/tfa/dagonhai.webp', focus: '50% 18%', thumb: 'images/tfa/dagonhai-thumb.webp', labels: { frz: 'Mage' }, sheet: false, credit: ['dagonhai', 'duo'],
      title: ['The', "Dagon'hai"], nav: "Dagon'hai", subtitle: 'Room 4', icon: '📖', group: 'Rooms',
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] the staff monk → Surge → [ZCB Spec]' },
          { roles: 'frz', spec: '[Ralos] the staff monk → [Ralos] the Elder', more: {
              'Surge': 'save it for Ocellus P1' } },
          { roles: 'dps', spec: "[Death Charge] → [Dinh's] the first 3 sets of imps", more: {
              'Gear': "Torva helm and top on for the [Dinh's]",
              'Surge': 'save it for Ocellus P1' } },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { roles: 'frz', spec: '[Ralos] the Elder → [Ralos] the staff monk', more: {
              'Surge': 'save it for Ocellus P1' } },
          { roles: 'dps', spec: "[Death Charge] → [Dinh's] the first 3 sets of imps", more: {
              'Gear': "Torva helm and top on for the [Dinh's]",
              'Surge': "between the 2nd and the 3rd [Dinh's]" } },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { roles: 'dps', step: 'Pre', do: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz', step: 'Pre', do: 'Spellbook Swap for your [Thrall]' },
          { roles: 'frz', step: 'Start', do: 'Enter first → [Thrall] → [Ralos] the Elder → **start** tile → [Ralos] the staff monk' },
          { roles: 'dps', step: 'Start', do: 'Enter after {frz} → [Thrall] → 1× [Tbow] the Elder → **start** tile → 1× [Tbow]' },
          { step: 'Table', do: 'See which table the staff monk walks to → follow that start below' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'frz'], step: 'Pre', do: 'Spellbook Swap for your [Thrall] while running to the room' },
          { roles: 'dps', step: 'Pre', do: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall] while running to the room' },
          { roles: 'frz', step: 'Start', do: 'Enter first → [Thrall] → [Ralos] the staff monk → **start** tile → [Ralos] the Elder' },
          { roles: 'horn', step: 'Start', do: 'Enter after {frz} → [Thrall] → [Ralos] the staff monk → **start** tile → Surge → [ZCB Spec] him' },
          { roles: 'dps', step: 'Start', do: 'Enter after {frz} → [Thrall] → 1× [Tbow] the staff monk → **start** tile → 1× [Tbow]' },
          { step: 'Table', do: 'See which table the staff monk walks to → follow that start below' },
        ]},
        { title: 'Tiles', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { strip: false, tip: '**start** · **pull** → **slide** (Table 1 start) · **pull 1** · **pull 3**. Import in Ground Markers: `[{"regionId":16215,"regionX":37,"regionY":33,"z":0,"color":"#FFFFFFFF","label":"start"},{"regionId":16215,"regionX":37,"regionY":32,"z":0,"color":"#FFFF5A5A","label":"pull"},{"regionId":16215,"regionX":34,"regionY":36,"z":0,"color":"#FFFF5A5A","label":"slide"},{"regionId":16215,"regionX":31,"regionY":37,"z":0,"color":"#FF5AA9FF","label":"pull 1"},{"regionId":16215,"regionX":40,"regionY":28,"z":0,"color":"#FFFF6AD5","label":"pull 3"}]`' },
        ]},
        { title: 'Table 1 start', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { roles: 'frz', step: 'Stun', do: '2× [Obligator] → stun the Elder from melee range → 2× [Obligator]', notes: ['Start the [Obligator] hits once his 1st projectile is out.'] },
          { roles: ['horn', 'dps'], step: 'Start', do: '1× [Tbow] → 4× [Obligator] the Elder through the staff monk' },
          { step: 'Pull', do: 'Straight after those attacks: to the **pull** tile together → 1× [Tbow] the Elder' },
          { step: 'Slide', do: 'As soon as he sets off: **slide** tile → 1× [Tbow] the Elder → stay until the staff monk leaves his table → To 2 or To 3' },
        ]},
        { title: 'Table 2 or 3 start', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { roles: 'frz', step: 'Stun', do: '2× [Tbow] → run up and stun the Elder → back to the **start** tile: 3× [Tbow]' },
          { roles: ['horn', 'dps'], step: 'Start', do: '6× [Tbow] the Elder from the **start** tile' },
        ]},
        { title: 'Pull', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { sizes: '2s', roles: 'dps', step: 'Pull', do: 'Table 2 or 3 start, straight after those 6 attacks: to the **pull** tile together with {frz} → [Tbow] the Elder on his way' },
          { sizes: '2s', roles: 'frz', step: 'Pull', do: 'Table 2 or 3 start, straight after your last [Tbow] on the **start** tile: to the **pull** tile with {dps} → [Tbow] the Elder on his way' },
          { sizes: '3s', roles: ['horn', 'dps'], step: 'Pull', do: 'Table 2 or 3 start, straight after those 6 attacks: all to the **pull** tile together → [Tbow] the Elder on his way' },
          { sizes: '3s', roles: 'frz', step: 'Pull', do: 'Table 2 or 3 start, straight after your last [Tbow] on the **start** tile: to the **pull** tile with {horn} and {dps} → [Tbow] the Elder on his way' },
          { step: 'Watch', do: 'Stay on it until the staff monk leaves his table → straight away To 1, To 2 or To 3', notes: ['From Table 3 he turns diagonal before Table 2: he goes to 1 · otherwise to 2.'] },
          { step: 'To 1', do: '**pull 1** tile → 1× [Tbow] as you get there → 1 step towards the Elder → [Tbow] → [Obligator] once they line up' },
          { step: 'To 2', do: 'They are lined up: [Obligator] the Elder through the staff monk', notes: ['Table 1 start: stay on the **slide** tile until the staff monk gets there, then hit them from the west side.'] },
          { step: 'To 3', do: '**pull 3** tile → [Tbow] the Elder on his way → [Obligator] once they line up' },
        ]},
        { title: 'Elder', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { step: 'Drag', do: 'Every time the staff monk changes table: pull the Elder next to him → [Obligator] both at once', notes: [
            'Leave while he attacks, so you are out of his range as he sets off: he then walks 2 tiles instead of 1.' ] },
          { step: 'Apart', do: '[Tbow] until they line up again, whoever is stunned first' },
          { step: 'Venge', do: 'Rotate as needed · take an attack from the Elder on it, prayer off · 1 at most before Bandos' },
        ]},
        { title: 'Spells', sizes: ['2s', '3s'], mode: 'efficient', roles: 'frz', blocks: [
          { sizes: '2s', step: 'SBS', do: 'Spellbook Swap to standard before the first shout, and again on your next hit after every spell' },
          { sizes: '3s', step: 'SBS', do: 'Spellbook Swap to standard after your 1st [Obligator], always before the first shout · again on your next hit after every spell' },
          { sizes: '2s', step: 'Cast', do: '[Tome], Ancestral robe top → same element as the shout: flames → Fire · flow → Water · winds → Wind · bond → Earth' },
          { sizes: '3s', step: 'Cast', do: '[Shadow], Ancestral robe top, Confliction gauntlets → same element as the shout: flames → Fire · flow → Water · winds → Wind · bond → Earth' },
          { step: 'Order', do: 'Elder → far monk → Elder → staff monk, then repeat', notes: ['Skip the far monk. Yellow bar at 75%: stun him too.'] },
        ]},
        { title: 'Tomes', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { step: 'Zamorak', do: 'Keep hitting · block it if you are in the beam anyway → move 1–3 tiles out of the fire' },
          { step: 'Bandos', do: 'Let it through: about 25 damage each → run through the shockwave' },
          { step: 'Saradomin', do: 'Always block it: stand in the beam' },
        ]},
        { title: 'Imps', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { roles: ['horn', 'frz'], step: 'Sets 1–3', do: "All imps out → within 3 tiles of as many of them as you can, until the [Dinh's] has killed them", notes: [
            'On the **pull** or **slide** tile, finish the lure first.' ] },
          { roles: 'dps', step: 'Sets 1–3', do: "All imps out, everyone within 3 tiles of as many of them as possible → [Dinh's], on the Elder or the staff monk if one is in reach", notes: [
            'On the **pull** or **slide** tile, finish the lure first.',
            'Before set 2: Spellbook Swap → [Death Charge] again.' ] },
          { sizes: '2s', step: 'Tank', do: "Pray melee for the imps · flick to the Elder's attacks", notes: ['Set 4 stays up: keep doing it until the room ends.'] },
          { sizes: '2s', step: 'End', do: 'Split up to finish the three: [Obligator] if two are lined up, otherwise [Tbow]' },
          { roles: 'horn', step: 'Tank', do: 'You take the imps: pray melee', notes: ['Set 4 stays up: keep melee on until the room ends, also against the Elder.'] },
          { sizes: '3s', roles: ['frz', 'dps'], step: 'Tank', do: '{horn} takes them. If any come for you, pray melee' },
          { sizes: '3s', step: 'End', do: 'Each of the three needs about 10 more damage: [Obligator] if two are lined up, otherwise [Tbow]' },
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '2× [Ralos]: {frz}, 1 on the staff monk, then 1 on the Elder' },
          { spec: '1× [Ralos] the staff monk: {horn}' },
          { spec: '1× [ZCB Spec]: {horn} after the [Ralos] and Surge' },
          { spec: "[Dinh's] the first 3 sets of imps: {dps}, with [Death Charge]" },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'The Elder and his two monks share one health bar. Empty it 5 times to break their ritual.',
          'They charge the cauldron with spells and tomes. Each one you miss fills a quarter of its bar, and a full bar usually wipes the team.',
          'Every time you empty their health, portals open in a corner and imps come out.',
          'An imp attacks whoever is closest as it comes out. If you are all stacked, that is the first in orb order: {horn}.',
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Elder', do: 'Only he attacks. Drag him to the table the staff monk walks to → [Obligator] or [Venator bow] hits both' },
          { step: 'Pray', do: 'Look at what he sends: rock → range · water → mage' },
          { step: 'Spells', do: '{frz}, on the standard spellbook, casts the element they shout: flames → Fire · flow → Water · winds → Wind · bond → Earth', notes: ['It stuns them, and they take 15% more damage.'] },
          { step: 'Tomes', do: 'Zamorak: keep hitting → move out of the fire · Bandos: let it through → run through the shockwave · Saradomin: always block it', notes: [
            'To block, stand in the beam between the monk and the cauldron.',
            'Bar at 75%: block the next one.' ] },
          { step: 'Imps', do: "{horn} takes them: pray melee · {dps} waits until all are out → [Dinh's]", notes: ['If any come for you, pray melee too.', 'Set 4 stays up: {horn} keeps praying melee until the room ends.'] },
          { step: 'End', do: 'The cauldron explodes → one hit on each of the three' },
        ]},
      ],
    },

    /* ── Ocellus P1 ─────────────────────────────────────────────────── */
    {
      id: 'p1', art: 'images/tfa/ocellus.webp', focus: '40% 12%', thumb: 'images/tfa/ocellus-thumb.webp',
      title: ['Ocellus', 'P1'], subtitle: 'Final boss · Phase 1', icon: '①', group: 'Ocellus',
      tiles: [{ label: 'Ocellus tiles', url: 'https://pastebin.com/tsDVMD3w' }],
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] → [ZCB Spec]' },
          { roles: 'frz', spec: '[ZCB Spec] → [ZCB Spec] → Surge', more: {
              'Ralos under 2 splats': 'backup [Ralos] in place of the 2nd ZCB, then no spec until P3' } },
          { roles: 'dps', spec: '[ZCB Spec] → [ZCB Spec] → Surge' },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { roles: 'frz', route: 'xarth', spec: '[Ralos] → [ZCB Spec]' },
          { roles: 'frz', route: 'dagonhai', spec: '[Ralos] → [ZCB Spec] → Surge' },
          { roles: 'dps', spec: '[ZCB Spec] → [ZCB Spec]' },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { roles: ['dps', 'frz@dagonhai'], step: 'Pre', do: 'Venge yourself → Spellbook Swap · [Thrall] as you start' },
          { roles: 'frz', route: 'xarth', step: 'Pre', do: '[Thrall] as you start' },
          { roles: 'frz', route: 'xarth', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { roles: 'frz', route: 'dagonhai', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Surge → Armadylean censer → 1× accurate [Tbow]' },
          { roles: 'dps', step: 'Start', do: '[ZCB Spec] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          'Agree before the fight who takes each censer.',
        ]},
        { title: 'Corner', sizes: '2s', mode: 'efficient', blocks: [
          { highlight: 'Get him under 67% before he leaves the corner: he then goes straight to the middle.' },
          { step: 'Melee', do: 'He reaches the corner and drops melee prayer: melee gear → 4–5× [Obligator]', notes: ['Step on every crack.'] },
          { roles: ['dps', 'frz@dagonhai'], step: 'Slam', do: 'In the 1st corner: take it on Venge' },
          { step: '67%+', do: 'He walks to another corner: [Tbow] him until he gets there, then repeat' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Pre', do: 'Venge yourself → Spellbook Swap · [Thrall] as you start' },
          { roles: 'frz', route: 'xarth', step: 'Pre', do: '[Thrall] as you start' },
          { roles: 'horn', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { roles: ['frz', 'dps'], step: 'Start', do: '[ZCB Spec] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow] → Surge' },
          'Agree before the fight who takes each censer.',
        ]},
        { title: 'Corner', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Melee', do: 'He reaches the corner and drops melee prayer: melee gear → 5× [Obligator]', notes: ['Step on every crack.'] },
          { roles: 'horn', tip: 'Your Ralos opening costs you the 5th hit, unless he is already under 67%.' },
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Slam', do: 'Take it on Venge' },
        ]},
        { title: 'Middle — 67% and 25%', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { step: 'Melee', do: '8× [Obligator], stepping on every crack' },
          { roles: ['horn', 'dps', 'frz@dagonhai'], step: 'Slam', do: 'Take it on Venge when dodging would cost you a tick', notes: ['Around 60 HP or lower, wear Blood fury first.'] },
          { warn: 'Stay above 30 HP for the green special that ends this part.' },
          { sizes: '2s', roles: 'dps', step: 'After', do: 'Rapid [Tbow] → [Asc. crossbows] → [Tbow] until his next special', notes: [
            'Good damage sends him straight into the 25% special. Otherwise he walks to a corner: range him until he gets there, then repeat.' ] },
          { sizes: '2s', roles: 'frz', step: 'After', do: 'Rapid [Tbow] → [BP] → [Tbow] until his next special', notes: [
            'Good damage sends him straight into the 25% special. Otherwise he walks to a corner: range him until he gets there, then repeat.' ] },
          { sizes: '3s', roles: ['horn', 'dps', 'frz@xarth'], step: 'After', do: 'Rapid [Tbow] → [Asc. crossbows] → [Tbow] until his next special', notes: [
            'Good damage sends him straight into the 25% special. Otherwise he walks to a corner: range him until he gets there, then repeat.' ] },
          { sizes: '3s', roles: 'frz', route: 'dagonhai', step: 'After', do: 'Rapid [Tbow] → [BP] → [Tbow] until his next special', notes: [
            'Good damage sends him straight into the 25% special. Otherwise he walks to a corner: range him until he gets there, then repeat.' ] },
          { step: 'End', do: 'Stand opposite the Bandosian censer · fresh [Thrall] for P2' },
        ]},
        { title: 'Team Specs', notSizes: ['2s', '3s'], blocks: [
          '2× [Ralos] hitsplats',
          { notSizes: ['2s', '3s'], tip: 'Surge potion in P1 / at the start of P2 as soon as available' },
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '1× [Ralos] at the start: {horn}' },
          { spec: 'Backup [Ralos] from {frz} under 2 splats, in place of the 2nd [ZCB Spec]' },
          { spec: '[ZCB Spec]: 1× {horn} · 2× {frz} {dps}' },
          { spec: 'Surge after the opening: {frz} {dps}' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'He walks to a corner and draws power through cracks in the floor. At 67% and 25% HP he does it in the middle of the room instead.',
          { step: 'Slam', do: 'Last crack done → 2 tiles out', notes: ['Up to 35 damage.'] },
          { warn: 'Leave the Bandosian censer for P3.' },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { roles: 'horn', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { roles: ['frz', 'dps'], step: 'Start', do: '[ZCB Spec] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          'Agree before the fight who takes each censer.',
          { step: 'Cracks', do: 'Step on every crack so he doesn\'t heal' },
          { warn: 'Middle: stay above 30 HP for the green special that ends this part.' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: 'Double [ZCB Spec] start with the Ancient censer, then hit the Armadylean censer and do one accurate [Tbow] shot.' },
        ]},
      ],
    },

    /* ── Ocellus P2 ─────────────────────────────────────────────────── */
    {
      id: 'p2', art: 'images/tfa/ocellus-p2.webp', focus: '50% 16%', thumb: 'images/tfa/ocellus-p2-thumb.webp',
      title: ['Ocellus', 'P2'], subtitle: 'Final boss · Phase 2 — portal waves', icon: '②', group: 'Ocellus',
      tiles: [{ label: 'Ocellus tiles', url: 'https://pastebin.com/tsDVMD3w' }],
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Elder Maul Spec] 1st hit → [Tbow]', more: {
              'No spec yet': 'maul as the 1st portals finish or the 2nd begin',
              'Or': 'keep it for [Kisten] in P3' } },
          { roles: ['frz', 'dps'], spec: 'No spec: hold it for P3' },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { spec: 'No spec: hold it for P3' },
        ]},
        { title: 'Entry', sizes: '2s', mode: 'efficient', blocks: [
          { step: 'Start', do: 'Heal up as needed → 1× accurate [Tbow] → rapid [Tbow]' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Start', do: '[Elder Maul Spec] → heal up as needed → rapid [Tbow]' },
          { roles: ['frz', 'dps'], step: 'Start', do: 'Heal up as needed → 1× accurate [Tbow] → rapid [Tbow]' },
          { roles: ['horn', 'dps'], tip: '**Optional:** Venge {frz} during this phase.' },
        ]},
        { title: 'Portals', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { step: 'Skip', do: 'Accurate [Tbow] → rapid [Tbow] → move in as the 2nd hit lands → back out and keep shooting', notes: [
            'Repeat for every set. Start on the skip tiles.' ] },
          { sizes: '2s', roles: 'dps', step: 'New set', do: '1× [Asc. crossbows] to stay in cycle → back to [Tbow]' },
          { sizes: '2s', roles: 'frz', step: 'New set', do: '1× [BP] to stay in cycle → back to [Tbow]' },
          { sizes: '3s', roles: ['horn', 'dps', 'frz@xarth'], step: 'New set', do: '1× [Asc. crossbows] to stay in cycle → back to [Tbow]' },
          { sizes: '3s', roles: 'frz', route: 'dagonhai', step: 'New set', do: '1× [BP] to stay in cycle → back to [Tbow]' },
          { warn: 'Only wave skip if you can do it perfectly.' },
        ]},
        { title: 'Team Specs', blocks: [
          { notSizes: ['2s', '3s'], tip: '1× [Elder Maul] (optional in duos)' },
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '1× [Elder Maul] from {horn}' },
          { spec: '{frz} {dps} hold theirs for P3' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'Purple portals fire at you, orange ones show you where it is safe. The pattern is the same every time.',
          { step: 'Move', do: 'Purple pools cover the floor → through the orange portal, all together' },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { warn: 'No [Ralos] spec here.' },
          { step: 'Waves', do: 'If you are losing ticks, learn wave skipping' },
        ]},
      ],
    },

    /* ── Ocellus P3 ─────────────────────────────────────────────────── */
    {
      id: 'p3', art: 'images/tfa/ocellus-p3.webp', focus: '40% 22%', thumb: 'images/tfa/ocellus-p3-thumb.webp',
      title: ['Ocellus', 'P3'], subtitle: 'Final boss · Phase 3 — platforms', icon: '③', group: 'Ocellus',
      tiles: [{ label: 'Ocellus tiles', url: 'https://pastebin.com/tsDVMD3w' }],
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '1st hit: [Kisten], or a normal hit with the maul if you have no spec → [ZCB Spec] as your 2nd shot leaving a quadrant, every time you have 75+', more: {
              '100 spec': '[Kisten] before an untether, or in Q3 to skip the sawblade' } },
          { roles: ['frz', 'dps'], spec: '[Elder Maul Spec] on the 1st hit → [ZCB Spec] as your 2nd shot leaving a quadrant, every time you have 75+', more: {
              '100 spec': '[Kisten] before an untether, or in Q3 to skip the sawblade' } },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { roles: 'dps', spec: '[Elder Maul Spec] on the 1st hit → Surge if it is back → [ZCB Spec] as your 2nd shot leaving a quadrant, every time you have 75+', more: {
              '100 spec': '1× [Kisten] straight away' } },
          { roles: 'frz', spec: '[Elder Maul Spec] on the 1st hit → [ZCB Spec] as your 2nd shot leaving a quadrant, every time you have 75+', more: {
              '100 spec': '1× [Kisten] straight away' } },
        ]},
        { title: 'Quadrants', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { sizes: '2s', step: 'Tank', do: 'Q1 {frz} → Q2 {dps} → Q3 {frz}', notes: [
            'The tank starts on the tank tile. The other stands opposite on the numbered tile (1, 2, 3) for the 10% backstab bonus.' ] },
          { sizes: '3s', step: 'Tank', do: 'Q1 {horn} → Q2 {frz} → Q3 {dps}', notes: [
            'The tank starts on the tank tile. Everyone else stands opposite on the numbered tile (1, 2, 3) for the 10% backstab bonus.' ] },
          { sizes: '2s', step: 'Start', do: '{dps} clicks the Bandosian censer → 1st hit (see Spec) · [Thrall] · [Death Charge]', notes: [
            'Thrall and Death Charge again at the start of every quadrant.',
            'Drop void pools on the edge of the quadrant.' ] },
          { sizes: '3s', step: 'Start', do: '{horn} clicks the Bandosian censer → 1st hit (see Spec) · [Thrall] · [Death Charge]', notes: [
            'Thrall and Death Charge again at the start of every quadrant.',
            'Drop void pools on the edge of the quadrant.' ] },
          { roles: ['horn', 'dps', 'frz@dagonhai'], tip: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall].' },
          { step: 'Insolence', do: 'Rotate clockwise with the team, mirroring the tank' },
          { step: 'Rotate', do: 'Counterclockwise, 2× [Tbow] per change · at 75+ spec the 2nd is a [ZCB Spec]', notes: [
            '1 while moving to the stepping stones, 1 from the 1st stepping stone (no line of sight from there going clockwise).',
            'Wait for him to move before the 2nd shot.',
            'If the 2nd is a [Tbow], put it on accurate for +3 max hit, then back to rapid.' ] },
        ]},
        { title: 'Venge', sizes: ['2s', '3s'], mode: 'efficient', roles: ['horn', 'dps', 'frz@dagonhai'], blocks: [
          { sizes: '2s', step: 'Prio', do: 'Insolence › sawblade › sweep › auto' },
          { sizes: '3s', roles: 'horn', step: 'Q1', do: 'You tank: take an auto on it with prayer off (~35)' },
          { sizes: '3s', roles: ['dps', 'frz@dagonhai'], step: 'Q1', do: 'Take the sawblade on it with prayer off (~25)' },
          { sizes: '3s', step: 'Q2–3', do: 'Take Insolence on it (40–45)' },
          { sizes: '2s', tip: 'Cast it once the special starts.' },
          { sizes: '3s', tip: 'Sawblade and Insolence: cast it once the special starts.' },
          'If a sawblade would phase him, hold your Venge.',
          { step: 'Low HP', do: 'Under 60 with a Venge coming: Blood fury on · Saradomin censer for healing around a Venge' },
          { tip: 'Healthy: melee prayer off to reflect more damage (up to ~25 from behind him).' },
          { roles: ['horn', 'dps'], tip: 'If you are too low to take a Venge, Venge {frz} instead.' },
          { sizes: '2s', roles: 'frz', tip: 'If you are too low to take a Venge, Venge {dps} instead.' },
        ]},
        { title: 'Voids', sizes: '2s', mode: 'efficient', blocks: [
          { route: 'xarth', step: 'Blue', do: 'Void Augmenter: {frz} 3-way [Shadow], even while tanking' },
          { route: 'dagonhai', step: 'Blue', do: 'Void Augmenter: {frz} 2-way [Tome] and Ancestral robe top, 2 hits, even while tanking' },
          { step: 'Green', do: 'Void Siphon: whoever is not tanking → stand between it and him → 1× [Tbow]' },
          { roles: 'dps', step: 'Purple', do: 'Void Rift: whoever is not tanking → 2× [Asc. crossbows], or 2–3× [BP] → back behind him' },
          { roles: 'frz', step: 'Purple', do: 'Void Rift: whoever is not tanking → 2–3× [BP] → back behind him' },
        ]},
        { title: 'Voids', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Blue', do: 'Void Augmenter: {frz} 3-way [Shadow], even while tanking' },
          { step: 'Green', do: 'Void Siphon: {horn}, or {dps} when Horn tanks → stand between it and him → 1× [Tbow]', notes: [
            'Blocking it heals you. At full HP, Heal Other a teammate.',
            'The kill heals 22: leave it to whoever is lowest.' ] },
          { step: 'Purple', do: 'Void Rift: {dps}, or {horn} when DPS tanks → 2× [Asc. crossbows] → [Obligator] straight away for a 1-tick hit', notes: [
            'Shoot from 5 tiles or closer.',
            'Back behind him right after.' ] },
        ]},
        { title: 'Team Specs', blocks: [
          { notSizes: ['2s', '3s'], tip: '1–2× [Elder Maul]' },
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '1st hits: 2× [Elder Maul] from {frz} {dps} · [Kisten] from {horn}' },
          { spec: 'Then [ZCB Spec] at 75+ as you leave a quadrant, from the 1st stepping stone' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'Four platforms. At 75%, 50% and 25% HP he destroys the one you are on, and you jump to the next.',
          { step: 'Sweep', do: 'After every 2 normal attacks → 1 tile sideways, out of its line' },
          { step: 'Sawblade', do: 'Pray melee for the spin → prayer off before the purple flash ends → pray melee again as the blade forms' },
          { step: 'Untether', do: 'He floats up → pray mage → stand under him, inside the purple border → out on its last glow' },
          { step: 'Voids', do: 'Kill them within 18 seconds or they explode' },
          { step: 'Leave', do: 'He says "Obliteration" or "Run" → jump the rocks counterclockwise straight away', notes: ['Still on the platform or the rocks when they go, and you die.'] },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Tank', do: 'Q1 {horn} → Q2 {frz} → Q3 {dps}' },
          { step: 'Start', do: '{horn} clicks the Bandosian censer → 1st hit (see Team Specs)' },
          { step: 'Spot', do: 'Always opposite the tank, for the 10% damage bonus' },
          { step: 'Pools', do: 'Drop void pools along the edges of the quadrant' },
          { step: 'Insolence', do: 'Rotate clockwise with the team on each attack, whether or not it targets you', notes: ['On a corner: 1 tile diagonal, then on to the other corner.'] },
          { step: 'Voids', do: '[Death Charge] off the Void Augmenters, Rifts and Siphons · {frz} [Shadow] on the blue Augmenters' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: '2 [Tbow] hits before rotating to the next quadrant.' },
          { notSizes: ['2s', '3s'], tip: 'Coordinate Death Charges.' },
          { notSizes: ['2s', '3s'], tip: 'Coordinate void siphon heals.' },
          { notSizes: ['2s', '3s'], highlight: '**Max efficiency:** rotate quadrants clockwise; the tank forces Ocellus to face away from where you jump, keeping the 10% damage bonus for the 2 [Tbow] hits.' },
        ]},
      ],
    },

    /* ── Ocellus P4 ─────────────────────────────────────────────────── */
    {
      id: 'p4', art: 'images/tfa/ocellus-p3.webp', focus: '40% 22%', thumb: 'images/tfa/ocellus-p3-thumb.webp',
      title: ['Ocellus', 'P4'], subtitle: 'Final boss · Phase 4', icon: '④', group: 'Ocellus',
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { spec: '[ZCB Spec] as your last ranged hit → Surge → [Kisten] in melee', more: {
              'ZCB used leaving Q3': 'Surge → [Kisten] in melee',
              '100, no Surge': '2× [Kisten]',
              '75–99': '[ZCB Spec]',
              '50–74': '[Kisten]' } },
        ]},
        { title: 'Spec', sizes: '2s', mode: 'efficient', box: true, blocks: [
          { spec: '[ZCB Spec] outside the damage reduction → [Kisten] in melee', more: {
              'Under 50': '[Horn] before a hit you land together',
              '50–74': '[Kisten]',
              '75–99': '[ZCB Spec]' } },
        ]},
        { title: 'Procedure', sizes: ['2s', '3s'], mode: 'efficient', blocks: [
          { sizes: '2s', highlight: 'Kill him before the 2nd ranged part.' },
          { roles: ['horn', 'dps', 'frz@dagonhai'], highlight: 'Before your HP is halved: be healthy, with an active Venge, a **thrall** summoned and Death Charge active.' },
          { roles: 'frz', route: 'xarth', highlight: 'Before your HP is halved: be healthy, with a **thrall** summoned and Death Charge active.' },
          'Cast [Death Charge] in Q3 of P3, or during a melee phase here.',
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself · if you are too low to take it, Venge {frz} instead' },
          { sizes: '2s', roles: 'frz', route: 'dagonhai', step: 'Pre', do: 'Venge yourself · if you are too low to take it, Venge {dps} instead' },
          { sizes: '3s', roles: 'frz', route: 'dagonhai', step: 'Pre', do: 'Venge yourself' },
          { sizes: '3s', step: 'Melee', do: '1× [Obligator] the moment he lands' },
          { sizes: '3s', step: 'Range', do: 'Ranged gear → 1× [Tbow] before your HP is halved → 7 more on the way to your Soul Fragment: [Tbow], the last one a [ZCB Spec] at 75+ (see Spec)', notes: [
            'The 2-tick walk starts after the 1st of the 7. Your damage is reduced until the last one, which hits in full.',
            'Thrall after your 1st ranged hit.' ] },
          { sizes: '2s', step: 'Melee', do: '1× [Obligator] the moment he lands' },
          { sizes: '2s', step: 'Range', do: 'Ranged gear → 1× [Tbow] before your HP is halved → 7 more on the way to your Soul Fragment: [Tbow], with [ZCB Spec] outside the damage reduction', notes: [
            'The 2-tick walk starts after the 1st of the 7. Your damage is reduced until the last one, which hits in full.',
            'Thrall after your 1st ranged hit.' ] },
          { sizes: '2s', step: 'Melee', do: 'Collect your fragment → melee gear → 1× [Obligator] → [Horn] before the next hit together, if anyone is under 50 spec → [Kisten] from whoever has 50+', notes: [
            'Pray against the Void Blast.' ] },
          { sizes: '3s', step: 'Melee', do: 'Collect your fragment → melee gear → Surge → [Kisten] → [Obligator]', notes: [
            'Pray against the Void Blast.' ] },
          { step: 'Walk', do: 'The 2-tick walk to your next Soul Fragment, with the [Obligator]: 1 tile → hit → 1 tile → hit' },
          { step: 'Again', do: 'If he lives to the next ranged phase, [Tbow] him and repeat' },
          { roles: 'frz', tip: "If he still won't die in time, clear each Void Rift before it blows up." },
          { roles: ['horn', 'dps'], tip: "Void Rifts are {frz}'s job, and only if he won't die in time." },
        ]},
        { title: 'Team Specs', notSizes: ['2s', '3s'], blocks: [
          '[ZCB Spec] / [Kisten] on full-damage windows',
          'Surge potion during P4 (if available)',
        ]},
        { title: 'Team Specs', sizes: '3s', mode: 'casual', box: true, blocks: [
          { spec: '[ZCB Spec] as the last ranged hit' },
          { spec: 'Surge → [Kisten] in melee' },
        ]},
        { title: 'How It Works', sizes: '3s', mode: 'casual', blocks: [
          'He switches between a ranged part and a melee part until he dies.',
          { step: 'Fragment', do: 'He takes half your HP and drops it as a Soul Fragment → pick it up before the chains end', notes: ['You get the HP back. Leave it and he heals instead.'] },
          { highlight: 'Each part ends with a blast. Pray against the shape under him: wrong, and it hits up to 60 and heals him.' },
          { step: 'Melee', do: 'Blades closing in from the outside', notes: ['Looks like the mage one at first.'] },
          { step: 'Mage', do: 'A large circle pulsing, with small rays' },
          { step: 'Range', do: 'Arrows pointing outwards, appearing clockwise' },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Range', do: '2× [Tbow] Ocellus before you hit any voids', notes: ['Those first 2 shots are full damage.','After that, only hit voids once in cycle with the 2-tick [Tbow] walk.'] },
          { route: 'xarth', step: 'Venge', do: '{horn} {dps} Venge the Soul Siphon attacks that halve your HP' },
          { route: 'dagonhai', step: 'Venge', do: '{horn} {frz} {dps} Venge the Soul Siphon attacks that halve your HP' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: ['2s', '3s'], tip: '[Obligator] first hit.' },
          { notSizes: ['2s', '3s'], tip: '[Obligator] after the 2-tick [Tbow] walk on the first available hit.' },
        ]},
      ],
    },
  ],
});
