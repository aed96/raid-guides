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
   markers (RuneLite import text) under the title.

   Blocks:
     'plain text'                          tip
     { warn: '...' }                       orange "do NOT" tip
     { highlight: '...' }                  yellow key tip
     { step: 'Label', do: '...', notes: ['...'], tips: ['...', { highlight: '...' }] }
     { spec: 'main line', more: { Label: '...' } }   (inside box: true sections)
     { placeholder: 'Coming Soon', text: '5s Bloat · Mage write-up' }
     { maul: '13', label: 'Elder Maul' }        maul-phase badge
     { gear: '4s', label: '4-Man', slots: { 'Gear Setup': 'images/mage-4s-gear.png', Inventory: null } }
                                           (null = empty slot; rows for other sizes are dimmed, not hidden)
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
  },

  roles: {
    horn: { label: 'Horn', color: 'warn' },
    frz:  { label: 'Frz',  color: 'range' },
    dps:  { label: 'DPS',  color: 'melee' },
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

    /* ── Archive Guardian ───────────────────────────────────────────── */
    {
      id: 'guardian', art: 'images/tfa/guardian.webp', focus: '50% 18%', thumb: 'images/tfa/guardian-thumb.webp',
      title: ['Archive', 'Guardian'], subtitle: 'Room 1', icon: '💀', group: 'Rooms',
      tiles: [{ label: 'Web run', url: 'https://pastebin.com/0DUBhFgB' }],
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: ['horn', 'frz'], spec: '[Ralos] → Surge → [Death Charge] off your inert → 2× [Kisten] on the down' },
          { roles: 'dps', spec: 'Hold → 2× [Kisten] on the down', more: {
              'Ralos under 3 splats': 'send a backup [Ralos], then 1× [Kisten] on the down' } },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Pre', do: 'Venge yourself + {frz} → Spellbook Swap → [Death Charge] → Spellbook Swap again for your thrall' },
          { roles: 'frz',  step: 'Pre', do: '[Death Charge] · thrall ready' },
          { roles: 'dps',  step: 'Pre', do: 'Venge yourself · Spellbook Swap for your thrall' },
          'Drop an angler near Bork door',
          { roles: 'horn', step: 'Start', do: 'Wake him from the NW corner: [Ralos] → thrall + Surge → [Asc. crossbows] NW inert until dead' },
          { roles: 'frz',  step: 'Start', do: '[Ralos] → thrall + Surge → [Asc. crossbows] SW inert until dead' },
          { roles: 'dps',  step: 'Start', do: 'Thrall → chip both west inerts with [Asc. crossbows] → boss', notes: [
            'Take neither past half, and be off both before the last hit: {horn} and {frz} need the kills for Death Charge.' ] },
          'First boss hit: take it on Venge with prayer off, then pray range.',
          { step: 'Shield', do: '[Asc. crossbows] the boss until he goes down', notes: ['Each inert takes 40% off the shield when it dies, so he can drop early. Watch the bar.'] },
          { warn: "Don't hug the boss or stand by the west start tile before he's down: mushrooms spawn on you, poison you and turn run off." },
        ]},
        { title: '1-Down', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Down', do: '5× [Obligator] → 2× [Kisten] → 1× [Obligator]', notes: [
            'Run clockwise from the west start tile: 2 hits west, then 1 each north, east and south.',
            '2nd lap: [Kisten] west and north, then the last hit.' ] },
          { roles: 'dps', tip: 'Used your backup Ralos? Replace the 2nd Kisten with a 3-tick [Obligator] hit.' },
          { roles: ['horn', 'frz'], step: '<34%', do: '[Asc. crossbows] NE inert until dead → boss' },
          { roles: 'dps', step: '<34%', do: 'Range the boss from the SE inert · Venge up for the laser' },
          { roles: 'dps', step: 'Laser', do: 'Take it alone at the SE inert: prayer off, Venge on, tick-eat as he fires', notes: [
            'Guthix rest at 103 HP or less, Armadyl brew at 109 or less. Any higher and the tick-eat fails.' ] },
          { roles: ['horn', 'frz'], tip: '{dps} takes the first laser alone at the SE inert. Any later one is yours to split.' },
          { step: '34%+', do: 'No 1-down: [Asc. crossbows] the shield again → repeat the run, starting north', notes: ['You have time for at least 3 [Obligator] hits before he gets back up.'] },
          { step: 'End', do: 'Drift to the Bork door · [Tbow] the last hit under 100 HP', notes: ['Pick up your angler as he dies, then spam the door.'] },
          'Use [Tbow] while walking to avoid losing ticks',
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          { notSizes: '3s', tip: 'Surge potion immediately after the start' },
          '4× [Ralos] hitsplats',
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          '[Asc. crossbows] on the Inert Guardians: party leader kills NW, others kill SW, then help finish NW. Aim to kill both at the same time.',
          'Prioritise [Asc. crossbows] while the Guardian is in the air; [Tbow] when needed to reposition and minimise tick loss.',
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
      tiles: [{ label: 'Fire and bomb tiles', url: 'https://pastebin.com/mRPTF0vf' }],
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'horn', spec: '[Horn] both teammates → [Elder Maul] Bork', more: { 'Horn settings': 'players 2, radius 3' } },
          { roles: 'frz', spec: 'Get horned → [Elder Maul] Smorks → ranged gear → [Ralos] Smorks' },
          { roles: 'dps', spec: 'Get horned → [Elder Maul] Smorks → ranged gear + Surge → [ZCB Spec] Smorks' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Spellbook Swap before the door · thrall once inside' },
          { roles: 'horn', step: 'Start', do: 'Both teammates visible → 1× [Obligator] Smorks → [Horn] → [Elder Maul] Bork' },
          { roles: 'frz', step: 'Start', do: 'Thrall · get horned → specs on the Smorks → melee gear → 1× [Obligator] Smorks' },
          { roles: 'dps', step: 'Start', do: 'Get horned → specs on the Smorks → melee gear → 1× [Obligator] Smorks' },
          'Pray melee.',
        ]},
        { title: '1st Bomb', sizes: '3s', mode: 'efficient', blocks: [
          { roles: 'horn', step: 'Fire', do: '[Obligator] Smorks while dragging Bork toward **fire 1**', notes: ['Faster Smorks means an earlier bomb.'] },
          { roles: ['frz', 'dps'], step: 'Fire', do: 'Flinch to **fire 1** and wait there for the fire attack' },
          { warn: "Don't be next to the Smorks when they throw the fire." },
          { roles: 'horn', step: 'Bomb', do: 'Fire is out: stop 1 tile before **bomb 1** → step back 2 tiles as the bomb is thrown', notes: [
            'If the bomb is sent a tile further by mistake, move Bork an additional tile and flinch from the other side.' ] },
          { roles: ['frz', 'dps'], step: 'Bomb', do: 'Fire is out: go to **bomb 1**, hitting the Smorks on the way' },
          { step: 'Down', do: '4× [Obligator] Bork → flinch his stomps → 1 more hit as they end', notes: [
            'Hit him on the 1st stunned tick to fit all 4. Hold your attack for 2–3 ticks if you have to.' ] },
          { roles: ['horn', 'dps'], step: 'Stomp', do: 'Take one on Venge, on a tick flinching would cost you', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'Too low? Moth first, or Venge {frz} instead.' ] },
          { roles: 'frz', step: 'Stomp', do: 'Venged by a teammate? Take one, on a tick flinching would cost you', notes: [
            'Above 60 HP: prayer off (max 52). Otherwise pray melee (max 35).',
            'Too low? Moth first.' ] },
        ]},
        { title: '2nd Bomb', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: 'Bork names his next target in chat after the stomps. That player tanks.' },
          { step: 'Tank', do: 'Stay on Bork and drag him through the fire → stop 1 tile before **bomb 2** → 2 tiles back as the bomb is thrown', notes: ['Under 90 HP: wear Blood fury.'] },
          { step: 'Others', do: '[Obligator] Smorks from **fire 2** → **bomb 2** once the fire is thrown → 1 tile back as the bomb is thrown', notes: [
            'Smorks at ~100 HP: leave them and flinch Bork.' ] },
          { step: 'Down', do: '4× [Obligator] Bork → flinch his stomps' },
          { strip: false, step: 'Smorks', do: 'One player finishes the Smorks while Bork is stomping: agree who before the raid', notes: [
            'They take 11 ticks to die and still block stomps until then. Kill them last and you wait it out.',
            '[Obligator] beats [Asc. crossbows] on them, even with no Ralos splats.' ] },
          { roles: ['horn', 'dps'], step: 'Venge', do: 'Bork about to die? Keep yours for Moia and Venge {frz}' },
          { step: 'End', do: 'Sip Divine ranging before he dies' },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '**Bork** 1× [Elder Maul] — with the Soulflame horn spec',
          '**Smorks** 2× [Elder Maul] (1× in smaller scales) · 4× [Ralos] hitsplats',
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          "Position so the Smorks' fire attack damages Bork.",
          '[Asc. crossbows] on the Smorks. Get the Smorks under 50% HP before the first bomb is thrown.',
          "Don't stand next to the Smorks when the bomb is about to be thrown.",
          { warn: "No scything Bork while he's up: [g:ZCB] mainhand Bork or [Asc. crossbows] on the Smorks." },
          "Snowy knights / sunlight moths after the 1st down and after the Smorks' fire attack, once grouped up.",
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
      tiles: [{ label: 'Rotation tiles', url: 'https://pastebin.com/eX67S5GF' }],
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] on entry → [Death Charge] off undead #5 → 2× [Kisten] at enrage', more: {
              'Under 2 splats': 'send the backup [Ralos] yourself',
              'Under 100 spec': '[ZCB Spec] at enrage instead' } },
          { roles: ['frz', 'dps'], spec: '[ZCB Spec] on entry → [Death Charge] off the undead you [Obligator] → [ZCB Spec] at enrage', more: {
              '100 spec': '2× [Kisten] at enrage instead' } },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your thrall' },
          { roles: 'frz', step: 'Pre', do: 'Thrall · [Death Charge] right before the door' },
          { roles: 'horn', step: 'A', do: '[Ralos] → 2× [Asc. crossbows] undead #2 → 1× [Asc. crossbows] Moia', notes: ['Backup Ralos needed? Send it first and skip the shot on Moia.'] },
          { roles: ['frz', 'dps'], step: 'A', do: '[ZCB Spec] → 1× [Asc. crossbows] undead #9 → 1× [Tbow] Moia → 1× [Obligator] the same undead on #1 → back to [Tbow]', notes: ['It walks from #9 to #1 as you shoot Moia.'] },
        ]},
        { title: 'Rotation', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: '[Tbow] Moia the whole time. Move one tile each time the undead rotate, and only shoot the undead listed here.' },
          { roles: 'horn', step: 'B', do: '1× [Tbow] → step to **B**' },
          { roles: 'horn', step: 'C', do: 'Undead rotate → **C**' },
          { roles: ['frz', 'dps'], step: 'C', do: 'Undead rotate → straight from **A** to **C**' },
          { step: 'D', do: 'Undead rotate → **D**' },
          { roles: 'horn', step: 'E', do: 'Undead #4 respawns → 1× [Tbow] → **E** → 5× [Asc. crossbows] undead #5', notes: ['Get the kill: this is your [Death Charge].'] },
          { roles: ['frz', 'dps'], step: 'E', do: 'Undead #4 respawns → 1× [Tbow] → **E** → 1× [Obligator] the undead walking from #5 to #6 → back to [Tbow]' },
          { roles: 'horn', step: 'F', do: 'Coughing? Go to the **cough** tile and cure (see Cough). No cough → **F**' },
          { roles: 'frz', step: 'F', do: 'Coughing? Go to the **cough** tile and cure (see Cough). No cough → **F**', notes: ['Either way: [Death Charge] again.'] },
          { roles: 'dps', step: 'F', do: 'Coughing? Go to the **cough** tile and cure (see Cough). No cough → **F**', notes: ['Either way: Spellbook Swap → [Death Charge] again.'] },
          { step: 'G', do: 'Undead rotate → **G**, or **cough 2** if still coughing', notes: ['Keep apart from a coughing teammate.'] },
          { step: '—', do: 'Still not enraged? Kill any undead about to walk from #7 to #8' },
          { roles: ['horn', 'dps'], step: 'Venge', do: 'Off cooldown · take her mage attacks on it, prayer off', notes: ['{frz} next whenever yours is already up.'] },
          { roles: 'frz', step: 'Venge', do: 'Venged by a teammate? Take a mage attack on it, prayer off' },
          'Use all your moths in this room. The supply trader is next.',
          'A tick behind? 2× [Asc. crossbows] on Moia puts you back on cycle.',
        ]},
        { title: 'Cough', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'You', do: 'Go to the **cough** tile', notes: [
            'It comes every 8 ticks, 4 at most. Uncured it ramps: 2 → 5 → 13 → 20.',
            'Undead rotate before it ends? Use **cough 2** instead of G.' ] },
          { roles: ['horn', 'dps'], step: 'Cure', do: 'Every cough: Cure Me on yourself' },
          { roles: 'frz', step: 'Cure', do: 'Sip Sanfew on the 5, not on every cough', notes: ['Your doses are limited. {horn} and {dps} can also cast Cure Other on you.'] },
        ]},
        { title: 'Enrage', sizes: '3s', mode: 'efficient', blocks: [
          { step: '37%', do: 'A tick or two behind? Stop hitting Moia and get ready for the undead', notes: ['Hits that land after she drops under 34% are wasted.'] },
          { step: '<34%', do: '2× [Asc. crossbows] undead #2', notes: ['Always the middle one first. Left alive, it heals her for its HP + 80.'] },
          { roles: 'horn', step: 'Clear', do: 'Kill undead #8' },
          { roles: 'frz', step: 'Clear', do: 'Kill undead #7' },
          { roles: 'dps', step: 'Clear', do: 'Kill undead #6' },
          { roles: 'horn', step: 'Skip', do: '2× [Kisten], or [ZCB Spec] under 100 spec → [Obligator] · every Venge you have' },
          { roles: 'dps', step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator] · every Venge you have' },
          { roles: 'frz', step: 'Skip', do: '[ZCB Spec] or 2× [Kisten] → [Obligator]' },
          { warn: 'Do not use your Surge potion here.' },
          { step: 'End', do: 'Sip your divines before she dies', notes: ['Her death animation is short.'] },
        ]},
        { title: "Safer Enrage — Dinh's (optional)", sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], strip: false, step: 'Bring', do: "[Dinh's], in place of your melee neck or an angler" },
          { strip: false, step: 'Clear', do: "{horn} and {dps} clear every undead with 3 [Dinh's] specs between them", notes: ['{horn} goes first with [Death Charge] up: the kills pay for the 2nd spec.'] },
          'Slower, but far less likely to wipe.',
        ]},
        { title: 'RuneLite', sizes: '3s', mode: 'efficient', blocks: [
          'Custom Menu Swaps: left-click attacks Moia first. Add under custom swaps: `attack,moia*,quick-use,archive transporter`',
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '2× [Ralos] hitsplats',
          { notSizes: '3s', tip: 'Surge potion at the end of Moia (or save it for Xarth)' },
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          'Start one tile east of the most north-western tile — stops a skeleton damaging you if it spawns under you for enrage.',
          "Kill the middle skeleton any time it's there.",
          'Clear the middle skeleton promptly when enrage starts and Moia disappears temporarily.',
          "Step out for Cough so you don't cough your teammates.",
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
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] on entry → Surge → [ZCB Spec]', more: {
              'Skip': '[Kisten] if Death Charge gave you the spec, otherwise [Horn]' } },
          { roles: 'frz', spec: '[ZCB Spec] on entry → [Kisten] for the skip', more: {
              'Ralos under 2 splats': 'Surge → backup [Ralos]. You then need a Death Charge for the [Kisten]' } },
          { roles: 'dps', spec: '[ZCB Spec] on entry → [Kisten] for the skip' },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself → Spellbook Swap for your thrall' },
          { roles: 'frz', step: 'Pre', do: 'Mark of Darkness · set autocast to [Undead Grasp]' },
          { roles: 'horn', step: 'Start', do: '[Ralos] → Surge → [ZCB Spec] · thrall once it is up', notes: ['Tell {frz} how many splats you got.'] },
          { roles: 'frz', step: 'Start', do: '[ZCB Spec] · thrall once it is up', notes: ['Wait for {horn} to call the splats.'] },
          { roles: 'dps', step: 'Start', do: '[ZCB Spec] · thrall once it is up' },
        ]},
        { title: 'Pillars', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Boss', do: '[Tbow] Xarth · pray mage' },
          { step: 'Tank', do: 'One pillar each: {horn} → {frz} → {dps}', notes: [
            'He targets whoever is closest, so the tank stands in front.',
            'Swap early if the tank reaches 3/4 burn.' ] },
          { roles: ['horn', 'dps'], step: 'Bind 1', do: 'Venge as he binds you → dodge the fireballs → take the explosion', notes: [
            'Only when healthy. Low? Use the pillar and take a mage hit on Venge later.',
            'Armadyl brew back up afterwards.' ] },
          { roles: 'frz', step: 'Binds', do: 'Get behind the pillar every time' },
          { roles: ['horn', 'dps'], step: 'Bind 2–3', do: 'Get behind the pillar' },
          { roles: ['horn', 'dps'], step: 'Pillar 2', do: 'As it goes down: Spellbook Swap → [Death Charge]', notes: ['Any earlier and it runs out before melee.'] },
          { roles: 'frz', step: 'Pillar 2', do: 'As it goes down: [Death Charge]', notes: ['Any earlier and it runs out before melee.'] },
          { step: 'Repot', do: 'Super restore + Divine super combat while the 3rd pillar still stands' },
          'Burn: 20 ticks, restarted by every new one. It never clears next to fire or a corpse.',
        ]},
        { title: 'Melee', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Start', do: 'Melee gear as the 3rd pillar falls · pray range · [Obligator]-flinch Xarth' },
          { roles: 'frz', step: 'Freeze', do: '[Undead Grasp] the 1st corpse as it gets into his melee range, the 2nd when it is 1 tile from him', notes: [
            'Between sets: 3× [Obligator], then 1× 3-tick [Obligator].' ] },
          { step: 'Corpses', do: '[Obligator] through the corpse so Xarth takes the hit too' },
          { roles: ['horn', 'dps'], step: 'Melee hit', do: 'Above 50 HP: take it on Venge. Otherwise flick melee when his attack lines up with yours' },
          { roles: 'frz', step: 'Melee hit', do: 'Flick melee when his attack lines up with yours', notes: ['Venged by a teammate and above 50 HP? Take it.'] },
          { warn: 'A melee hit makes you bleed as you move. Back off a single tile at most.' },
          'Rancour while healthy, Blood fury when low.',
          'Optional: 2 corpses leaked? Stand behind a teammate to block most of the damage. Everyone still burns.',
        ]},
        { title: 'Skip', sizes: '3s', mode: 'efficient', blocks: [
          { step: '<500', do: 'Ignore the corpses: [Obligator] Xarth directly · every spec and Venge you have', notes: [
            'Hitting through a corpse drops your max from about 61 to 51.' ] },
          { roles: 'frz', step: 'Freeze', do: 'Freeze corpses wherever they stand, straight after an [Obligator] hit' },
          { step: 'Safe', do: 'Not sure? Keep clearing every set until he is under 300' },
          { step: 'End', do: 'Above 10 HP with no burn: sip Divine ranging' },
        ]},
        { title: 'RuneLite', sizes: '3s', mode: 'efficient', blocks: [
          'Custom Menu Swaps: left-click attacks corpses before Xarth. Add under custom swaps: `attack,corpse*,attack,xarth*`',
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          { notSizes: '3s', tip: 'Surge potion at the start of Xarth (if not used at Moia)' },
          '2× [Ralos] hitsplats',
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          'Swap tanks frequently to reduce overall burn damage.',
          'Prioritise corpses with [Obligator] or [Venator bow].',
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: 'Once Xarth is under 10% HP, kill the remaining corpses, then focus the boss ({frz} freezes the final corpses, then also attacks Xarth).' },
        ]},
      ],
    },

    /* ── Ocellus P1 ─────────────────────────────────────────────────── */
    {
      id: 'p1', art: 'images/tfa/ocellus.webp', focus: '40% 12%',
      title: ['Ocellus', 'P1'], subtitle: 'Final boss · Phase 1', icon: '①', group: 'Ocellus',
      tiles: [{ label: 'Ocellus tiles', url: 'https://pastebin.com/sTYVH53u' }],
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'horn', spec: '[Ralos] → [ZCB Spec]', more: { 'Censers': 'Ancient before the ZCB, Armadylean after it' } },
          { roles: 'frz', spec: '[ZCB Spec] → [ZCB Spec] → Surge', more: {
              'Ralos under 2 splats': 'backup [Ralos] in place of the 2nd ZCB, then no spec until P3' } },
          { roles: 'dps', spec: '[ZCB Spec] → [ZCB Spec] → Surge', more: { 'Censers': 'Ancient between the ZCBs, Armadylean after the 2nd' } },
        ]},
        { title: 'Entry', sizes: '3s', mode: 'efficient', blocks: [
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself → Spellbook Swap · thrall as you start' },
          { roles: 'frz', step: 'Pre', do: 'Thrall as you start' },
          { roles: 'horn', step: 'Start', do: '[Ralos] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow]' },
          { roles: 'frz', step: 'Start', do: '[ZCB Spec] → Ancient censer is up → [ZCB Spec] → Armadylean censer is up → 1× accurate [Tbow] → Surge' },
          { roles: 'dps', step: 'Start', do: '[ZCB Spec] → Ancient censer → [ZCB Spec] → Armadylean censer → 1× accurate [Tbow] → Surge' },
          { roles: ['horn', 'dps'], tip: 'Each censer needs one click: agree before the fight which of you takes each one.' },
        ]},
        { title: 'Corner', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Melee', do: 'He reaches the corner and drops melee prayer: melee gear → 5× [Obligator]', notes: ['Step on every crack, or he heals.'] },
          { roles: 'horn', tip: 'Your Ralos opening costs you the 5th hit, unless he is already under 67%.' },
          { roles: ['horn', 'dps'], step: 'Slam', do: 'Take it on Venge if that puts him under 67%' },
        ]},
        { title: 'Middle — 67% and 25%', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Melee', do: '8× [Obligator], stepping on every crack' },
          { roles: ['horn', 'dps'], step: 'Slam', do: 'Take it on Venge when dodging would cost you a tick', notes: ['Around 60 HP or lower? Wear Blood fury first.'] },
          { warn: 'Stay above 30 HP for the green special that ends this part.' },
          { step: 'After', do: 'Rapid [Tbow] → [Asc. crossbows] → [Tbow] until his next special', notes: [
            'Good damage sends him straight into the 25% special. Otherwise he walks to a corner: range him until he gets there, then repeat.' ] },
          { step: 'End', do: 'Stand opposite the Bandosian censer · fresh thrall for P2' },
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
        { title: 'Casual', mode: 'casual', blocks: [
          'Step on all cracks in the floor to stop Ocellus healing.',
          { strip: false, tip: 'Weapon DPS, best › worst: [Obligator] › [Asc. crossbows] › [Tbow] / [BP] › [Scythe] / [Inq mace] › [Soulreaper axe] › [Emberlight] › [Bludgeon] / [Hasta]' },
          'Missing ticks or missing cracks? Then [Asc. crossbows] are better DPS than [Obligator].',
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: 'Double [ZCB Spec] start with the Ancient censer, then hit the Armadylean censer and do one accurate [Tbow] shot.' },
        ]},
      ],
    },

    /* ── Ocellus P2 ─────────────────────────────────────────────────── */
    {
      id: 'p2', art: 'images/tfa/ocellus.webp', focus: '40% 12%',
      title: ['Ocellus', 'P2'], subtitle: 'Final boss · Phase 2 — portal waves', icon: '②', group: 'Ocellus',
      tiles: [{ label: 'Ocellus tiles', url: 'https://pastebin.com/sTYVH53u' }],
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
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
          { warn: "Wave skipping costs 0 ticks, but messing it up means less HP for Venge bombing in P3. Don't ego it if you can't do it perfectly." },
          "Can't skip yet? Any route works if it loses no ticks.",
        ]},
        { title: 'Team Specs', blocks: [
          { notSizes: '3s', tip: '1× [Elder Maul] (optional in duos)' },
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          { warn: 'Do not [Ralos] spec.' },
          'Losing ticks? Learn wave skipping, or use the Orange / Red / Green tiles to know where to go.',
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          'Minimal tick loss or wave skip.',
        ]},
      ],
    },

    /* ── Ocellus P3 ─────────────────────────────────────────────────── */
    {
      id: 'p3', art: 'images/tfa/ocellus.webp', focus: '40% 12%',
      title: ['Ocellus', 'P3'], subtitle: 'Final boss · Phase 3 — platforms', icon: '③', group: 'Ocellus',
      tiles: [{ label: 'Ocellus tiles', url: 'https://pastebin.com/sTYVH53u' }],
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'horn', spec: '1st hit: [Kisten], or a normal hit with the maul if you have no spec', more: {
              'Why the maul': 'the Bandosian censer makes your next hit a max hit, and the maul maxes higher than [Obligator]',
              'Later': '[Kisten] at 90+ spec, before an untether, or in Q3 to skip the sawblade',
              'Otherwise': 'bank 90+ spec for P4' } },
          { roles: ['frz', 'dps'], spec: '[Elder Maul Spec] on the 1st hit → [Kisten] at 90+ spec, before an untether, or in Q3 to skip the sawblade', more: {
              'Otherwise': 'go into P4 with 90+ spec' } },
        ]},
        { title: 'Quadrants', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Tank', do: 'Q1 {horn} → Q2 {frz} → Q3 {dps}', notes: [
            'The tank starts on the tank tile. Everyone else stands opposite on the numbered tile (1, 2, 3) for the 10% backstab bonus.' ] },
          'Preposition the tank so the others get the 10% damage buff immediately.',
          { step: 'Start', do: 'Bandosian censer → 1st hit (see Spec) · thrall · [Death Charge]', notes: [
            'Thrall and Death Charge again at the start of every quadrant.',
            'Drop void pools on the edge of the quadrant, never next to him.' ] },
          { roles: ['horn', 'dps'], tip: 'Spellbook Swap → [Death Charge] → Spellbook Swap again for your thrall.' },
          { step: 'Insolence', do: 'Rotate clockwise with the team, mirroring the tank, so you stay behind him' },
          { step: 'Rotate', do: 'Counterclockwise, 2× [Tbow] per change', notes: [
            '1 while moving to the stepping stones, 1 from the 1st stepping stone (no line of sight from there going clockwise).',
            'Put the 2nd on accurate for +3 max hit, then back to rapid.',
            "These shots do a lot of damage — don't skip them." ] },
        ]},
        { title: 'Venge', sizes: '3s', mode: 'efficient', roles: ['horn', 'dps'], blocks: [
          { step: 'Prio', do: 'Insolence › sawblade › sweep › auto' },
          'Cast it once the special starts. On cooldown it goes to an auto and is wasted.',
          { warn: "Don't Venge a sawblade that would phase him. It costs you several [Obligator] hits and makes everyone late to [Tbow]." },
          { step: 'Low HP', do: 'Under 60 with a Venge coming: Blood fury on · Saradomin censer for healing around a Venge' },
          { tip: 'Healthy: melee prayer off to reflect more damage (up to ~25 from behind him).' },
          { tip: 'Too low to take a Venge? Venge {frz} instead.' },
        ]},
        { title: 'Voids', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Blue', do: 'Void Augmenter: {frz} 3-way [Shadow], even while tanking' },
          { step: 'Green', do: 'Void Siphon: {horn}, or {dps} when Horn tanks → stand between it and him → 1× [Tbow]', notes: [
            'Blocking it heals you. At full HP, Heal Other a teammate.',
            'The kill heals 22: leave it to whoever is lowest.' ] },
          { step: 'Purple', do: 'Void Rift: {dps}, or {horn} when DPS tanks → 2× [Asc. crossbows] → [Obligator] straight away for a 1-tick hit', notes: [
            'Shoot from 5 tiles or closer, or the 1-tick hit fails. Leaving the backstab spot for it is still worth it.',
            'Back behind him right after.' ] },
        ]},
        { title: 'Team Specs', blocks: [
          { notSizes: '3s', tip: '1–2× [Elder Maul]' },
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          'Always stand opposite the tank for the 10% damage bonus.',
          'Drop void pools along the edges of the quadrant.',
          'Insolence: rotate clockwise with the team on each attack, whether or not it targets you. On a corner, step 1 tile diagonal, then continue to the other corner.',
          '[Death Charge] void augmenters, void rifts and void siphons.',
          '{frz} [Shadow] the blue void augmenters.',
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
      id: 'p4', art: 'images/tfa/ocellus.webp', focus: '40% 12%',
      title: ['Ocellus', 'P4'], subtitle: 'Final boss · Phase 4', icon: '④', group: 'Ocellus',
      sections: [
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { spec: '[ZCB Spec] as ranged hit 2 or 7 → Surge → [Kisten] in melee', more: {
              '100 + Surge': '[ZCB Spec] → Surge → [Kisten]',
              '100, no Surge': '2× [Kisten]',
              '75–99': '[ZCB Spec]',
              '50–74': '[Kisten]',
              'Never': 'during the 2-tick part',
              'Option': 'ZCB as your 2nd shot leaving Q3: it lands in P4 for full damage' } },
        ]},
        { title: 'Procedure', sizes: '3s', mode: 'efficient', blocks: [
          { highlight: 'Before your HP is halved: be healthy, with an active Venge, a **thrall** summoned and Death Charge active.' },
          'Cast [Death Charge] in Q3 of P3, or during a melee phase here.',
          { roles: ['horn', 'dps'], step: 'Pre', do: 'Venge yourself · too low to take it? Venge {frz} instead' },
          { step: 'Melee', do: '1× [Obligator]' },
          { step: 'Range', do: 'Ranged gear → 7 hits: [Tbow], with [ZCB Spec] as hit 2 or 7', notes: [
            '2 hits, then the 2-tick walk to your Soul Fragment.',
            'Thrall after your 1st ranged hit.',
            'Soul Siphon halves your HP: Venge it.' ] },
          { step: 'Melee', do: 'Collect your fragment → melee gear → Surge → [Kisten] → [Obligator]', notes: [
            'Pray against the Void Blast. A fragment left behind heals him.' ] },
          { step: 'Again', do: 'Not dead by the next ranged phase? [Tbow] him and repeat' },
          { roles: 'frz', tip: "He still won't die in time? Clear each Void Rift before it blows up." },
          { roles: ['horn', 'dps'], tip: "Void Rifts are {frz}'s job, and only if he won't die in time." },
        ]},
        { title: 'Team Specs', notSizes: '3s', blocks: [
          '[ZCB Spec] / [Kisten] on full-damage windows',
          'Surge potion during P4 (if available)',
        ]},
        { title: 'Casual', mode: 'casual', blocks: [
          "Wait to hit voids until you've hit Ocellus with [Tbow] twice — these first 2 shots are full damage.",
          'Only hit voids once per cycle with the 2-tick [Tbow] walk.',
          '{dps} Venge the Soul Siphon attacks Ocellus sends out that halve your HP.',
        ]},
        { title: 'Efficient', mode: 'efficient', blocks: [
          { notSizes: '3s', tip: '[Obligator] first hit.' },
          { notSizes: '3s', tip: '[Obligator] after the 2-tick [Tbow] walk on the first available hit.' },
        ]},
      ],
    },

    /* ── Standards ──────────────────────────────────────────────────── */
    {
      id: 'standards', title: ['Procedure', 'Standards'], nav: 'Standards', subtitle: 'Expected throughout the raid', icon: '📋', group: 'Setup', kind: 'setup',
      sections: [
        { title: 'Roles', sizes: '3s', box: true, blocks: [
          { spec: '{horn} · {frz} · {dps}', more: { 'Orb order': 'Horn → Frz → DPS' } },
        ]},
        { title: 'Spellbooks', sizes: '3s', blocks: [
          '{horn} {dps} Lunar, with runes for Spellbook Swap, Vengeance, thralls and Death Charge: Death, Aether, Astral, Law, Blood and Lava.',
          '{frz} Arceuus, with Blood, Aether, Fire and Death runes.',
          'Venging a teammate? {frz} first, since they have no Vengeance of their own.',
        ]},
        { title: 'Gear', sizes: '3s', blocks: [
          "{frz} Freeze with [Undead Grasp] in **Inquisitor's**, with the 3-way (Purging staff, Ancestral robe top, Confliction gauntlets) and **Mark of Darkness**. That guarantees the freeze; Augury is not needed.",
          "{frz} Bring a [Tumeken's shadow].",
          '{horn} Soulflame horn settings: Players 2, Radius 3.',
          'Full 8-way swap with the Venator ring. Leave the Lightbearer in the bank.',
          'Rancour as your main amulet.',
        ]},
        { title: 'Supplies', sizes: '3s', blocks: [
          'Surge potion.',
          'Divine super combat and Divine ranging: stay potted.',
          '1–2 snowy knight or sunlight moth mixes (2-dose).',
        ]},
        { title: 'Plugins', sizes: '3s', blocks: [
          { highlight: 'Install **Better Party Def** (Plugin Hub).' },
          '**Optional:** Radius Markers, to see the 5-tile range for purple voids in Ocellus P3.',
        ]},
        { title: 'Everyone', notSizes: '3s', blocks: [
          '{dps} Lunar spellbook with runes for Spellbook Swap, Vengeance, Thralls and Death Charge.',
          "{frz} Purging staff, Ancestral robe top, Confliction gauntlets and Tumeken's shadow. Freeze with [Undead Grasp].",
          'Rancour — and primarily use it (especially Scythe users).',
          'Venging a teammate? {frz} first, since they have no Vengeance of their own.',
          'Surge potion.',
          'Scale-specific and room-specific spec procedure.',
          'Stay potted with Divine super combat and Divine ranging potions.',
          'Full 8-way swap including Venator ring (bank the Lightbearer).',
          'Bring 1–2 snowy knight or sunlight moth mixes (2-dose).',
          { highlight: 'Install the **Better Party Def** plugin (Plugin Hub).' },
        ]},
      ],
    },

    /* ── Gear & Inv ─────────────────────────────────────────────────── */
    {
      id: 'gear', title: ['Gear', '& Inventory'], nav: 'Gear & Inv', icon: '🎒', thumb: 'images/gear-thumb.png', group: 'Setup', kind: 'setup',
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
      ],
    },
  ],
});
