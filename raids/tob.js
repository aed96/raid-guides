/* ═══ Theatre of Blood ════════════════════════════════════════════════════
   Ported from the hand-written tob-guide.html. Authoring format: see the
   top of raids/tfa.js. Sections shared by several roles are written once
   with a roles: list - edit that one copy, not one per role.

   Role keys are the old data-role keys (labels vary by size):
     mage  = Mage (3s) / SFrz      mfrz  = NFrz
     rdps  = RDPS                  mdps  = MDPS / MDPS 1 (5s)
     mdps2 = MDPS 2, 5s only. A room with no mdps2 content shows MDPS 1's
             with a "Same as" banner (roleFallback). Maiden is the only
             room with its own mdps2 content. */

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
  /* Casual exists for 4s, and for every room in 3s, so far. A section with no mode shows in both. Casual follows the clan's standards:
     the same procedure as Efficient, except Bloat (two downs) and Verzik P1 (416), plus basics cards */
  modes: [
    { id: 'casual',    label: 'Casual' },
    { id: 'efficient', label: 'Efficient' },
  ],
  defaultMode: 'efficient',

  rooms: [
    /* ── Gear & Inv ────────────────────────────────────────────────── */
    {
      id: "gear", title: ["Gear", "& Inventory"], nav: "Gear & Inv", icon: "🎒", thumb: "images/gear-thumb.png", group: "Setup", kind: 'setup',
      sections: [
        { roles: "mage", blocks: [
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/mage-4s-gear.png", Inventory: "images/tob/gear/mage-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-ancient.png" } },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", label: "3s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "mdps", blocks: [
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/mdps-4s-gear.png", Inventory: "images/tob/gear/mdps-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" } },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", label: "3s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "mfrz", blocks: [
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/mfrz-4s-gear.png", Inventory: "images/tob/gear/mfrz-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-ancient.png" } },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "rdps", blocks: [
          /* the screenshot has the phoenix necklaces, so it is the Efficient setup */
          { gear: "4s", mode: 'efficient', label: "4s", slots: { "Gear Setup": "images/tob/gear/rdps-4s-gear.png", Inventory: "images/tob/gear/rdps-4s-inv.png", "Rune Pouch": "images/tob/gear/pouch-lunar.png" }, setup: 'https://pastebin.com/ucvA5BNc' },
          { gear: "4s", mode: 'casual', label: "4s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5s", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", label: "3s", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { title: 'Plugins', blocks: [
          '**ToB QoL** (Maiden): Display Crab Proc on · Display Crab Health: Hitpoints',
          '**ToB QoL** (Nylocas): Instance Timer on',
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
      ],
    },


    /* ── Maiden ────────────────────────────────────────────────────── */
    {
      id: "maiden", art: 'images/tob/maiden.webp', focus: '50% 8%', thumb: 'images/tob/maiden-thumb.webp',
      title: ["Maiden", "of Sugadinti"], nav: "Maiden", icon: "⚔", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s below is still the old text */
        /* Casual adds these two cards; the procedure below them is the same in both modes (the user, 2026-12-22) */
        { title: 'How It Works', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'Aggro', do: 'She attacks the closest player every 10 ticks', notes: [
            'The tiles along her north and east sides count as 1 tile closer than her south and west sides.',
            'At the same distance, she picks whoever is higher in orb order.' ] },
          { step: 'Hit', do: 'Magic damage → pray mage to halve it', notes: ['It can also drain your stats.'] },
          { step: 'Blood', do: 'Some attacks throw blood on the floor → move 3 tiles', notes: ['Standing in it makes a blood spawn more likely.', 'Keep the north-east corner clear.'] },
          { sizes: '3s', step: 'Crabs', do: 'At 70%, 50% and 30% HP, crabs spawn and walk to her', notes: ['Each one that reaches her heals her for double the HP it has left.'] },
          { sizes: '4s', step: 'Crabs', do: 'At 70%, 50% and 30% HP, 8 crabs spawn and walk to her', notes: ['Each one that reaches her heals her for double the HP it has left.'] },
          { step: 'Names', do: 'S1, S2, S3 in the south · N1, N2, N3 in the north · 4s on both sides', notes: ['Which ones spawn is random.'] },
        ]},
        { title: 'Tanking', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { roles: 'rdps', step: 'Spot', do: 'Her south-east corner' },
          { roles: 'mdps', step: 'Spot', do: 'Her north-east corner' },
          { roles: 'rdps', step: 'Venge', do: 'Yours is up: walk to her east side → take the hit with prayer off → back south' },
          { roles: 'mdps', step: 'Venge', do: 'Yours is up: take the hit with prayer off · otherwise step back for {rdps}' },
          { roles: ['rdps', 'mdps'], step: 'Prayer', do: 'Pray mage when your Venge is down, you are low, or crabs are about to spawn', notes: ['A Venge does nothing if the crabs spawn at the same time.'] },
          { roles: ['mage', 'mfrz'], step: 'After 30s', do: 'Tank her from the front row' },
          { sizes: '3s', roles: ['rdps', 'mdps'], step: 'After 30s', do: 'Stay off the front row · Venge and Heal Other {mage}' },
          { sizes: '4s', roles: ['rdps', 'mdps'], step: 'After 30s', do: 'Stay off the front row · Venge and Heal Other the freezers' },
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
          { roles: 'rdps', step: 'Start', do: '[Tbow] on rapid → [Elder Maul] + Surge · [Thrall] as soon as possible', notes: ['Walk 1 tile as you enter the room, so {mdps} tanks the first hit.', 'Clip: to be added.'] },
          { roles: 'mdps', step: 'Start', do: '[ZCB rag] → [Scythe] · [Thrall] as soon as possible' },
          { roles: ['rdps', 'mdps'], step: 'Setup', do: 'After Maiden attacks: Spellbook Swap → [Death Charge]' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 70s' },
          { roles: ['mage', 'mfrz'], tip: 'On an 18s proc, move closer to your targets.' },
        ]},
        { title: '70s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Wait 1 tick → N1 → S2', notes: [
            'Then move 2 tiles closer.',
            'No N1: ice rush S2 instead.',
            'If {mfrz} ice rushes S2 (no S1): skip it and [Tbow] Maiden.' ] },
          { roles: 'mage', step: 'Push', do: '2× [Tbow] → check her HP', notes: [
            'Under 53.5%: keep your [ZCB Spec] for the 30s and get ready to freeze.',
            'Over 53.5%: [ZCB Spec] to push a 15s.' ] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s → 1× [Tbow]' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N234', notes: [
            'On the 3s, click S3 to hit the clump too.',
            'No S1: ice rush S2 instead.' ] },
          { roles: 'mfrz', step: 'DPS', do: '[Tbow] Maiden until 50s' },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 50s · [Death Charge] before it procs' },
        ]},
        { title: '50s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['No S2: freeze the clump.', 'No N1: barrage the clump, or ice rush S2.', 'If {mfrz} ice rushes S2: skip it and [Tbow] Maiden.'] },
          { roles: 'mage', step: 'Chins', do: '3× [Chins] on the clump from 4–6 tiles away', notes: ['1st on the 50s 3s, the other 2 on the healthiest 50s 4s.'] },
          { roles: 'mage', step: 'Push', do: '[Tbow] from the Tbow line → [ZCB Spec] with {mfrz} when live HP drops under 38%', notes: ['Keep bowing if you already used your ZCB on the 50s push.', 'At ~34% after the 4s freeze: hold your ZCB and get ready to freeze the 30s.'] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s before your chins' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N234', notes: ['If a crab is missing, freeze the clump.', 'You can ice rush S2 instead of S1.'] },
          { roles: 'mfrz', step: 'Push', do: '[Tbow] until ~38% → [ZCB Spec] with {mage}', notes: ['At ~34% after the 4s freeze: hold your ZCB and get ready to freeze the 30s.'] },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '[Claw] the 70s S1 → [Scythe] until dead', notes: ['No 70s S1: keep [Scythe] on Maiden.'] },
          { roles: 'rdps', step: 'DPS', do: '[Scythe] Maiden until 30s' },
          { roles: 'mdps', step: 'Crabs', do: "[Scythe] the 70s N1 → [Dinh's] N2", notes: ['70s crabs first.', 'No 70s N1: keep [Scythe] on Maiden.',"Dinh's tiles, and what to do on a blood spawn or no N2: to be added."] },
          { roles: 'mdps', step: 'Push', do: "Right after the [Dinh's]: Surge → [ZCB Spec] Maiden" },
          { roles: 'mdps', step: 'DPS', do: '[Scythe] N1 or N2 if over 25 HP, otherwise Maiden' },
        ]},
        { title: '30s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['If the clump is still healthy, wait 1 tick before S2.', 'No N1 or no S2: barrage the clump instead.'] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late or the crabs came early: [Ayak] Maiden → freeze the 4s into the clump' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s', notes: ['If a crab is missing, freeze the clump.'] },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '[Claw] the 50s S1 → any extra [Claw] on Maiden' },
          { step: 'DPS', do: '[Scythe] Maiden until dead' },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'Rotate as needed' },
        ]},
        { title: 'Venge', sizes: '4s', roles: ['rdps', 'mdps'], blocks: [
          { step: 'Venge', do: 'Off cooldown · rotate as needed' },
          { step: 'Heal Other', do: 'As needed' },
        ]},
        /* 3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers */
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'mage', spec: '[Ralos] → Surge → [ZCB Spec] to push the 50s or the 30s', more: { 'Defence over 60': 'send a backup [Ralos] → [Claw] Maiden on the 30s' } },
          { roles: 'rdps', spec: '[Elder Maul] on entry + Surge → [ZCB Spec] Maiden after the 70s crabs' },
          { roles: 'mdps', spec: "[Ralos] on entry + Surge → [Dinh's] the 70s S1 on the 50s → [Claw] or [ZCB Spec] on the 30s" },
        ]},
        { title: 'Entry', sizes: '3s', blocks: [
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'mage', step: 'Start', do: '[Tbow] on accurate → [Ralos] + Surge → [Tbow] on accurate → [Tbow] until 70s' },
          { roles: 'rdps', step: 'Start', do: '[Tbow] → [Elder Maul] + Surge · [Thrall] as soon as possible' },
          { roles: 'mdps', step: 'Start', do: '[Tbow] → [Ralos] + Surge · [Thrall] as soon as possible' },
          { roles: ['rdps', 'mdps'], step: 'Setup', do: '1st [Scythe] after Maiden attacks: Spellbook Swap → [Death Charge]' },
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
            'No S1: freeze S2 on its 1st tick. Ping your team if you are late.',
            'No S1 or S2: freeze N2 1 tick late, with an [Ayak] to fill.',
            'No 3s: you can stack S2, then [Ayak] to fill and clump it.' ] },
          { roles: 'mage', step: 'DPS', do: '[Tbow] Maiden until 50s', notes: ['If the 50s looks late: [ZCB Spec] early to push an 18s.'] },
          { roles: ['rdps', 'mdps'], step: 'Crabs', do: 'Crab procedure' },
          { roles: 'rdps', step: 'Push', do: 'Right after the crabs: [ZCB Spec] Maiden to push a 15s or faster' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 50s' },
        ]},
        { title: '50s Proc', sizes: '3s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Same order as the 70s · [Ayak] the clump to fill' },
          { roles: 'mage', step: 'Push', do: 'After the 4s: [Barrage] the clump once → [ZCB Spec] Maiden to push an 18s', notes: [
            "Then pre-click the clump, to barrage it again if the 30s crabs don't spawn.",
            'If you already used your ZCB on the 70s: [Tbow] Maiden instead.' ] },
          { roles: 'rdps', step: 'Crabs', do: '50s crabs about to leak → N2 from the 70s or 50s', notes: [
            'Leave the south crabs to {mdps}.',
            'No N1, but N2 and a 70s S1: [Scythe] N2 twice.' ] },
          { roles: 'rdps', step: 'Push', do: '[Scythe] Maiden to push an 18s' },
          { roles: 'mdps', step: 'Crabs', do: "Crab procedure → [Dinh's] the 70s S1 as it walks in", notes: ["Your [Dinh's] tile depends on which crabs spawned.", "On an 18s 50s: [Scythe] N1 → [Dinh's] S1 as it walks in."] },
          { roles: 'mdps', step: 'Then', do: 'Kill the remaining crabs for [Death Charge]' },
          { roles: 'mdps', step: 'DPS', do: '[Scythe] Maiden until 30s' },
        ]},
        { title: '30s Proc', sizes: '3s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Same order as the 70s' },
          { roles: 'mage', step: 'Backup sent', do: '[Claw] Maiden' },
          { roles: 'rdps', step: 'Claw', do: 'If {mdps} has a [Claw]: stay on Maiden and leave N1 to them', notes: ["Check {mdps}'s spec in the party hub."] },
          { roles: 'rdps', step: 'No Claw', do: 'Crab procedure with {mdps}' },
          { roles: 'rdps', step: 'Both 1s + 2s', do: '[Scythe] N2 once, even if {mdps} has a [Claw] → again if it is over 20 HP' },
          { roles: 'mdps', step: 'ZCB ready', do: 'After 2 [Death Charge] kills: crab procedure → [ZCB Spec] Maiden, instead of the [Claw]' },
          { roles: 'mdps', step: 'ZCB not back', do: '[Claw] N1', notes: ['No N1 and N2 is leaking: [Claw] N2 instead.'] },
          { roles: 'mdps', step: 'Both 1s + 2s', do: '[Claw] N1 → if N2 is over 50 HP, [Scythe] it with {rdps}' },
          { step: 'DPS', do: '[Scythe] Maiden until dead' },
          { roles: 'mage', step: 'Venge', do: 'When Venged, take the hit with prayer off' },
        ]},
        { title: 'Venge', sizes: '3s', roles: ['rdps', 'mdps'], blocks: [
          { step: 'Venge', do: 'Off cooldown · rotate as needed' },
          { step: 'Heal Other', do: '{mage} as needed' },
        ]},
        { sizes: "5s", roles: "mage", title: "SFrz (South Freeze)", blocks: [
          { highlight: "If NFrz is late: catch 3s on 70s/50s, 4s on 30s" },
          "Use predicted hit plugin — switch after bow when Maiden drops under 3.5% of proc HP",
        ]},
        { sizes: "5s", roles: "mage", title: "Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] + Surge → [Tbow] (accurate)" },
        ]},
        { sizes: "5s", roles: "mage", title: "70s Proc", blocks: [
          { step: "Freeze", do: "Delay 1t on N1 → S2" },
          { step: "Push", do: "1 [Tbow] → [ZCB Spec] for 12s push", notes: ["If damage is bad: 2 bows → ZCB for 15s push. If already nuclear and 12 is natural: save ZCB for 30s, use it after 3 chins instead."] },
        ]},
        { sizes: "5s", roles: "mage", title: "50s Proc", blocks: [
          { step: "Freeze", do: "Delay 1t on N1 → S2 → triple [Chin]", notes: ["Stand 4–6 tiles away for max accuracy. Click 50s 3s for 1st chin, click 50s 4s for last 2 chins."] },
        ]},
        { sizes: "5s", roles: "mage", title: "30s Proc", blocks: [
          { step: "Freeze", do: "N1 → S2 → 4s" },
          "Advanced: freeze N1 → S2 → chin clump → catch 4s on clump",
        ]},
        { sizes: "5s", roles: "mfrz", title: "NFrz (North Freeze)", blocks: [
          { highlight: "If late: SFrz catches 3s on 70s/50s, 4s on 30s" },
          "Use predicted hit plugin — switch after bow when Maiden drops under 3.5% of proc HP",
        ]},
        { sizes: "5s", roles: "mfrz", title: "Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] + Surge → [Tbow] (accurate)", notes: ["Ralos backup if 60 def or higher."] },
        ]},
        { sizes: "5s", roles: "mfrz", title: "70s Proc", blocks: [
          { step: "Freeze", do: "Cross-freeze 1 → 2 → 3 → 4" },
        ]},
        { sizes: "5s", roles: "mfrz", title: "50s Proc", blocks: [
          { step: "Freeze", do: "Cross-freeze 1 → 2 → 3 → 4" },
          { step: "Push", do: "[ZCB Spec] to push 30s" },
        ]},
        { sizes: "5s", roles: "mfrz", title: "30s Proc", blocks: [
          { step: "Freeze", do: "S1 → N2 → 3s → hit boss" },
        ]},
        { sizes: "5s", roles: "rdps", title: "Notes", blocks: [
          { highlight: "SBS to avoid thrall or veng proc on 70s · stay south before 50s proc — let meleers tank" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "Notes", blocks: [
          { highlight: "SBS to avoid thrall/veng proc on 70s · let MDPS 1 handle high HP crabs" },
        ]},
        { sizes: "5s", roles: ["rdps", "mdps2"], title: "Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate)" },
        ]},
        { sizes: "5s", roles: "rdps", title: "70s Proc", blocks: [
          { step: "DPS", do: "[Scythe] Maiden until 50s" },
        ]},
        { sizes: "5s", roles: "rdps", title: "50s Proc", blocks: [
          { step: "Crabs", do: "[Claw] 70s S1 → Surge → [ZCB Spec] 30s push", notes: ["If 70s S1 is low HP — scythe it instead and claw 50s S1 if it's high HP after 30s proc."] },
        ]},
        { sizes: "5s", roles: "rdps", title: "30s Proc", blocks: [
          { step: "DPS", do: "[Scythe] 50s S1 if 20+ HP post barrage → [Scythe] Maiden" },
        ]},
        { sizes: "5s", roles: "mdps", title: "Notes", blocks: [
          { highlight: "SBS to avoid thrall/veng proc on 70s · step in to tank right before 50s proc — only you can cast SBS" },
          { highlight: "Death Charge prior to 50s proc · hit high HP crabs that don't get cleaved enough (20+ HP post barrage)" },
        ]},
        { sizes: "5s", roles: "mdps", title: "Entry", blocks: [
          { step: "Entry", do: "Rapid [Tbow] → [Elder Maul Spec] + Surge pot" },
        ]},
        { sizes: "5s", roles: "mdps", title: "70s Proc", blocks: [
          { step: "DPS", do: "[Scythe] Maiden until 50s proc" },
        ]},
        { sizes: "5s", roles: "mdps", title: "50s Proc", blocks: [
          { step: "Crabs", do: "[Scythe] Maiden → [Dinhs] N2 + get Death Charge → [Dinhs]", notes: ["Rare: if Dinhs can't get DC, hit boss or a high HP 70s crab instead.", "If Dinhs nukes everything and you realize it early — keep claws for a skip."] },
        ]},
        { sizes: "5s", roles: "mdps", title: "30s Proc", blocks: [
          { step: "Crabs", do: "Swing healthy 50s N1/N2 — your job to hit those" },
          { step: "DPS", do: "[Scythe] Maiden" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "70s Proc", blocks: [
          { step: "70s", do: "[Scythe] Maiden until 50s proc" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "50s Proc", blocks: [
          { step: "50s", do: "Insta [Dinhs] N2 → Surge → [ZCB Spec]" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "30s Proc", blocks: [
          { step: "30s", do: "[Scythe] Maiden" },
        ]},
      ],
    },

    /* ── Bloat ─────────────────────────────────────────────────────── */
    {
      id: "bloat", art: 'images/tob/bloat.webp', focus: '50% 22%', thumb: 'images/tob/bloat-thumb.webp',
      title: ["Pestilent", "Bloat"], nav: "Bloat", icon: "🪲", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s below is still the old text.
           3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers; two downs in both modes */
        { title: 'How It Works', sizes: ['3s', '4s'], mode: 'casual', blocks: [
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
          { roles: ['rdps', 'mdps'], step: 'SBS', do: 'Red-X the door and Spellbook Swap' },
          { step: 'Walk', do: '[ZCB rag] him on the corners until he goes down' },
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
        { title: 'Spec', sizes: '4s', mode: 'casual', box: true, blocks: [
          { spec: '2× [Chally] on the 1st down → [Claw] on the 2nd down' },
        ]},
        { title: 'Entry', sizes: '4s', mode: 'casual', blocks: [
          { step: 'Pre', do: 'Eat your anglers on the way', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: ['rdps', 'mdps'], step: 'SBS', do: 'Red-X the door and Spellbook Swap' },
          { step: 'Start', do: '[ZCB rag] or [Tbow] him from behind → step back to the tile you shot from' },
          { step: 'Follow', do: 'Keep the pillar between you until he goes down' },
        ]},
        { title: '1st Down', sizes: '4s', mode: 'casual', blocks: [
          { step: 'DPS', do: '[Chally] → 4× [Scythe] → [Chally]', notes: ['Late to him: 3× [Scythe] instead of 4.'] },
          { step: 'Out', do: 'Run before he stomps → back behind the pillar' },
        ]},
        { title: '2nd Down', sizes: '4s', mode: 'casual', blocks: [
          { step: 'DPS', do: '[Claw] → [Scythe] until dead' },
        ]},
        { title: 'Spec', sizes: '4s', mode: 'efficient', box: true, blocks: [
          { roles: 'mage', spec: '[ZCB Spec] on the down, as you run in' },
          { roles: 'mfrz', spec: '2× [BGS] on entry, with 1× [Scythe] in between' },
          { roles: ['rdps', 'mdps'], spec: '[Claw] on the down' },
        ]},
        { title: 'Entry', sizes: '4s', mode: 'efficient', blocks: [
          { roles: ['mage', 'mfrz'], step: 'Pre', do: 'Eat your anglers on the way', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Eat your anglers on the way · red-X the door and Spellbook Swap', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: 'rdps', step: 'Start', do: 'Go in 1st → 1× [Tbow] → wait until Bloat is halfway along the north or south wall → [Scythe] from behind him until he goes down' },
          { roles: 'mdps', step: 'Start', do: 'Go in 2nd → 4× [ZCB rag] → [Scythe] from in front of him until he goes down' },
          { roles: 'rdps', tip: 'Backneck · watch the corners for double flies.' },
          { roles: 'mdps', tip: 'Frontneck · watch the corners for double flies.' },
          { roles: 'mfrz', step: 'Timing', do: 'Clockwise: go in right away · counterclockwise: wait 1 tick' },
          { roles: 'mfrz', step: 'Start', do: 'Run in → [BGS] → 1× [Scythe] → [BGS] → behind the pillar → [ZCB rag] until he goes down' },
          { roles: 'mage', step: 'Start', do: '[ZCB rag] every 5 ticks until he goes down, using your phoenix necklaces', notes: ["Keep an eye on {mfrz}'s HP, and on whether their necklace has already procced."] },
        ]},
        { title: 'Down', sizes: '4s', mode: 'efficient', blocks: [
          { roles: 'mage', step: 'Down', do: '[ZCB Spec] as you run in → [Scythe] until dead' },
          { roles: 'mfrz', step: 'Down', do: '[Scythe] until dead' },
          { roles: ['rdps', 'mdps'], step: 'Down', do: '[Claw] → [Scythe] until dead' },
          { step: '<10%', do: 'His head starts moving: stay and finish him' },
          { step: '10%+', do: 'His head starts moving: run' },
        ]},
        { sizes: "5s", title: "General Notes — All Roles", box: true, blocks: [
          "**Travel** Eat anglers on the way to free inventory space",
          "**Boost** Make sure you are 118 if drained at Maiden",
          "**SBS** Red-X the door on the way in and cast SBS",
          "**1D threshold** Stay if Bloat is below 10% when head starts moving — tickeat allows an extra swing",
          "**Plugin** Phoenix Necklace Jingle (RuneLite) — plays sound on neck proc",
        ]},
        { sizes: "5s", roles: "mage", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · Mage write-up" },
        ]},
        { sizes: "5s", roles: "mfrz", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · NFrz write-up" },
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · RDPS write-up" },
        ]},
        { sizes: "5s", roles: "mdps", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · MDPS write-up" },
        ]},
      ],
    },

    /* ── Nylocas ───────────────────────────────────────────────────── */
    {
      id: "nylocas", art: 'images/tob/nylocas.webp', focus: '50% 40%', thumb: 'images/tob/nylocas-thumb.webp',
      title: ["Nylocas", "Vasilias"], nav: "Nylocas", icon: "🕷", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. The sections at the end are still the old text, for 5s */
        { title: 'How It Works', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'Colours', do: 'Grey: [Melee] · green: [r:Range] · blue: [Mage]', notes: ['Attack one with the wrong style and it becomes immune to you.'] },
          { step: 'Bigs', do: 'Each one splits into 2 smalls when it dies' },
          { step: 'Flashers', do: 'Some change colour halfway through their life → check the colour before you hit' },
          { step: 'Timer', do: 'Each one pops by itself after 52 ticks → hit the newest ones first', notes: ['Up to 17 damage from a small and 24 from a big if you are next to it.'] },
          { step: 'Targets', do: 'Most attack the pillars · aggros attack you' },
          { step: 'Cap', do: '12 alive until W19, 24 from W20 → at the cap, the next wave waits 4 ticks', notes: ['Kill splits and smalls to stay under it.'] },
        ]},
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'mage', spec: '[ZCB Spec] the boss', more: { 'No spec used in the waves': '[Claw] → Surge → [ZCB Spec]' } },
          { roles: 'rdps', spec: '[BGS] the boss → Surge → [ZCB Spec]', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
          { roles: 'mdps', spec: '[Scythe] the boss → [Claw] → Surge → [ZCB Spec]' },
        ]},
        { title: 'Spec', sizes: '4s', mode: 'casual', box: true, blocks: [
          { spec: 'One player with a [BGS]: [BGS] the boss', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
          { spec: 'Everyone else: [Claw] or [ZCB Spec] the boss' },
        ]},
        { title: 'Spec', sizes: '4s', mode: 'efficient', box: true, blocks: [
          { roles: ['mage', 'mfrz', 'mdps'], spec: '[ZCB Spec] the boss' },
          { roles: 'rdps', spec: '[BGS] the boss', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
        ]},
        { title: 'Notes', sizes: '4s', blocks: [
          { roles: 'mage', highlight: 'Splits: [Mage] › [r:Range] › [Melee]' },
          { roles: 'mfrz', highlight: 'Splits: [Melee] › [Mage] › [r:Range]' },
          { roles: 'rdps', highlight: 'Splits: [r:Range] › [Mage] › [Melee]' },
          { roles: 'mdps', highlight: 'Splits: [Melee] › [r:Range] › [Mage]' },
          { mode: 'efficient', tip: '**Pace:** aim for 2:50, or 2:52 with a less experienced team.' },
        ]},

        /* 3s: written 2026-12-26 from sources/tob-3s.txt, the guide it links to (blert.io/guides/tob/nylocas/trio, to be
           credited with the other sources) and the user's answers. "Ahead" notes are its options for teams that are ahead */
        { title: 'Notes', sizes: '3s', blocks: [
          { roles: 'mage', highlight: 'Splits: [Mage] › [r:Range] › [Melee]' },
          { roles: 'rdps', highlight: 'Splits: [r:Range] › [Mage] › [Melee]' },
          { roles: 'mdps', highlight: 'Splits: [Melee] › [r:Range] › [Mage]' },
          { mode: 'casual', tip: 'Follow the waves as closely as you can. They do not have to be perfect.' },
          { mode: 'efficient', tip: '**Pace:** aim for the boss to spawn at 2:55.2 or 2:57.6, with no stall before W28.' },
        ]},

        /* 3s Mage */
        { title: 'Early Waves', sizes: '3s', roles: 'mage', blocks: [
          { step: '1–3', do: '[Ayak] W1 south small → W3 east small', notes: ['Leave the W2 west small.'] },
          { step: '4', do: 'Hug the south barrier · [Ayak] south big on its 1st tick → stay until dead' },
          { step: '5', do: '[Ayak] east small until dead → mages in the room', notes: ['If the W5 west big splits into 2 mages, hit the north one first.'] },
          { step: '6–7', do: '[Ayak] W6 west small → W7 south small → [BP] south rangers still alive, big first' },
          { step: '8', do: '[Ayak] west big until dead' },
          { step: '9', do: '1× [Tbow] west big → [Ayak] east small', notes: [
            'W8 big took 3 hits or more: 1× [BP] the W9 big instead of the [Tbow].',
            'W8 big died in one hit: [Ayak] another small after the east one.' ] },
          { step: '10', do: '1× [Tbow] east big → 1× [BP] east small' },
        ]},
        { title: 'Mid Waves', sizes: '3s', roles: 'mage', blocks: [
          { step: '11', do: '[Barrage] east doubles → [Barrage] south doubles', notes: ['Both die in one hit: [Ayak] a small mage from the W10 east big or W11 west big.'] },
          { step: '12', do: 'Smalls', notes: ['Only 2 smalls in the room: [Scythe] the south melee big first.'] },
          { step: '13–14', do: '[Ayak] W13 west small → W14 west small → W14 south small' },
          { step: '15', do: '[Ayak] east mage small', notes: ['If {rdps} leaves the east range small alive, [BP] it.'] },
          { step: '16–18', do: '[Ayak] W16 east small → W17 east big → splits', notes: ['Ahead, with the W12 big dead and a clean room: [Ayak] the W17 south big before the splits.'] },
          { step: '19', do: 'Stand 1 tile back from the east barrier · [Ayak] east mage big on its 2nd tick', notes: [
            'If it lives: [BP] the north W18 until it is back to mage → [Ayak] it again.',
            'Once it is dead: 1× [Ayak] south big → W20.' ] },
        ]},
        { title: 'Post-Cap', sizes: '3s', roles: 'mage', blocks: [
          { step: '20', do: '[Ayak] south big on its 1st tick → again if it lives', notes: [
            'Late to it: [Tbow] it as it flashes range → [Claw] scratch if it lives.',
            'Dies in one hit: fill 12 ticks with 4× [Ayak], or 1× [Barrage] → 2× [Ayak]. W19 bigs first.' ] },
          { step: '21', do: '[Barrage] west doubles → [Ayak] a small, or [Barrage] a big clump' },
          { step: '22', do: '[Ayak] east big → [Ayak] 2 smalls in the room', notes: [
            'If it lives: [Scythe] it on its 1st tick in the room, or [Claw] scratch if it is low.',
            'If the room is full, [Barrage] a big clump instead of the smalls.' ] },
          { highlight: 'From here, only hit nylos that spawned after W22.' },
          { step: '23', do: '[Ayak] east big → a small', notes: ['If {rdps} leaves the south big alive, [Ayak] it as it flashes mage instead of the small.'] },
          { step: '24', do: '[Ayak] south big until dead' },
          { step: '25', do: '[Ayak] east big on its 1st tick → again if it lives', notes: ['Dies in one hit: [Ayak] a small as you move west.'] },
          { step: '26–27', do: '1× [Ayak] W26 west big → W27 west big until dead → W27 east big until dead → W26 east big at the NE pillar', notes: [
            'W26 west dies in one hit: hit a small before W27.',
            'W26 west lives: go back to it after the W27 west big.',
            'Mage splits around the W26 east big: [Barrage] them together.' ] },
          { step: '28–29', do: 'Mage bigs still alive → [Barrage] big clumps → newest smalls' },
          { step: '30–31', do: '[Ayak] W30 east big until dead → W31 east small', notes: ['Big dies in one hit: [BP] both W31 east smalls, the mage one as it flashes range.'] },
        ]},
        { title: 'Cleanup', sizes: '3s', roles: 'mage', blocks: [
          { step: 'Prio', do: 'W31s › north side', notes: ['[Barrage] big clumps, as long as they have no nylos from W28 or earlier.'] },
          { step: 'Stacked', do: 'Old and new on one tile: right-click → attack the lowest option' },
          'Get close to your target before you [Ayak] or [Barrage].',
        ]},

        /* 3s RDPS */
        { title: 'Early Waves', sizes: '3s', roles: 'rdps', blocks: [
          { step: '1–3', do: '[Tbow] W1 west small → W2 east small → W3 south small' },
          { step: '4–5', do: '[Asc. crossbows] W4 west small → [Tbow] W5 west big with {mdps} → splits', notes: [
            'Splits from the W4 mage big and W5 range big, range and mage first.',
            'You can hit 2 of them with [Asc. crossbows] before W6.' ] },
          { step: '6–7', do: '[Chin] W6 range small → [Tbow] W7 range big' },
          { step: '8–9', do: 'Stand 1 tile back from the west barrier · [Ayak] W8 mage big → [Chin] W9 range big → [Asc. crossbows] W8 range small in the east → back west, hitting splits', notes: ['If the W8 big lives, leave it to {mage} and [Tbow] the W9 big instead.'] },
          { step: '10', do: '[Chin] west doubles → [Chin] south doubles → rangers still alive', notes: ['You can fit 1× [Asc. crossbows] before W11.'] },
        ]},
        { title: 'Mid Waves', sizes: '3s', roles: 'rdps', blocks: [
          { step: '11', do: '[Ayak] west mage big on its 1st tick → splits', notes: ['If a lot survived your chins, clear the room first.'] },
          { step: '12', do: '[Scythe] west melee doubles → 1 tile back from the barrier', notes: [
            'W11 big died in one hit: [Asc. crossbows] 1 or 2 of its splits before the scythe.',
            'Switching to range gear a little later moves you back on its own.' ] },
          { step: '13', do: '[Asc. crossbows] west range small → path diagonally south → south range small → range splits' },
          { step: '14–15', do: '[Ayak] W15 east mage small → [Asc. crossbows] W15 east range small → W14 east range big', notes: [
            'If {mage} is behind: first [Ayak] W14 south small → [Asc. crossbows] the range small next to it.',
            'Ahead: go straight to the W14 big.' ] },
          { step: '16–17', do: '[Asc. crossbows] W15 west range small, or [Chin] W16 range small before it flashes → [Ayak] W17 west mage big before it flashes', notes: ['Only if your earlier waves went well.'] },
          { step: '18–19', do: 'W17 big splits → [Asc. crossbows] W18 west range big when the W19 mage bigs flash melee → the other 2 W18 bigs → splits', notes: [
            'Ahead, with the W12 big dead: stay on the W17 west big until dead.',
            'Ahead, with the W17 east and west bigs dead: splits → [Tbow] W18 west big as it spawns → splits → the other W18 bigs just before the W19 bigs flash melee.',
            'Ahead, but the room is too full for that bow: splits until W19 → wait 2 ticks → [Ayak] W19 south mage big → a W18 big that is on nobody → the west one → the last one.' ] },
        ]},
        { title: 'Post-Cap', sizes: '3s', roles: 'rdps', blocks: [
          { step: '20', do: '[Tbow] west big as it flashes range → fill 6–8 ticks', notes: ['Ahead: [Claw Spec] it instead → fill 5 ticks → [Chin] W21 on its 1st tick. Cast [Death Charge] any time after the [Claw Spec].'] },
          { step: '21', do: '[Chin] east range doubles → splits' },
          { step: '22', do: '[Tbow] west big as it flashes range → move south', notes: ['You can fit 1× [Asc. crossbows] before W23.'] },
          { highlight: 'From here, only hit nylos that spawned after W22.' },
          { step: '23', do: '[Tbow] south range big on its 1st tick → run west' },
          { step: '24', do: '[Asc. crossbows] west smalls as they flash range, north then south → [Tbow] west big → head south' },
          { step: '25', do: '[Tbow] south range big', notes: [
            'Clean room: 1× [Asc. crossbows] first, on a range split from the W23 big if there is one.',
            'Full room: clear some smalls first, then [Asc. crossbows] the big.' ] },
          { step: '26–27', do: 'Range splits → [Asc. crossbows] W27 south big as it flashes range', notes: [
            'After a [Chin] or [Ayak], do a 2nd one to get back on tick with the room.',
            'Ahead, with a clean room after the W25 big: help [Ayak] a W26 or W27 east mage big first.' ] },
          { step: '28–29', do: 'Range and mage splits that spawned after W28, east side first, as you move west → [Asc. crossbows] W29 west flashers → new splits on the west side', notes: ['Leave the W28 south flashers.'] },
          { step: '30', do: '[Asc. crossbows] west range big from 2 tiles off the lane → 2 tiles back → [Chin] south doubles as they flash range', notes: [
            'Be on tick with the room, and target the east one of the doubles.',
            'W29 stalled and no new splits are left: [Asc. crossbows] the big from the barrier on its 1st tick → 4 tiles back → [Chin].' ] },
          { step: '31', do: '[Asc. crossbows] west flashers → [Chin] south doubles' },
        ]},
        { title: 'Cleanup', sizes: '3s', roles: 'rdps', blocks: [
          { step: '1st', do: 'W29 and W31 smalls before they change colour' },
          { step: 'Then', do: 'Rangers from W29 or later › [Mage] › [Melee], south to north' },
          'Only [Chin] clumps that have no W28s in them.',
        ]},

        /* 3s MDPS */
        { title: 'Early Waves', sizes: '3s', roles: 'mdps', blocks: [
          { step: '1–4', do: '[Ayak] W1 south mage → Sulphur W1 east small → [Ayak] W4 south big' },
          { step: '5', do: '[Tbow] west range big with {rdps} → W2 melee aggro → W4 big splits → W5 big splits until W6 is in the lane' },
          { step: '6', do: '[Scythe] east big as it enters → Spellbook Swap → Sulphur the small behind it → W6 big splits' },
          { step: '7', do: 'Path south → W7 range big splits' },
          { step: '8–9', do: 'Sulphur W8 small as it enters → path past it → Sulphur W9 melee' },
          { step: '10', do: 'W8 and W9 big splits' },
        ]},
        { title: 'Mid Waves', sizes: '3s', roles: 'mdps', blocks: [
          { step: '11', do: '[Ayak] west mage big on its 1st tick → stay until dead', notes: ['If it lives and there are 3–4 splits in the room, kill 1 or 2 of them first.'] },
          { step: '12', do: 'W10 range big splits on the way → [Scythe] east melee doubles', notes: [
            'If one lives, Sulphur it.',
            'If {mage} leaves the south melee big alive and there are 3 smalls or fewer, [Scythe] or Sulphur it.' ] },
          { step: '13', do: 'Sulphur south melee → W12 big splits → path west' },
          { step: '14–15', do: 'W14 west small → [Scythe] W13 big', notes: ['You can [BP] the W15 west small in the lane before the big.', 'Best moment for the W13 big: 22 ticks after it spawned, as the W15 smalls come through the gate.'] },
          { step: '16–17', do: 'Splits, except those from W12 and W13', notes: ['Clean room, best with the W12 big dead: first [Ayak] W17 west mage big in the lane.'] },
          { step: '18', do: 'W17 big splits → any other splits' },
          { step: '19', do: 'Smalls until you are under the limit → [Ayak] west big in the lane on its 3rd tick or later → other W19 bigs → W18 bigs → splits', notes: ['Limit: 4 smalls if all 3 W17 bigs died, 3 if 2 died, 2 if 1 died.'] },
        ]},
        { title: 'Post-Cap', sizes: '3s', roles: 'mdps', blocks: [
          { step: '20', do: '[Scythe] east big, or [BP] → Sulphur → south and west bigs still alive → fill until W21', notes: ['All of these bigs have to split by 1:45.6.'] },
          { step: '21–22', do: '[Scythe] W21 south doubles on their 1st tick → fill 4 ticks → [Scythe] W22 south doubles', notes: [
            "Room is very bad, with 7 melee smalls or more in the south: [Dinh's] the W22 doubles 1 tick after they enter → [Death Charge].",
            'Clean room: [Scythe] W21 → [BP] the right W22 flasher → Sulphur the W22 flasher → [Ayak] W23 east big on its 1st tick with {mage}.' ] },
          { highlight: 'From here, only hit nylos that spawned after W22.' },
          { step: '23', do: 'Splits from the new bigs', notes: ['If {mage} leaves the east big alive, finish it.'] },
          { step: '24', do: '[Scythe] east big as it enters → fill once' },
          { step: '25–26', do: '[Scythe] W25 west big → hold W26 for 6 ticks and fill → [Scythe] W26 south big', notes: [
            'The fill can be 2 Sulphur hits.',
            "4–5 melees in the south, all splits from W23–27: [Dinh's] the W26 big → [Death Charge]." ] },
          { step: '27–28', do: 'Splits that spawned after W28' },
          { step: '29', do: '[Melee] south big on its 1st tick → east lane melee small → splits until W30', notes: ['Skip the small if {mage} already killed it.'] },
          { step: '30', do: 'South doubles before they change colour, if {rdps} leaves any alive' },
        ]},
        { title: 'Cleanup', sizes: '3s', roles: 'mdps', blocks: [
          { step: 'Prio', do: '[Melee] from W29 or later and new splits, south to north', notes: ['Fill ticks on rangers and mages if you need to, and help with them once the melees are dead.'] },
        ]},

        /* 4s SFrz */
        { title: 'Early Waves', sizes: '4s', roles: 'mage', blocks: [
          { step: '1–4', do: '[Ayak] W1 south → W2 west → W3 east → W4 south big until dead' },
          { step: '5', do: '[Ayak] east → splits' },
          { step: '6', do: '[Ayak] west' },
          { step: '7', do: '[Ayak] south', notes: ['If your small dies in one hit, help with the south range big.'] },
          { step: '8', do: '[Ayak] west mage big on its 1st tick → stay until dead' },
          { step: '9', do: '[Tbow] west range big → [BP] until dead → smalls', notes: ['If the W8 big is still alive, stay on it and only [BP] the W9 big.'] },
          { step: '10', do: 'Splits', notes: ["If the west rangers survive {rdps}'s chins, [BP] them twice before your next prefire."] },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'mage', blocks: [
          { step: '11', do: '[Ayak] west mage big on its 1st tick → stay until dead' },
          { step: '12', do: 'Clear the room until W13' },
          { step: '13', do: '[Ayak] west → splits', notes: ['If {mdps} leaves the west ranger alive and you have no mages to hit, [BP] it before your next prefire.'] },
          { step: '14', do: '[Ayak] west → [Ayak] south small' },
          { step: '15', do: '[Ayak] south', notes: ['If the big dies in one hit you can [Ayak] W16 east, but other smalls come first.'] },
          { step: '17', do: '[Ayak] south big on its 1st tick → stay until dead' },
          { step: '18', do: 'Smalls and leftover W17s, south before west' },
          { step: '19', do: '[Ayak] south mage big on its 3rd tick or later' },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'mage', blocks: [
          { step: '20', do: '2× [Ayak] south big → [Scythe] if it lives' },
          { step: '21', do: '[Barrage] west' },
          { step: '22', do: '[Ayak] east big on its 1st tick → [Tbow] west big as it flashes range', notes: ['If the east big lives, stay on it.'] },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { step: '23', do: '[Ayak] east big → path south, filling 5 ticks on the way', notes: ['Mage splits in the west first.', '[Ayak] W23 south if {rdps} leaves it alive.'] },
          { step: '24', do: '[Ayak] south big until dead', notes: ['If it takes more than one hit, path through the middle between hits.'] },
          { step: '25', do: '[Ayak] east big on its 1st tick → again if it lives → fill up to 6 ticks on the west side' },
          { step: '26–27', do: '[Ayak] both west bigs until dead', notes: [
            'W26 dies in one hit: [Ayak] once in the room, then W27 until dead.',
            'W26 lives: hit it once more, then W27 until dead.' ] },
          { step: '28–30', do: 'Splits → [Ayak] W30 east mage big on its 1st tick → stay until dead', notes: ['Hit the W28 east mage if it walks into the room.', 'Queue your attack while you wait for the W30 big.'] },
          { step: '31', do: '[Ayak] east small in the lane', notes: ['If it will form a barrage clump, leave it.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mage', blocks: [
          { step: 'Prio', do: '[Barrage] clumps, formed or forming › mages south › mages north' },
        ]},

        /* 4s NFrz */
        { title: 'Early Waves', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '1–4', do: '[Ayak] W1 south → W3 east → W4 south big until dead' },
          { step: '5', do: '[Ayak] east → [Melee] W4 east → smalls and splits' },
          { step: '6', do: '[Melee] east big until dead' },
          { step: '7', do: '[Melee] east' },
          { step: '8', do: 'East side and the splits from your W6 big' },
          { step: '9', do: '[Ayak] east' },
          { step: '10', do: '[Tbow] east range big on its 1st tick → [BP] range small', notes: ['If the big lives, [BP] that instead.'] },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '11', do: '[Barrage] east mages → range big splits → any mages left' },
          { step: '12', do: '[Scythe] east melee doubles', notes: ['Click the south one. Sulphur if any live.'] },
          { step: '13–14', do: '[Scythe] east melee big until dead → smalls and splits' },
          { step: '15', do: '[Ayak] east', notes: ['Melee splits first if some are near you.'] },
          { step: '16', do: '[Ayak] east', notes: ['Skip it if it makes you late for W17.'] },
          { step: '17', do: '[Ayak] east mage big on its 1st tick → stay until dead' },
          { step: '18', do: 'Splits' },
          { step: '19', do: '[Ayak] west mage big on its 3rd tick or later → [BP] W18 → [Ayak] W19s' },
          { highlight: 'If 2 or more W17s got into the room, hit smalls instead of prefiring W19.' },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '20', do: '[Scythe] east melee big as it enters', notes: ['You can [BP] it once first.'] },
          { step: '21', do: 'Splits → be ready for W22 east' },
          { step: '22', do: '[Ayak] east big on its 1st tick', notes: ['If it lives, stay on it.', 'If it dies, [Tbow] west big as it flashes range.'] },
          { step: '23', do: '[Ayak] east big on its 1st tick', notes: ['If it lives, stay on it.', 'If it dies, go straight to the W22 east big splits.'] },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { step: '24', do: '[Scythe] east melee big on its 1st tick', notes: ['Hit splits from W23 or later while you wait.', 'You can fit 1× [BP] before the scythe, as splits come out.'] },
          { step: '25', do: 'W24 big until dead → fill 6 ticks on splits', notes: ['If {mage} leaves the W25 east big alive, [Ayak] it in the room, then prefire W26.'] },
          { step: '26–27', do: '[Ayak] both east mage bigs in the lane until dead', notes: [
            'W26 dies in one hit: fill in the room, then hit W27.',
            'W26 lives: hit W27 twice, then back to W26.' ] },
          { step: '28–29', do: '[Ayak] north W28 and W29 in the east lane → [Melee] south W28 as it enters, and north W29 if it lived', notes: ['You can skip the melee part and start cleanup. Kill north W29 before it flashes mage.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mfrz', blocks: [
          { step: 'Splits', do: 'Go where nylos are still alive', notes: ['W31 east is for {mage}, W31 west is for {rdps}.'] },
          { step: 'Few mages', do: '{mage} takes them. Clear the rest, and range if you need to' },
          'Leave barrage clumps to {mage}.',
        ]},

        /* 4s RDPS */
        { title: 'Early Waves', sizes: '4s', roles: 'rdps', blocks: [
          { step: '1–3', do: 'W1 west → W2 east → W3 south' },
          { step: '4–5', do: '[Tbow] W5 west big → [Asc. crossbows] W4 west small', notes: ['If the big lives, finish it with [Asc. crossbows].', 'You have 10 ticks after the W5 bow to clear splits from W4 south mage and W5 west range.'] },
          { step: '6–7', do: '[Chin] W6 south small → [Tbow] W7 south big → [Asc. crossbows] what is left, big first', notes: ['If everything is dead, back up the W6 east big with [Scythe].'] },
          { step: '8', do: '1× [Ayak] west mage big' },
          { step: '9', do: '[Tbow] west range big → [Asc. crossbows] until dead', notes: ['If the W8 and W9 bigs died on their 1st tick, fill on splits before you chin.'] },
          { step: '10', do: '[Chin] west range doubles → [Chin] south range doubles → 1× [Asc. crossbows]', notes: [
            'Check the east lane while you chin. If {mfrz} did not kill the range big, [Chin] the east doubles after south.',
            'Then finish that big or its range splits instead of going to W11.' ] },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'rdps', blocks: [
          { step: '11', do: '[Ayak] west mage big → fill until W12 comes down', notes: ['If it died on its 1st tick, you can [Ayak] or [Asc. crossbows] its split once.'] },
          { step: '12', do: '[Scythe] south melee big with Piety', notes: [
            'Earliest hit is 1 tick after it enters the room.',
            'If it lives, carry on with your rotation.' ] },
          { step: '13', do: '[Asc. crossbows] range smalls south and west → W12 big splits' },
          { step: '14', do: '[Ayak] south, or [Chin] on the 1st tick → [Asc. crossbows] splits until the east range big walks in → big until dead', notes: [
            'If {mfrz} killed the W13 big on its 1st tick, hit its split once before the W14 big.',
            'You can also [Chin] W15, then [Asc. crossbows] the W14 big.' ] },
          { step: '15–16', do: 'W15 range smalls in the east and west lanes → W16 west range small', notes: [
            'W15 west already dead: [Chin] W16 west on its 1st tick.',
            'Late for W16 west: leave it, hit the W17 big first, then finish it.' ] },
          { step: '17', do: '[Ayak] west mage big on its 1st tick → fill 8 ticks' },
          { step: '18', do: '[Tbow] west range big on its 1st tick → splits', notes: [
            'If it lives, leave it until it is in the room and on someone.',
            'Hit the W18 bigs in the room 1 tick before the W19 mage bigs in the lanes flash melee.',
            'If the room is full, focus on smalls.' ] },
          { step: '19', do: 'W18 range bigs until dead', notes: ['All dead: help with any W19 mage bigs before your next prefire.'] },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'rdps', blocks: [
          { step: '20', do: '[Tbow] west big in the lane as it flashes range → fill 6–8 ticks', notes: ['Good time to Spellbook Swap for a [Thrall].'] },
          { step: '21', do: '[Chin] east range doubles → fill', notes: ['10 ticks to fill if you chinned on their 1st tick.'] },
          { step: '22', do: 'Hug the gate · [Tbow] west big in the lane as it flashes range → move south', notes: ['You can fit 1× [Asc. crossbows] before W23.'] },
          { step: '23', do: '[Tbow] south' },
          { step: '24', do: '[Asc. crossbows] both west flashers → [Tbow] west range big → 1× [Asc. crossbows]' },
          { step: '25–26', do: '[Tbow] W25 south range big → [Asc. crossbows] until dead → smalls', notes: ['Newest splits first: W24 west range and W24 east melee.'] },
          { step: '27', do: '[Asc. crossbows] south range big until dead', notes: ['From the 1st tick you have 6 ticks before the W28 flashers, counting your first hit.'] },
          { step: '28', do: '[Asc. crossbows] south smalls as they flash range, east then west', notes: [
            'No stall on W29: path west for the next flashers, without losing ticks.',
            'Stall on W29: clear splits until it spawns.',
            'If the W27 big took long, hit the flasher you are on tick for, or go straight to W29.' ] },
          { step: '29', do: '[Asc. crossbows] west small flashers, north then south', notes: ['No stall: only the north one, then the W30 big.', 'Leave a range split alive on the west side to fill on during W30.'] },
          { step: '30', do: '[Asc. crossbows] west range big as soon as it is in range → a range split while it is melee → finish the big', notes: ['The big comes before every flasher and split.'] },
          { step: '31', do: '[Asc. crossbows] west small flashers, north then south → [Chin] south doubles' },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'rdps', blocks: [
          { step: '1st', do: 'W31 flashers that reach the south: south doubles, west range small, east range small' },
          { step: 'Then', do: 'Rangers south › rangers north › [Mage] › [Melee]' },
          'After the south doubles, you can [Chin] the W31 range small coming from the east if range smalls are hugging the north side of the SE pillar.',
        ]},

        /* 4s MDPS */
        { title: 'Early Waves', sizes: '4s', roles: 'mdps', blocks: [
          { step: '1', do: 'W1 west with {rdps}' },
          { step: '2', do: 'East → [Melee] south' },
          { step: '3', do: '[Melee] west' },
          { step: '4–5', do: '[BP] west range small and big with {rdps} → [Melee] W5 south' },
          { step: '6–7', do: 'West big splits → [Tbow] W7 south big', notes: ['Then clear what is left in the south lane.', 'If everything is dead, back up the W6 east big with [Scythe].'] },
          { step: '8', do: '[Ayak] west mage big on its 1st tick' },
          { step: '9', do: '[Tbow] west range big' },
          { step: '10', do: 'Splits' },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'mdps', blocks: [
          { step: '11', do: '[Ayak] west mage big on its 1st tick → stay until dead', notes: ['Skip it if the room is full.'] },
          { step: '12', do: '[Scythe] west melee doubles', notes: ['Be ready to back up the W12 big if {rdps} leaves it alive.'] },
          { step: '13', do: '[Melee] south', notes: ['If there are no melees in the room yet, [BP] the west ranger first.'] },
          { step: '14', do: '[Melee] west' },
          { step: '15–16', do: '[BP] west range small in the lane → [Melee]' },
          { step: '17', do: '[Ayak] west mage big on its 1st tick → again if it lives' },
          { step: '18', do: 'Splits' },
          { step: '19', do: '[Ayak] west mage big on its 3rd tick or later' },
          { highlight: 'If 2 or more W17s got into the room, hit smalls instead of prefiring W19.' },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'mdps', blocks: [
          { step: '20', do: 'Splits', notes: ['If {rdps} leaves the west big alive: [BP] as it flashes range, then [Melee] it.'] },
          { step: '21', do: '[Scythe] south melee doubles → straight to the west gate' },
          { step: '22', do: 'Hug the gate · [Tbow] west big as it flashes range', notes: ['You can fit 1× [BP] before W23.'] },
          { step: '23', do: '[Tbow] south → go to the W22 west big, about to split' },
          { highlight: 'From here, only hit smalls from W23 or later, plus the W22 west big splits.' },
          { step: '24', do: 'W22 west big splits → smalls until W25', notes: ['If {rdps} leaves the range big alive: [BP] → [Ayak] → Sulphur.'] },
          { step: '25–26', do: '[Scythe] W25 west big on its 1st tick in the room → fill → [Scythe] W26 south big', notes: [
            'You can fit 1× [BP] before W25, as the W24 splits come out.',
            'Wait at least 7 ticks between the two scythes.',
            'With your metronome synced to the room, click the W26 big on tick 3.' ] },
          { highlight: 'Stay south from here on.' },
          { step: '27–28', do: 'Clear the room', notes: ['Watch the W28 south flashers. If {rdps} leaves the east one alive, it enters as melee: kill it fast.'] },
          { step: '29', do: '[Scythe] south big on its 1st tick in the room', notes: ['If that W28 flasher is still alive, kill it after the big.'] },
          { step: '30', do: '[Scythe] south melee doubles until both are dead' },
          { step: '31', do: 'Splits from W30 west range and W30 east mage', notes: ['If they head south, they come before everything else.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mdps', blocks: [
          { step: 'Prio', do: '[Melee] › [r:Range] › [Mage]' },
          'Leave big chin clumps to {rdps}, and the W31s to {rdps} and {mage}.',
        ]},
        { title: 'Boss', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'Pre', do: 'Finish the cleanup → eat before he spawns' },
          { step: 'Style', do: 'He changes colour every 10 ticks → switch gear with him' },
          { step: 'Grey', do: '2× [Scythe]' },
          { step: 'Green', do: '2× [Tbow]' },
          { step: 'Blue', do: '3× [Ayak]' },
        ]},
        { sizes: "5s", roles: "mage", title: "Boss Specs", box: true, blocks: [
          "**Boss** BGS · re-BGS if hit <15",
          "**Boss** If only 1 BGS: sip surge → ZCB",
        ]},
        { sizes: "5s", roles: "mage", title: "Early Waves", blocks: [
          { step: "1–4", do: "[Ayak] south W1 · west W2 · east W3 · south big W4", notes: ["Commit to W4 south big until dead."] },
          { step: "5", do: "[Ayak] east · hit splits" },
          { step: "6", do: "[Ayak] west" },
          { step: "7", do: "[Ayak] south", notes: ["If instakilled small — help with south range big."] },
          { step: "8", do: "[Ayak] west mage big (1st tick) · commit until dead" },
          { step: "9", do: "[Tbow] west range big · [BP] commit", notes: ["If W8 didn't die — stay on it and BP W9 instead. Clean smalls when big is dead."] },
          { step: "10", do: "Clear splits", notes: ["If west rangers still alive after ranger chins — BP them twice before next prefire."] },
        ]},
        { sizes: "5s", roles: "mage", title: "Mid Waves", blocks: [
          { step: "11", do: "[Ayak] west mage big (1st tick) · commit until dead" },
          { step: "13", do: "[Ayak] west · hit splits", notes: ["If melee doesn't kill west ranger and no mages to hit — BP it before next prefire."] },
          { step: "14", do: "[Ayak] west · [Ayak] south small" },
          { step: "15", do: "[Ayak] south", notes: ["If instakilled — can ayak W16 east, but don't prio over smalls."] },
          { step: "17", do: "[Ayak] south big (1st tick) · commit until dead" },
          { step: "18", do: "Clean smalls + leftover W17s · prio south then west" },
          { step: "19", do: "[Prefire] W19 big", notes: ["Do **not** 1st or 2nd tick — delay is required."] },
        ]},
        { sizes: "5s", roles: "mage", title: "Post-Cap", blocks: [
          { step: "20", do: "[Ayak] south big · must die", notes: ["Ayak twice → [Scythe] if needed."] },
          { step: "21", do: "[Barrage] west" },
          { step: "22", do: "[Prefire] east big (1st tick) · [Tbow] west big as it flashes", notes: ["If east big survives — stay on it. Tbow west has more value than hitting smalls (smalls expire before stall risk)."], tips: [{ highlight: "From here: only hit W23+ smalls" }] },
          { step: "23", do: "[Ayak] east big · path south (5t fill)", notes: ["Prio mage splits west. Ayak W23 south if ranger doesn't kill it."] },
          { step: "24", do: "[Ayak] south big · commit until dead", notes: ["If you noodle — path middle of room between hits or you'll be late to W25 prefire."] },
          { step: "25", do: "[Prefire] W25 (1st tick · again if not dead)", notes: ["Up to 6t fill after prefire — try to fill on the west side."] },
          { step: "26–27", do: "[Ayak] east bigs — both must die ASAP", notes: ["Can be 1t late to W26 — ok."], tips: ["W26 one-shot → ayak once in room → stay on W27 until dead", "W26 survives → hit once more → stay on W27 until dead", { highlight: "Do not help NFrz if he noodles his bigs" }] },
          { step: "28–30", do: "Clean splits · [Prefire] W30 (1st tick)", notes: ["Hit W28 east mage if it walks into room. Queue attacks while waiting on W30 big → 1st tick it on spawn, commit until dead."] },
          { step: "31", do: "[Prefire] east small", notes: ["Always walks to NE pillar. If it will form a barrage — do **not** prefire it."] },
        ]},
        { sizes: "5s", roles: "mage", title: "Cleanup", blocks: [
          { step: "—", do: "Prio mages south over north · hunt barrage clumps", tips: [{ highlight: "Barrage clumps are your main priority — NFrz should not be barraging" }, "Watch NFrz closely — don't double up on targets", "W31 west = NFrz's job. If NFrz is busy or almost no mages left — it's yours", "If W31 west will form a barrage — yours regardless"] },
        ]},
        { sizes: "5s", roles: "mfrz", title: "Specs", box: true, blocks: [
          "**W1** Volatile spec south mage small",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
          "**Prio** Melee › Mage › Range on splits",
        ]},
        { sizes: "5s", roles: "mfrz", title: "Early Waves", blocks: [
          { step: "1–4", do: "[Volly Spec] south W1 · [Mage] east W3 · [Mage] south big W4", notes: ["Stay on W4 south big until dead."] },
          { step: "5", do: "[Mage] east · [Melee] W4 east", notes: ["Clean surviving smalls and splits until next wave."] },
          { step: "6", do: "[Melee] east big", notes: ["Stay on it if not dead."] },
          { step: "7", do: "[Melee] east" },
          { step: "8", do: "Clean east side + splits from W6/7 big" },
          { step: "9", do: "[Mage] east" },
          { step: "10", do: "[Tbow] east range big (1st tick) · [BP] small range", notes: ["If big didn't die — BP the big instead."] },
        ]},
        { sizes: "5s", roles: "mfrz", title: "Mid Waves", blocks: [
          { step: "11", do: "[Barrage] east mages", notes: ["Clean W10 range big splits + finish any surviving mages."] },
          { step: "12", do: "[Scythe] east melee doubles", notes: ["Click south small for bigger hitsplat. Sulphur if smalls survive."] },
          { step: "13–14", do: "[Scythe] east melee big", notes: ["Stay on if not dead. Clean smalls/splits."] },
          { step: "15", do: "[Mage] east · prio melee splits nearby" },
          { step: "16", do: "[Mage] east", notes: ["Skip if it would make you late to W17 prefire."] },
          { step: "17", do: "[Prefire] east mage big (1st tick)", notes: ["Stay on if not dead."] },
          { step: "18", do: "Clean splits" },
          { step: "19", do: "[Prefire] west mage big", notes: ["Do **not** 1st or 2nd tick — splits come out too early and can stall.", "After hitting it: BP fill on W18, then back to ayaking W19s."], tips: [{ highlight: "If 2+ W17s entered the room, hit smalls instead of prefiring W19 to avoid stalling W20" }] },
        ]},
        { sizes: "5s", roles: "mfrz", title: "Post-Cap", blocks: [
          { step: "20", do: "[BP] → [Scythe] east melee big on entry" },
          { step: "21", do: "Clean splits · ready for W22 east prefire" },
          { step: "22", do: "[Prefire] east big (1st tick)", notes: ["Stays alive → stay on it. Dies → [Tbow] west big as it flashes."] },
          { step: "23", do: "[Prefire] east big (1st tick)", notes: ["Stays alive → stay on it. Dies → jump W22 east big splits immediately. Prio melee › mage › range."], tips: [{ highlight: "From here: ignore all W22 and below smalls — they auto-explode before stalling" }] },
          { step: "24", do: "[Scythe] east melee big (1st tick)", notes: ["Big takes time to enter — focus W23+ splits while waiting. 1 BP fill when splits come out before the scythe."] },
          { step: "25", do: "6 tick fill window after W24 scythe", tips: ["Stay on W24 if it survived", "Backup W25 east if mager misses: Ayak in room → prefire W26", "Fill 6 ticks on splits", "Advanced: fill once → BP splits from W25 big once → prefire W26"] },
          { step: "26–27", do: "[Prefire] east mage bigs — both must die ASAP", tips: ["Kill W26 1st hit → fill room → hit W27", "W26 survives → double hit W27 → back to W26"] },
          { step: "28–29", do: "[Prefire] north W28 + W29", notes: ["When south W28 enters room → [melee] it. If north W29 survived prefire → melee that too.", "Can skip melee and head west for cleanup instead — but kill north W29 before it flashes mage."] },
        ]},
        { sizes: "5s", roles: "mfrz", title: "Cleanup", blocks: [
          { step: "—", do: "Continue killing splits", tips: ["Don't destroy barrage clumps — mage will handle those", "If few mages remain, mager handles it — clean north, **ranging is fine!**", { highlight: "W31 west is yours · W31 east is mager's" }, "If W31 west will clump into a barrage — don't hit it. Prioritize something else if no mages left"] },
        ]},
        { sizes: "5s", roles: "rdps", title: "Specs", box: true, blocks: [
          "**W8** ZCB spec west mager → Death Charge",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "Nylocas · RDPS wave write-up" },
        ]},
        { sizes: "5s", roles: "mdps", title: "Specs", box: true, blocks: [
          "**W9** ZCB spec west range big → Death Charge",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
          "**Prio** Melee › Range › Mage on splits",
        ]},
        { sizes: "5s", roles: "mdps", title: "Early Waves", blocks: [
          { step: "1", do: "[m:West] — double with ranger" },
          { step: "2", do: "[m:East] then [m:South melee]" },
          { step: "3", do: "[m:West melee]" },
          { step: "4–5", do: "[BP] west small + big range · [Scythe] W5 south melee", notes: ["Help ranger on west, then move for south melee."] },
          { step: "6–7", do: "Clean west big splits · [Tbow] prefire W7", notes: ["Clean up south lane if nylos remain. If clear, backup [Scythe] W6 east big."] },
          { step: "8", do: "[Prefire] west mage big (1st tick)" },
          { step: "9", do: "[ZCB Spec] west range big → Death Charge" },
          { step: "10", do: "Clean splits" },
        ]},
        { sizes: "5s", roles: "mdps", title: "Mid Waves", blocks: [
          { step: "11", do: "[Prefire] west mage big (1st tick)", notes: ["Stay on it if not dead. Skip prefire if room is full of nylos."] },
          { step: "12", do: "[Scythe] west melee doubles", notes: ["Be ready to backup W12 big if ranger noodled."] },
          { step: "13", do: "[Melee] south", notes: ["If no melees in room, BP west ranger first before dealing with south."] },
          { step: "14", do: "[Melee] west" },
          { step: "15–16", do: "[BP] west small ranger in lane → [melee]" },
          { step: "17", do: "[Prefire] west mage big (1st tick)", notes: ["Hit twice if it doesn't die on 1st hit."] },
          { step: "18", do: "Clean splits" },
          { step: "19", do: "[Prefire] west mage big", notes: ["Do **not** 1st or 2nd tick — splits come out too early and can stall."], tips: [{ highlight: "If 2+ W17s entered the room, hit smalls instead of insta-prefiring W19 to avoid stalling W20" }] },
        ]},
        { sizes: "5s", roles: "mdps", title: "Post-Cap", blocks: [
          { step: "20", do: "Clean splits · backup west big if ranger misses", notes: ["[BP] when it flashes ranged → [melee] it."] },
          { step: "21", do: "[Scythe] south melee doubles → run to west gate" },
          { step: "22", do: "[Tbow] west big when it flashes", notes: ["**Hug the gate.** 1 BP fill before W23 prefire."] },
          { step: "23", do: "[Tbow] south · then camp W22 west big splits", notes: ["W22 west big is about to split — go camp those."] },
          { step: "24", do: "Kill W22 west big splits · focus smalls before W25", notes: ["Backup W24 range big if ranger misses: [BP] → [Ayak] → Sulphur.", "From here, only hit W23+ smalls."] },
          { step: "25–26", do: "[Scythe] W25 west melee big (1st tick in room)", notes: ["1 BP fill when W24 splits come out before the scythe.", "Minimum 7 ticks after W25 scythe before scything W26 — earlier risks splits too soon.", "If synced with metronome: click W26 big on tick 3."], tips: [{ highlight: "Stay south from this point on" }] },
          { step: "27–28", do: "Clean room", tips: [{ highlight: "Watch W28 south flashers — if ranger doesn't kill east one, it enters as melee. Kill it ASAP" }] },
          { step: "29", do: "[Scythe] south big (1st tick in room)", notes: ["If W28 east flasher survived — kill it *after* W29 big or it will style-change."] },
          { step: "30", do: "[Scythe] south melee doubles", tips: [{ highlight: "If either W30 double melee stays alive — do NOT leave them. Stay until dead" }] },
          { step: "31", do: "Watch W30 west range + east mage splits", notes: ["If they move south, prioritize over everything else."] },
        ]},
        { sizes: "5s", roles: "mdps", title: "Cleanup", blocks: [
          { step: "—", do: "Prio: [Melee] › [r:Range] › [Mage]", tips: ["Don't destroy a big chin clump", "Don't BP the W31 smalls — ranger prioritizes those"] },
        ]},
      ],
    },

    /* ── Sotetseg ──────────────────────────────────────────────────── */
    {
      id: "sotetseg", art: 'images/tob/sotetseg.webp', focus: '22% 70%', thumb: 'images/tob/sotetseg-thumb.webp',
      title: ["", "Sotetseg"], icon: "👁", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s below is still the old text.
           3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers */
        { title: 'How It Works', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'Phases', do: 'P1 → maze → P2 → maze → P3' },
          { step: 'Runner', do: 'One player is chosen to run the real maze → take the shortest path, moving every tick' },
          { step: 'Everyone else', do: 'Follow the same tiles', notes: ['A wrong tile damages you and the team.'] },
          { step: 'Timing', do: 'The room runs on a 4-tick count: 0, 1, 2, 3', notes: ['The maze only disappears on 0, once everyone is off it. That is why you step off on 3.'] },
          { step: 'Last rows', do: 'Be on the 2nd last row before you step off', notes: ['Someone is behind: wait for them, or finish the real path.'] },
        ]},
        { title: 'Spec', sizes: '3s', box: true, blocks: [
          { roles: 'mage', spec: '[Elder Maul] as backup on P1 or P2 → [Elder Maul] on P3', more: {
              'P1 backup': 'if your Shadow Barrage or the {mdps} maul misses',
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
        { title: 'Boss', sizes: ['3s', '4s'], blocks: [
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'rdps', step: 'Start', do: 'Prefire with [Tbow] on accurate → [Scythe] → [Thrall]' },
          { roles: 'mdps', step: 'Start', do: 'Prefire with [Tbow] on rapid → [Scythe] → [Thrall]' },
          { sizes: '3s', roles: 'mage', step: 'Start', do: 'Shadow Barrage as you run in → [Scythe]' },
          { sizes: '4s', roles: ['mage', 'mfrz'], step: 'Start', do: 'Prefire with [Tbow] on rapid → [Scythe]' },
          { roles: ['rdps', 'mdps'], step: 'Venge', do: 'Venge yourself · if you are low HP, Venge a teammate' },
          { roles: ['rdps', 'mdps'], step: 'Heal Other', do: 'Teammates who already have a Venge', notes: ['If you are Venged and high HP, take your Venge first.'] },
        ]},
        { title: 'Maze', sizes: ['3s', '4s'], blocks: [
          { step: 'Right side', do: 'Run right away' },
          { step: 'Left side', do: 'Wait 2 ticks on the 1st tile → run' },
          { step: 'On the way', do: 'Eat sharks' },
          { roles: 'mage', tip: 'Equip your [Elder Maul] in the maze before P3.' },
          { roles: 'rdps', tip: 'Equip your [Elder Maul] in both mazes.' },
          { roles: 'mdps', tip: 'Equip your [Elder Maul] in the maze before P2.' },
          { step: 'End', do: 'Everyone steps off on tick 3' },
          'Tiles to run to: to be added.',
        ]},
        { sizes: "5s", title: "General — All Roles", box: true, blocks: [
          "**Entry** SBS before entering the room",
          "**Prefire** Ranger: accurate [Tbow] or [ZCB rag] · everyone else: rapid [Tbow]",
        ]},
        { sizes: "5s", roles: "mage", blocks: [
          { maul: "Backup", label: "Elder Maul" },
        ]},
        { sizes: "5s", roles: "mage", title: "Backup Role", blocks: [
          { step: "Backup", do: "Hit Sote once and equip [Elder Maul]", notes: ["If 0 or 1 mauls have landed — spec until 2 mauls land."] },
          { step: "P3", do: "If 100% spec and no need to backup → double [Claw] Sote" },
        ]},
        { sizes: "5s", roles: "mfrz", blocks: [
          { maul: "23", label: "Elder Maul" },
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { maul: "2nd Backup", label: "Elder Maul" },
        ]},
        { sizes: "5s", roles: "rdps", title: "2nd Backup Role", blocks: [
          { highlight: "If both melees land P1 maul — [ZCB Spec] instead" },
        ]},
        { sizes: "5s", roles: "mdps", blocks: [
          { maul: "M1: 12  ·  M2: 13", label: "Elder Maul" },
        ]},
        { sizes: "5s", title: "General Combat", blocks: [
          { step: "Setup", do: "Summon thrall after first [Scythe]" },
          { step: "Veng", do: "Veng as much as possible" },
          "Lunar roles can **Heal Other** to let others take venges if below 50 HP",
          "If another lunar has the death ball and lacks tickeats — they can stall with SBS, Heal Other them to save",
          { warn: "If your hammer is late — do NOT send it. Mager will backup the missed maul" },
        ]},
        { sizes: "5s", title: "Maze", blocks: [
          { step: "Follow", do: "Run to the tile shown · everything on right side = instant run" },
          { step: "Left side", do: "Wait 2 ticks · wait on the **1st tile**, NOT the 3rd" },
          "Pre-equip Maul if speccing · eat sharks for next phase venges",
          { highlight: "Off on P3 when possible" },
        ]},
      ],
    },

    /* ── Xarpus ────────────────────────────────────────────────────── */
    {
      id: "xarpus", art: 'images/tob/xarpus.webp', focus: '18% 20%', thumb: 'images/tob/xarpus-thumb.webp',
      title: ["", "Xarpus"], icon: "🦇", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 5s below is still the old text.
           3s: rewritten 2026-12-26 from sources/tob-3s.txt and the user's answers */
        { title: 'How It Works', sizes: ['3s', '4s'], mode: 'casual', blocks: [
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
              'Defence over 25': 'backup [Ralos] instead of the [Claw]' } },
          { roles: ['rdps', 'mdps'], spec: '1× [Elder Maul] → [Claw] after the screech', more: {
              '0 mauls landed': 'a 2nd [Elder Maul] instead of the [Claw]' } },
        ]},
        { title: 'P1 — Exhumed', sizes: '3s', blocks: [
          { step: 'Position', do: 'Always hold a triangle shape with the other two' },
        ]},
        { title: 'P1 — Exhumed', sizes: '4s', blocks: [
          { step: 'Start', do: 'Go to your Sotetseg corner' },
          { step: '1st', do: 'Exhumed outside your corner: nudge toward the middle' },
          { step: '2nd', do: 'The closer of the two players who nudged takes it' },
          { step: 'Swap', do: 'The player on the older exhumed takes over the corner that was left empty' },
        ]},
        { title: 'P2 — Scythe', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'Hit 1', do: '[Scythe] as you run in' },
          { step: 'Hit 2', do: '[Scythe] next to him' },
          { step: 'Hit 3', do: '[Scythe] as you run out' },
          { step: 'Hit 4 (rag hit)', do: '[Scythe] from the acid tile in front of him → repeat' },
          { highlight: 'Keep count: the hit he screeches on decides how you start P3.' },
        ]},
        { title: 'P3 — 22121', sizes: ['3s', '4s'], blocks: [
          { highlight: 'Each number is how many times you [Scythe] before he turns: 2, 2, 1, 2, 1, then repeat.' },
          { step: 'Hit 1', do: '**22121** right away' },
          { step: 'Hit 2', do: '**21** → **22121**' },
          { step: 'Hit 3', do: '**2121** → **22121**' },
          { sizes: '3s', roles: ['mage', 'mdps'], step: 'Hit 4 (rag hit)', do: '[Claw] scratch → **2121** → **22121**', notes: ['The claw is part of the first **2**.'] },
          { sizes: '3s', roles: 'rdps', step: 'Hit 4 (rag hit)', do: '[Claw] spec or scratch → **2121** → **22121**', notes: ['The claw is part of the first **2**.'] },
          { sizes: '4s', step: 'Hit 4 (rag hit)', do: '[Claw] spec or scratch → **2121** → **22121**', notes: ['The claw is part of the first **2**.'] },
          { roles: 'rdps', step: 'Hit 5', do: '[Asc. crossbows] → **21** → **22121**, same as Hit 2', notes: ['The crossbow hit is part of the first **2**.'] },
          { roles: ['mage', 'mfrz', 'mdps'], step: 'Hit 5', do: '[BP] → **21** → **22121**, same as Hit 2', notes: ['The blowpipe is part of the first **2**.'] },
        ]},
        { sizes: "5s", title: "P1 Exhumed", blocks: [
          { step: "Setup", do: "Stay in your corner all of P1 · floater = whoever was middle at Sote" },
          { step: "Spawn", do: "Exhumed in your corner → go to it immediately. No exhumed → stay on tile" },
          { step: "Between corners", do: "Path toward it · floater calls/pings whose to stay on" },
          { step: "2nd in corner", do: "Floater takes it · you take floater's tile after your exhumed expires" },
          { step: "3rd in corner", do: "Floater takes if closer · ties go to non-floater" },
          { highlight: "Sync metronome: exhumes spawn on tick 1, leave on the 3rd tick 2 (feels like 2nd tick 2)" },
          "Sometimes exhumes are scuffed (tick 2/3 instead of 1/2) — can happen anytime",
        ]},
        { sizes: "5s", roles: "mage", title: "Spec Order (SFrz role)", blocks: [
          { step: "Spec", do: "1× [Elder Maul] — post-screech" },
        ]},
        { sizes: "5s", roles: "mfrz", title: "Spec Order (NFrz role)", blocks: [
          { step: "Spec", do: "3× [Elder Maul] · 1× [BGS] if 25+ def", notes: ["If no BGS needed — send [Chally] instead. Keep Chally for post-screech."] },
        ]},
        { sizes: "5s", roles: "rdps", title: "Spec Order (Ranger role)", blocks: [
          { step: "Spec", do: "2× [Elder Maul]" },
        ]},
        { sizes: "5s", roles: "mdps", title: "Spec Order (Meleers)", blocks: [
          { step: "Spec", do: "1× [Elder Maul] — post-screech" },
        ]},
        { sizes: "5s", title: "P3 — 22121 Pattern", blocks: [
          { step: "Hit 1", do: "Instantly **22121**" },
          { step: "Hit 2", do: "Do **21** before **22121**" },
          { step: "Hit 3", do: "Do **2121** before **22121**" },
          { step: "Hit 4 (rag hit)", do: "[Claw Spec] or scratch → on **2121 22121**", notes: ["First **2** includes the claw."] },
          { step: "Hit 5", do: "Fix with [Blowpipe] → on Hit 2: **21 22121**", notes: ["Blowpipe counts as part of first **2**. Or [Chally Spec] → on **chally 1 22121**."] },
        ]},
      ],
    },

    /* ── Verzik ────────────────────────────────────────────────────── */
    {
      id: "verzik", art: 'images/tob/verzik.webp', focus: '50% 42%', thumb: 'images/tob/verzik-thumb.webp',
      title: ["Verzik", "Vitur"], nav: "Verzik", icon: "👑", group: "Rooms",
      sections: [
        /* 4s: written 2026-12 from sources/tob-4s.txt, sources/tob-4s-chart.png (P1 ticks) and the
           Raid Analysis project's mechanics/verzik notes (Boak, ducktank, tanking), confirmed by the user 2026-12-14.
           3s: written 2026-12-26 from sources/tob-3s-chart.png (P1 ticks) and the user's answers. P1 is its own, the rest is shared with 4s */
        { title: 'How It Works', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'P1', do: 'Pillars block her attack → be behind one when she fires', notes: ['Her max hit is 68.', 'A quick start fits 1 extra [Scythe] before the pillar.'] },
          { step: 'P2', do: 'She hits melee if you are next to her on her attack → step back for that tick' },
          { step: 'Crabs', do: 'They spawn in P2 and P3 → stand next to one to pop it → run away before it explodes' },
          { step: 'Reds', do: 'Late in P2 she spawns red crabs and heals' },
          { step: 'P3', do: 'She attacks every 7 ticks, and every 5 once tornados are out', notes: ['One player tanks her.'] },
        ]},
        { title: 'Spec', sizes: ['3s', '4s'], mode: 'casual', box: true, blocks: [
          { spec: '2× [Dawnbringer] in P1 → [Claw] for the P2 skip → [Claw] as your last hit of webs in P3' },
        ]},
        { title: 'P1', sizes: '3s', mode: 'casual', blocks: [
          { step: 'Pre', do: 'Pray mage and Piety' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: '[Dawnbringer] order: {mage} → {rdps} → {mdps}' },
          { roles: 'mage', step: 'Start', do: 'Quick start → 2× [Dawnbringer] → drop it for {rdps} → 2× [Scythe] → behind the pillar' },
          { roles: 'mage', step: '2nd turn', do: 'After {mdps} drops it: 1× [Dawnbringer] → drop it for {rdps}' },
          { roles: ['rdps', 'mdps'], step: 'Start', do: '4× [Scythe] → behind the pillar' },
          { roles: 'rdps', step: 'Your turn', do: '2nd: 2× [Dawnbringer] → drop it for {mdps}' },
          { roles: 'mdps', step: 'Your turn', do: '3rd: 2× [Dawnbringer] → drop it for {mage}' },
          { step: 'Repeat', do: '1× [Ayak] as you run back → 2× [Scythe] → behind the pillar' },
          { step: 'HP', do: 'Brew after every hit you take' },
        ]},
        { title: 'P1', sizes: '4s', mode: 'casual', blocks: [
          { step: 'Pre', do: 'Pray mage and Piety' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: '[Dawnbringer] order: {mage} → {mfrz} → {rdps} → {mdps}' },
          { roles: 'mage', step: 'Start', do: 'Quick start → 2× [Dawnbringer] → drop it for {mfrz} → 2× [Scythe] → behind the pillar' },
          { roles: 'mage', step: '2nd turn', do: 'After {mdps} drops it: 1× [Dawnbringer] → drop it for {mfrz}' },
          { roles: ['mfrz', 'rdps', 'mdps'], step: 'Start', do: '4× [Scythe] → behind the pillar' },
          { roles: 'mfrz', step: 'Your turn', do: '2nd: 2× [Dawnbringer] → drop it for {rdps}' },
          { roles: 'rdps', step: 'Your turn', do: '3rd: 2× [Dawnbringer] → drop it for {mdps}' },
          { roles: 'mdps', step: 'Your turn', do: '4th: 2× [Dawnbringer] → drop it for {mage}' },
          { step: 'Repeat', do: '1× [Ayak] as you run back → 2× [Scythe] → behind the pillar' },
          { step: 'HP', do: 'Brew after every hit you take' },
        ]},
        { title: 'Spec', sizes: ['3s', '4s'], mode: 'efficient', box: true, blocks: [
          { spec: '[Dawnbringer] in P1 + Surge → [Claw] for the P2 skip → [Claw] as your last hit of webs in P3' },
        ]},
        { title: 'P1', sizes: '3s', mode: 'efficient', blocks: [
          { step: 'Pre', do: 'Wear Lightbearer' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: '[m:Thrall] → Spellbook Swap again' },
          { highlight: 'Every [Dawnbringer] spec has to be tick perfect.' },
          { roles: 'mage', step: 'Start', do: '2× [Scythe] → [Dawnbringer] + Surge → keep it → 1× [Scythe]' },
          { roles: 'mage', step: 'Pillar', do: 'Behind the pillar → 2× [Dawnbringer] → drop it for {rdps}' },
          { roles: 'mage', step: 'After', do: '4× [Scythe] → behind the pillar → 1× [Ayak] → [Scythe] until dead' },
          { roles: 'rdps', step: 'Start', do: '1× [Scythe] → [Dawnbringer] + Surge → drop it for {mage} → 2× [Scythe]' },
          { roles: 'rdps', step: 'Pillar', do: 'Behind the pillar → 2× [Scythe] → 1× [Dawnbringer] → keep it' },
          { roles: 'rdps', step: '2nd pillar', do: 'Behind the pillar → 1× [Dawnbringer] → drop it for {mdps} → 2× [Scythe]' },
          { roles: 'rdps', step: '3rd pillar', do: 'Behind the pillar → 1× [Ayak] → 1× [Scythe] → 1× [Dawnbringer] → [Scythe] until dead' },
          { roles: 'mdps', step: 'Start', do: '[Dawnbringer] → drop it for {rdps} → 3× [Scythe]' },
          { roles: 'mdps', step: 'Pillar', do: 'Behind the pillar → 1× [Ayak]' },
          { roles: 'mdps', step: 'After', do: '4× [Scythe] → [Dawnbringer] + Surge → 2× [Dawnbringer] → drop it for {rdps} → [Scythe] until dead' },
        ]},
        { title: 'P1', sizes: '4s', mode: 'efficient', blocks: [
          { roles: 'mdps', step: 'Pre', do: 'Wear Lightbearer from the start' },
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
          { roles: 'mfrz', step: 'Start', do: '3× [Scythe] → [Dawnbringer] + Surge' },
          { roles: 'mfrz', step: 'Pillar', do: 'Behind the pillar → 2× [Dawnbringer] → drop it for {rdps}' },
          { roles: 'mfrz', step: 'After', do: '[Scythe] until dead' },
        ]},
        { title: 'P2', sizes: ['3s', '4s'], blocks: [
          { mode: 'casual', step: 'Pre', do: 'Restore to 99 → Divine super combat to 118' },
          { sizes: '3s', roles: 'rdps', step: 'Spells', do: '[Thrall] → Venge yourself · you or {mdps} Venges {mage}', notes: ['{mdps} usually takes the purple crab. If you take it: [Death Charge] first.'] },
          { sizes: '3s', roles: 'mdps', step: 'Spells', do: '[Thrall] → Venge yourself · you or {rdps} Venges {mage} → [Death Charge]', notes: ['The purple crab is usually your [Death Charge] kill.'] },
          { sizes: '4s', roles: 'rdps', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers' },
          { sizes: '4s', roles: 'mdps', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers → [Death Charge]', notes: ['The purple crab is your [Death Charge] kill.'] },
          { sizes: '3s', step: 'Side', do: '2 players on one side, 1 on the other', notes: ['Either side can have the 2.'] },
          { sizes: '4s', step: 'Side', do: '2 players west, 2 east' },
          { step: 'Cycle', do: '[Scythe] diagonally from 2 tiles back: 3 ticks next to her → step back on the tick she hits melee' },
        ]},
        { title: 'P2 — West Boak', sizes: ['3s', '4s'], mode: 'efficient', blocks: [
          { step: 'Wait', do: 'Cycle from tile **0** until crabs spawn' },
          { step: '1', do: 'Crabs spawn: tile **1** → [Scythe] → wait 1 tick' },
          { step: '2–4', do: 'Tile **2** → **3** → **4**, one per tick → [Scythe] → wait 1 tick' },
          { step: '5–6', do: 'Tile **5** → [Scythe] → finish on **6**' },
          'Tiles: to be added.',
        ]},
        { title: 'P2 — East Boak', sizes: ['3s', '4s'], mode: 'efficient', blocks: [
          'Do this when the west side Boaks too.',
          { step: 'Wait', do: 'Cycle from the north-east tile **0** until crabs spawn' },
          { step: '1', do: 'Crabs spawn: tile **1** → [Scythe] → wait 2 ticks' },
          { step: '2–3', do: 'Tile **2** → **3**, one per tick → [Scythe] → wait 1 tick' },
          { step: '4–5', do: 'Tile **4** → **5** → [Scythe]', notes: ['Check where you are in her cycle. You may have to step back right away.'] },
          'Tiles: to be added.',
        ]},
        { title: 'P2 — Reds Skip', sizes: ['3s', '4s'], blocks: [
          { sizes: '3s', highlight: 'Usually aim for a 2-down.' },
          { step: 'Bouncetech', do: "Your 2nd hit after the reds spawn: stay next to her" },
          { step: 'Spec', do: '1× [Claw] on Verzik' },
          { step: 'Over 4%', do: 'Last [Scythe] on a red crab' },
          { roles: ['mage', 'mfrz'], step: '2nd reds', do: 'Leave them to {rdps} and {mdps} for [Death Charge]' },
          { roles: ['rdps', 'mdps'], step: '2nd reds', do: '[Scythe] them once for [Death Charge]' },
        ]},
        { title: 'P2 — Spellbook Swap', sizes: ['3s', '4s'], roles: ['rdps', 'mdps'], blocks: [
          { step: 'Item', do: 'Drop an item 2 tiles from Verzik → on the hit you would skip, red-X it and cast while you walk', notes: ['Walk for this, then turn run back on.'] },
          { step: 'Horse SBS', do: 'After your 2nd [Scythe] of the cycle, click back → click Verzik and cast SBS on the same tick' },
        ]},
        { title: 'P3', sizes: ['3s', '4s'], blocks: [
          { step: 'Start', do: 'Spread out until she picks a tank → tank goes east, everyone else stacks north' },
          { mode: 'casual', step: 'Potions', do: 'Brew → super combat whenever you can, 1 brew dose at a time' },
          { roles: ['rdps', 'mdps'], step: 'Venge', do: 'Off cooldown · take it with prayer off', notes: ['Restore before it comes off cooldown.', 'Spellbook Swap right after your 1st [Scythe] of P3.'] },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'When Venged, take the hit with prayer off' },
          { mode: 'casual', step: 'Webs', do: '[Scythe] the whole way → [Claw] as your last hit', notes: ['No spec: [Scythe] instead.'] },
        ]},
        { title: 'P3 — Non-Tank Boak', sizes: ['3s', '4s'], mode: 'efficient', blocks: [
          { step: '1', do: 'Stack on tile **1**, north of her and west of the carpet' },
          { step: '2', do: '2 ticks after the crabs start moving: tile **2** → wait for your [Scythe]' },
          { step: '3–4', do: 'Tile **3** → **4** → [Scythe]' },
          { step: '5–6', do: 'Back to **5** (the same tile as 1) → finish on **6** (the same tile as 2)' },
          'Tiles: to be added.',
        ]},
        { title: 'P3 — Ducktank', sizes: ['3s', '4s'], mode: 'efficient', blocks: [
          { step: 'Tank', do: 'Stand on the **duck** tile east of her · step under her every time she attacks, every 7 ticks' },
          { step: '1', do: '2 ticks after the crabs start moving: tile **1** → [Scythe]' },
          { step: '2–3', do: 'Tile **2** → **3** → drag her to the **3t** tile' },
          { step: 'Fill', do: 'Before webs: [Ayak], or eat a shark' },
          'Tiles: to be added.',
        ]},
        { title: 'P3 — Tanking', sizes: ['3s', '4s'], mode: 'casual', blocks: [
          { step: 'Tank', do: 'Stand east of her · step under her every time she attacks, every 7 ticks' },
        ]},
        { title: 'P3 — Pogtank', sizes: ['3s', '4s'], blocks: [
          { step: 'Tornados', do: 'Her cycle drops to 5 ticks: [Scythe] → run around her → step under on the 4th tick' },
          { step: 'Green ball', do: 'She takes 7 ticks for that attack: wait 2 extra ticks before you step under' },
          { step: 'Meleed', do: 'Hit as you scythe: wait 1 tick at her corner → step under' },
        ]},
        { sizes: "5s", roles: "mage", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · Mage write-up" },
        ]},
        { sizes: "5s", roles: "mfrz", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · NFrz write-up" },
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · RDPS write-up" },
        ]},
        { sizes: "5s", roles: "mdps", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · MDPS write-up" },
        ]},
      ],
    },
  ],
});
