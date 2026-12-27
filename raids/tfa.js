/* ═══ The Fractured Archive ═══════════════════════════════════════════════

   HOW CONTENT IS WRITTEN
   Each room is a list of sections; each section a list of blocks. Any
   section or block can be narrowed with:
     sizes: '3s' or ['3s','4s']     roles: 'frz' or ['frz','dps']
     mode:  'casual' | 'efficient'
     notSizes: '3s'                 everyone except that size
   Leave one out and it applies to all. A section whose blocks are all
   filtered out disappears, heading included.

   A room can have boss art: art: 'images/tfa/moia.webp', focus: '50% 8%'
   (the point that stays in frame when the image is cropped), and a square
   thumb: for the room list, which otherwise shows icon:.

   tiles: [{ label: 'Web run', url: 'https://...' }] on a room links ground
   markers (RuneLite import text) under the title. Add mode: 'efficient' to one that only fits that mode.

   videos: [{ roles: 'horn', mode: 'efficient', label: 'Horn POV', url: 'https://www.youtube.com/watch?v=...' }]
   links an example video of the whole room under the title.

   labels: { frz: 'Mage' } on a room renames a role there. sheet: false keeps a
   room off the one-page sheets. draft: true hides a room from the site.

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
   Standards line that contradicts or repeats them has notSizes: '3s'. */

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
  },

  roles: {
    horn: { label: 'Horn', color: 'warn',  book: 'lunar' },
    frz:  { label: 'Frz',  color: 'range', book: 'arceuus' },
    dps:  { label: 'DPS',  color: 'melee', book: 'lunar' },
  },
  sizes: {
    '3s': { roles: ['horn', 'frz', 'dps'] },
  },
  modes: [
    { id: 'casual',    label: 'Casual' },
    { id: 'efficient', label: 'Efficient' },
  ],
  defaultMode: 'efficient',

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
          { gear: '3s', label: '3s', slots: { 'Gear Setup': 'images/tfa/gear/horn-3s-gear.png', Inventory: 'images/tfa/gear/horn-3s-inv.png' } },
        ]},
        { roles: 'frz', blocks: [
          { gear: '3s', label: '3s', slots: { 'Gear Setup': 'images/tfa/gear/frz-3s-gear.png', Inventory: 'images/tfa/gear/frz-3s-inv.png' } },
        ]},
        { roles: 'dps', blocks: [
          { gear: '3s', label: '3s', slots: { 'Gear Setup': 'images/tfa/gear/dps-3s-gear.png', Inventory: 'images/tfa/gear/dps-3s-inv.png' } },
        ]},
        { title: 'Notes', sizes: '3s', blocks: [
          'Orb order: {horn} → {frz} → {dps}.',
          'Prepot with a chugging barrel, then bank it before entering.',
          { mode: 'casual', strip: false, tip: 'Without an [Obligator], use a [Scythe] instead.' },
          'Install **Better Party Def** (Plugin Hub).',
          { mode: 'efficient', tip: '**Custom Menu Swaps** (Moia): left-click attacks her first. Add under custom swaps: `attack,moia*,quick-use,archive transporter`' },
          { mode: 'efficient', tip: '**Custom Menu Swaps** (Xarth): left-click attacks corpses before him. Add under custom swaps: `attack,corpse*,attack,xarth*`' },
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
          { roles: 'dps', spec: 'Hold → 2× [Kisten] on the down', more: {
              'Ralos under 3 splats': 'send a backup [Ralos], then 1× [Kisten] on the down' } },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Pre', do: 'Venge yourself + {frz} → Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz',  step: 'Pre', do: '[Death Charge] · [Thrall] ready' },
          { roles: 'dps',  step: 'Pre', do: 'Venge yourself · Spellbook Swap for your [Thrall]' },
          'Drop an angler near Bork door',
          { roles: 'horn', step: 'Start', do: 'Wake him from the NW corner: [Ralos] → [Thrall] + Surge → [Asc. crossbows] NW inert until dead' },
          { roles: 'frz',  step: 'Start', do: '[Ralos] → [Thrall] + Surge → [Asc. crossbows] SW inert until dead' },
          { roles: 'dps',  step: 'Start', do: '[Thrall] → chip both west inerts with [Asc. crossbows] → boss', notes: [
            'Leave both above half, and the last hit to {horn} and {frz}.' ] },
          'First boss hit: take it on Venge with prayer off, then pray range.',
          { step: 'Shield', do: '[Asc. crossbows] the boss until he goes down' },
          { warn: 'Until he is down, keep your distance from him and the west start tile.' },
        ]},
        { title: '1-Down', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Down', do: '5× [Obligator] → 2× [Kisten] → 1× [Obligator]', notes: [
            'Run clockwise from the west start tile: 2 hits west, then 1 each north, east and south.',
            '2nd lap: [Kisten] west and north, then the last hit.' ] },
          { roles: 'dps', tip: 'If you used your backup Ralos, replace the 2nd Kisten with a 3-tick [Obligator] hit.' },
          { roles: ['horn', 'frz'], step: '<34%', do: '[Asc. crossbows] NE inert until dead → boss' },
          { roles: 'dps', step: '<34%', do: 'Range the boss from the SE inert · Venge up for the laser' },
          { roles: 'dps', step: 'Laser', do: 'Take it alone at the SE inert: prayer off, Venge on, tick-eat as he fires', notes: [
            'Guthix rest at 103 HP or less, Armadyl brew at 109 or less.' ] },
          { roles: ['horn', 'frz'], tip: '{dps} takes the first laser alone at the SE inert. Stack for any additional lasers.' },
          { step: '34%+', do: 'No 1-down: [Asc. crossbows] the shield again', notes: ['Everyone stacks for both lasers, {dps} too.', 'On down, you will have time for at least 3 [Obligator] hits before he gets back up.'] },
          { step: 'End', do: 'Move towards Bork door · [Tbow] the last hit under 100 HP', notes: ['Pick up your angler as he dies, then spam the door.'] },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          { notSizes: '3s', tip: 'Surge potion immediately after the start' },
          '4× [Ralos] hitsplats',
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '2× [Ralos] at the start: {horn} {frz}' },
          { spec: 'Backup [Ralos] from {dps} under 3 splats' },
          { spec: 'Surge right after the [Ralos]' },
          { spec: 'On the down: 2× [Kisten] each, 1× if you sent the backup' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'Break his shield with range and he goes down. Melee him for 20 seconds, then he gets up with a new shield.',
          'A dead inert takes 40% off his shield.',
          { step: 'Laser', do: 'Under 34% HP he fires it at the player named in chat → pray mage → everyone stacks on them', notes: ['Alone, it kills.'] },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Inerts', do: '[Asc. crossbows]: the party leader kills NW, the others kill SW, then help finish NW', notes: ['Aim to kill both at the same time.'] },
          { step: 'Boss', do: '[Asc. crossbows] while he is up in the air · [Tbow] when you have to reposition, to lose fewer ticks' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: 'Solo Venge the fire beam onto the SE pillar with a tick-eat.' },
          { notSizes: '3s', step: '1-Down', do: '5× [Obligator] → 2× [Kisten]', notes: ['Ralos + Surge + Death Charge (100% spec).'] },
          { notSizes: '3s', step: '1-Down', do: '1× [ZCB Spec] → 4× [Obligator] (5t thrust) → 1× (3t smash) → 1× (5t thrust)', notes: ['Ralos + Surge (75–90% spec).'] },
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
          { roles: 'dps', spec: 'Get horned → [Elder Maul] Smorks → ranged gear + Surge → [ZCB Spec] Smorks' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Spellbook Swap while running to your angler after Archive Guardian dies · [Thrall] once inside' },
          { roles: 'horn', step: 'Start', do: 'Both teammates visible → start the room → 1× [Obligator] Smorks → [Horn] → [Elder Maul] Bork' },
          { roles: 'frz', step: 'Start', do: '[Thrall] · get horned → specs on the Smorks → melee gear → 1× [Obligator] Smorks' },
          { roles: 'dps', step: 'Start', do: 'Get horned → specs on the Smorks → melee gear → 1× [Obligator] Smorks' },
          'Pray melee.',
        ]},
        { title: '1st Bomb', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Fire', do: '[Obligator] Smorks while dragging Bork toward **fire 1**' },
          { roles: ['frz', 'dps'], step: 'Fire', do: 'Flinch to **fire 1** and wait there for the fire attack' },
          { warn: 'Be away from the Smorks when they throw the fire.' },
          { roles: 'horn', step: 'Bomb', do: 'Fire is out: stop 1 tile before **bomb 1** → step back 2 tiles as the bomb is thrown', notes: [
            'If the bomb is sent a tile further by mistake, move Bork an additional tile and flinch from the other side.' ] },
          { roles: ['frz', 'dps'], step: 'Bomb', do: 'Fire is out: go to **bomb 1**, hitting the Smorks on the way' },
          { step: 'Down', do: '4× [Obligator] Bork → flinch his stomps → 1 more hit as they end', notes: [
            'Hit him on the 1st stunned tick. Hold your attack for 2–3 ticks if you have to.' ] },
          { roles: ['horn', 'dps'], step: 'Stomp', do: 'Tank one on Venge when flinching would cost you ticks', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'If you are too low, moth first or Venge {frz} instead.' ] },
          { roles: 'frz', step: 'Stomp', do: 'If a teammate Venged you, tank one when flinching would cost you ticks', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'If you are too low, moth first.' ] },
        ]},
        { title: '2nd Bomb', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: 'Bork names his next target in chat after the stomps. That player tanks.' },
          { step: 'Tank', do: 'Stay on Bork and drag him through the fire → stop 1 tile before **bomb 2** → 2 tiles back as the bomb is thrown', notes: ['Under 90 HP: wear Blood fury.'] },
          { step: 'Others', do: '[Obligator] Smorks from **fire 2** → **bomb 2** once the fire is thrown → 1 tile back as the bomb is thrown', notes: [
            'Smorks at ~100 HP: leave them and flinch Bork.' ] },
          { step: 'Down', do: '4× [Obligator] Bork → flinch his stomps' },
          { strip: false, step: 'Smorks', do: 'One player finishes the Smorks while Bork is stomping: agree who before the raid' },
          { roles: ['horn', 'dps'], step: 'Venge', do: 'If Bork is about to die, keep yours for Moia and Venge {frz}' },
          { step: 'End', do: 'Sip Divine ranging before he dies' },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '**Bork** 1× [Elder Maul] — with the Soulflame horn spec',
          '**Smorks** 2× [Elder Maul] (1× in smaller scales) · 4× [Ralos] hitsplats',
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '[Horn] both teammates first' },
          { spec: '**Bork** 1× [Elder Maul]' },
          { spec: '**Smorks** 2× [Elder Maul] → 1× [Ralos] · 1× [ZCB Spec]' },
          { spec: 'Surge: {dps}, before the [ZCB Spec]' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'The Smorks throw fire, then a big bomb. Get the bomb to hit Bork and he is stunned: that is when you damage him.',
          { step: 'Stomps', do: 'After the stun he stomps 4 times → stand behind the Smorks until it is over' },
          { warn: 'Never kill the Smorks first. Bork then stomps non-stop and there is nothing left to hide behind.' },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Spot', do: 'Stand so the Smorks\' fire attack damages Bork' },
          { step: 'Smorks', do: '[Asc. crossbows] them', notes: ['Aim to have them under 50% HP before the first bomb is thrown.'] },
          { step: 'Bork', do: 'While he is up: [g:ZCB] him, or [Asc. crossbows] the Smorks' },
          { warn: 'No [Scythe] on Bork while he is up.' },
          { warn: 'No [Tbow] on Bork or the Smorks.' },
          { step: 'Moths', do: 'After the 1st down, and after the Smorks\' fire attack, once you are grouped up' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: 'Flinch the Smorks with [Obligator] to speed up the bomb throw.' },
          { notSizes: '3s', tip: '{horn} horns the team (players 2, radius 3), then [Elder Maul] Bork once.' },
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
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall]' },
          { roles: 'frz', step: 'Pre', do: '[Thrall] · [Death Charge] right before the door' },
          { roles: 'horn', step: 'A', do: '[Ralos] → 2× [Asc. crossbows] undead #2 → 1× [Asc. crossbows] Moia', notes: ['If the backup Ralos is needed, send it first and skip the shot on Moia.'] },
          { roles: ['frz', 'dps'], step: 'A', do: '[ZCB Spec] → 1× [Asc. crossbows] undead #9 → 1× [Tbow] Moia → 1× [Obligator] the same undead on #1 → back to [Tbow]' },
        ]},
        { title: 'Rotation', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: '[Tbow] Moia the whole time. Move one tile each time the undead rotate, and only shoot the undead listed here.' },
          { step: 'B', do: 'Undead rotate → **B**' },
          { step: 'C', do: 'Undead rotate → **C**' },
          { roles: 'horn', step: 'D', do: 'Undead #4 respawns → 1× [Tbow] → **D** → 5× [Asc. crossbows] undead #5', notes: ['Kill it for [Death Charge].'] },
          { roles: ['frz', 'dps'], step: 'D', do: 'Undead #4 respawns → 1× [Tbow] → **D** → 1× [Obligator] the undead walking from #5 to #6 → back to [Tbow]' },
          { roles: 'horn', step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**' },
          { roles: 'frz', step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**', notes: ['Either way: [Death Charge] again.'] },
          { roles: 'dps', step: 'E', do: 'If coughing, go to the **cough** tile and cure (see Cough) · otherwise → **E**', notes: ['Either way: Spellbook Swap → [Death Charge] again.'] },
          { step: 'F', do: 'Undead rotate → **F**, or **cough 2** if still coughing', notes: ['Keep apart from a coughing teammate.'] },
          { step: '—', do: 'If she is still not enraged, kill any undead about to walk from #7 to #8' },
          { roles: ['horn', 'dps'], step: 'Venge', do: 'Off cooldown · rotate as needed · take her mage attacks on it, prayer off' },
          { roles: 'frz', step: 'Venge', do: 'When Venged, take a mage attack on it, prayer off' },
          'Use all your moths in this room.',
          'If you are a tick behind, 2× [Asc. crossbows] on Moia puts you back on cycle.',
        ]},
        { title: 'Cough', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'You', do: 'Go to the **cough** tile', notes: [
            'It comes every 8 ticks, 4 at most. Uncured it ramps: 2 → 5 → 13 → 20.',
            'If the undead rotate before it ends, use **cough 2** instead of F.' ] },
          { roles: ['horn', 'dps'], step: 'Cure', do: 'Every cough: Cure Me on yourself' },
          { roles: 'frz', step: 'Cure', do: 'Sip Sanfew on the 5', notes: ['{horn} and {dps} can also cast Cure Other on you.'] },
        ]},
        { title: 'Enrage', sizes: '3s', mode: 'efficient', blocks: [
          { step: '37%', do: 'If you are a tick or two behind, stop hitting Moia and get ready for the undead' },
          { step: '<34%', do: '2× [Asc. crossbows] undead #2', notes: ['Always the middle one first.'] },
          { roles: 'horn', step: 'Clear', do: 'Kill undead #8' },
          { roles: 'frz', step: 'Clear', do: 'Kill undead #7' },
          { roles: 'dps', step: 'Clear', do: 'Kill undead #6' },
          { roles: 'horn', step: 'Skip', do: '2× [Kisten], or [ZCB Spec] under 100 spec → [Obligator] · every Venge you have' },
          { roles: 'dps', step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator] · every Venge you have' },
          { roles: 'frz', step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator]' },
          { roles: ['horn', 'frz'], tip: 'Save your Surge potion for Xarth.' },
          { roles: 'dps', tip: 'Save your Surge potion for Ocellus P1.' },
          { step: 'End', do: 'Sip your divines before she dies' },
        ]},
        { title: "Safer Enrage — Dinh's (optional)", sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], strip: false, step: 'Bring', do: "[Dinh's], in place of your melee neck or an angler" },
          { strip: false, step: 'Clear', do: "{horn} and {dps} clear every undead with 3 [Dinh's] specs between them", notes: ['{horn} goes first with [Death Charge] up.'] },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '2× [Ralos] hitsplats',
          { notSizes: '3s', tip: 'Surge potion at the end of Moia (or save it for Xarth)' },
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '1× [Ralos] on entry: {horn}' },
          { spec: 'Backup [Ralos] from {horn} under 2 splats' },
          { spec: '2× [ZCB Spec] on entry: {frz} {dps}' },
          { spec: 'At enrage: 2× [Kisten] each, or [ZCB Spec] under 100 spec' },
          { spec: 'No Surge here' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'The undead walk clockwise around the room, one spot every 6 seconds.',
          { step: 'Blade', do: 'She teleports and attacks → pray mage for the blue blade → back to range' },
          { step: 'Cough', do: '4 coughs, and it spreads to anyone next to you → a gap of 1 tile is enough' },
          { step: 'Enrage', do: 'Under 34% HP a timer starts. When it runs out, every undead still alive hits you for about 25' },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Spot', do: '1 tile east of the most north-western tile', notes: ['So no undead spawns under you at enrage and damages you.'] },
          { step: 'Undead', do: 'Kill the middle one any time it is there' },
          { step: 'Cough', do: 'Step out, so you don\'t cough on your teammates' },
          { step: 'Enrage', do: 'Moia disappears for a moment → kill the middle undead straight away' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: "All {dps} roles [Dinh's] spec the middle skeleton once." },
          { notSizes: '3s', tip: "{dps} roles save spec to [Dinh's] Moia twice on the north or south side of her." },
          { notSizes: '3s', warn: "Never [Dinh's] a skeleton in the enrage phase." },
          { notSizes: '3s', highlight: '**Max efficiency:** clear 1–3 skeletons on one side, leave the rest alive, and use 2× [Kisten] to skip the enrage skeleton explosion.' },
        ]},
      ],
    },

    /* ── Xarth ──────────────────────────────────────────────────────── */
    {
      id: 'xarth', art: 'images/tfa/xarth.webp', focus: '50% 18%', thumb: 'images/tfa/xarth-thumb.webp',
      title: ['', 'Xarth'], subtitle: 'Room 4', icon: '🔥', group: 'Rooms',
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] on entry → Surge → [ZCB Spec]', more: {
              'Skip': '[Kisten] if Death Charge gave you the spec, otherwise [Horn]' } },
          { roles: 'frz', spec: '[ZCB Spec] on entry → [Kisten] for the skip', more: {
              'Ralos under 2 splats': 'Surge → backup [Ralos]. You then need a Death Charge for the [Kisten]' } },
          { roles: 'dps', spec: '[ZCB Spec] on entry → [Kisten] for the skip' },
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
          { step: '<500', do: 'Ignore the corpses: [Obligator] Xarth directly · every spec and Venge you have' },
          { roles: 'frz', step: 'Freeze', do: 'Freeze corpses wherever they stand, straight after an [Obligator] hit' },
          { step: 'Safe', do: 'If you are not sure, keep clearing every set until he is under 300' },
          { step: 'End', do: 'Above 10 HP with no burn: sip Divine ranging' },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          { notSizes: '3s', tip: 'Surge potion at the start of Xarth (if not used at Moia)' },
          '2× [Ralos] hitsplats',
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '1× [Ralos] on entry: {horn}' },
          { spec: 'Backup [Ralos] from {frz} under 2 splats, after a Surge' },
          { spec: '3× [ZCB Spec]: {horn} after the [Ralos] and Surge' },
          { spec: 'To finish him: [Kisten]. {horn} without the spec: [Horn]' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'He explodes 3 times. Hide behind a pillar each time: every explosion destroys the one you used, so all use the same one.',
          'After the 3rd you can melee him, and corpses start walking in to heal him.',
          'Every burn on you makes you take more damage, so share the tanking.',
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Tank', do: 'One player tanks at each pillar: {horn} → {frz} → {dps}', notes: [
            'The tank stands in front.',
            'Keep rotating the tank throughout the phase, so nobody takes too much burn damage.',
            'Swap early if the tank reaches 3/4 burn.' ] },
          { step: 'Corpses', do: '{frz} freezes them with [Undead Grasp] → everyone kills them first, with [Obligator] or [Venator bow]' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: 'Once Xarth is under 10% HP, kill the remaining corpses, then focus the boss ({frz} freezes the final corpses, then also attacks Xarth).' },
        ]},
      ],
    },

    /* ── Dagon'hai (4th room on the other route) ─────────────────────── */
    {
      id: 'dagonhai', draft: true, labels: { frz: 'Mage' }, sheet: false, credit: 'dagonhai',
      title: ['The', "Dagon'hai"], nav: "Dagon'hai", subtitle: 'Room 4 · instead of Xarth', icon: '📖', group: 'Rooms',
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'dps', spec: "Surge · [Death Charge] → [Dinh's] each set of imps", more: {
              'Gear': 'Torva top and bottom on for the spec',
              'Energy': 'enough for 3 specs, so the last imps stay alive' } },
          { roles: 'frz', spec: '[Ralos] the Elder → [Kisten]', more: { 'Under 2 splats': 'backup [Ralos]' } },
          { roles: 'horn', spec: '[Ralos] the staff monk → [Kisten]', more: { 'Under 2 splats': 'backup [Ralos]' } },
        ]},
        { title: 'Elder', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Drag', do: 'Pull the Elder next to a monk → [Obligator] both at once', notes: [
            'He walks 2 tiles when you are out of his range as he sets off, otherwise 1. He stands still while attacking or stunned.' ] },
          { step: 'Apart', do: '[Tbow] until they line up again' },
          { step: 'Stunned', do: 'Hit whoever is stunned: 15% more damage' },
        ]},
        { title: 'Spells', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'frz', step: 'Book', do: 'Standard spellbook', notes: ['**Max efficiency:** Lunar, for [Thrall] and Venge. Spellbook Swap to standard before the first shout, and again on your next hit after every spell.'] },
          { roles: 'frz', step: 'Cast', do: 'Same element as the shout: flames → Fire · flow → Water · winds → Wind · bond → Earth' },
          { roles: 'frz', step: 'Order', do: 'Elder → far monk → Elder → close monk → Elder, then repeat', notes: ['The far monk can be skipped.'] },
          { roles: ['horn', 'dps'], tip: '{frz} stuns the Elder and the close monk. The far monk can be skipped.' },
        ]},
        { title: 'Tomes', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Zamorak', do: '{horn} blocks it → move 1–3 tiles out of the fire' },
          { step: 'Bandos', do: 'Let it through: about 25 damage each → run through the shockwave' },
          { step: 'Saradomin', do: 'Let it through to heal, unless the yellow bar is at 75%: then block it' },
        ]},
        { title: 'Imps', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'dps', step: 'Clear', do: "All imps out → [Dinh's], on the Elder if he is in reach" },
          { step: 'Tank', do: 'First in orb order takes them: pray melee', notes: ['The last set stays up, so keep melee on until the room ends.'] },
          { step: 'End', do: 'Each of the three needs about 10 more damage: [Obligator] if two are lined up, otherwise [Tbow]' },
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '**Elder** 1× [Ralos]: {frz}, backup under 2 splats' },
          { spec: '**Staff monk** 1× [Ralos]: {horn}, backup under 2 splats' },
          { spec: "**Imps** [Dinh's]: {dps}, with Surge and [Death Charge]" },
          { spec: '[Kisten]: {horn} and {frz}' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'The Elder and his two monks share one health bar. Empty it 5 times to break their ritual.',
          'They charge the cauldron with spells and tomes. Each one you miss fills a quarter of its bar, and a full bar usually wipes the team.',
          'Every time you empty their health, portals open in a corner and imps come out.',
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Elder', do: 'Only he attacks. Drag him next to a monk → [Venator bow] hits both' },
          { step: 'Spells', do: '{frz} casts the element they shout: flames → Fire · flow → Water · winds → Wind · bond → Earth', notes: ['It stuns them, and they take 15% more damage.'] },
          { step: 'Tomes', do: 'Stand in the beam between the monk and the cauldron to block Zamorak and Bandos', notes: ['The others keep away from whoever blocks. Saradomin heals, so let it through if the bar has room.'] },
          { step: 'Imps', do: 'Stand next to the portals to close them · pray melee against any imps' },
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
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself → Spellbook Swap · [Thrall] as you start' },
          { roles: 'frz', step: 'Pre', do: '[Thrall] as you start' },
          { roles: 'horn', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { roles: 'frz', step: 'Start', do: '[ZCB Spec] → Ancient censer is up → [ZCB Spec] → Armadylean censer is up → 1× accurate [Tbow] → Surge' },
          { roles: 'dps', step: 'Start', do: '[ZCB Spec] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow] → Surge' },
          { roles: ['horn', 'dps'], tip: 'Agree before the fight who takes each censer.' },
        ]},
        { title: 'Corner', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Melee', do: 'He reaches the corner and drops melee prayer: melee gear → 5× [Obligator]', notes: ['Step on every crack.'] },
          { roles: 'horn', tip: 'Your Ralos opening costs you the 5th hit, unless he is already under 67%.' },
          { roles: ['horn', 'dps'], step: 'Slam', do: 'Take it on Venge if that puts him under 67%' },
        ]},
        { title: 'Middle — 67% and 25%', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Melee', do: '8× [Obligator], stepping on every crack' },
          { roles: ['horn', 'dps'], step: 'Slam', do: 'Take it on Venge when dodging would cost you a tick', notes: ['Around 60 HP or lower, wear Blood fury first.'] },
          { warn: 'Stay above 30 HP for the green special that ends this part.' },
          { step: 'After', do: 'Rapid [Tbow] → [Asc. crossbows] → [Tbow] until his next special', notes: [
            'Good damage sends him straight into the 25% special. Otherwise he walks to a corner: range him until he gets there, then repeat.' ] },
          { step: 'End', do: 'Stand opposite the Bandosian censer · fresh [Thrall] for P2' },
        ]},
        { title: '545 Opening (optional)', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Specs', do: '[Ralos] as your 1st attack' },
          { roles: ['frz', 'dps'], step: 'Specs', do: '[ZCB Spec] → 1× [Tbow] → [ZCB Spec]' },
          { step: 'Censers', do: 'One player: 1st attack → Armadylean censer → run to the Ancient censer, [Tbow] → Ancient censer → [ZCB Spec]', notes: [
            'That player starts the fight last. Easiest for {dps}.',
            'The Armadylean censer makes ranged weapons attack every 4 ticks, so click sooner than usual.' ] },
          { step: 'Corner', do: 'Melee gear after the 3rd shot → 5× [Obligator]' },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '2× [Ralos] hitsplats',
          { notSizes: '3s', tip: 'Surge potion in P1 / at the start of P2 as soon as available' },
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '1× [Ralos] at the start: {horn}' },
          { spec: 'Backup [Ralos] from {frz} under 2 splats, in place of the 2nd [ZCB Spec]' },
          { spec: '[ZCB Spec]: 1× {horn} · 2× {frz} {dps}' },
          { spec: 'Surge after the opening: {frz} {dps}' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'He walks to a corner and draws power through cracks in the floor. At 67% and 25% HP he does it in the middle of the room instead.',
          { step: 'Slam', do: 'Last crack done → 2 tiles out', notes: ['Up to 35 damage.'] },
          { warn: 'Leave the Bandosian censer for P3.' },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { roles: 'horn', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { roles: ['frz', 'dps'], step: 'Start', do: '[ZCB Spec] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { step: 'Cracks', do: 'Step on every crack so he doesn\'t heal' },
          { warn: 'Middle: stay above 30 HP for the green special that ends this part.' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: 'Double [ZCB Spec] start with the Ancient censer, then hit the Armadylean censer and do one accurate [Tbow] shot.' },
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
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Start', do: '[Elder Maul Spec] → heal up as needed → rapid [Tbow]' },
          { roles: ['frz', 'dps'], step: 'Start', do: 'Heal up as needed → 1× accurate [Tbow] → rapid [Tbow]' },
          { roles: ['horn', 'dps'], tip: '**Optional:** Venge {frz} during this phase.' },
        ]},
        { title: 'Portals', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Skip', do: 'Accurate [Tbow] → rapid [Tbow] → move in as the 2nd hit lands → back out and keep shooting', notes: [
            'Repeat for every set. Start on the skip tiles.' ] },
          { step: 'New set', do: '1× [Asc. crossbows] to stay in cycle → back to [Tbow]' },
          { warn: 'Only wave skip if you can do it perfectly.' },
        ]},
        { title: 'Team Specs', blocks: [
          { notSizes: '3s', tip: '1× [Elder Maul] (optional in duos)' },
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '1× [Elder Maul] from {horn}' },
          { spec: '{frz} {dps} hold theirs for P3' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'Purple portals fire at you, orange ones show you where it is safe. The pattern is the same every time.',
          { step: 'Move', do: 'Purple pools cover the floor → through the orange portal, all together' },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { warn: 'No [Ralos] spec here.' },
          { step: 'Waves', do: 'If you are losing ticks, learn wave skipping or get the Orange / Red / Green tiles to know where to go' },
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
          { roles: 'horn', spec: '1st hit: [Kisten], or a normal hit with the maul if you have no spec', more: {
              'Later': '[Kisten] at 90+ spec, before an untether, or in Q3 to skip the sawblade',
              'Otherwise': 'bank 90+ spec for P4' } },
          { roles: ['frz', 'dps'], spec: '[Elder Maul Spec] on the 1st hit → [Kisten] at 90+ spec, before an untether, or in Q3 to skip the sawblade', more: {
              'Otherwise': 'go into P4 with 90+ spec' } },
        ]},
        { title: 'Quadrants', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Tank', do: 'Q1 {horn} → Q2 {frz} → Q3 {dps}', notes: [
            'The tank starts on the tank tile. Everyone else stands opposite on the numbered tile (1, 2, 3) for the 10% backstab bonus.' ] },
          { step: 'Start', do: '{horn} clicks the Bandosian censer → 1st hit (see Spec) · [Thrall] · [Death Charge]', notes: [
            'Thrall and Death Charge again at the start of every quadrant.',
            'Drop void pools on the edge of the quadrant.' ] },
          { roles: ['horn', 'dps'], tip: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your [Thrall].' },
          { step: 'Insolence', do: 'Rotate clockwise with the team, mirroring the tank' },
          { step: 'Rotate', do: 'Counterclockwise, 2× [Tbow] per change', notes: [
            '1 while moving to the stepping stones, 1 from the 1st stepping stone (no line of sight from there going clockwise).',
            'Wait for him to move before the 2nd shot.',
            'Put the 2nd on accurate for +3 max hit, then back to rapid.' ] },
        ]},
        { title: 'Venge', sizes: '3s', mode: 'efficient', roles: ['horn', 'dps'], blocks: [
          { step: 'Prio', do: 'Insolence › sawblade › sweep › auto' },
          'Cast it once the special starts.',
          'If a sawblade would phase him, hold your Venge.',
          { step: 'Low HP', do: 'Under 60 with a Venge coming: Blood fury on · Saradomin censer for healing around a Venge' },
          { tip: 'Healthy: melee prayer off to reflect more damage (up to ~25 from behind him).' },
          { tip: 'If you are too low to take a Venge, Venge {frz} instead.' },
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
          { notSizes: '3s', tip: '1–2× [Elder Maul]' },
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '1st hits: 2× [Elder Maul] from {frz} {dps} · [Kisten] from {horn}' },
          { spec: 'Then [Kisten] at 90+ spec, or keep 90+ for P4' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'Four platforms. At 75%, 50% and 25% HP he destroys the one you are on, and you jump to the next.',
          { step: 'Sweep', do: 'After every 2 normal attacks → 1 tile sideways, out of its line' },
          { step: 'Sawblade', do: 'Pray melee for the spin → prayer off before the purple flash ends → pray melee again as the blade forms' },
          { step: 'Untether', do: 'He floats up → pray mage → stand under him, inside the purple border → out on its last glow' },
          { step: 'Voids', do: 'Kill them within 18 seconds or they explode' },
          { step: 'Leave', do: 'He says "Obliteration" or "Run" → jump the rocks counterclockwise straight away', notes: ['Still on the platform or the rocks when they go, and you die.'] },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Tank', do: 'Q1 {horn} → Q2 {frz} → Q3 {dps}' },
          { step: 'Start', do: '{horn} clicks the Bandosian censer → 1st hit (see Team Specs)' },
          { step: 'Spot', do: 'Always opposite the tank, for the 10% damage bonus' },
          { step: 'Pools', do: 'Drop void pools along the edges of the quadrant' },
          { step: 'Insolence', do: 'Rotate clockwise with the team on each attack, whether or not it targets you', notes: ['On a corner: 1 tile diagonal, then on to the other corner.'] },
          { step: 'Voids', do: '[Death Charge] off the Void Augmenters, Rifts and Siphons · {frz} [Shadow] on the blue Augmenters' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: '2 [Tbow] hits before rotating to the next quadrant.' },
          { notSizes: '3s', tip: 'Coordinate Death Charges.' },
          { notSizes: '3s', tip: 'Coordinate void siphon heals.' },
          { notSizes: '3s', highlight: '**Max efficiency:** rotate quadrants clockwise; the tank forces Ocellus to face away from where you jump, keeping the 10% damage bonus for the 2 [Tbow] hits.' },
        ]},
      ],
    },

    /* ── Ocellus P4 ─────────────────────────────────────────────────── */
    {
      id: 'p4', art: 'images/tfa/ocellus-p3.webp', focus: '40% 22%', thumb: 'images/tfa/ocellus-p3-thumb.webp',
      title: ['Ocellus', 'P4'], subtitle: 'Final boss · Phase 4', icon: '④', group: 'Ocellus',
      sections: [
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { spec: '[ZCB Spec] outside the damage reduction → Surge → [Kisten] in melee', more: {
              '100, no Surge': '2× [Kisten]',
              '75–99': '[ZCB Spec]',
              '50–74': '[Kisten]',
              'Option': 'ZCB as your 2nd shot leaving Q3: it lands in P4 for full damage' } },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], highlight: 'Before your HP is halved: be healthy, with an active Venge, a **thrall** summoned and Death Charge active.' },
          { roles: 'frz', highlight: 'Before your HP is halved: be healthy, with a **thrall** summoned and Death Charge active.' },
          'Cast [Death Charge] in Q3 of P3, or during a melee phase here.',
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself · if you are too low to take it, Venge {frz} instead' },
          { step: 'Melee', do: '1× [Obligator]' },
          { step: 'Range', do: 'Ranged gear → 7 hits: [Tbow], with [ZCB Spec] outside the damage reduction', notes: [
            '2 hits, then the 2-tick walk to your Soul Fragment: your damage is reduced during it.',
            'Thrall after your 1st ranged hit.' ] },
          { step: 'Melee', do: 'Collect your fragment → melee gear → Surge → [Kisten] → [Obligator]', notes: [
            'Pray against the Void Blast.' ] },
          { step: 'Again', do: 'If he lives to the next ranged phase, [Tbow] him and repeat' },
          { roles: 'frz', tip: "If he still won't die in time, clear each Void Rift before it blows up." },
          { roles: ['horn', 'dps'], tip: "Void Rifts are {frz}'s job, and only if he won't die in time." },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '[ZCB Spec] / [Kisten] on full-damage windows',
          'Surge potion during P4 (if available)',
        ]},
        { title: 'Team Specs', mode: 'casual', box: true, blocks: [
          { spec: '[ZCB Spec] outside the damage reduction' },
          { spec: 'Surge → [Kisten] in melee' },
        ]},
        { title: 'How It Works', mode: 'casual', blocks: [
          'He switches between a ranged part and a melee part until he dies.',
          { step: 'Fragment', do: 'He takes half your HP and drops it as a Soul Fragment → pick it up before the chains end', notes: ['You get the HP back. Leave it and he heals instead.'] },
          { highlight: 'Each part ends with a blast. Pray against the shape under him: wrong, and it hits up to 60 and heals him.' },
          { step: 'Melee', do: 'Blades closing in from the outside', notes: ['Looks like the mage one at first.'] },
          { step: 'Mage', do: 'A large circle pulsing, with small rays' },
          { step: 'Range', do: 'Arrows pointing outwards, appearing clockwise' },
        ]},
        { title: 'Procedure', mode: 'casual', blocks: [
          { step: 'Range', do: '2× [Tbow] Ocellus before you hit any voids', notes: ['Those first 2 shots are full damage.','After that, only hit voids once in cycle with the 2-tick [Tbow] walk.'] },
          { step: 'Venge', do: '{horn} {dps} Venge the Soul Siphon attacks that halve your HP' },
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: '[Obligator] first hit.' },
          { notSizes: '3s', tip: '[Obligator] after the 2-tick [Tbow] walk on the first available hit.' },
        ]},
      ],
    },
  ],
});
