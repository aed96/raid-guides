/* ═══ Theatre of Blood ════════════════════════════════════════════════════
   Ported from the hand-written tob-guide.html. Authoring format: see the
   top of raids/tfa.js. Sections shared by several roles are written once
   with a roles: list - edit that one copy, not one per role.

   Role keys are the old data-role keys (labels vary by size):
     mage  = Mage (3s) / SFrz      mfrz  = NFrz
     rdps  = RDPS                  mdps  = MDPS / MDPS 1 (5s)
     mdps2 = MDPS 2, 5s only. A room with no mdps2 content shows MDPS 1's
             with a "Same as" banner (roleFallback); that is only Gear & Inv
             now. In every other room, a line for the meleers has to name
             mdps2 too, or MDPS 2 does not see it. */

registerRaid({
  id: 'tob',
  name: 'Theatre of Blood',
  short: 'ToB',

  // Placeholders: put the clan or author in name, and a link in url if there is one
  sources: {
    main: { name: null, for: 'All rooms', url: null },
    basics: { name: null, for: 'Casual: How It Works', url: null },
    nylo3: { name: null, for: 'Nylocas waves, 3s', url: 'https://blert.io/guides/tob/nylocas/trio' },
  },

  roles: {
    mage:  { label: 'Mage',  color: 'range', book: 'ancient' },
    mfrz:  { label: 'NFrz',  color: 'mage',  book: 'ancient' },
    rdps:  { label: 'RDPS',  color: 'green', book: 'lunar' },
    mdps:  { label: 'MDPS',  color: 'melee', book: 'lunar' },
    mdps2: { label: 'MDPS 2', color: 'melee', book: 'lunar' },
  },
  sizes: {
    '3s': { roles: ['mage', 'rdps', 'mdps'] },
    '4s': { roles: ['mage', 'mfrz', 'rdps', 'mdps'],          labels: { mage: 'SFrz' } },
    '5s': { roles: ['mage', 'mfrz', 'rdps', 'mdps', 'mdps2'], labels: { mage: 'SFrz', mdps: 'MDPS 1' } },
  },
  roleFallback: { mdps2: 'mdps' },
  /* Casual exists for every size. A section with no mode shows in both. Casual follows the clan's standards:
     the same procedure as Efficient, except Bloat (two downs) and Verzik P1 (416), plus basics cards */
  modes: [
    { id: 'casual',    label: 'Casual' },
    { id: 'efficient', label: 'Efficient' },
  ],
  defaultMode: 'efficient',
  defaultSize: '4s',

  rooms: [
    /* ── Gear & Inv ────────────────────────────────────────────────── */
    {
      /* No setups in Casual for now, in any size (the user, 2027-01-02) */
      id: "gear", title: ["Gear", "& Inventory"], nav: "Gear & Inv", icon: "🎒", thumb: "images/gear-thumb.png", group: "Setup", kind: 'setup',
      sections: [
        { roles: "mage", blocks: [
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/mage-4s-gear.png", Inventory: "images/tob/gear/mage-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-ancient.png" } },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          /* 5s: same setup as 4s (the user, 2026-12-27) */
          { gear: "5s", mode: 'efficient', label: "5s", slots: { "Gear Setup": "images/tob/gear/mage-4s-gear.png", Inventory: "images/tob/gear/mage-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-ancient.png" } },
          { gear: "5s", mode: 'casual', label: "5s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", mode: 'efficient', label: "3s", slots: { "Gear Setup": "images/tob/gear/mage-3s-gear.png", Inventory: "images/tob/gear/mage-3s-inv.png", "Rune Pouch": null } },
          { gear: "3s", mode: 'casual', label: "3s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: ["mdps", "mdps2"], blocks: [
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/mdps-4s-gear.png", Inventory: "images/tob/gear/mdps-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" } },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", mode: 'efficient', label: "5s", slots: { "Gear Setup": "images/tob/gear/mdps-5s-gear.png", Inventory: "images/tob/gear/mdps-5s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" } },
          { gear: "5s", mode: 'casual', label: "5s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", mode: 'efficient', label: "3s", slots: { "Gear Setup": "images/tob/gear/mdps-3s-gear.png", Inventory: "images/tob/gear/mdps-3s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" } },
          { gear: "3s", mode: 'casual', label: "3s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "mfrz", blocks: [
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/mfrz-4s-gear.png", Inventory: "images/tob/gear/mfrz-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-ancient.png" } },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          /* 5s: same setup as 4s (the user, 2026-12-27) */
          { gear: "5s", mode: 'efficient', label: "5s", slots: { "Gear Setup": "images/tob/gear/mfrz-4s-gear.png", Inventory: "images/tob/gear/mfrz-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-ancient.png" } },
          { gear: "5s", mode: 'casual', label: "5s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "rdps", blocks: [
          /* the screenshot has the phoenix necklaces, so it is the Efficient setup */
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/rdps-4s-gear.png", Inventory: "images/tob/gear/rdps-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" }, setup: 'https://pastebin.com/ucvA5BNc' },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          /* 5s: same setup as 4s (the user, 2026-12-27) */
          { gear: "5s", mode: 'efficient', label: "5s", slots: { "Gear Setup": "images/tob/gear/rdps-4s-gear.png", Inventory: "images/tob/gear/rdps-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" }, setup: 'https://pastebin.com/ucvA5BNc' },
          { gear: "5s", mode: 'casual', label: "5s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", mode: 'efficient', label: "3s", slots: { "Gear Setup": "images/tob/gear/rdps-3s-gear.png", Inventory: "images/tob/gear/rdps-3s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" } },
          { gear: "3s", mode: 'casual', label: "3s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { title: 'Plugins', blocks: [
          '**ToB QoL** (Maiden): Display Crab Proc on · Display Crab Health: Hitpoints',
          '**ToB QoL** (Nylocas): Instance Timer on',
          { highlight: '**Nyloer** (Nylocas): a must-have. Its dim presets darken the nylos from older waves, so you see which ones to kill. Set it up as in Nyloer Preset.' },
          '**ToB QoL** (Sotetseg): Instance Timer: Both · Hide White Screen on · Show Chosen Text on',
          '**ToB QoL** (Xarpus): Instance Timer on',
          '**ToB QoL** (Verzik): Verzik Reds Health Overlay on',
          '**ToB QoL** (Time Tracking): Display Room Times: All · Display Splits on',
          { roles: ['mage', 'mfrz'], tip: '**ToB Predicted Hit** (Maiden): Maiden Live HP on · Update on tick only on · Sync hits off · Update Threshold 0.1' },
          '**Phoenix Necklace Jingle** (Bloat): plays a sound when your necklace procs.',
          '**Radius Markers** (Nylocas): shows where the smalls split out of a big. Import: `https://pastebin.com/MhTJK0hN`',
          '**Better NPC Highlight** (Nylocas): an alternative to Radius Markers.',
          '**Advanced Raid Tracker:** a tick-by-tick breakdown of each room.',
        ]},
        /* From the user's own presets (2026-12-26). W, Off, Execution Tick, Smalls and Bigs are the plugin's column names */
        { title: 'Nyloer Preset', blocks: [
          { step: 'Open', do: 'Side panel → Dim → ⚙ → **+ New** → add 3 rows' },
          { step: 'Every row', do: 'Off **0** · Smalls on · Bigs off' },
          { step: 'Row 1', do: 'W **14** · Execution Tick **18**, **0**' },
          { step: 'Row 2', do: 'W **22** · Execution Tick **22**, **0**' },
          { sizes: '3s', step: 'Row 3', do: 'W **28** · Execution Tick **28**, **0**' },
          { sizes: '4s', step: 'Row 3', do: 'W **27** · Execution Tick **27**, **0**' },
          { sizes: '5s', step: 'Row 3', do: 'W **26** · Execution Tick **28**, **0**' },
        ]},
      ],
    },


    /* ── Maiden ────────────────────────────────────────────────────── */
    {
      id: "maiden", art: 'images/tob/maiden.webp', focus: '50% 0%', thumb: 'images/tob/maiden-thumb.webp',
      title: ["Maiden", "of Sugadinti"], nav: "Maiden", subtitle: "Room 1", icon: "⚔", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style */
        /* Casual adds these two cards; the procedure below them is the same in both modes (the user, 2026-12-22) */
        { title: 'How It Works', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Aggro', do: 'She attacks the closest player every 10 ticks', notes: [
            'The tiles along her north and east sides count as 1 tile closer than her south and west sides.',
            'At the same distance, she picks whoever is higher in orb order.' ] },
          { step: 'Hit', do: 'Magic damage → pray mage to halve it', notes: ['It can also drain your stats.'] },
          { step: 'Blood', do: 'Some attacks throw blood on the floor → move 3 tiles', notes: ['Standing in it makes a blood spawn more likely.', 'Keep the north-east corner clear.'] },
          { sizes: ['3s', '5s'], step: 'Crabs', do: 'At 70%, 50% and 30% HP, crabs spawn and walk to her', notes: ['Each one that reaches her heals her for double the HP it has left.'] },
          { sizes: '4s', step: 'Crabs', do: 'At 70%, 50% and 30% HP, 8 crabs spawn and walk to her', notes: ['Each one that reaches her heals her for double the HP it has left.'] },
          { sizes: ['3s', '4s'], step: 'Names', do: 'S1, S2, S3 in the south · N1, N2, N3 in the north · 4s on both sides', notes: ['Which ones spawn is random.'] },
          { sizes: '5s', step: 'Names', do: 'S1, S2, S3 in the south · N1, N2, N3 in the north · 4s on both sides' },
        ]},
        { title: 'Tanking', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { roles: 'rdps', step: 'Spot', do: 'Her south-east corner' },
          { roles: 'mdps', step: 'Spot', do: 'Her north-east corner' },
          { roles: 'mdps2', step: 'Spot', do: 'North, with {mdps}' },
          { roles: 'rdps', step: 'Venge', do: 'Once your Venge is up, walk to her east side → take the hit with prayer off → back south' },
          { notSizes: '5s', roles: 'mdps', step: 'Venge', do: 'Once your Venge is up, take the hit with prayer off · otherwise step back for {rdps}' },
          { sizes: '5s', roles: 'mdps', step: 'Venge', do: 'Once your Venge is up, take the hit with prayer off · otherwise step back for {mdps2} or {rdps}' },
          { roles: 'mdps2', step: 'Venge', do: 'Once your Venge is up, take the hit with prayer off · otherwise step back for {mdps} or {rdps}' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Prayer', do: 'Pray mage when your Venge is down, you are low, or crabs are about to spawn', notes: ['A Venge does nothing if the crabs spawn at the same time.'] },
          { roles: ['mage', 'mfrz'], step: 'After 30s', do: 'Tank her from the front row' },
          { sizes: '3s', roles: ['rdps', 'mdps'], step: 'After 30s', do: 'Stay off the front row · Venge and Heal Other {mage}' },
          { sizes: ['4s', '5s'], roles: ['rdps', 'mdps', 'mdps2'], step: 'After 30s', do: 'Stay off the front row · Venge and Heal Other the freezers' },
        ]},
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: 'mage', spec: '[Ralos] → Surge → [ZCB Spec] to push the 50s or the 30s', more: { 'Defence over 60': 'send a backup [Ralos]' } },
          { roles: 'mfrz', spec: '[Ralos] → Surge → [ZCB Spec] at ~38% to push the 30s' },
          { roles: 'rdps', spec: '[Elder Maul] on entry + Surge → [Claw] the 70s S1 → [Claw] the 50s S1', more: {
              'Either S1 missing': 'save that [Claw] for Maiden, after the 30s crabs spawn' } },
          { roles: 'mdps', spec: "[Dinh's] N2 on the 50s → Surge → [ZCB Spec] Maiden" },
        ]},
        { title: 'Entry', sizes: '4s', blocks: [
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'mage', step: 'Start', do: '[Tbow] on accurate → [Ralos] + Surge → [Tbow] on accurate → [Tbow] on rapid until 70s' },
          { roles: 'mfrz', step: 'Start', do: '[Tbow] on rapid → [BP] → [Ralos] + Surge → [Tbow] on rapid until 70s' },
          { roles: 'rdps', step: 'Start', do: '[Tbow] on rapid → [Elder Maul] + Surge · [Thrall] as soon as possible', notes: ['Walk 1 tile as you enter the room, so {mdps} tanks the first hit.'] },
          { roles: 'mdps', step: 'Start', do: '[ZCB rag] → [Scythe] · [Thrall] as soon as possible' },
          { roles: ['rdps', 'mdps'], step: 'SBS', do: 'After Maiden attacks, right after your [Scythe] → Spellbook Swap → [Death Charge]' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 70s' },
          { roles: ['mage', 'mfrz'], tip: 'On an 18s proc, move closer to your targets.' },
        ]},
        { title: '70s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Wait 1 tick → N1 → S2', notes: [
            'Then move 2 tiles closer.',
            'If there is no N1, ice rush S2 instead.',
            'If {mfrz} ice rushes S2 (no S1), skip it and [Tbow] Maiden.' ] },
          { roles: 'mage', step: 'Push', do: '2× [Tbow] → check her HP', notes: [
            'Under 53.5%, keep your [ZCB Spec] for the 30s and get ready to freeze.',
            'Over 53.5%, [ZCB Spec] to push a 15s.',
            'If you sent a backup [Ralos], keep bowing.' ] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s → 1× [Tbow]' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s', notes: [
            'On the 3s, click S3 to hit the clump too.',
            'If there is no S1, ice rush S2 instead.' ] },
          { roles: 'mfrz', step: 'DPS', do: '[Tbow] Maiden until 50s' },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 50s · [Death Charge] before it procs' },
        ]},
        { title: '50s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['If there is no S2, freeze the clump.', 'If there is no N1, [Barrage] the clump or ice rush S2.', 'If {mfrz} ice rushes S2, skip it and [Tbow] Maiden.'] },
          { roles: 'mage', step: 'Chins', do: '3× [Chin] on the clump from 4–6 tiles away', notes: ['1st on the 50s 3s, the other 2 on the healthiest 50s 4s.'] },
          { roles: 'mage', step: 'Push', do: '[Tbow] from the Tbow line → [ZCB Spec] with {mfrz} when live HP drops under 38%', notes: ['If you already used your [ZCB Spec] or sent a backup [Ralos], keep bowing.', 'At ~34% after the 4s freeze, hold your [ZCB Spec] and get ready to freeze the 30s.'] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s before your chins' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s', notes: ['If a crab is missing, freeze the clump.', 'You can ice rush S2 instead of S1.'] },
          { roles: 'mfrz', step: 'Push', do: '[Tbow] until ~38% → [ZCB Spec] with {mage}', notes: ['At ~34% after the 4s freeze, hold your [ZCB Spec] and get ready to freeze the 30s.'] },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '[Claw] the 70s S1 → [Scythe] until dead', notes: ['If there is no 70s S1, keep [Scythe] on Maiden.'] },
          { roles: 'rdps', step: 'DPS', do: '[Scythe] Maiden until 30s' },
          { roles: 'mdps', step: 'Crabs', do: "[Scythe] the 70s N1 → [Dinh's] N2", notes: ['70s crabs first.', 'If there is no 70s N1, keep [Scythe] on Maiden.'] },
          { roles: 'mdps', step: 'Push', do: "Right after the [Dinh's] → Surge → [ZCB Spec] Maiden" },
          { roles: 'mdps', step: 'DPS', do: '[Scythe] N1 or N2 if over 25 HP, otherwise Maiden' },
        ]},
        { title: '30s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['If the clump is still healthy, wait 1 tick before S2.', 'If N1 or S2 is missing, [Barrage] the clump instead.'] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late or the crabs came early, [Ayak] Maiden → freeze the 4s into the clump' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s', notes: ['If a crab is missing, freeze the clump.'] },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '[Claw] the 50s S1 → any extra [Claw] on Maiden' },
          { step: 'DPS', do: '[Scythe] Maiden until dead' },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'When Venged, take the hit with prayer off' },
        ]},
        /* 3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers */
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'mage', spec: '[Ralos] → Surge → [ZCB Spec] to push the 50s or the 30s', more: { 'Defence over 60': 'send a backup [Ralos] → [Claw] Maiden on the 30s' } },
          { roles: 'rdps', spec: '[Elder Maul] on entry + Surge → [ZCB Spec] Maiden after the 70s crabs' },
          { roles: 'mdps', spec: "[Ralos] on entry + Surge → [Dinh's] the 70s S1 on the 50s → [Claw] or [ZCB Spec] on the 30s" },
        ]},
        { title: 'Entry', sizes: '3s', blocks: [
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'mage', step: 'Start', do: '[Tbow] on accurate → [Ralos] + Surge → [Tbow] on accurate → [Tbow] on rapid until 70s' },
          { roles: 'rdps', step: 'Start', do: '[Tbow] on rapid → [Elder Maul] + Surge · [Thrall] as soon as possible', notes: ['Your 1st [Scythe] lands on the same tick as the {mdps} one.'] },
          { roles: 'mdps', step: 'Start', do: '[Tbow] on rapid → [Ralos] + Surge · [Thrall] as soon as possible', notes: ['Your 1st [Scythe] lands on the same tick as the {rdps} one.'] },
          { roles: ['rdps', 'mdps'], step: 'SBS', do: 'After Maiden attacks, right after your [Scythe] → Spellbook Swap → [Death Charge]' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 70s' },
        ]},
        { title: 'Crab Procedure', sizes: '3s', roles: ['rdps', 'mdps'], blocks: [
          { step: 'Look', do: 'Check which crabs spawned before you pick one' },
          { step: 'N1', do: '[Scythe] it while you decide if N2 needs a hit' },
          { step: 'N2', do: 'Step back on your [Scythe] XP drop to reach it without losing ticks' },
          { step: 'No N1', do: '[Scythe] N2 twice', notes: ['You can take the 2nd hit next to Maiden, so the 3rd splat lands on her.'] },
        ]},
        { title: '70s Proc', sizes: '3s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'S1 → S2 → N2 → 3s → 4s', notes: [
            'If there is no S1, freeze S2 on its 1st tick. Ping your team if you are late.',
            'If there is no S1 or S2, freeze N2 1 tick late, with a [Tome] to fill.',
            'If there are no 3s, you can stack S2, then [Tome] to fill and clump it.' ] },
          { roles: 'mage', step: 'DPS', do: '[Tbow] Maiden until 50s', notes: ['If the 50s looks late, [ZCB Spec] early to push an 18s.'] },
          { roles: ['rdps', 'mdps'], step: 'Crabs', do: 'Crab procedure' },
          { roles: 'rdps', step: 'Push', do: '[ZCB Spec] Maiden right after the crabs to push a 15s or faster' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 50s' },
        ]},
        { title: '50s Proc', sizes: '3s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Same order as the 70s · [Tome] the clump to fill' },
          { roles: 'mage', step: 'Push', do: '[Barrage] the clump once after the 4s → [ZCB Spec] Maiden to push an 18s', notes: [
            "Then pre-click the clump, to [Barrage] it again if the 30s crabs don't spawn.",
            'If you already used your [ZCB Spec] or sent a backup [Ralos], keep bowing.' ] },
          { roles: 'rdps', step: 'Crabs', do: '50s crabs about to leak → N2 from the 70s or 50s', notes: [
            'Leave the south crabs to {mdps}.',
            'If there is no N1, but N2 and a 70s S1, [Scythe] N2 twice.' ] },
          { roles: 'rdps', step: 'Push', do: '[Scythe] Maiden to push an 18s' },
          { roles: 'mdps', step: 'Crabs', do: "Crab procedure → [Dinh's] the 70s S1 as it walks in", notes: ["Your [Dinh's] tile depends on which crabs spawned.", "On an 18s 50s, [Scythe] N1 → [Dinh's] S1 as it walks in."] },
          { roles: 'mdps', step: 'Then', do: 'Kill the remaining crabs for [Death Charge]' },
          { roles: 'mdps', step: 'DPS', do: '[Scythe] Maiden until 30s' },
        ]},
        { title: '30s Proc', sizes: '3s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Same order as the 70s' },
          { roles: 'mage', step: 'Backup sent', do: '[Claw] Maiden' },
          { roles: 'rdps', step: 'Crabs', do: 'If {mdps} has a [Claw], stay on Maiden and leave N1 to them · otherwise crab procedure with {mdps}', notes: ["Check {mdps}'s spec in the party hub: under 75 is a [Claw], 75 or more is a [ZCB Spec]."] },
          { roles: 'rdps', step: 'Both 1s + 2s', do: '[Scythe] N2 once, even if {mdps} has a [Claw] → again if it is over 20 HP' },
          { roles: 'mdps', step: 'ZCB ready', do: 'After 2 [Death Charge] kills, crab procedure → [ZCB Spec] Maiden, instead of the [Claw]', notes: ['75 spec or more.'] },
          { roles: 'mdps', step: 'ZCB not back', do: '[Claw] N1', notes: ['Under 75 spec.', 'If there is no N1 and N2 is leaking, [Claw] N2 instead.'] },
          { roles: 'mdps', step: 'Both 1s + 2s', do: '[Claw] N1 → if N2 is over 50 HP, [Scythe] it with {rdps}' },
          { step: 'DPS', do: '[Scythe] Maiden until dead' },
          { roles: 'mage', step: 'Venge', do: 'When Venged, take the hit with prayer off' },
        ]},
        /* 5s: rewritten 2026-12-26 from sources/tob-5s.txt. The last Scythe line is carried over from 4s. The Venge card and the
           Casual Tanking card are shared by every size (the user, 2027-01-02: the same as 4s, MDPS 2 north too) */
        { title: 'Spec', sizes: '5s', box: true, blocks: [
          { roles: 'mage', spec: '[Ralos] → Surge → [ZCB Spec] to push the 50s or the 30s', more: { 'Defence over 60': 'send a backup [Ralos]' } },
          { roles: 'mfrz', spec: '[Ralos] → Surge → [ZCB Spec] to push the 30s' },
          { roles: 'rdps', spec: '[Elder Maul] on entry + Surge → [Claw] the 70s S1', more: {
              '[Death Charge] from the 70s S1': '[Claw] the 50s S1 too' } },
          { roles: ['mdps', 'mdps2'], spec: "[Dinh's] N2 on the 50s → Surge → [ZCB Spec] Maiden" },
        ]},
        { title: 'Entry', sizes: '5s', blocks: [
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'mage', step: 'Start', do: '[Tbow] on accurate → [Ralos] + Surge → [Tbow] on accurate → [Tbow] on rapid until 70s' },
          { roles: 'mfrz', step: 'Start', do: '[Tbow] on rapid → [BP] → [Ralos] + Surge → [Tbow] on rapid until 70s' },
          { roles: 'rdps', step: 'Start', do: '[Tbow] on rapid → [Elder Maul] + Surge · [Thrall] as soon as possible' },
          { roles: ['mdps', 'mdps2'], step: 'Start', do: '[Tbow] on accurate · [Thrall] as soon as possible' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'SBS', do: 'After Maiden attacks, right after your [Scythe] → Spellbook Swap for your [Death Charge]', notes: ['Time it so a [Thrall] or Venge does not set off the 70s.'] },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'DPS', do: '[Scythe] Maiden until 70s' },
          { roles: ['mage', 'mfrz'], step: 'Switch', do: 'If Predicted Hit is within 3.5% of a proc, get ready to freeze right after your [Tbow]' },
        ]},
        { title: '70s Proc', sizes: '5s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Wait 1 tick → N1 → S2' },
          { roles: 'mage', step: 'Push', do: 'On bad damage, 2× [Tbow] → [ZCB Spec] to push a 15s', notes: [
            'Otherwise, save your [ZCB Spec] to push the 30s.',
            'If you sent a backup [Ralos], keep bowing.' ] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s' },
          { roles: 'mfrz', step: 'DPS', do: '[Tbow] Maiden until 50s' },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 50s · [Death Charge] before it procs' },
          { roles: 'mdps2', step: 'DPS', do: '[Scythe] Maiden until 50s' },
          { roles: 'rdps', step: 'Position', do: 'Be south before the 50s · the meleers tank' },
          { roles: 'mdps', step: 'Tank', do: 'Step in right before the 50s' },
        ]},
        { title: '50s Proc', sizes: '5s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2' },
          { roles: 'mage', step: 'Chins', do: '3× [Chin] on the clump from 4–6 tiles away', notes: ['1st on the 50s 3s as they come in, the other 2 on the 50s 4s.'] },
          { roles: 'mage', step: 'Push', do: '[ZCB Spec] to push the 30s after your chins if you have it → [Tbow]' },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s before your chins' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s' },
          { roles: 'mfrz', step: 'Push', do: '[ZCB Spec] once the crabs are frozen, to push the 30s → [Tbow]' },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '[Claw] the 70s S1 → check if you got your [Death Charge]' },
          { roles: 'rdps', step: 'DPS', do: '[Scythe] Maiden until 30s' },
          { roles: 'mdps', step: 'Crabs', do: "[Scythe] Maiden → [Dinh's] N2 → Surge" },
          { roles: 'mdps2', step: 'Crabs', do: "[Dinh's] N2 right away → Surge" },
          { roles: ['mdps', 'mdps2'], step: 'Push', do: '[ZCB Spec] Maiden' },
          { roles: 'mdps', step: 'DPS', do: '[Scythe] crabs still over 20 HP after the barrages, otherwise Maiden' },
          { roles: 'mdps2', step: 'DPS', do: '[Scythe] Maiden until 30s', notes: ['Leave the healthy crabs to {mdps}.'] },
        ]},
        { title: '30s Proc', sizes: '5s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['Advanced: N1 → S2 → [Chin] the clump → freeze the 4s onto it.'] },
          { roles: 'mage', step: 'Backup', do: 'Catch the 4s on a 17.4s proc, or if {mfrz} is late' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s' },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 4s', notes: ['On a 17.4s proc, {mage} catches them even if you are on time.'] },
          { roles: 'rdps', step: 'Crabs', do: 'If you got your [Death Charge], [Claw] the 50s S1 · otherwise [Scythe] it' },
          { roles: 'mdps', step: 'Crabs', do: '[Scythe] the 50s N1 or N2 if they are over 20 HP' },
          { step: 'DPS', do: '[Scythe] Maiden until dead' },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'When Venged, take the hit with prayer off' },
        ]},
        { title: 'Venge', sizes: ['3s', '4s', '5s'], roles: ['rdps', 'mdps', 'mdps2'], blocks: [
          { step: 'Venge', do: 'Off cooldown · rotate as needed' },
          { sizes: '3s', step: 'Heal Other', do: '{mage} as needed' },
          { sizes: ['4s', '5s'], step: 'Heal Other', do: 'As needed' },
        ]},
      ],
    },

    /* ── Bloat ─────────────────────────────────────────────────────── */
    {
      id: "bloat", art: 'images/tob/bloat.webp', focus: '50% 22%', thumb: 'images/tob/bloat-thumb.webp',
      title: ["Pestilent", "Bloat"], nav: "Bloat", subtitle: "Room 2", icon: "🪲", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s is the same (sources/tob-5s.txt), with MDPS 2 doing what MDPS 1 does.
           3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers; two downs in both modes */
        { title: 'How It Works', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Walk', do: 'He walks laps around the pillar and can turn around after his 3rd corner' },
          { step: 'Flies', do: 'He sends flies at anyone in his line of sight, in front or behind → keep the pillar between you', notes: ['Take each corner 1 tile at a time, so you can step back if he turns.'] },
          { step: 'Limbs', do: 'Shadows show where limbs fall → click every tick to walk around them', notes: ['A tile that was just hit is safe for the next set.'] },
          { step: 'Down', do: 'He stops for 32 ticks, then stomps', notes: ['The lights on his back go dark when he goes down, and flash again before the stomp.'] },
        ]},
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { spec: '2× [Chally] on the 1st down → [Claw] on the 2nd down', more: {
              'Late on the 1st down': '[Claw] → [Chally] on the 1st down, [Chally] on the 2nd down' } },
        ]},
        { title: 'Entry', sizes: '3s', blocks: [
          { step: 'Pre', do: 'Eat your anglers on the way', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: ['rdps', 'mdps'], step: 'SBS', do: 'Red-X the door and Spellbook Swap for a [Thrall]' },
          { step: 'Start', do: '[ZCB rag] him on the corners until he goes down' },
        ]},
        { title: '1st Down', sizes: '3s', blocks: [
          { step: 'DPS', do: '[Chally] → 4× [Scythe] → [Chally]' },
          { step: 'Late', do: '[Claw] → 3× [Scythe] → [Chally]' },
          { step: 'Out', do: 'Run before he stomps → back behind the pillar' },
        ]},
        { title: '2nd Down', sizes: '3s', blocks: [
          { step: 'DPS', do: '[Claw] → [Scythe] until dead' },
          { step: 'Late on 1st', do: '[Chally] to finish him' },
        ]},
        { title: 'Spec', sizes: ['4s', '5s'], mode: 'casual', box: true, blocks: [
          { spec: '2× [Chally] on the 1st down → [Claw] on the 2nd down' },
        ]},
        { title: 'Entry', sizes: ['4s', '5s'], mode: 'casual', blocks: [
          { step: 'Pre', do: 'Eat your anglers on the way', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'SBS', do: 'Red-X the door and Spellbook Swap for a [Thrall]' },
          { step: 'Start', do: '[ZCB rag] or [Tbow] him from behind → step back to the tile you shot from' },
          { step: 'Follow', do: 'Keep the pillar between you until he goes down' },
        ]},
        { title: '1st Down', sizes: ['4s', '5s'], mode: 'casual', blocks: [
          { step: 'DPS', do: '[Chally] → 4× [Scythe] → [Chally]', notes: ['If you are late to him, 3× [Scythe] instead of 4.'] },
          { step: 'Out', do: 'Run before he stomps → back behind the pillar' },
        ]},
        { title: '2nd Down', sizes: ['4s', '5s'], mode: 'casual', blocks: [
          { step: 'DPS', do: '[Claw] → [Scythe] until dead' },
        ]},
        { title: 'Spec', sizes: ['4s', '5s'], mode: 'efficient', box: true, blocks: [
          { roles: 'mage', spec: '[ZCB Spec] on the down, as you run in' },
          { roles: 'mfrz', spec: '2× [BGS] on entry, with 1× [Scythe] in between' },
          { roles: ['rdps', 'mdps', 'mdps2'], spec: '[Claw] on the down' },
        ]},
        { title: 'Entry', sizes: ['4s', '5s'], mode: 'efficient', blocks: [
          { step: 'Pre', do: 'Eat your anglers on the way', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'SBS', do: 'Red-X the door and Spellbook Swap for a [Thrall]' },
          { roles: 'rdps', step: 'Start', do: 'Go in 1st → 1× [Tbow] → wait until Bloat is halfway along the north or south wall → [Scythe] from behind him until he goes down' },
          { roles: ['mdps', 'mdps2'], step: 'Start', do: 'Go in 2nd → 4× [ZCB rag] → [Scythe] from in front of him until he goes down' },
          { roles: 'rdps', tip: 'Backneck · watch the corners for double flies.' },
          { roles: ['mdps', 'mdps2'], tip: 'Frontneck · watch the corners for double flies.' },
          { roles: 'mfrz', step: 'Timing', do: 'Go in right away if he walks clockwise · wait 1 tick if he walks counterclockwise' },
          { roles: 'mfrz', step: 'Start', do: 'Run in → [BGS] → 1× [Scythe] → [BGS] → behind the pillar → [ZCB rag] until he goes down' },
          { roles: 'mage', step: 'Start', do: '[ZCB rag] every 5 ticks until he goes down, using your phoenix necklaces', notes: ["Keep an eye on {mfrz}'s HP, and on whether their necklace has already procced."] },
        ]},
        { title: 'Down', sizes: ['4s', '5s'], mode: 'efficient', blocks: [
          { roles: 'mage', step: 'DPS', do: '[ZCB Spec] as you run in → [Scythe] until dead' },
          { roles: 'mfrz', step: 'DPS', do: '[Scythe] until dead' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'DPS', do: '[Claw] → [Scythe] until dead' },
          { step: '<10%', do: 'When his head starts moving, stay and finish him' },
          { step: '10%+', do: 'When his head starts moving, run' },
          { step: '2nd down', do: '[Scythe] until dead' },
        ]},
      ],
    },

    /* ── Nylocas ───────────────────────────────────────────────────── */
    {
      id: "nylocas", art: 'images/tob/nylocas.webp', focus: '50% 40%', thumb: 'images/tob/nylocas-thumb.webp',
      title: ["Nylocas", "Vasilias"], nav: "Nylocas", subtitle: "Room 3", icon: "🕷", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style.
           5s: written 2026-12-26 from sources/tob-5s.txt. West mage = SFrz, east mage = NFrz, west melee = MDPS 1 (the 4s MDPS
           rotation), east melee = MDPS 2. SFrz, RDPS and MDPS 1 share the 4s sections; lines that differ have their own sizes */
        { title: 'How It Works', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Colours', do: 'Grey: [Melee] · green: [r:Range] · blue: [Mage]', notes: ['Attack one with the wrong style and it becomes immune to you.'] },
          { step: 'Bigs', do: 'Each one splits into 2 smalls when it dies' },
          { step: 'Flashers', do: 'Some change colour halfway through their life → check the colour before you hit' },
          { step: 'Timer', do: 'Each one pops by itself after 52 ticks → hit the newest ones first', notes: ['Up to 17 damage from a small and 24 from a big if you are next to it.'] },
          { step: 'Targets', do: 'Most attack the pillars · aggros attack you' },
          { step: 'Cap', do: '12 alive until W19, 24 from W20 → at the cap, the next wave waits 4 ticks', notes: ['Kill splits and smalls to stay under it.'] },
        ]},
        { title: 'Spec', sizes: '3s', mode: 'efficient', box: true, blocks: [
          { roles: 'mage', spec: '[ZCB Spec] the boss', more: { 'No spec used in the waves': '[Claw] → Surge → [ZCB Spec]' } },
          { roles: 'rdps', spec: '[BGS] the boss → Surge → [ZCB Spec]', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
          { roles: 'mdps', spec: '[Scythe] the boss → [Claw] → Surge → [ZCB Spec]' },
        ]},
        { title: 'Spec', sizes: ['3s', '4s', '5s'], mode: 'casual', box: true, blocks: [
          { spec: 'One player with a [BGS]: [BGS] the boss', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
          { spec: 'Everyone else: [Claw] or [ZCB Spec] the boss' },
        ]},
        { title: 'Spec', sizes: ['4s', '5s'], mode: 'efficient', box: true, blocks: [
          { roles: ['mage', 'mfrz', 'mdps', 'mdps2'], spec: '[ZCB Spec] the boss' },
          { roles: 'rdps', spec: '[BGS] the boss', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
        ]},
        { title: 'Notes', sizes: ['3s', '4s', '5s'], blocks: [
          { roles: 'mage', highlight: 'Splits: [Mage] › [r:Range] › [Melee]' },
          { sizes: '5s', roles: 'mfrz', highlight: 'Splits: [Mage] › [r:Range] › [Melee]' },
          { sizes: '4s', roles: 'mfrz', highlight: 'Splits: [Melee] › [Mage] › [r:Range]' },
          { roles: 'rdps', highlight: 'Splits: [r:Range] › [Mage] › [Melee]' },
          { roles: ['mdps', 'mdps2'], highlight: 'Splits: [Melee] › [r:Range] › [Mage]' },
          { roles: ['mdps', 'mdps2'], tip: 'Melees: [Scythe] on bigs, and on doubles walking in or at a pillar.' },
          { sizes: '4s', roles: 'mfrz', tip: 'Melees: [Scythe] on bigs, and on doubles walking in or at a pillar.' },
          'Pick your **Nyloer** preset before you start (see Gear & Inv).',
          { mode: 'casual', tip: 'Follow the waves as closely as you can. They do not have to be perfect.' },
          { sizes: '3s', mode: 'efficient', tip: '**Pace:** aim for the boss to spawn at 2:55.2 or 2:57.6, with no stall before W28.' },
          { sizes: '4s', mode: 'efficient', tip: '**Pace:** aim for the boss to spawn at 2:50, or 2:52 with a less experienced team.' },
          { sizes: '5s', mode: 'efficient', tip: '**Pace:** aim for the boss to spawn at 2:48 or 2:50.' },
        ]},

        /* 3s: written 2026-12-26 from sources/tob-3s.txt, the guide it links to (blert.io/guides/tob/nylocas/trio, to be
           credited with the other sources) and the user's answers. "Ahead" notes are its options for teams that are ahead */

        /* 3s Mage */
        { title: 'Early Waves', sizes: '3s', roles: 'mage', blocks: [
          { step: '1–3', do: '[Tome] W1 south small → W3 east small', notes: ['Leave the W2 west small.'] },
          { step: '4', do: 'Hug the south barrier · [Tome] south big on its 1st tick → stay until dead' },
          { step: '5', do: '[Tome] east small until dead → mages in the room', notes: ['If the W5 west big splits into 2 mages, hit the north one first.'] },
          { step: '6–7', do: '[Tome] W6 west small → W7 south small → [BP] south rangers still alive, big first' },
          { step: '8', do: '[Tome] west big until dead' },
          { step: '9', do: '1× [Tbow] west big → [Tome] east small', notes: [
            'If the W8 big took 3 hits or more, 1× [BP] the W9 big instead of the [Tbow].',
            'If the W8 big died in one hit, [Tome] another small after the east one.' ] },
          { step: '10', do: '1× [Tbow] east big → 1× [BP] east small' },
        ]},
        { title: 'Mid Waves', sizes: '3s', roles: 'mage', blocks: [
          { step: '11', do: '[Barrage] east doubles → [Barrage] south doubles', notes: ['If both die in one hit, [Tome] a small mage from the W10 east big or W11 west big.'] },
          { step: '12', do: 'Smalls', notes: ['If there are only 2 smalls in the room, [Scythe] the south melee big first.'] },
          { step: '13–14', do: '[Tome] W13 west small → W14 west small → W14 south small' },
          { step: '15', do: '[Tome] east mage small', notes: ['If {rdps} leaves the east range small alive, [BP] it.', 'Leave the south mage big alive.'] },
          { step: '16–18', do: '[Tome] W16 east small → W17 east big → splits', notes: ['If you are ahead, with the W12 big dead and a clean room, [Tome] the W17 south big before the splits.'] },
          { step: '19', do: 'Stand 1 tile back from the east barrier · [Tome] east mage big on its 2nd tick', notes: [
            'If it lives, [BP] the north W18 until it is back to mage → [Tome] it again.',
            'Once it is dead, 1× [Tome] south big → W20.' ] },
        ]},
        { title: 'Post-Cap', sizes: '3s', roles: 'mage', blocks: [
          { step: '20', do: '[Tome] south big on its 1st tick → again if it lives', notes: [
            'If you are late to it, [Tbow] it as it flashes range → [Claw] scratch if it lives.',
            'If it dies in one hit, fill 12 ticks with 4× [Tome], or 1× [Barrage] → 2× [Tome]. W19 bigs first.' ] },
          { step: '21', do: '[Barrage] west doubles → [Tome] a small, or [Barrage] a big clump' },
          { step: '22', do: '[Tome] east big → [Tome] 2 smalls in the room', notes: [
            'If it lives, [Scythe] it on its 1st tick in the room, or [Claw] scratch if it is low.',
            'If the room is full, [Barrage] a big clump instead of the smalls.' ] },
          { highlight: 'From here, only hit nylos from W23 or later.' },
          { step: '23', do: '[Tome] east big → a small', notes: ['If {rdps} leaves the south big alive, [Tome] it as it flashes mage instead of the small.'] },
          { step: '24', do: '[Tome] south big until dead' },
          { step: '25', do: '[Tome] east big on its 1st tick → again if it lives', notes: ['If it dies in one hit, [Tome] a small as you move west.'] },
          { step: '26–27', do: '1× [Tome] W26 west big → W27 west big until dead → W27 east big until dead → W26 east big at the NE pillar', notes: [
            'If W26 west dies in one hit, hit a small before W27.',
            'If W26 west lives, go back to it after the W27 west big.',
            '[Barrage] the W26 east big together with any mage splits around it.' ] },
          { step: '28–29', do: 'Mage bigs still alive → [Barrage] big clumps → newest smalls' },
          { step: '30–31', do: '[Tome] W30 east big until dead → W31 east small', notes: ['If the big dies in one hit, [BP] both W31 east smalls, the mage one as it flashes range.'] },
        ]},
        { title: 'Cleanup', sizes: '3s', roles: 'mage', blocks: [
          { step: 'Prio', do: 'W31s › north side', notes: ['[Barrage] big clumps, as long as they have no nylos from W28 or earlier.'] },
          { step: 'Stacked', do: 'With old and new on one tile, right-click → attack the lowest option' },
          'Get close to your target before you [Tome] or [Barrage].',
        ]},

        /* 3s RDPS */
        { title: 'Early Waves', sizes: '3s', roles: 'rdps', blocks: [
          { step: '1–3', do: '[Tbow] W1 west small → W2 east small → W3 south small' },
          { step: '4–5', do: '[BP] W4 west small → [Tbow] W5 west big with {mdps} → splits', notes: [
            'Splits from the W4 mage big and W5 range big, range and mage first.',
            'You can hit 2 of them with [BP] before W6.' ] },
          { step: '6–7', do: '[Chin] W6 range small → [Tbow] W7 range big' },
          { step: '8–9', do: 'Stand 1 tile back from the west barrier · [Tome] W8 mage big → [Chin] W9 range big → [BP] W8 range small in the east → back west, hitting splits', notes: ['If the W8 big lives, leave it to {mage} and [Tbow] the W9 big instead.'] },
          { step: '10', do: '[Chin] west doubles → [Chin] south doubles → rangers still alive', notes: ['You can fit 1× [BP] before W11.'] },
        ]},
        { title: 'Mid Waves', sizes: '3s', roles: 'rdps', blocks: [
          { step: '11', do: '[Tome] west mage big on its 1st tick → splits', notes: ['If a lot survived your chins, clear the room first.'] },
          { step: '12', do: '[Scythe] west melee doubles → 1 tile back from the barrier', notes: [
            'If the W11 big died in one hit, [BP] 1 or 2 of its splits before the [Scythe].',
            'Switching to range gear a little later moves you back on its own.' ] },
          { step: '13', do: '[BP] west range small → path diagonally south → south range small → range splits' },
          { step: '14–15', do: '[Tome] W15 east mage small → [BP] W15 east range small → W14 east range big', notes: [
            'Leave the W15 south mage big alive.',
            'If {mage} is behind, first [Tome] W14 south small → [BP] the range small next to it.',
            'If you are ahead, go straight to the W14 big.' ] },
          { step: '16–17', do: '[BP] W15 west range small, or [Chin] W16 range small before it flashes → [Tome] W17 west mage big before it flashes', notes: ['Only if your earlier waves went well.'] },
          { step: '18–19', do: 'W17 big splits → [BP] W18 west range big when the W19 mage bigs flash melee → the other 2 W18 bigs → splits', notes: [
            'If you are ahead, with the W12 big dead, stay on the W17 west big until dead.',
            'If you are ahead, with the W17 east and west bigs dead, splits → [Tbow] W18 west big as it spawns → splits → the other W18 bigs just before the W19 bigs flash melee.',
            'If you are ahead, but the room is too full for that bow, splits until W19 → wait 2 ticks → [Tome] W19 south mage big → a W18 big that is on nobody → the west one → the last one.' ] },
        ]},
        { title: 'Post-Cap', sizes: '3s', roles: 'rdps', blocks: [
          { step: '20', do: '[Tbow] west big as it flashes range → fill 6–8 ticks', notes: ['If you are ahead, [Claw] it instead → fill 5 ticks → [Chin] W21 on its 1st tick. Cast [Death Charge] any time after the [Claw].'] },
          { step: '21', do: '[Chin] east range doubles → splits' },
          { step: '22', do: '[Tbow] west big as it flashes range → move south', notes: ['You can fit 1× [BP] before W23.'] },
          { highlight: 'From here, only hit nylos from W23 or later.' },
          { step: '23', do: '[Tbow] south range big on its 1st tick → run west' },
          { step: '24', do: '[BP] west smalls as they flash range, north then south → [Tbow] west big → head south' },
          { step: '25', do: '[Tbow] south range big', notes: [
            'If the room is clean, 1× [BP] first, on a range split from the W23 big if there is one.',
            'If the room is full, clear some smalls first, then [BP] the big.' ] },
          { step: '26–27', do: 'Range splits → [BP] W27 south big as it flashes range', notes: [
            'After a [Chin] or [Tome], do a 2nd one to get back on tick with the room.',
            'If you are ahead, with a clean room after the W25 big, help [Tome] a W26 or W27 east mage big first.' ] },
          { step: '28–29', do: 'Range and mage splits that spawned after W28, east side first, as you move west → [BP] W29 west flashers → new splits on the west side', notes: ['Leave the W28 south flashers.'] },
          { step: '30', do: '[BP] west range big from 2 tiles off the lane → 2 tiles back → [Chin] south doubles as they flash range', notes: [
            'Be on tick with the room, and target the east one of the doubles.',
            'If W29 stalled and no new splits are left, [BP] the big from the barrier on its 1st tick → 4 tiles back → [Chin].' ] },
          { step: '31', do: '[BP] west flashers → [Chin] south doubles' },
        ]},
        { title: 'Cleanup', sizes: '3s', roles: 'rdps', blocks: [
          { step: '1st', do: 'W29 and W31 smalls before they change colour' },
          { step: 'Then', do: 'Rangers from W29 or later › [Mage] › [Melee], south to north' },
          'Only [Chin] clumps that have no W28s in them.',
        ]},

        /* 3s MDPS */
        { title: 'Early Waves', sizes: '3s', roles: 'mdps', blocks: [
          { step: '1–4', do: '[Tome] W1 south mage → [Melee] W1 east small → [Tome] W4 south big' },
          { step: '5', do: '[Tbow] west range big with {rdps} → W2 melee aggro → W4 big splits → W5 big splits until W6 is in the lane' },
          { step: '6', do: '[Scythe] east big as it enters → Spellbook Swap for a [Thrall] → [Melee] the small behind it → W6 big splits' },
          { step: '7', do: 'Path south → W7 range big splits' },
          { step: '8–9', do: '[Melee] W8 small as it enters → path past it → [Melee] W9' },
          { step: '10', do: 'W8 and W9 big splits' },
        ]},
        { title: 'Mid Waves', sizes: '3s', roles: 'mdps', blocks: [
          { step: '11', do: '[Tome] west mage big on its 1st tick → stay until dead', notes: ['If it lives and there are 3–4 splits in the room, kill 1 or 2 of them first.'] },
          { step: '12', do: 'W10 range big splits on the way → [Scythe] east melee doubles', notes: [
            'If one lives, [Melee] it.',
            'If {mage} leaves the south melee big alive and there are 3 smalls or fewer, [Melee] it.' ] },
          { step: '13', do: '[Melee] south → W12 big splits → path west' },
          { step: '14–15', do: 'W14 west small → [Scythe] W13 big', notes: ['Leave the W15 south mage big alive.', 'You can [BP] the W15 west small in the lane before the big.', 'Best moment for the W13 big: 22 ticks after it spawned, as the W15 smalls come through the gate.'] },
          { step: '16–17', do: 'Splits, except those from W12 and W13', notes: ['If the room is clean, best with the W12 big dead, first [Tome] W17 west mage big in the lane.'] },
          { step: '18', do: 'W17 big splits → any other splits' },
          { step: '19', do: 'Smalls until you are under the limit → [Tome] west big in the lane on its 3rd tick or later → other W19 bigs → W18 bigs → splits', notes: ['Limit: 4 smalls if all 3 W17 bigs died, 3 if 2 died, 2 if 1 died.'] },
        ]},
        { title: 'Post-Cap', sizes: '3s', roles: 'mdps', blocks: [
          { step: '20', do: '[Scythe] east big, or [BP] → [Melee] → south and west bigs still alive → fill until W21', notes: ['All of these bigs have to split by 1:45.6.'] },
          { step: '21–22', do: '[Scythe] W21 south doubles on their 1st tick → fill 4 ticks → [Scythe] W22 south doubles', notes: [
            "If the room is very bad, with 7 melee smalls or more in the south, [Dinh's] the W22 doubles 1 tick after they enter → [Death Charge].",
            'If the room is clean, [Scythe] W21 → [BP] the right W22 flasher → [Melee] the W22 flasher → [Tome] W23 east big on its 1st tick with {mage}.' ] },
          { highlight: 'From here, only hit nylos from W23 or later.' },
          { step: '23', do: 'Splits from the new bigs', notes: ['If {mage} leaves the east big alive, finish it.'] },
          { step: '24', do: '[Scythe] east big as it enters → fill once' },
          { step: '25–26', do: '[Scythe] W25 west big → hold W26 for 6 ticks and fill → [Scythe] W26 south big', notes: [
            'The fill can be 2× [Melee].',
            "With 4–5 melees in the south, all splits from W23–27, [Dinh's] the W26 big → [Death Charge]." ] },
          { step: '27–28', do: 'Splits that spawned after W28' },
          { step: '29', do: '[Scythe] south big on its 1st tick → [Melee] east lane small → splits until W30', notes: ['Skip the small if {mage} already killed it.'] },
          { step: '30', do: 'South doubles before they change colour, if {rdps} leaves any alive' },
        ]},
        { title: 'Cleanup', sizes: '3s', roles: 'mdps', blocks: [
          { step: 'Prio', do: '[Melee] from W29 or later and new splits, south to north', notes: ['Fill ticks on rangers and mages if you need to, and help with them once the melees are dead.'] },
        ]},

        /* 4s SFrz */
        { title: 'Early Waves', sizes: ['4s', '5s'], roles: 'mage', blocks: [
          { step: '1–4', do: '[Ayak] W1 south → W2 west → W3 east → W4 south big until dead' },
          { step: '5', do: '[Ayak] east → splits' },
          { step: '6', do: '[Ayak] west' },
          { step: '7', do: '[Ayak] south', notes: ['If your small dies in one hit, help with the south range big.'] },
          { step: '8', do: '[Ayak] west mage big on its 1st tick → stay until dead' },
          { step: '9', do: '[Tbow] west range big → [BP] until dead → smalls', notes: ['If the W8 big is still alive, stay on it and only [BP] the W9 big.'] },
          { step: '10', do: 'Splits', notes: ["If the west rangers survive {rdps}'s chins, [BP] them twice before your next prefire."] },
        ]},
        { title: 'Mid Waves', sizes: ['4s', '5s'], roles: 'mage', blocks: [
          { step: '11', do: '[Ayak] west mage big on its 1st tick → [Barrage] south doubles', notes: ['If you were on its 1st tick, you can hit it twice and still be on time.'] },
          { sizes: '4s', step: '12', do: 'Clear the room until W13' },
          { step: '13', do: '[Ayak] west → splits', notes: ['If {mdps} leaves the west ranger alive and you have no mages to hit, [BP] it before your next prefire.'] },
          { step: '14', do: '[Ayak] west → [Ayak] south small' },
          { sizes: '4s', step: '15', do: '[Ayak] south big', notes: ['If the big dies in one hit you can [Ayak] W16 east, but other smalls come first.'] },
          { sizes: '5s', step: '15', do: '[Ayak] south big', notes: ['If the big dies in one hit you can [Ayak] W15 or W16 east, but other smalls come first.'] },
          { step: '17', do: '[Ayak] south big on its 1st tick → stay until dead' },
          { step: '18', do: 'Smalls and leftover W17s, south before west' },
          { step: '19', do: '[Ayak] south mage big on its 3rd tick or later' },
        ]},
        { title: 'Post-Cap', sizes: ['4s', '5s'], roles: 'mage', blocks: [
          { step: '20', do: '2× [Ayak] south big → [Scythe] if it lives' },
          { step: '21', do: '[Barrage] west' },
          { sizes: '4s', step: '22', do: '[Ayak] east big on its 1st tick → [Tbow] west big as it flashes range', notes: ['If the east big lives, stay on it.'] },
          { sizes: '5s', step: '22', do: '[Ayak] east big on its 1st tick → [Tbow] west big as it flashes range' },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { sizes: '5s', step: '23', do: '[Ayak] east big → path south, filling 5 ticks on the way', notes: ['[Ayak] W23 south if {rdps} leaves it alive.'] },
          { sizes: '4s', step: '23', do: '[Ayak] east big → path south, filling 5 ticks on the way', notes: ['Mage splits in the west first.', '[Ayak] W23 south if {rdps} leaves it alive.'] },
          { sizes: '4s', step: '24', do: '[Ayak] south big until dead', notes: ['If it takes more than one hit, path through the middle between hits.'] },
          { sizes: '5s', step: '24', do: '[Ayak] south big until dead, up to 3×', notes: ['If it takes more than one hit, path through the middle between hits.'] },
          { sizes: '4s', step: '25', do: '[Ayak] east big on its 1st tick → again if it lives → fill up to 6 ticks on the west side' },
          { sizes: '5s', step: '25', do: '[Ayak] east big on its 1st tick → fill up to 6 ticks on the west side' },
          { step: '26–27', do: '[Ayak] both west bigs until dead', notes: [
            'If W26 dies in one hit, [Ayak] once in the room, then W27 until dead.',
            'If W26 lives, hit it once more, then W27 until dead.' ] },
          { sizes: '5s', step: '28–30', do: 'Splits → prefire [Tbow] W30 west range big', notes: ['If you are ahead, [Ayak] the north W28 in the east lane first.', 'How many ticks you fill before the [Tbow] depends on how many times you stalled.'] },
          { sizes: '4s', step: '28–30', do: 'Splits → [Ayak] W30 east mage big on its 1st tick → stay until dead', notes: ['Hit the W28 east mage if it walks into the room.', 'Queue your attack while you wait for the W30 big.'] },
          { sizes: '4s', step: '31', do: '[Ayak] east small in the lane', notes: ['If it will form a [Barrage] clump, leave it.'] },
        ]},
        { title: 'Cleanup', sizes: ['4s', '5s'], roles: 'mage', blocks: [
          { sizes: '4s', step: 'Prio', do: '[Barrage] clumps, formed or forming › mages south › mages north' },
          { sizes: '5s', step: 'Prio', do: 'West › south, [Barrage] clumps included', notes: ['Watch what {mfrz} is hitting and take something else.'] },
        ]},

        /* 4s NFrz */
        { title: 'Early Waves', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '1–4', do: '[Ayak] W1 south → W3 east → W4 south big until dead' },
          { step: '5', do: '[Ayak] east → [Melee] W4 east → smalls and splits' },
          { step: '6', do: '[Scythe] east big until dead' },
          { step: '7', do: '[Melee] east' },
          { step: '8', do: 'East side and the splits from your W6 big' },
          { step: '9', do: '[Ayak] east' },
          { step: '10', do: '[Tbow] east range big on its 1st tick → [BP] range small', notes: ['If the big lives, [BP] that instead.'] },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '11', do: '[Barrage] east mages → range big splits → any mages left' },
          { step: '12', do: '[Scythe] east melee doubles', notes: ['Click the south one. [Melee] any that live.'] },
          { step: '13–14', do: '[Scythe] east melee big until dead → smalls and splits' },
          { step: '15', do: '[Ayak] east', notes: ['Melee splits first if some are near you.'] },
          { step: '16', do: '[Ayak] east', notes: ['Skip it if it makes you late for W17.'] },
          { step: '17', do: '[Ayak] east mage big on its 1st tick → stay until dead' },
          { step: '18', do: 'Splits' },
          { step: '19', do: '[Ayak] east mage big on its 3rd tick or later → [BP] W18 → [Ayak] W19s' },
          { highlight: 'If 2 or more W17s got into the room, hit smalls instead of prefiring W19.' },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '20', do: '[Scythe] east melee big as it enters', notes: ['You can [BP] it once first.'] },
          { step: '21', do: 'Splits → be ready for W22 east' },
          { step: '22', do: '[Ayak] east big on its 1st tick', notes: ['If it lives, stay on it.', 'If it dies, [Tbow] west big as it flashes range.'] },
          { step: '23', do: '[Ayak] east big on its 1st tick', notes: ['If it lives, stay on it.', 'If it dies, go straight to the W22 east big splits.'] },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { step: '24', do: '[Scythe] east melee big on its 1st tick', notes: ['Hit splits from W23 or later while you wait.', 'You can fit 1× [BP] before the [Scythe], as splits come out.'] },
          { step: '25', do: 'W24 big until dead → fill 6 ticks on splits', notes: ['If {mage} leaves the W25 east big alive, [Ayak] it in the room, then prefire W26.'] },
          { step: '26–27', do: '[Ayak] both east mage bigs in the lane until dead', notes: [
            'If W26 dies in one hit, fill in the room, then hit W27.',
            'If W26 lives, hit W27 twice, then back to W26.' ] },
          { step: '28–29', do: '[Ayak] north W28 and W29 in the east lane → [Melee] south W28 as it enters, and north W29 if it lived', notes: ['You can skip the melee part and start cleanup. Kill north W29 before it flashes mage.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mfrz', blocks: [
          { step: 'Splits', do: 'Go where nylos are still alive', notes: ['Leave W31 east to {mage} and W31 west to {rdps}.'] },
          { step: 'Mages', do: 'If there are only a few, leave them to {mage} → clear the rest, and range if you need to' },
          'Leave barrage clumps to {mage}.',
        ]},

        /* 4s RDPS */
        { title: 'Early Waves', sizes: ['4s', '5s'], roles: 'rdps', blocks: [
          { sizes: '4s', step: '1–3', do: '[Tbow] W1 west small → W2 east small → W3 south small' },
          { sizes: '5s', step: '1–3', do: '[Tbow] W1 west small → W2 east small → W3 south small', notes: ['Cast a range thrall as you enter the room.'] },
          { step: '4–5', do: '[Tbow] W5 west big → [Asc. crossbows] W4 west small', notes: ['If the big lives, finish it with [Asc. crossbows].', 'You have 10 ticks after the W5 bow to clear splits from W4 south mage and W5 west range.'] },
          { sizes: '5s', step: '6–7', do: '[Chin] W6 south small → [Tbow] W7 south big → [Asc. crossbows] what is left, big first' },
          { sizes: '4s', step: '6–7', do: '[Chin] W6 south small → [Tbow] W7 south big → [Asc. crossbows] what is left, big first', notes: ['If everything is dead, back up the W6 east big with [Scythe].'] },
          { step: '8', do: '1× [Ayak] west mage big' },
          { sizes: '5s', step: '9', do: '[Tbow] west range big → [Asc. crossbows] until dead → W8 and W9 big splits in the west', notes: ['Fill the 6 ticks between the bow and your W10 chin on W6 and W7 big splits, or the W8 east range small.', 'If the W8 and W9 bigs died on their 1st tick, fill on those splits instead.'] },
          { sizes: '4s', step: '9', do: '[Tbow] west range big → [Asc. crossbows] until dead', notes: ['If the W8 and W9 bigs died on their 1st tick, fill on splits before you chin.'] },
          { step: '10', do: '[Chin] west range doubles → [Chin] south range doubles → 1× [Asc. crossbows]', notes: [
            'Check the east lane while you chin. If {mfrz} did not kill the range big, [Chin] the east doubles after south.',
            'Then finish that big or its range splits instead of going to W11.' ] },
        ]},
        { title: 'Mid Waves', sizes: ['4s', '5s'], roles: 'rdps', blocks: [
          { step: '11', do: '[Ayak] west mage big → fill until W12 comes down', notes: ['If it died on its 1st tick, you can [Ayak] or [Asc. crossbows] its split once.'] },
          { sizes: '5s', step: '12', do: '[Scythe] south melee big with Piety', notes: [
            'Earliest hit is 1 tick after it enters the room.',
            'If it lives, carry on with your rotation. {mfrz} or {mdps} can finish it.' ] },
          { sizes: '4s', step: '12', do: '[Scythe] south melee big with Piety', notes: [
            'Earliest hit is 1 tick after it enters the room.',
            'If it lives, carry on with your rotation.' ] },
          { step: '13', do: '[Asc. crossbows] range smalls south and west → W12 big splits' },
          { sizes: '5s', step: '14', do: 'Smalls until the east range big walks in → big until dead', notes: [
            'Fill on W14 south: [Ayak] the mage small → [Asc. crossbows] the range small once it is in range.',
            'If {mdps2} killed the W13 big on its 1st tick, hit its split once before the W14 big.' ] },
          { sizes: '4s', step: '14', do: '[Ayak] south, or [Chin] on the 1st tick → [Asc. crossbows] splits until the east range big walks in → big until dead', notes: [
            'If {mfrz} killed the W13 big on its 1st tick, hit its split once before the W14 big.',
            'You can also [Chin] W15, then [Asc. crossbows] the W14 big.' ] },
          { step: '15–16', do: 'W15 range smalls in the east and west lanes → W16 west range small', notes: [
            'If W15 west is already dead, [Chin] W16 west on its 1st tick.',
            'If you are late for W16 west, leave it, hit the W17 big first, then finish it.' ] },
          { step: '17', do: '[Ayak] west mage big on its 1st tick → fill 8 ticks' },
          { sizes: '5s', step: '18', do: '[Tbow] west range big on its 1st tick → splits', notes: [
            'If it lives, leave it until it is in the room and on someone.',
            'Hit the W18 bigs in the room 1 tick before the W19 mage bigs in the lanes flash melee.' ] },
          { sizes: '4s', step: '18', do: '[Tbow] west range big on its 1st tick → splits', notes: [
            'If it lives, leave it until it is in the room and on someone.',
            'Hit the W18 bigs in the room 1 tick before the W19 mage bigs in the lanes flash melee.',
            'If the room is full, focus on smalls.' ] },
          { sizes: '5s', step: '19', do: 'W18 range bigs until dead', notes: ['Once they are all dead, help with any W19 mage bigs before your next prefire.', 'If the W19 bigs are dead too, fill on the new splits.'] },
          { sizes: '4s', step: '19', do: 'W18 range bigs until dead', notes: ['Once they are all dead, help with any W19 mage bigs before your next prefire.'] },
        ]},
        { title: 'Post-Cap', sizes: ['4s', '5s'], roles: 'rdps', blocks: [
          { sizes: '5s', step: '20', do: '[Tbow] west big in the lane as it flashes range → fill 6–8 ticks' },
          { sizes: '4s', step: '20', do: '[Tbow] west big in the lane as it flashes range → fill 6–8 ticks', notes: ['Good time to Spellbook Swap for a [Thrall].'] },
          { step: '21', do: '[Chin] east range doubles → fill', notes: ['10 ticks to fill if you chinned on their 1st tick.'] },
          { sizes: '5s', step: '22', do: '[Tbow] west big in the lane as it flashes range → move south', notes: ['You can fit 1× [Asc. crossbows] before W23.'] },
          { sizes: '4s', step: '22', do: 'Hug the gate · [Tbow] west big in the lane as it flashes range → move south', notes: ['You can fit 1× [Asc. crossbows] before W23.'] },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { sizes: '4s', step: '23', do: '[Tbow] south range big' },
          { sizes: '4s', step: '24', do: '[Asc. crossbows] both west flashers → [Tbow] west range big → 1× [Asc. crossbows]' },
          { sizes: '5s', step: '23', do: '[Tbow] south range big → run west → [Asc. crossbows] both west flashers, north then south' },
          { sizes: '5s', step: '24', do: '[Tbow] west range big → move south', notes: ['You can fit 1× [Asc. crossbows] before W25.'] },
          { sizes: '5s', step: '25–26', do: '[Tbow] W25 south range big → [Asc. crossbows] until dead → smalls', notes: ['Take the newest splits first, W24 west range and W24 east melee.', 'If the W25 east mage big is still alive, finish it before the smalls.'] },
          { sizes: '4s', step: '25–26', do: '[Tbow] W25 south range big → [Asc. crossbows] until dead → smalls', notes: ['Take the newest splits first, W24 west range and W24 east melee.'] },
          { step: '27', do: '[Asc. crossbows] south range big until dead', notes: ['From the 1st tick you have 6 ticks before the W28 flashers, counting your first hit.'] },
          { step: '28', do: '[Asc. crossbows] south smalls as they flash range, east then west', notes: [
            'If W29 did not stall, path west for the next flashers, without losing ticks.',
            'If W29 stalls, clear splits until it spawns.',
            'If the W27 big took long, hit the flasher you are on tick for, or go straight to W29.' ] },
          { step: '29', do: '[Asc. crossbows] west small flashers, north then south', notes: ['If there is no stall, only the north one, then the W30 big.', 'Leave a range split alive on the west side to fill on during W30.'] },
          { step: '30', do: '[Asc. crossbows] west range big as soon as it is in range → a range split while it is melee → finish the big', notes: ['The big comes before every flasher and split.'] },
          { step: '31', do: '[Asc. crossbows] west small flashers, north then south → [Chin] south doubles' },
        ]},
        { title: 'Cleanup', sizes: ['4s', '5s'], roles: 'rdps', blocks: [
          { step: '1st', do: 'W31 flashers that reach the south: south doubles, west range small, east range small' },
          { step: 'Then', do: 'Rangers south › rangers north › [Mage] › [Melee]' },
          'After the south doubles, you can [Chin] the W31 range small coming from the east if range smalls are hugging the north side of the SE pillar.',
        ]},

        /* 4s MDPS */
        { title: 'Early Waves', sizes: ['4s', '5s'], roles: 'mdps', blocks: [
          { step: '1', do: '[Tbow] west with {rdps}' },
          { step: '2', do: '[Tbow] east → [Melee] south' },
          { step: '3', do: '[Melee] west' },
          { step: '4–5', do: '[BP] west range small and big with {rdps} → [Melee] W5 south' },
          { step: '6–7', do: 'West big splits → [Tbow] W7 south big', notes: ['Then clear what is left in the south lane.', 'If everything is dead, back up the W6 east big with [Scythe].'] },
          { step: '8', do: '[Ayak] west mage big on its 1st tick' },
          { step: '9', do: '[Tbow] west range big' },
          { step: '10', do: 'Splits' },
        ]},
        { title: 'Mid Waves', sizes: ['4s', '5s'], roles: 'mdps', blocks: [
          { step: '11', do: '[Ayak] west mage big on its 1st tick → stay until dead', notes: ['Skip it if the room is full.'] },
          { step: '12', do: '[Scythe] west melee doubles', notes: ['Be ready to back up the W12 big if {rdps} leaves it alive.'] },
          { step: '13', do: '[Melee] south', notes: ['If there are no melees in the room yet, [BP] the west ranger first.'] },
          { step: '14', do: '[Melee] west' },
          { step: '15–16', do: '[BP] west range small in the lane → [Melee] west small' },
          { step: '17', do: '[Ayak] west mage big on its 1st tick → again if it lives' },
          { sizes: '4s', step: '18', do: 'Splits' },
          { sizes: '5s', step: '18', do: 'Splits', notes: ['If the room is clean, you can [Tbow] a W18 range big.'] },
          { step: '19', do: '[Ayak] west mage big on its 3rd tick or later' },
          { highlight: 'If 2 or more W17s got into the room, hit smalls instead of prefiring W19.' },
        ]},
        { title: 'Post-Cap', sizes: ['4s', '5s'], roles: 'mdps', blocks: [
          { sizes: '4s', step: '20', do: 'Splits', notes: ['If {rdps} leaves the west big alive, [BP] as it flashes range, then [Scythe] it.'] },
          { sizes: '5s', step: '20', do: '[Scythe] west melee big as it enters, until dead', notes: ['You can [BP] it once first.'] },
          { step: '21', do: '[Scythe] south melee doubles → straight to the west gate' },
          { step: '22', do: 'Hug the gate · [Tbow] west big as it flashes range', notes: ['You can fit 1× [BP] before W23.'] },
          { step: '23', do: '[Tbow] south range big → go to the W22 west big, about to split' },
          { highlight: 'From here, only hit smalls from W23 or later, plus the W22 west big splits.' },
          { step: '24', do: 'W22 west big splits → smalls until W25', notes: ['If {rdps} leaves the range big alive, [BP] → [Ayak] → [Melee].'] },
          { sizes: '5s', step: '25–26', do: '[Scythe] W25 west big on its 1st tick in the room → fill → [Scythe] W26 south big on its 1st tick in the room', notes: ['You can fit 1× [BP] before W25, as the W24 splits come out.'] },
          { sizes: '4s', step: '25–26', do: '[Scythe] W25 west big on its 1st tick in the room → fill → [Scythe] W26 south big', notes: [
            'You can fit 1× [BP] before W25, as the W24 splits come out.',
            'Wait at least 7 ticks between the two [Scythe] hits.',
            'With your metronome synced to the room, click the W26 big on tick 3.' ] },
          { highlight: 'Stay south from here on.' },
          { step: '27–28', do: 'Clear the room', notes: ['Watch the W28 south flashers. If {rdps} leaves the east one alive, kill it fast once it enters as melee.'] },
          { step: '29', do: '[Scythe] south big on its 1st tick in the room', notes: ['If that W28 flasher is still alive, kill it after the big.'] },
          { step: '30', do: '[Scythe] south melee doubles until both are dead' },
          { step: '31', do: 'Splits from W30 west range and W30 east mage', notes: ['If they head south, they come before everything else.'] },
        ]},
        { title: 'Cleanup', sizes: ['4s', '5s'], roles: 'mdps', blocks: [
          { step: 'Prio', do: '[Melee] › [r:Range] › [Mage]' },
          { sizes: '4s', tip: 'Leave big chin clumps to {rdps}, and the W31s to {rdps} and {mage}.' },
          { sizes: '5s', tip: 'Leave big chin clumps and the W31s to {rdps}.' },
        ]},

        /* 5s NFrz: the east mage */
        { title: 'Early Waves', sizes: '5s', roles: 'mfrz', blocks: [
          { step: '1–4', do: '[Ayak] W1 south → W2 west → W3 east → W4 south big until dead' },
          { step: '5–6', do: '[Ayak] W5 east → splits until W7' },
          { step: '7', do: '[Ayak] south → be ready to back up the W6 east melee big with [Scythe] → run west' },
          { step: '8–9', do: '[Ayak] W8 west mage big on its 1st tick → path east, hitting something in the room → [Ayak] W9 in the east lane' },
          { step: '10', do: '[Tbow] east range big → [BP] range small', notes: ['If the big lives, [BP] that instead.'] },
        ]},
        { title: 'Mid Waves', sizes: '5s', roles: 'mfrz', blocks: [
          { step: '11', do: '[Barrage] east doubles on their 1st tick' },
          { step: '12', do: 'Splits and leftover W11s', notes: ['If {rdps} leaves the south melee big alive, [Scythe] it.'] },
          { step: '13–14', do: '[BP] W13 south-east range small → [Ayak] W14 south-east mage small', notes: ['If it lives, hit it again before W15.', 'If it dies in one hit, [BP] the other W14.'] },
          { step: '15–16', do: '[Ayak] W15 south big → W15 east → W16 east', notes: ['If you lose ticks, skip ahead so you are on the 1st tick of W17.'] },
          { step: '17', do: '[Ayak] east mage big on its 1st tick → stay until dead' },
          { step: '18', do: 'Smalls and leftover W17s, east first' },
          { step: '19', do: '[Ayak] east mage big on its 3rd tick or later' },
        ]},
        { title: 'Post-Cap', sizes: '5s', roles: 'mfrz', blocks: [
          { step: '20', do: 'Bigs still alive in the room, or [Ayak] south big', notes: ['If all bigs are dead, you can [Tbow] the east big as it flashes range.'] },
          { step: '21', do: 'Splits → be ready for W22 east' },
          { step: '22', do: '[Ayak] east big on its 1st tick → [Tbow] west big as it flashes range', notes: ['If the east big lives, hit it again.'] },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { step: '23', do: '[Ayak] east big → path south, filling 5 ticks on the way', notes: ['[Ayak] W23 south if {rdps} leaves it alive.'] },
          { step: '24', do: '[Ayak] south big until dead, up to 3×', notes: ['If it takes more than one hit, path through the middle between hits.'] },
          { step: '25', do: '[Ayak] east big on its 1st tick → fill up to 6 ticks on the east side', notes: ['Watch for the W24 south big splits.'] },
          { step: '26–27', do: '[Ayak] both east bigs until dead', notes: [
            'If W26 dies in one hit, [Ayak] once in the room, then W27 until dead.',
            'If W26 lives, hit it once more, then W27 until dead.' ] },
          { step: '28–29', do: '[Ayak] north W28 → north W29 in the east lane → fill until W30' },
          { step: '30', do: '[Ayak] east mage big as soon as it spawns → stay until dead', notes: ['Queue your attack while you wait for it.'] },
          { step: '31', do: 'If you are ahead, [BP] the W31s' },
        ]},
        { title: 'Cleanup', sizes: '5s', roles: 'mfrz', blocks: [
          { step: 'Prio', do: 'East › north, [Barrage] clumps included', notes: ['Watch what {mage} is hitting and take something else.'] },
        ]},

        /* 5s MDPS 2: the east melee */
        { title: 'Early Waves', sizes: '5s', roles: 'mdps2', blocks: [
          { step: '1–2', do: '[Ayak] W1 south → [Melee] W1 east' },
          { step: '3–4', do: '[Ayak] W4 south big' },
          { step: '5', do: '[Melee] W4 east → [Melee] W5 south → smalls and splits' },
          { step: '6', do: '[Scythe] east big until dead' },
          { step: '7', do: '[Melee] east' },
          { step: '8', do: 'W6 big splits' },
          { step: '9', do: '[Ayak] east → splits' },
          { step: '10', do: '[Tbow] east range big on its 1st tick → [BP] until dead', notes: ['If it dies in one hit, a melee split near you, otherwise [BP] the range small.'] },
        ]},
        { title: 'Mid Waves', sizes: '5s', roles: 'mdps2', blocks: [
          { step: '11', do: 'Splits → W10 range big splits' },
          { step: '12', do: '[Scythe] east melee doubles', notes: ['If one lives, [Melee] it.'] },
          { step: '13–14', do: '[Scythe] east melee big until dead → smalls → W13 big splits' },
          { step: '15–16', do: '[Ayak] east', notes: ['You can clean splits instead.'] },
          { step: '17', do: '[Ayak] east mage big on its 1st tick → again if it lives' },
          { step: '18', do: 'Splits' },
          { step: '19', do: '[Ayak] east mage big on its 3rd tick or later → every big in the room until dead' },
          { highlight: 'If the room is very full around W17–19, skip the W19 prefire, clean the room, then kill every big once W20 spawns.' },
        ]},
        { title: 'Post-Cap', sizes: '5s', roles: 'mdps2', blocks: [
          { step: '20', do: '[Scythe] east melee big as it enters, until dead', notes: ['You can [BP] it once first.'] },
          { step: '21', do: 'Splits → be ready for W22 east' },
          { step: '22', do: '[Ayak] east mage big on its 1st tick', notes: ['If it lives, [Ayak] once more → [BP] or [Scythe].', 'If it dies, [Tbow] west big as it flashes range.'] },
          { step: '23', do: 'W22 east big splits, [BP] first', notes: ['If there are no range splits, [Melee] or [Ayak].'] },
          { highlight: 'From here, only hit smalls from W23 or later, plus the W22 big splits.' },
          { step: '24', do: 'W22 big splits while you wait → [Scythe] east melee big on its 1st tick' },
          { step: '25', do: 'Splits: W23 east big, then the W23 and W24 bigs that died south' },
          { step: '26–27', do: '[Ayak] W26 east big → splits' },
          { step: '28–29', do: 'Fill on smalls nobody else is hitting, melee first', notes: [
            '[BP] the south W28 in the east lane as it flashes range.',
            '[Melee] the south W28 and north W29 if nobody prefired them.' ] },
          { step: '30', do: 'Back up the east mage big → start cleanup' },
        ]},
        { title: 'Cleanup', sizes: '5s', roles: 'mdps2', blocks: [
          { step: 'Prio', do: 'North side: [Melee] › [r:Range] › [Mage]' },
          { step: 'W28 west', do: '[BP] it as it flashes range, at 2:30' },
        ]},

        { title: 'Boss', sizes: ['3s', '4s', '5s'], mode: 'efficient', roles: ['rdps', 'mdps', 'mdps2'], blocks: [
          { step: 'Thrall', do: '[Thrall] when he spawns' },
        ]},
        { title: 'Boss', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Pre', do: 'Finish the cleanup → eat before he spawns' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Thrall', do: '[Thrall] when he spawns' },
          { step: 'Style', do: 'He changes colour every 10 ticks → switch gear with him' },
          { step: 'Grey', do: '2× [Scythe]' },
          { step: 'Green', do: '2× [Tbow]' },
          { notSizes: '3s', step: 'Blue', do: '3× [Ayak]' },
          { sizes: '3s', step: 'Blue', do: '3× [Tome]' },
        ]},
      ],
    },

    /* ── Sotetseg ──────────────────────────────────────────────────── */
    {
      id: "sotetseg", art: 'images/tob/sotetseg.webp', focus: '22% 70%', thumb: 'images/tob/sotetseg-thumb.webp',
      title: ["", "Sotetseg"], subtitle: "Room 4", icon: "👁", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s: 2026-12-26, specs from sources/tob-5s.txt, Boss and Maze as in 4s.
           3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers */
        { title: 'How It Works', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Phases', do: 'P1 → maze → P2 → maze → P3' },
          { step: 'Runner', do: 'One player is chosen to run the real maze → take the shortest path, moving every tick' },
          { step: 'Everyone else', do: 'Follow the same tiles' },
          { step: 'Timing', do: 'The room runs on a 4-tick count: 0, 1, 2, 3', notes: ['The maze only disappears on 0, once everyone is off it. That is why you step off on 3.'] },
          { step: 'Last rows', do: 'Be on the 2nd last row before you step off', notes: ['If someone is behind, wait for them or finish the real path.'] },
        ]},
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'mage', spec: '[Elder Maul] as backup on P1 or P2 → [Elder Maul] on P3', more: {
              'P1 backup': 'if your [Shadow Barrage] or the {mdps} maul misses',
              'P2 backup': 'if a maul misses and you did not maul on P1' } },
          { roles: 'rdps', spec: '[Elder Maul] on P2 and P3' },
          { roles: 'mdps', spec: '[Elder Maul] on P1 and P2' },
        ]},
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: 'mage', spec: '[Elder Maul] on P1 and P3' },
          { roles: 'mfrz', spec: 'Hit Sotetseg once → [BGS] for each maul that missed', more: {
              'P3, no backup needed': '[Claw] with 50 spec or more' } },
          { roles: 'rdps', spec: '[Elder Maul] on P2 and P3' },
          { roles: 'mdps', spec: '[Elder Maul] on P1 and P2' },
        ]},
        { title: 'Spec', sizes: '5s', box: true, blocks: [
          { roles: 'mage', spec: 'Hit Sotetseg once → [Elder Maul] as 1st backup for a maul that missed', more: { 'P3, no backup needed': '[Claw] with 50 spec or more' } },
          { roles: 'mfrz', spec: 'Hit Sotetseg once → [Ralos] as 2nd backup, after {mage}', more: { 'P3, no backup needed': '[Claw] with 50 spec or more' } },
          { roles: 'rdps', spec: '[Elder Maul] on P2 and P3' },
          { roles: 'mdps', spec: '[Elder Maul] on P1 and P2' },
          { roles: 'mdps2', spec: '[Elder Maul] on P1 and P3' },
        ]},
        { title: 'Boss', sizes: ['3s', '4s', '5s'], blocks: [
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'rdps', step: 'Start', do: 'Prefire with [Tbow] on accurate → [Scythe] → [Thrall]' },
          { roles: ['mdps', 'mdps2'], step: 'Start', do: 'Prefire with [Tbow] on rapid → [Elder Maul] → [Scythe] → [Thrall]' },
          { sizes: '3s', roles: 'mage', step: 'Start', do: '[Shadow Barrage] as you run in → [Scythe]' },
          { sizes: '4s', roles: 'mage', step: 'Start', do: 'Prefire with [Tbow] on rapid → [Elder Maul] → [Scythe]' },
          { sizes: '4s', roles: 'mfrz', step: 'Start', do: 'Prefire with [Tbow] on rapid → [Scythe]' },
          { sizes: '5s', roles: ['mage', 'mfrz'], step: 'Start', do: 'Prefire with [Tbow] on rapid → [Scythe]' },
          { sizes: '4s', roles: ['mage', 'rdps', 'mdps'], step: 'Late maul', do: 'Keep your spec: {mfrz} is already backing it up' },
          { sizes: '5s', roles: ['rdps', 'mdps', 'mdps2'], step: 'Late maul', do: 'Keep your spec: {mage} is already backing it up' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Venge', do: 'Venge yourself · if you are low HP, Venge a teammate' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Heal Other', do: 'Teammates who already have a Venge', notes: ['If you are Venged and high HP, take your Venge first.'] },
        ]},
        { title: 'Maze', sizes: ['3s', '4s', '5s'], blocks: [
          { step: 'Right side', do: 'Run right away' },
          { step: 'Left side', do: 'Wait 2 ticks on the 1st tile → run' },
          { step: 'On the way', do: 'Eat sharks' },
          { sizes: ['3s', '4s'], roles: 'mage', tip: 'Equip your [Elder Maul] in the maze before P3.' },
          { roles: 'rdps', tip: 'Equip your [Elder Maul] in both mazes.' },
          { roles: 'mdps', tip: 'Equip your [Elder Maul] in the maze before P2.' },
          { roles: 'mdps2', tip: 'Equip your [Elder Maul] in the maze before P3.' },
          { step: 'End', do: 'Everyone steps off on tick 3' },
        ]},
      ],
    },

    /* ── Xarpus ────────────────────────────────────────────────────── */
    {
      id: "xarpus", art: 'images/tob/xarpus.webp', focus: '18% 20%', thumb: 'images/tob/xarpus-thumb.webp',
      title: ["", "Xarpus"], subtitle: "Room 5", icon: "🦇", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s: 2026-12-26, specs and P1 from sources/tob-5s.txt, P2 and P3 as in 4s.
           3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers */
        { title: 'How It Works', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'P1', do: 'Exhumeds spawn on the floor and heal him → stand on them to block it' },
          { step: 'P2', do: 'He spits acid every 4 ticks' },
          { step: 'P3', do: 'He screeches at about 33% HP and stops spitting', notes: ['8 ticks later he stares at one quarter of the room, then turns to a different one every 8 ticks.', 'Between hits, move into the quarter he is staring at.'] },
        ]},
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: ['mage', 'mdps'], spec: '1× [Elder Maul] → 1× [Ralos]' },
          { roles: 'rdps', spec: '1× [Elder Maul] → [Scythe] → [Claw] after the screech', more: {
              'Defence over 25 after the {mage} and {mdps} specs': 'backup [BGS] right away, before the screech, instead of the [Claw]' } },
        ]},
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: 'mage', spec: '1× [Elder Maul] → 1× [Ralos]' },
          { roles: 'mfrz', spec: '1× [Scythe] → 1× [Ralos] → [Claw] after the screech', more: {
              'Defence over 25': 'backup [Ralos] right away, before the screech, instead of the [Claw]' } },
          { roles: ['rdps', 'mdps'], spec: '1× [Elder Maul] → [Claw] after the screech', more: {
              '0 mauls landed': 'a 2nd [Elder Maul] right away, before the screech, instead of the [Claw]' } },
        ]},
        { title: 'Spec', sizes: '5s', box: true, blocks: [
          { roles: 'mage', spec: '1× [Scythe] → 1× [Ralos] → [Claw] after the screech', more: {
              'Defence over 25': 'backup [Ralos] right away, before the screech, instead of the [Claw]' } },
          { roles: 'mfrz', spec: '1× [Scythe] → 1× [Ralos] → [Claw] after the screech', more: {
              'Defence over 25': 'backup [Ralos] or [BGS] right away, before the screech, instead of the [Claw]' } },
          { roles: ['rdps', 'mdps', 'mdps2'], spec: '1× [Elder Maul] → [Claw] after the screech' },
        ]},
        { title: 'P1 — Exhumed', sizes: '3s', blocks: [
          { step: 'Position', do: 'Always hold a triangle shape with the other two' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[Thrall] as the exhumed phase ends', notes: ['You can Spellbook Swap while you stand on an exhumed.'] },
        ]},
        { title: 'P1 — Exhumed', sizes: '4s', blocks: [
          { step: 'Start', do: 'Go to your Sotetseg corner' },
          { step: '1st', do: 'If the exhumed is outside your corner, nudge toward the middle' },
          { step: '2nd', do: 'The closer of the two players who nudged takes it' },
          { step: 'Swap', do: 'The player on the older exhumed takes over the corner that was left empty' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[Thrall] as the exhumed phase ends', notes: ['You can Spellbook Swap while you stand on an exhumed.'] },
        ]},
        { title: 'P1 — Exhumed', sizes: '5s', blocks: [
          { highlight: 'Whoever was middle at Sotetseg is floater.' },
          { step: 'Start', do: 'Go to your Sotetseg corner → stand on your own tile', notes: ['Stay there if your corner has no exhumed.'] },
          { step: '1st', do: 'If the exhumed is in your corner, go to it right away' },
          { step: 'Between 2', do: 'If the exhumed is between two corners, both path to it → the floater calls or pings who stays' },
          { step: '2nd', do: 'If another one comes in the same corner, the floater takes it → go to the floater\'s tile as soon as yours runs out' },
          { step: '3rd', do: 'The floater takes it if it is closer to them, otherwise you do' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Thrall', do: '[Thrall] as the exhumed phase ends', notes: ['You can Spellbook Swap while you stand on an exhumed.'] },
        ]},
        { title: 'P2 — Scythe', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Hit 1', do: '[Scythe] as you run in' },
          { step: 'Hit 2', do: '[Scythe] next to him' },
          { step: 'Hit 3', do: '[Scythe] as you run out' },
          { step: 'Hit 4 (rag hit)', do: '[Scythe] from the acid tile in front of him → repeat' },
          { highlight: 'Keep count: the hit he screeches on decides how you start P3.' },
        ]},
        { title: 'P3 — 22121', sizes: ['3s', '4s', '5s'], blocks: [
          { highlight: 'Each number is how many times you [Scythe] before he turns: 2, 2, 1, 2, 1, then repeat.' },
          { step: 'Hit 1', do: '**22121** right away' },
          { step: 'Hit 2', do: '**21** → **22121**' },
          { step: 'Hit 3', do: '**2121** → **22121**' },
          { sizes: '3s', roles: ['mage', 'mdps'], step: 'Hit 4 (rag hit)', do: '[Claw] scratch → **2121** → **22121**', notes: ['The [Claw] is part of the first **2**.'] },
          { sizes: '3s', roles: 'rdps', step: 'Hit 4 (rag hit)', do: '[Claw] spec or scratch → **2121** → **22121**', notes: ['The [Claw] is part of the first **2**.'] },
          { sizes: '4s', roles: 'mage', step: 'Hit 4 (rag hit)', do: '[Claw] scratch → **2121** → **22121**', notes: ['The [Claw] is part of the first **2**.'] },
          { sizes: '4s', roles: ['mfrz', 'rdps', 'mdps'], step: 'Hit 4 (rag hit)', do: '[Claw] spec or scratch → **2121** → **22121**', notes: ['The [Claw] is part of the first **2**.'] },
          { sizes: '5s', step: 'Hit 4 (rag hit)', do: '[Claw] spec or scratch → **2121** → **22121**', notes: ['The [Claw] is part of the first **2**.'] },
          { notSizes: '3s', roles: 'rdps', step: 'Hit 5', do: '[Asc. crossbows] → **21** → **22121**, same as Hit 2', notes: ['The [Asc. crossbows] are part of the first **2**.'] },
          { sizes: '3s', roles: 'rdps', step: 'Hit 5', do: '[BP] → **21** → **22121**, same as Hit 2', notes: ['The [BP] is part of the first **2**.'] },
          { roles: ['mage', 'mfrz', 'mdps', 'mdps2'], step: 'Hit 5', do: '[BP] → **21** → **22121**, same as Hit 2', notes: ['The [BP] is part of the first **2**.'] },
        ]},
      ],
    },

    /* ── Verzik ────────────────────────────────────────────────────── */
    {
      id: "verzik", art: 'images/tob/verzik.webp', focus: '50% 42%', thumb: 'images/tob/verzik-thumb.webp',
      title: ["Verzik", "Vitur"], nav: "Verzik", subtitle: "Final boss", icon: "👑", group: "Rooms",
      sections: [
        /* 4s: written 2026-12 from sources/tob-4s.txt, sources/tob-4s-chart.png (P1 ticks) and the
           Raid Analysis project's mechanics/verzik notes (Boak, ducktank, tanking), confirmed by the user 2026-12-14.
           3s: written 2026-12-26 from sources/tob-3s-chart.png (P1 ticks) and the user's answers. P1 is its own, the rest is shared with 4s.
           5s: written 2026-12-26 from sources/tob-5s-chart.png (P1) and sources/tob-5s.txt. P1 is its own, the rest is shared.
           In the 5s chart T is [Ayak] and C a [Claw] scratch (the user) */
        { title: 'How It Works', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'P1', do: 'Pillars block her attack → be behind one when she fires', notes: ['Her max hit is 68.', 'A quick start fits 1 extra [Scythe] before the pillar.'] },
          { step: 'P2', do: 'She hits melee if you are next to her on her attack → step back for that tick' },
          { step: 'Crabs', do: 'They spawn in P2 and P3 → stand next to one to pop it → run away before it explodes' },
          { step: 'Reds', do: 'Late in P2 she spawns red crabs and heals' },
          { step: 'P3', do: 'She attacks every 7 ticks, and every 5 once tornados are out', notes: ['One player tanks her.'] },
        ]},
        { title: 'Spec', sizes: ['3s', '4s', '5s'], mode: 'casual', box: true, blocks: [
          { spec: '2× [Dawnbringer] on your 1st turn in P1, 1× on your 2nd → [Claw] for the P2 skip → [Claw] as your last hit of webs in P3' },
        ]},
        { title: 'P1', sizes: '5s', mode: 'casual', blocks: [
          { step: 'Pre', do: 'Pray mage and Piety' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: '[Dawnbringer] order: {mage} → {mfrz} → {rdps} → {mdps} → {mdps2}, then repeat until the phase ends' },
          { roles: 'mage', step: 'Start', do: 'Quick start → 2× [Dawnbringer] → drop it for {mfrz} → 2× [Scythe] → behind the pillar' },
          { roles: 'mage', step: '2nd turn', do: 'After {mdps2} drops it, 1× [Dawnbringer] at the pillar → drop it for {mfrz}' },
          { roles: ['mfrz', 'rdps', 'mdps', 'mdps2'], step: 'Start', do: 'Quick start → 4× [Scythe] → behind the pillar' },
          { roles: 'mfrz', step: '2nd turn', do: 'After {mage} drops it, 2× [Dawnbringer] at the pillar → drop it for {rdps}' },
          { roles: 'mfrz', step: '2nd turn', do: 'After {mage} drops it, 1× [Dawnbringer] at the pillar → drop it for {rdps}' },
          { roles: 'rdps', step: '3rd turn', do: 'After {mfrz} drops it, 2× [Dawnbringer] at the pillar → drop it for {mdps}' },
          { roles: 'rdps', step: '2nd turn', do: 'After {mfrz} drops it, 1× [Dawnbringer] at the pillar → drop it for {mdps}' },
          { roles: 'mdps', step: '4th turn', do: 'After {rdps} drops it, 2× [Dawnbringer] at the pillar → drop it for {mdps2}' },
          { roles: 'mdps', step: '2nd turn', do: 'After {rdps} drops it, 1× [Dawnbringer] at the pillar → drop it for {mdps2}' },
          { roles: 'mdps2', step: '5th turn', do: 'After {mdps} drops it, 2× [Dawnbringer] at the pillar → drop it for {mage}' },
          { roles: 'mdps2', step: '2nd turn', do: 'After {mdps} drops it, 1× [Dawnbringer] at the pillar → drop it for {mage}' },
          { step: 'Repeat', do: '1× [Ayak] as you run back → 2× [Scythe] → behind the pillar' },
          { step: 'HP', do: 'Brew after every hit you take' },
        ]},
        { title: 'P1', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Pre', do: 'Pray mage and Piety' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: '[Dawnbringer] order: {mage} → {rdps} → {mdps}, then repeat until the phase ends' },
          { roles: 'mage', step: 'Start', do: 'Quick start → 2× [Dawnbringer] → drop it for {rdps} → 2× [Scythe] → behind the pillar' },
          { roles: 'mage', step: '2nd turn', do: 'After {mdps} drops it, 1× [Dawnbringer] at the pillar → drop it for {rdps}' },
          { roles: ['rdps', 'mdps'], step: 'Start', do: 'Quick start → 4× [Scythe] → behind the pillar' },
          { roles: 'rdps', step: '2nd turn', do: 'After {mage} drops it, 2× [Dawnbringer] at the pillar → drop it for {mdps}' },
          { roles: 'rdps', step: '2nd turn', do: 'After {mage} drops it, 1× [Dawnbringer] at the pillar → drop it for {mdps}' },
          { roles: 'mdps', step: '3rd turn', do: 'After {rdps} drops it, 2× [Dawnbringer] at the pillar → drop it for {mage}' },
          { roles: 'mdps', step: '2nd turn', do: 'After {rdps} drops it, 1× [Dawnbringer] at the pillar → drop it for {mage}' },
          { step: 'Repeat', do: '1× [Tome] as you run back → 2× [Scythe] → behind the pillar' },
          { step: 'HP', do: 'Brew after every hit you take' },
        ]},
        { title: 'P1', sizes: '4s', mode: 'casual', blocks: [
          { step: 'Pre', do: 'Pray mage and Piety' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: '[Dawnbringer] order: {mage} → {mfrz} → {rdps} → {mdps}, then repeat until the phase ends' },
          { roles: 'mage', step: 'Start', do: 'Quick start → 2× [Dawnbringer] → drop it for {mfrz} → 2× [Scythe] → behind the pillar' },
          { roles: 'mage', step: '2nd turn', do: 'After {mdps} drops it, 1× [Dawnbringer] at the pillar → drop it for {mfrz}' },
          { roles: ['mfrz', 'rdps', 'mdps'], step: 'Start', do: 'Quick start → 4× [Scythe] → behind the pillar' },
          { roles: 'mfrz', step: '2nd turn', do: 'After {mage} drops it, 2× [Dawnbringer] at the pillar → drop it for {rdps}' },
          { roles: 'mfrz', step: '2nd turn', do: 'After {mage} drops it, 1× [Dawnbringer] at the pillar → drop it for {rdps}' },
          { roles: 'rdps', step: '3rd turn', do: 'After {mfrz} drops it, 2× [Dawnbringer] at the pillar → drop it for {mdps}' },
          { roles: 'rdps', step: '2nd turn', do: 'After {mfrz} drops it, 1× [Dawnbringer] at the pillar → drop it for {mdps}' },
          { roles: 'mdps', step: '4th turn', do: 'After {rdps} drops it, 2× [Dawnbringer] at the pillar → drop it for {mage}' },
          { roles: 'mdps', step: '2nd turn', do: 'After {rdps} drops it, 1× [Dawnbringer] at the pillar → drop it for {mage}' },
          { step: 'Repeat', do: '1× [Ayak] as you run back → 2× [Scythe] → behind the pillar' },
          { step: 'HP', do: 'Brew after every hit you take' },
        ]},
        { title: 'Spec', sizes: ['3s', '4s', '5s'], mode: 'efficient', box: true, blocks: [
          { spec: '[Dawnbringer] in P1 + Surge → [Claw] for the P2 skip → [Claw] as your last hit of webs in P3' },
        ]},
        { title: 'P1', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Pre', do: 'Wear Lightbearer' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: 'Every [Dawnbringer] spec has to be tick perfect.' },
          { roles: 'mage', step: 'Start', do: '2× [Scythe] → [Dawnbringer] + Surge → keep it → 1× [Scythe]' },
          { roles: 'mage', step: 'Pillar', do: 'Behind the pillar → 2× [Dawnbringer] → drop it for {rdps} → 4× [Scythe]' },
          { roles: 'mage', step: '2nd pillar', do: 'Behind the pillar → 1× [Tome] → [Scythe] until dead' },
          { roles: 'rdps', step: 'Start', do: '1× [Scythe] → [Dawnbringer] + Surge → drop it for {mage} → 2× [Scythe]' },
          { roles: 'rdps', step: 'Tank', do: 'Tank the hit → 2× [Scythe] → 1× [Dawnbringer] → keep it' },
          { roles: 'rdps', step: 'Pillar', do: 'Behind the pillar → 1× [Dawnbringer] → drop it for {mdps} → 2× [Scythe]' },
          { roles: 'rdps', step: '2nd pillar', do: 'Behind the pillar → 1× [Tome] → 1× [Scythe] → 1× [Dawnbringer] → [Scythe] until dead' },
          { roles: 'mdps', step: 'Start', do: '[Dawnbringer] → drop it for {rdps} → 3× [Scythe]' },
          { roles: 'mdps', step: 'Pillar', do: 'Behind the pillar → 1× [Tome]' },
          { roles: 'mdps', step: 'After', do: '4× [Scythe] → [Dawnbringer] + Surge → 2× [Dawnbringer] → drop it for {rdps} → [Scythe] until dead' },
        ]},
        { title: 'P1', sizes: '4s', mode: 'efficient', blocks: [
          { roles: 'mdps', step: 'Pre', do: 'Wear Lightbearer' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: 'Every [Dawnbringer] spec has to be tick perfect.' },
          { roles: 'mage', step: 'Start', do: '[Dawnbringer] + Surge → drop it for {mdps} → 3× [Scythe]' },
          { roles: 'mage', step: 'Pillar', do: 'Behind the pillar → 1× [Ayak]' },
          { roles: 'mage', step: 'After', do: '4× [Scythe] → 2× [Dawnbringer] → drop it for {mdps} → [Scythe] until dead' },
          { roles: 'mdps', step: 'Start', do: '1× [Scythe] → [Dawnbringer] → drop it for {rdps} → 2× [Scythe]' },
          { roles: 'mdps', step: 'Pillar', do: 'Behind the pillar → 1× [Ayak]' },
          { roles: 'mdps', step: 'After', do: '3× [Scythe] → [Dawnbringer] + Surge → drop it for {mage} → 2× [Scythe] → 2× [Dawnbringer] → [Scythe] until dead' },
          { roles: 'rdps', step: 'Start', do: '2× [Scythe] → [Dawnbringer] + Surge → drop it for {mfrz} → 1× [Scythe]' },
          { roles: 'rdps', step: 'Pillar', do: 'Behind the pillar → 2× [Asc. crossbows]' },
          { roles: 'rdps', step: 'After', do: '1× [Scythe] → 2× [Dawnbringer] → drop it for {mdps} → [Scythe] until dead' },
          { roles: 'mfrz', step: 'Start', do: '3× [Scythe] → [Dawnbringer] + Surge → keep it' },
          { roles: 'mfrz', step: 'Pillar', do: 'Behind the pillar → 2× [Dawnbringer] → drop it for {rdps}' },
          { roles: 'mfrz', step: 'After', do: '4× [Scythe]' },
          { roles: 'mfrz', step: 'Tank', do: 'Tank the hit → [Scythe] until dead' },
        ]},
        { title: 'P1', sizes: '5s', mode: 'efficient', blocks: [
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: 'Every [Dawnbringer] spec has to be tick perfect.' },
          { roles: 'mage', step: 'Start', do: '[Dawnbringer] + Surge → drop it for {mdps} → 3× [Scythe]' },
          { roles: 'mage', step: 'Pillar', do: 'Behind the pillar → 1× [Ayak] → 2× [Scythe]' },
          { roles: 'mage', step: '2nd pillar', do: 'Behind the pillar → 1× [BP] → 2× [Scythe] → 2× [Dawnbringer] → drop it for {mdps2} → [Scythe] until dead' },
          { roles: 'mfrz', step: 'Start', do: '2× [Scythe] → [Dawnbringer] + Surge → drop it for {rdps} → 1× [Scythe]' },
          { roles: 'mfrz', step: 'Pillar', do: 'Behind the pillar → 1× [Ayak] → 1× [Scythe]' },
          { roles: 'mfrz', step: 'After', do: '2× [Dawnbringer] → drop it for {mdps} → [Scythe] until dead' },
          { roles: 'rdps', step: 'Start', do: '3× [Scythe] → [Dawnbringer] + Surge → keep it' },
          { roles: 'rdps', step: 'Pillar', do: 'Behind the pillar → 2× [Dawnbringer] → drop it for {mfrz} → 4× [Scythe]' },
          { roles: 'rdps', step: '2nd pillar', do: 'Behind the pillar → 1× [Ayak] → [Scythe] until dead' },
          { roles: 'mdps', step: 'Start', do: '1× [Scythe] → [Dawnbringer] + Surge → drop it for {mfrz} → 2× [Scythe]' },
          { roles: 'mdps', step: 'Pillar', do: 'Behind the pillar → 1× [BP] → 3× [Scythe] → 2× [Dawnbringer] → drop it for {mage} → 1× [Scythe]' },
          { roles: 'mdps', step: 'Tank', do: 'Tank the hit → [Scythe] until dead' },
          { roles: 'mdps2', step: 'Start', do: '[Claw] scratch → 3× [Scythe]' },
          { roles: 'mdps2', step: 'Pillar', do: 'Behind the pillar → 1× [Ayak] → 2× [Scythe]' },
          { roles: 'mdps2', step: '2nd pillar', do: 'Behind the pillar → 1× [Ayak] → 2× [Scythe]' },
          { roles: 'mdps2', step: '3rd pillar', do: 'Behind the pillar → 1× [BP] → 1× [Scythe] → [Dawnbringer] + Surge → 1× [Dawnbringer] → [Scythe] until dead' },
        ]},
        /* From the P1 charts in sources/, cell by cell. Rows in the charts' own order.
           A red cell there with a Scythe on the tick before or after = they tanked it (left empty), otherwise they hid (x): the user, 2026-12-27.
           She attacks every 14 ticks (the user). The sheets only colour a cell when that role has no attack of its own on that tick:
           if it attacks on that tick it tanks, and the red tick number is enough to show it (the user) */
        { title: 'P1 — Tick Chart', sizes: '3s', mode: 'efficient', blocks: [
          { chart: { ticks: 61, hits: { at: [19, 33, 47, 61], label: 'Verzik attacks' }, key: { S: '[Scythe]', D: '[Dawnbringer]', '!': 'Surge', T: '[Tome]', x: 'Behind the pillar' }, rows: {
              mage: '1S 6S 11D 12! 15S 19x 20D 24D 28S 33S 38S 43S 47x 48T 51S 56S 61S',
              rdps: '1S 6D 7! 10S 15S 20S 25S 30D 33x 34D 38S 43S 47x 48T 51S 56D 60S',
              mdps: '1D 5S 10S 15S 19x 20T 23S 28S 33S 38S 43D 44! 47D 51D 55S 60S',
          } } },
        ]},
        { title: 'P1 — Tick Chart', sizes: '4s', mode: 'efficient', blocks: [
          { chart: { ticks: 61, hits: { at: [19, 33, 47, 61], label: 'Verzik attacks' }, key: { S: '[Scythe]', D: '[Dawnbringer]', '!': 'Surge', A: '[Ayak]', X: '[Asc. crossbows]', x: 'Behind the pillar' }, rows: {
              mage: '1D 2! 5S 10S 15S 19x 20A 23S 28S 33S 38S 43D 47D 51S 56S 61S',
              mdps: '1S 6D 10S 15S 19x 20A 23S 28S 33S 38D 39! 42S 47S 52D 56D 60S',
              rdps: '1S 6S 11D 12! 15S 19x 20X 22X 24S 29D 33D 37S 42S 47S 52S 57S 61x',
              mfrz: '1S 6S 11S 16D 17! 19x 20D 24D 28S 33S 38S 43S 48S 53S 58S 61x',
          } } },
        ]},
        { title: 'P1 — Tick Chart', sizes: '5s', mode: 'efficient', blocks: [
          { chart: { ticks: 61, hits: { at: [19, 33, 47, 61], label: 'Verzik attacks' }, key: { S: '[Scythe]', D: '[Dawnbringer]', '!': 'Surge', A: '[Ayak]', B: '[BP]', C: '[Claw] scratch', x: 'Behind the pillar' }, rows: {
              mage: '1D 2! 5S 10S 15S 19x 20A 24S 29S 33x 35B 37S 42S 47D 51D 55S 60S',
              mfrz: '1S 6S 11D 12! 15S 19x 20A 24S 29D 33D 37S 42S 47S 52S 57S 61x',
              rdps: '1S 6S 11S 16D 17! 19x 20D 24D 28S 33S 38S 43S 47x 48A 52S 57S 61x',
              mdps: '1S 6D 7! 10S 15S 19x 21B 23S 28S 33S 38D 42D 46S 51S 56S 61S',
              mdps2: '1C 5S 10S 15S 19x 20A 24S 29S 33x 34A 38S 43S 47x 49B 51S 56D 57! 60D 61x',
          } } },
        ]},
        { title: 'P2', sizes: ['3s', '4s', '5s'], blocks: [
          { mode: 'casual', step: 'Potions', do: 'Restore to 99 → Divine super combat to 118' },
          { sizes: '3s', roles: 'rdps', step: 'Spells', do: '[Thrall] → Venge yourself · you or {mdps} Venges {mage}', notes: ['{mdps} usually takes the purple crab. If you take it, [Death Charge] first.'] },
          { sizes: '3s', roles: 'mdps', step: 'Spells', do: '[Thrall] → Venge yourself · you or {rdps} Venges {mage} → [Death Charge]', notes: ['You usually take the purple crab.'] },
          { sizes: '4s', roles: 'rdps', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers' },
          { sizes: '5s', roles: ['rdps', 'mdps'], step: 'Spells', do: '[Thrall] → Venge yourself and the freezers' },
          { sizes: '5s', roles: 'mdps2', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers → [Death Charge]', notes: ['Take the purple crab.'] },
          { sizes: '4s', roles: 'mdps', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers → [Death Charge]', notes: ['Take the purple crab.'] },
          { sizes: '3s', step: 'Side', do: '2 players on one side, 1 on the other', notes: ['Either side can have the 2.'] },
          { sizes: '4s', step: 'Side', do: '2 players on each side' },
          { sizes: '5s', step: 'Side', do: '3 players on one side, 2 on the other' },
          { step: 'Cycle', do: '[Scythe] diagonally from 2 tiles back: 3 ticks next to her → step back on the tick she hits melee' },
        ]},
        { title: 'P2 — West Boak', sizes: ['3s', '4s', '5s'], mode: 'efficient', blocks: [
          { step: 'Wait', do: 'Cycle from tile **0** until crabs spawn' },
          { step: '1', do: 'Tile **1** as the crabs spawn → [Scythe] → wait 1 tick' },
          { step: '2–4', do: 'Tile **2** → **3** → **4**, one per tick → [Scythe]' },
          { step: '5–6', do: 'Tile **5** → [Scythe] → finish on **6**' },
        ]},
        { title: 'P2 — East Boak', sizes: ['3s', '4s', '5s'], mode: 'efficient', blocks: [
          'Do this when the west side Boaks too.',
          { step: 'Wait', do: 'Cycle from the north-east tile **0** until crabs spawn' },
          { step: '1', do: 'Tile **1** as the crabs spawn → [Scythe] → wait 2 ticks' },
          { step: '2–3', do: 'Tile **2** → **3**, one per tick → [Scythe] → wait 1 tick' },
          { step: '4–5', do: 'Tile **4** → **5** → [Scythe]', notes: ['Check where you are in her cycle. You may have to step back right away.'] },
        ]},
        { title: 'P2 — Reds Skip', sizes: ['3s', '4s', '5s'], blocks: [
          { sizes: '3s', highlight: 'Usually aim for a 2-down.' },
          { step: 'Bouncetech', do: "Stay next to her on your 2nd hit after the reds spawn" },
          { step: 'Spec', do: '1× [Claw] on Verzik' },
          { step: 'Over 4%', do: 'Last [Scythe] on a red crab' },
          { sizes: '5s', roles: ['mage', 'mfrz'], step: '2nd reds', do: 'Leave them to {rdps}, {mdps} and {mdps2} for [Death Charge]' },
          { sizes: ['3s', '4s'], roles: ['mage', 'mfrz'], step: '2nd reds', do: 'Leave them to {rdps} and {mdps} for [Death Charge]' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: '2nd reds', do: '[Scythe] them once for [Death Charge]' },
        ]},
        { title: 'P2 — Spellbook Swap', sizes: ['3s', '4s', '5s'], roles: ['rdps', 'mdps', 'mdps2'], blocks: [
          { step: 'Item', do: 'Drop an item 2 tiles from Verzik → on the hit you would skip, red-X it and cast while you walk', notes: ['Walk for this, then turn run back on.'] },
          { step: 'Horse SBS', do: 'After your 2nd [Scythe] of the cycle, click back → click Verzik and cast Spellbook Swap on the same tick' },
        ]},
        { title: 'P3', sizes: ['3s', '4s', '5s'], blocks: [
          { step: 'Start', do: 'Spread out until she picks a tank → tank goes east, everyone else stacks north' },
          { mode: 'casual', step: 'Potions', do: 'Brew → super combat whenever you can, 1 brew dose at a time' },
          { roles: ['rdps', 'mdps', 'mdps2'], step: 'Venge', do: 'Off cooldown · take it with prayer off', notes: ['Restore before it comes off cooldown.', 'Spellbook Swap right after your 1st [Scythe] of P3.'] },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'When Venged, take the hit with prayer off' },
          { mode: 'casual', step: 'Webs', do: '[Scythe] the whole way → [Claw] as your last hit', notes: ['Without spec, [Scythe] instead.'] },
        ]},
        { title: 'P3 — Non-Tank Boak', sizes: ['3s', '4s', '5s'], mode: 'efficient', blocks: [
          { step: '1', do: 'Stack on tile **1**, north of her and west of the carpet' },
          { step: '2', do: '2 ticks after the crabs start moving → tile **2** → wait for your [Scythe]' },
          { step: '3–4', do: 'Tile **3** → **4** → [Scythe]' },
          { step: '5–6', do: 'Back to **5** (the same tile as 1) → finish on **6** (the same tile as 2)' },
        ]},
        /* 5s counter-clockwise webs: written 2026-12-30 from sources/tob-5s.txt and the user's two videos (tiles and order of the sides) */
        { title: 'P3 — CCW Webs, Non-Tank', sizes: '5s', mode: 'efficient', blocks: [
          'Standard in 5s · slower teams can run regular webs.',
          { step: 'Boak', do: 'Full Non-Tank Boak, all the way to tile **6** → 1× [Scythe]' },
          { step: 'Start', do: 'Middle tile of her west side → 1× [Scythe]' },
          { step: 'Webs', do: 'Run counter-clockwise, 1× [Scythe] on the middle tile of each side: south → east → north → west' },
        ]},
        { title: 'P3 — Ducktank', sizes: ['3s', '4s', '5s'], mode: 'efficient', blocks: [
          { step: 'Tank', do: 'Stand on the **duck** tile east of her · step under her every time she attacks, every 7 ticks' },
          { step: '1', do: '2 ticks after the crabs start moving → tile **1** → [Scythe]' },
          { step: '2–3', do: 'Tile **2** → **3** → drag her to the **3t** tile' },
          { notSizes: '3s', step: 'Fill', do: '[Ayak] before webs, or eat a shark' },
          { sizes: '3s', step: 'Fill', do: '[Tome] before webs, or eat a shark' },
        ]},
        { title: 'P3 — CCW Webs, Tank', sizes: '5s', mode: 'efficient', blocks: [
          'Standard in 5s · slower teams can drag to **3t** for regular webs.',
          { step: 'Drag', do: 'Ducktank up to tile **3** → drag her to the tile west of **3t**' },
          { step: 'East', do: '2× [Scythe] with your usual step under, moving east along her south side' },
          { step: 'Fill', do: '3rd [Scythe] → equip [Ayak] right away → step under her south-east corner → 1× [Ayak]' },
          { step: 'Webs', do: 'Middle tile of her east side → 1× [Scythe] → run counter-clockwise: north → west → south', notes: ['Click your own path around her.'] },
        ]},
        { title: 'P3 — Tanking', sizes: ['3s', '4s', '5s'], mode: 'casual', blocks: [
          { step: 'Tank', do: 'Stand east of her · step under her every time she attacks, every 7 ticks' },
        ]},
        { title: 'P3 — Pogtank', sizes: ['3s', '4s', '5s'], blocks: [
          { step: 'Tornados', do: 'Once her cycle drops to 5 ticks, [Scythe] → run around her → step under on the 4th tick' },
          { step: 'Green ball', do: 'Wait 2 extra ticks before you step under (that attack takes her 7)' },
          { step: 'Meleed', do: 'If she hits you as you scythe, wait 1 tick at her corner → step under' },
        ]},
      ],
    },
  ],
});
