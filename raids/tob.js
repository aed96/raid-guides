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
  },

  roles: {
    mage:  { label: 'Mage',  color: 'range' },
    mfrz:  { label: 'NFrz',  color: 'mage' },
    rdps:  { label: 'RDPS',  color: 'green' },
    mdps:  { label: 'MDPS',  color: 'melee' },
    mdps2: { label: 'MDPS 2', color: 'melee' },
  },
  sizes: {
    '3s': { roles: ['mage', 'rdps', 'mdps'] },
    '4s': { roles: ['mage', 'mfrz', 'rdps', 'mdps'],          labels: { mage: 'SFrz' } },
    '5s': { roles: ['mage', 'mfrz', 'rdps', 'mdps', 'mdps2'], labels: { mage: 'SFrz', mdps: 'MDPS 1' } },
  },
  roleFallback: { mdps2: 'mdps' },

  rooms: [
    /* ── Gear & Inv ────────────────────────────────────────────────── */
    {
      id: "gear", title: ["Gear", "& Inventory"], nav: "Gear & Inv", icon: "🎒", thumb: "images/gear-thumb.png", group: "Setup", kind: 'setup',
      sections: [
        { roles: ["mage", "mdps"], blocks: [
          { gear: "4s", label: "4-Man", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5-Man", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "3s", label: "3-Man", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "mfrz", blocks: [
          { gear: "4s", label: "4-Man", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5-Man", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { roles: "rdps", blocks: [
          { gear: "3s", label: "3-Man", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "4s", label: "4-Man", slots: { "Gear Setup": null, Inventory: null } },
          { gear: "5s", label: "5-Man", slots: { "Gear Setup": null, Inventory: null } },
        ]},
        { title: 'Plugins', blocks: [
          { step: 'ToB QoL', do: 'Quality-of-life settings for every room. Most are personal taste; set at least these:', notes: [
            'Maiden: Display Crab Proc on · Display Crab Health: Hitpoints',
            'Nylocas: Instance Timer on',
            'Sotetseg: Instance Timer: Both · Hide White Screen on · Show Chosen Text on',
            'Xarpus: Instance Timer on',
            'Verzik: Verzik Reds Health Overlay on',
            'Time Tracking: Display Room Times: All · Display Splits on' ] },
          { roles: ['mage', 'mfrz'], step: 'Predicted Hit', do: "**ToB Predicted Hit** shows Maiden's live HP, counting projectiles still in the air. Time the Maiden procs with it.", notes: [
            'Maiden Live HP on · Update on tick only on · Sync hits off · Update Threshold 0.1' ] },
          { step: 'Radius', do: "**Radius Markers** shows the nylos' true tiles, so you can see where the splits spawn when a big pops", notes: [
            'Import: `https://pastebin.com/MhTJK0hN`' ] },
          { step: 'Highlight', do: '**Better NPC Highlight** shows true tiles on NPCs, and where bigs spawn their smalls in Nylocas. An alternative to Radius Markers.' },
          { step: 'Tracker', do: '**Advanced Raid Tracker** gives a tick-by-tick breakdown of each room to review mistakes, plus stats across all your raids.' },
        ]},
      ],
    },


    /* ── Maiden ────────────────────────────────────────────────────── */
    {
      id: "maiden", art: 'images/tob/maiden.webp', focus: '50% 8%', thumb: 'images/tob/maiden-thumb.webp',
      title: ["Maiden", "of Sugadinti"], nav: "Maiden", icon: "⚔", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 3s and 5s below are still the old text */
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
          { roles: 'rdps', step: 'Start', do: '[Tbow] on rapid → [Elder Maul] + Surge · [Thrall] as soon as possible', notes: [
            'Walk 1 tile before the Tbow line so you arrive behind {mdps}. They tank the first hit, and you maul without risking a drain.' ] },
          { roles: 'mdps', step: 'Start', do: '[ZCB rag] → [Scythe] · [Thrall] as soon as possible' },
          { roles: ['rdps', 'mdps'], step: 'Setup', do: 'Maiden has attacked: on your next [Scythe], Spellbook Swap → [Death Charge]' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 70s' },
          { roles: 'rdps', step: 'Venge', do: 'Off cooldown · stay south, and walk east only to take one' },
          { roles: 'mdps', step: 'Venge', do: 'Off cooldown · flinch so {rdps} can take theirs' },
          { roles: ['mage', 'mfrz'], tip: 'On an 18s proc, move closer to your targets so the barrage also hits the crabs already there.' },
          { tip: 'Venges: whoever has Venge up tanks. Rotate the tank as Venges come and go. There is no fixed order.' },
        ]},
        { title: '70s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'Wait 1 tick → N1 → S2', notes: [
            'Then move 2 tiles closer, so your next [Tbow] still lands with the scythes.',
            'No N1: ice rush S2 instead. It gains you a bow.',
            'If {mfrz} ice rushes S2 (no S1): skip it and [Tbow] Maiden. S2 walks into the 4s clump, and {mfrz} freezes them together.' ] },
          { roles: 'mage', step: 'Push', do: '2× [Tbow] → check her HP', notes: [
            'Under 53.5%: the 50s comes at 12s on its own. Keep your [ZCB Spec] for the 30s and get ready to freeze.',
            'Higher: [ZCB Spec] to push it at 15s.' ] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s → 1× [Tbow]' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N234', notes: [
            'On the 3s, click S3 to hit the clump too.',
            'No S1: ice rush S2 instead. It gains {mage} a bow. S2 walks into the 4s clump: your 4s freeze catches it.' ] },
          { roles: 'mfrz', step: 'DPS', do: '[Tbow] until 50s' },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: ['rdps', 'mdps'], step: 'DPS', do: '[Scythe] Maiden until 50s · [Death Charge] before it procs' },
        ]},
        { title: '50s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['No S2: freeze the clump.', 'No N1: barrage the clump, or ice rush S2. The 70s crabs rarely need the extra damage.', 'If {mfrz} ice rushes S2: skip it and [Tbow] Maiden. S2 walks into the 4s clump, and {mfrz} freezes them together.'] },
          { roles: 'mage', step: 'Chins', do: '3× [Chins] on the clump from 4–6 tiles away', notes: ['1st on the 50s 3s, the other 2 on the healthiest 50s 4s.'] },
          { roles: 'mage', step: 'Push', do: '[Tbow] from the Tbow line → [ZCB Spec] with {mfrz} when live HP drops under 38%', notes: ['Keep bowing if you already used your ZCB on the 50s push.'] },
          { roles: 'mage', warn: "Don't ZCB if she is at ~34% after {mfrz} freezes the 4s. Get ready to freeze the 30s." },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late, catch the 3s before your chins' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N234', notes: ['If a crab is missing, freeze the clump.', 'You can ice rush S2: {rdps} claws the S1, so barraging it again adds little. S2 walks into the 4s clump: your 4s freeze catches it.'] },
          { roles: 'mfrz', step: 'Push', do: '[Tbow] until ~38% → [ZCB Spec] with {mage}' },
          { roles: 'mfrz', warn: "Don't ZCB if she is at ~34% after you freeze the 4s. Get ready to freeze the 30s." },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 3s, you catch the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '50s crabs spawn: [Claw] the 70s S1 → [Scythe] it if it lives', notes: ['Make sure it dies: this is your [Death Charge].', 'No 70s S1: save this [Claw] for Maiden, after the 30s crabs spawn.'] },
          { roles: 'rdps', step: 'DPS', do: '[Scythe] Maiden until 30s' },
          { roles: 'mdps', step: 'Crabs', do: "[Scythe] the 70s N1 → [Dinh's] N2", notes: ['70s crabs first: they leak soon.', 'No 70s N1: [Scythe] Maiden in its place.',"Dinh's tiles, and what to do on a blood spawn or no N2: to be added."] },
          { roles: 'mdps', step: 'Push', do: "Right after the [Dinh's]: Surge → [ZCB Spec] Maiden" },
          { roles: 'mdps', step: 'DPS', do: '[Scythe] N1 or N2 if over 25 HP, otherwise Maiden' },
          { roles: 'mdps', warn: "Don't hit crabs under 25 HP." },
        ]},
        { title: '30s Proc', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Freeze', do: 'N1 → S2', notes: ['If the clump is still healthy, wait 1 tick before S2.', 'No N1 or no S2: barrage the clump instead.'] },
          { roles: 'mage', step: 'Backup', do: 'If {mfrz} is late or the crabs came early: [Ayak] Maiden → freeze the 4s into the clump' },
          { roles: 'mfrz', step: 'Freeze', do: 'S1 → N2 → 3s → 4s', notes: ['If a crab is missing, freeze the clump.'] },
          { roles: 'mfrz', step: 'Late', do: 'Ping or call it right away → {mage} catches the 4s' },
          { roles: 'rdps', step: 'Crabs', do: '30s crabs spawn: [Claw] the 50s S1 → any extra [Claw] on Maiden', notes: ['You have an extra for each S1 that was missing, 70s or 50s. It gets you through the 30s faster.'] },
          { step: 'DPS', do: '[Scythe] Maiden until dead' },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'If you are not Venged, step back so a Venged teammate tanks' },
          { roles: 'rdps', tip: "Being on tick matters less here: the freezers' ZCBs decide when the 30s comes." },
          { roles: 'mdps', step: 'Venge', do: 'Venge the freezers · Heal Other them as needed' },
        ]},
        { sizes: "3s", roles: "mage", title: "Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] + Surge → [Tbow] (accurate)", notes: ["This puts you 2 ticks behind ranger/mdps — projectile travel time means your hit lands the same tick as the scythes, critical for consistent procs."] },
        ]},
        { sizes: "3s", roles: "mage", title: "70s Proc", blocks: [
          { step: "Freeze", do: "Prio: S1 → S2 → N2", notes: ["If no S1 and S2 exists — first tick the S2. Ping teammates if late.", "If no S1 and no S2 — freeze N2 a tick late and eye fill."] },
          { step: "DPS", do: "[Tbow] until 50s proc", tips: ["If 50s looks doomed, ZCB early to ensure an 18-tick 50s proc"] },
        ]},
        { sizes: "3s", roles: "mage", title: "50s Proc", blocks: [
          { step: "Freeze", do: "Same freeze priority · tick fill on clump" },
          { step: "Push", do: "After freezing 4s: [Barrage] clump once → [ZCB Spec]", notes: ["After ZCB: pre-click clump to barrage again if crabs don't spawn."] },
        ]},
        { sizes: "3s", roles: "mage", title: "30s Proc", blocks: [
          { step: "Freeze", do: "Same freeze priority" },
          { step: "DPS", do: "[Scythe] until dead · if Bu-Ralos'd → [Claw] Maiden" },
          { warn: "Do NOT stand south of Maiden — you need to take venges off prayer" },
          "Can stack S2 with no 3s and eye fill to clump S2 in a 124 spawn",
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
        { sizes: "3s", roles: "rdps", title: "Notes", blocks: [
          { highlight: "Cast SBS before entering. Do NOT cast Death Charge before entering" },
          { highlight: "Venge off cooldown · flinch so MDPS can proc veng" },
          "Look at crab spawn before deciding which crabs to hit",
          "Be ready to flinch back on scythe EXP drop to reach N2 without losing ticks",
          "Swing on N1 if it spawns while deciding whether to hit N2",
          "On no-N1 + N2 spawn: can scythe N2 twice. Can also scythe N2 while standing next to boss on 2nd hit for 3rd scythe hitsplat on Maiden",
        ]},
        { sizes: "3s", roles: "rdps", title: "Entry", blocks: [
          { step: "Entry", do: "[Tbow] → [Elder Maul Spec] + Surge · summon thrall ASAP" },
          { step: "Setup", do: "On first scythe after Maiden attacks: SBS → Death Charge" },
          { step: "DPS", do: "[Scythe] Maiden until 70s" },
        ]},
        { sizes: "3s", roles: "rdps", title: "70s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure" },
          { step: "Push", do: "[ZCB Spec] right after hitting crabs — push for 15s 50s proc ideally" },
          { step: "DPS", do: "[Scythe] Maiden until 50s" },
        ]},
        { sizes: "3s", roles: "rdps", title: "50s Proc", blocks: [
          { highlight: "Prioritize damaging Maiden to push 18s 30s proc — melee is Dinhs'ing for Death Charge" },
          { step: "General", do: "Handle leaking 50s crabs → N2 (70s/50s crab) → [Scythe] Maiden · let melee handle south crabs", notes: ["Example: 50s proc with no N1, N2 + 70s S1 — scythe N2 twice."] },
        ]},
        { sizes: "3s", roles: "rdps", title: "30s Proc", blocks: [
          { step: "With melee claw", do: "Stay on Maiden · ignore N1" },
          { step: "1122 spawn", do: "[Scythe] N2 once · rescythe if above 20 HP" },
          { step: "No melee claw", do: "General crab procedure with MDPS" },
        ]},
        { sizes: "3s", roles: "mdps", title: "Notes", blocks: [
          { highlight: "Cast SBS before entering. Do NOT cast Death Charge before entering · venge off cooldown" },
          "Look at crab spawn before deciding which crabs to hit",
          "Be ready to flinch back on scythe EXP drop to reach N2 without losing ticks",
          "Swing N1 if it spawns while deciding whether to hit N2",
          "On no-N1 + N2 spawn: can scythe N2 twice. Can also scythe N2 next to boss on 2nd hit for 3rd hitsplat",
        ]},
        { sizes: "3s", roles: "mdps", title: "Entry", blocks: [
          { step: "Entry", do: "[Tbow] → [Elder Maul Spec] + Surge · summon thrall ASAP" },
          { step: "Setup", do: "On first scythe after Maiden attacks: SBS → Death Charge" },
          { step: "DPS", do: "[Scythe] Maiden until 70s proc" },
        ]},
        { sizes: "3s", roles: "mdps", title: "70s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure" },
          { step: "DPS", do: "[Scythe] Maiden until 50s" },
        ]},
        { sizes: "3s", roles: "mdps", title: "50s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure · Dinhs tile changes based on crab spawns", notes: ["Ideally Dinhs the 70s S1 at 24 as it walks in.", "Example — 18s 50s proc: scythe N1 → Dinhs S1 as it walks in."] },
          { step: "Push", do: "Kill remaining crabs → [Scythe] Maiden until 30s proc", notes: ["Death Charge for ZCB skip is important here."] },
        ]},
        { sizes: "3s", roles: "mdps", title: "30s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure" },
          { step: "ZCB regen", do: "[Claw] N1 · if no N1 and N2 leaking → [Claw] N2 instead" },
          { step: "1122 spawn", do: "[Claw] N1 → check N2 HP · if over 50 → [Scythe] with ranger" },
          { step: "Double DC", do: "General crab procedure → [ZCB Spec] → [Scythe] until dead" },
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
        /* 4s: rewritten 2026-12 in the TFA style. 3s and 5s below are still the old text */
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: 'mage', spec: '[ZCB Spec] on the down, as you run in' },
          { roles: 'mfrz', spec: '2× [BGS] on entry, with 1× [Scythe] in between' },
          { roles: ['rdps', 'mdps'], spec: '[Claw] on the down' },
        ]},
        { title: 'Entry', sizes: '4s', blocks: [
          { roles: ['mage', 'mfrz'], step: 'Pre', do: 'Eat your anglers on the way', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Eat your anglers on the way · red-X the door and Spellbook Swap', notes: ['Boost back to 118 if Maiden drained you.'] },
          { roles: 'rdps', step: 'Start', do: 'Go in 1st → 1× [Tbow] → wait until Bloat is halfway along the north or south wall → [Scythe] from behind him until he goes down' },
          { roles: 'mdps', step: 'Start', do: 'Go in 2nd → 4× [ZCB rag] → [Scythe] from in front of him until he goes down' },
          { roles: 'rdps', warn: "You are backnecking: watch the corners so you don't double fly {mdps}." },
          { roles: 'mdps', warn: "You are frontnecking: watch the corners so you don't double fly {rdps}." },
          { roles: 'mfrz', step: 'Timing', do: 'Clockwise: go in right away · counterclockwise: wait 1 tick', notes: ['Going in too early on counterclockwise gives your teammates flies.'] },
          { roles: 'mfrz', step: 'Start', do: 'Run in → [BGS] → 1× [Scythe] → [BGS] → behind the pillar → [ZCB rag] until he goes down' },
          { roles: 'mage', step: 'Start', do: '[ZCB rag] every 5 ticks until he goes down, using your phoenix necklaces', notes: ["Keep an eye on {mfrz}'s HP, and on whether their necklace has already procced."] },
          '**Phoenix Necklace Jingle** (RuneLite) plays a sound when your necklace procs.',
        ]},
        { title: 'Down', sizes: '4s', blocks: [
          { roles: 'mage', step: 'Down', do: '[ZCB Spec] as you run in → [Scythe] until dead' },
          { roles: 'mfrz', step: 'Down', do: '[Scythe] until dead' },
          { roles: ['rdps', 'mdps'], step: 'Down', do: '[Claw] → [Scythe] until dead' },
          { step: '<10%', do: 'His head starts moving: stay and finish him', notes: ['A tick-eat gives you one extra swing.'] },
          { warn: "Don't stay at 10% or higher. It only gets the team extra flies." },
        ]},
        { notSizes: "4s", title: "General Notes — All Roles", box: true, blocks: [
          "**Travel** Eat anglers on the way to free inventory space",
          "**Boost** Make sure you are 118 if drained at Maiden",
          "**SBS** Red-X the door on the way in and cast SBS",
          "**1D threshold** Stay if Bloat is below 10% when head starts moving — tickeat allows an extra swing",
          "**Plugin** Phoenix Necklace Jingle (RuneLite) — plays sound on neck proc",
        ]},
        { sizes: "3s", roles: "mage", title: "All roles enter together", blocks: [
          { step: "Entry", do: "[ZCB Auto] on corners" },
          { step: "Down", do: "4× [Scythe] → [Chally Spec]", notes: ["If late: 3× [Scythe] → [Chally] instead. Claw spec if further behind."] },
        ]},
        { sizes: "5s", roles: "mage", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · Mage write-up" },
        ]},
        { sizes: "3s", roles: ["mfrz", "rdps", "mdps"], title: "All roles enter together", blocks: [
          { step: "Entry", do: "[ZCB Auto] on corners" },
          { step: "Down", do: "4× [Scythe] → [Chally Spec]", notes: ["If late: 3× [Scythe] → [Chally]. Claw spec if further behind."] },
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
        /* 4s: rewritten 2026-12 in the TFA style. The sections below it are still the old text, for 3s and 5s */
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: ['mage', 'mfrz', 'mdps'], spec: '[ZCB Spec] the boss' },
          { roles: 'rdps', spec: '[BGS] the boss', more: { 'Under 15 damage': 'send a 2nd [BGS]' } },
        ]},
        { title: 'Notes', sizes: '4s', blocks: [
          { roles: 'mfrz', highlight: 'Splits: [Melee] › [Mage] › [r:Range]' },
          { roles: 'mdps', highlight: 'Splits: [Melee] › [r:Range] › [Mage]' },
          '**Pace:** aim for 2:50, or 2:52 with a less experienced team.',
          '**Radius Markers** or **Better NPC Highlight** shows where the smalls will split out of a big.',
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
          { step: '19', do: '[Prefire] south mage big, but not on its 1st or 2nd tick' },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'mage', blocks: [
          { step: '20', do: '2× [Ayak] south big → [Scythe] if it lives', notes: ['It has to die.'] },
          { step: '21', do: '[Barrage] west' },
          { step: '22', do: '[Prefire] east big on its 1st tick → [Tbow] west big as it flashes range', notes: [
            'If the east big lives, stay on it.',
            'The west big is worth more than smalls: those expire before they can stall you.' ] },
          { highlight: 'From here, only hit smalls from W23 or later.' },
          { step: '23', do: '[Ayak] east big → path south, filling 5 ticks on the way', notes: ['Mage splits in the west first.', '[Ayak] W23 south if {rdps} leaves it alive.'] },
          { step: '24', do: '[Ayak] south big until dead', notes: ['If it takes more than one hit, path through the middle between hits or you will be late for W25.'] },
          { step: '25', do: '[Prefire] east big on its 1st tick → again if it lives → fill up to 6 ticks on the west side' },
          { step: '26–27', do: '[Ayak] both west bigs until dead', notes: [
            'W26 dies in one hit: [Ayak] once in the room, then W27 until dead.',
            'W26 lives: hit it once more, then W27 until dead.',
            'Being 1 tick late to W26 is fine.' ] },
          { warn: "Don't help {mfrz} with their bigs." },
          { step: '28–30', do: 'Splits → [Prefire] W30 east mage big on its 1st tick → stay until dead', notes: ['Hit the W28 east mage if it walks into the room.', 'Queue your attack while you wait for the W30 big.'] },
          { step: '31', do: '[Prefire] east small', notes: ['It always walks to the NE pillar. If it will form a barrage clump, leave it.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mage', blocks: [
          { step: 'Prio', do: '[Barrage] clumps, formed or forming › mages south › mages north' },
          "Watch what {mfrz} is hitting so you don't double up.",
        ]},

        /* 4s NFrz */
        { title: 'Early Waves', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '1–4', do: '[Mage] W1 south → W3 east → W4 south big until dead' },
          { step: '5', do: '[Mage] east → [Melee] W4 east → smalls and splits' },
          { step: '6', do: '[Melee] east big until dead' },
          { step: '7', do: '[Melee] east' },
          { step: '8', do: 'East side and the splits from your W6 big' },
          { step: '9', do: '[Mage] east' },
          { step: '10', do: '[Tbow] east range big on its 1st tick → [BP] range small', notes: ['If the big lives, [BP] that instead.'] },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '11', do: '[Barrage] east mages → range big splits → any mages left' },
          { step: '12', do: '[Scythe] east melee doubles', notes: ['Click the south one for the bigger hit. Sulphur if any live.'] },
          { step: '13–14', do: '[Scythe] east melee big until dead → smalls and splits' },
          { step: '15', do: '[Mage] east', notes: ['Melee splits first if some are near you.'] },
          { step: '16', do: '[Mage] east', notes: ['Skip it if it makes you late for W17.'] },
          { step: '17', do: '[Prefire] east mage big on its 1st tick → stay until dead' },
          { step: '18', do: 'Splits' },
          { step: '19', do: '[Prefire] west mage big, but not on its 1st or 2nd tick → [BP] W18 → [Ayak] W19s', notes: ['Too early and its splits can cause a stall.'] },
          { highlight: 'If 2 or more W17s got into the room, hit smalls instead of prefiring W19, so W20 does not stall.' },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'mfrz', blocks: [
          { step: '20', do: '[Scythe] east melee big as it enters', notes: ['You can [BP] it once first.'] },
          { step: '21', do: 'Splits → be ready for W22 east' },
          { step: '22', do: '[Prefire] east big on its 1st tick', notes: ['Lives: stay on it.', 'Dies: [Tbow] west big as it flashes range.'] },
          { step: '23', do: '[Prefire] east big on its 1st tick', notes: ['Lives: stay on it.', 'Dies: go straight to the W22 east big splits.'] },
          { highlight: 'From here, ignore smalls from W22 or earlier. They explode before they can stall you.' },
          { step: '24', do: '[Scythe] east melee big on its 1st tick', notes: ['It takes a while to enter: hit splits from W23 or later while you wait.', 'You can fit 1× [BP] before the scythe, as splits come out.'] },
          { step: '25', do: 'W24 big until dead → fill 6 ticks on splits', notes: ['If {mage} leaves the W25 east big alive, [Ayak] it in the room, then prefire W26.'] },
          { step: '26–27', do: '[Prefire] both east mage bigs until dead', notes: [
            'W26 dies in one hit: fill in the room, then hit W27.',
            'W26 lives: hit W27 twice, then back to W26.' ] },
          { step: '28–29', do: '[Prefire] east lane, north W28 and W29 → [Melee] south W28 as it enters, and north W29 if it lived', notes: ['You can skip the melee part and start cleanup. Kill north W29 before it flashes mage.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mfrz', blocks: [
          { step: 'Splits', do: 'Go where nylos are still alive', notes: ['W31 east is for {mage}, W31 west is for {rdps}.'] },
          { step: 'Few mages', do: '{mage} takes them. Clear the rest, and range if you need to' },
          { warn: "Don't break up barrage clumps. {mage} takes those." },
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
            'Earliest hit is 1 tick after it enters the room. It does not have to be tick perfect.',
            'The aim is to have its splits come out after the W14 check.',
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
            'If it lives, leave it until it is in the room and on someone, or W19 stalls.',
            'Hit the W18 bigs in the room 1 tick before the W19 mage bigs in the lanes flash melee.',
            'If the room is full, focus on smalls.' ] },
          { step: '19', do: 'W18 range bigs until dead', notes: ['All dead: help with any W19 mage bigs before your next prefire.'] },
        ]},
        { title: 'Post-Cap', sizes: '4s', roles: 'rdps', blocks: [
          { step: '20', do: '[Tbow] west big in the lane as it flashes range → fill 6–8 ticks', notes: ['Good time to Spellbook Swap for a [Thrall].'] },
          { step: '21', do: '[Chin] east range doubles → fill', notes: ['10 ticks to fill if you chinned on their 1st tick.'] },
          { step: '22', do: 'Hug the gate · [Tbow] west big in the lane as it flashes range → move south', notes: ['You can fit 1× [Asc. crossbows] before W23, but hugging the gate matters more than old splits.'] },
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
          { step: '1', do: 'West, doubled with {rdps}' },
          { step: '2', do: 'East → [Melee] south' },
          { step: '3', do: '[Melee] west' },
          { step: '4–5', do: '[BP] west range small and big with {rdps} → [Melee] W5 south' },
          { step: '6–7', do: 'West big splits → [Tbow] W7 south big', notes: ['Then clear what is left in the south lane.', 'If everything is dead, back up the W6 east big with [Scythe].'] },
          { step: '8', do: '[Prefire] west mage big on its 1st tick' },
          { step: '9', do: '[Tbow] west range big' },
          { step: '10', do: 'Splits' },
        ]},
        { title: 'Mid Waves', sizes: '4s', roles: 'mdps', blocks: [
          { step: '11', do: '[Prefire] west mage big on its 1st tick → stay until dead', notes: ['Skip it if the room is full.'] },
          { step: '12', do: '[Scythe] west melee doubles', notes: ['Be ready to back up the W12 big if {rdps} leaves it alive.'] },
          { step: '13', do: '[Melee] south', notes: ['If there are no melees in the room yet, [BP] the west ranger first.'] },
          { step: '14', do: '[Melee] west' },
          { step: '15–16', do: '[BP] west range small in the lane → [Melee]' },
          { step: '17', do: '[Prefire] west mage big on its 1st tick → again if it lives' },
          { step: '18', do: 'Splits' },
          { step: '19', do: '[Prefire] west mage big, but not on its 1st or 2nd tick', notes: ['Too early and its splits can cause a stall.'] },
          { highlight: 'If 2 or more W17s got into the room, hit smalls instead of prefiring W19, so W20 does not stall.' },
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
            'Wait at least 7 ticks between the two scythes, or the W26 splits come out too early.',
            'With your metronome synced to the room, click the W26 big on tick 3.' ] },
          { highlight: 'Stay south from here on.' },
          { step: '27–28', do: 'Clear the room', notes: ['Watch the W28 south flashers. If {rdps} leaves the east one alive, it enters as melee: kill it fast.'] },
          { step: '29', do: '[Scythe] south big on its 1st tick in the room', notes: ['If that W28 flasher is still alive, kill it after the big so it does not change style.'] },
          { step: '30', do: '[Scythe] south melee doubles until both are dead' },
          { warn: "Don't leave a W30 double alive." },
          { step: '31', do: 'Splits from W30 west range and W30 east mage', notes: ['If they head south, they come before everything else.'] },
        ]},
        { title: 'Cleanup', sizes: '4s', roles: 'mdps', blocks: [
          { step: 'Prio', do: '[Melee] › [r:Range] › [Mage]' },
          { warn: "Don't break up a big chin clump, and leave the W31s to {rdps} and {mage}." },
        ]},
        { notSizes: "4s", roles: "mage", title: "Boss Specs", box: true, blocks: [
          "**Boss** BGS · re-BGS if hit <15",
          "**Boss** If only 1 BGS: sip surge → ZCB",
        ]},
        { notSizes: "4s", roles: "mage", title: "Early Waves", blocks: [
          { step: "1–4", do: "[Ayak] south W1 · west W2 · east W3 · south big W4", notes: ["Commit to W4 south big until dead."] },
          { step: "5", do: "[Ayak] east · hit splits" },
          { step: "6", do: "[Ayak] west" },
          { step: "7", do: "[Ayak] south", notes: ["If instakilled small — help with south range big."] },
          { step: "8", do: "[Ayak] west mage big (1st tick) · commit until dead" },
          { step: "9", do: "[Tbow] west range big · [BP] commit", notes: ["If W8 didn't die — stay on it and BP W9 instead. Clean smalls when big is dead."] },
          { step: "10", do: "Clear splits", notes: ["If west rangers still alive after ranger chins — BP them twice before next prefire."] },
        ]},
        { notSizes: "4s", roles: "mage", title: "Mid Waves", blocks: [
          { step: "11", do: "[Ayak] west mage big (1st tick) · commit until dead" },
          { step: "13", do: "[Ayak] west · hit splits", notes: ["If melee doesn't kill west ranger and no mages to hit — BP it before next prefire."] },
          { step: "14", do: "[Ayak] west · [Ayak] south small" },
          { step: "15", do: "[Ayak] south", notes: ["If instakilled — can ayak W16 east, but don't prio over smalls."] },
          { step: "17", do: "[Ayak] south big (1st tick) · commit until dead" },
          { step: "18", do: "Clean smalls + leftover W17s · prio south then west" },
          { step: "19", do: "[Prefire] W19 big", notes: ["Do **not** 1st or 2nd tick — delay is required."] },
        ]},
        { notSizes: "4s", roles: "mage", title: "Post-Cap", blocks: [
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
        { notSizes: "4s", roles: "mage", title: "Cleanup", blocks: [
          { step: "—", do: "Prio mages south over north · hunt barrage clumps", tips: [{ highlight: "Barrage clumps are your main priority — NFrz should not be barraging" }, "Watch NFrz closely — don't double up on targets", "W31 west = NFrz's job. If NFrz is busy or almost no mages left — it's yours", "If W31 west will form a barrage — yours regardless"] },
        ]},
        { notSizes: "4s", roles: "mfrz", title: "Specs", box: true, blocks: [
          "**W1** Volatile spec south mage small",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
          "**Prio** Melee › Mage › Range on splits",
        ]},
        { notSizes: "4s", roles: "mfrz", title: "Early Waves", blocks: [
          { step: "1–4", do: "[Volly Spec] south W1 · [Mage] east W3 · [Mage] south big W4", notes: ["Stay on W4 south big until dead."] },
          { step: "5", do: "[Mage] east · [Melee] W4 east", notes: ["Clean surviving smalls and splits until next wave."] },
          { step: "6", do: "[Melee] east big", notes: ["Stay on it if not dead."] },
          { step: "7", do: "[Melee] east" },
          { step: "8", do: "Clean east side + splits from W6/7 big" },
          { step: "9", do: "[Mage] east" },
          { step: "10", do: "[Tbow] east range big (1st tick) · [BP] small range", notes: ["If big didn't die — BP the big instead."] },
        ]},
        { notSizes: "4s", roles: "mfrz", title: "Mid Waves", blocks: [
          { step: "11", do: "[Barrage] east mages", notes: ["Clean W10 range big splits + finish any surviving mages."] },
          { step: "12", do: "[Scythe] east melee doubles", notes: ["Click south small for bigger hitsplat. Sulphur if smalls survive."] },
          { step: "13–14", do: "[Scythe] east melee big", notes: ["Stay on if not dead. Clean smalls/splits."] },
          { step: "15", do: "[Mage] east · prio melee splits nearby" },
          { step: "16", do: "[Mage] east", notes: ["Skip if it would make you late to W17 prefire."] },
          { step: "17", do: "[Prefire] east mage big (1st tick)", notes: ["Stay on if not dead."] },
          { step: "18", do: "Clean splits" },
          { step: "19", do: "[Prefire] west mage big", notes: ["Do **not** 1st or 2nd tick — splits come out too early and can stall.", "After hitting it: BP fill on W18, then back to ayaking W19s."], tips: [{ highlight: "If 2+ W17s entered the room, hit smalls instead of prefiring W19 to avoid stalling W20" }] },
        ]},
        { notSizes: "4s", roles: "mfrz", title: "Post-Cap", blocks: [
          { step: "20", do: "[BP] → [Scythe] east melee big on entry" },
          { step: "21", do: "Clean splits · ready for W22 east prefire" },
          { step: "22", do: "[Prefire] east big (1st tick)", notes: ["Stays alive → stay on it. Dies → [Tbow] west big as it flashes."] },
          { step: "23", do: "[Prefire] east big (1st tick)", notes: ["Stays alive → stay on it. Dies → jump W22 east big splits immediately. Prio melee › mage › range."], tips: [{ highlight: "From here: ignore all W22 and below smalls — they auto-explode before stalling" }] },
          { step: "24", do: "[Scythe] east melee big (1st tick)", notes: ["Big takes time to enter — focus W23+ splits while waiting. 1 BP fill when splits come out before the scythe."] },
          { step: "25", do: "6 tick fill window after W24 scythe", tips: ["Stay on W24 if it survived", "Backup W25 east if mager misses: Ayak in room → prefire W26", "Fill 6 ticks on splits", "Advanced: fill once → BP splits from W25 big once → prefire W26"] },
          { step: "26–27", do: "[Prefire] east mage bigs — both must die ASAP", tips: ["Kill W26 1st hit → fill room → hit W27", "W26 survives → double hit W27 → back to W26"] },
          { step: "28–29", do: "[Prefire] north W28 + W29", notes: ["When south W28 enters room → [melee] it. If north W29 survived prefire → melee that too.", "Can skip melee and head west for cleanup instead — but kill north W29 before it flashes mage."] },
        ]},
        { notSizes: "4s", roles: "mfrz", title: "Cleanup", blocks: [
          { step: "—", do: "Continue killing splits", tips: ["Don't destroy barrage clumps — mage will handle those", "If few mages remain, mager handles it — clean north, **ranging is fine!**", { highlight: "W31 west is yours · W31 east is mager's" }, "If W31 west will clump into a barrage — don't hit it. Prioritize something else if no mages left"] },
        ]},
        { notSizes: "4s", roles: "rdps", title: "Specs", box: true, blocks: [
          "**W8** ZCB spec west mager → Death Charge",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
        ]},
        { notSizes: "4s", roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "Nylocas · RDPS wave write-up" },
        ]},
        { notSizes: "4s", roles: "mdps", title: "Specs", box: true, blocks: [
          "**W9** ZCB spec west range big → Death Charge",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
          "**Prio** Melee › Range › Mage on splits",
        ]},
        { notSizes: "4s", roles: "mdps", title: "Early Waves", blocks: [
          { step: "1", do: "[m:West] — double with ranger" },
          { step: "2", do: "[m:East] then [m:South melee]" },
          { step: "3", do: "[m:West melee]" },
          { step: "4–5", do: "[BP] west small + big range · [Scythe] W5 south melee", notes: ["Help ranger on west, then move for south melee."] },
          { step: "6–7", do: "Clean west big splits · [Tbow] prefire W7", notes: ["Clean up south lane if nylos remain. If clear, backup [Scythe] W6 east big."] },
          { step: "8", do: "[Prefire] west mage big (1st tick)" },
          { step: "9", do: "[ZCB Spec] west range big → Death Charge" },
          { step: "10", do: "Clean splits" },
        ]},
        { notSizes: "4s", roles: "mdps", title: "Mid Waves", blocks: [
          { step: "11", do: "[Prefire] west mage big (1st tick)", notes: ["Stay on it if not dead. Skip prefire if room is full of nylos."] },
          { step: "12", do: "[Scythe] west melee doubles", notes: ["Be ready to backup W12 big if ranger noodled."] },
          { step: "13", do: "[Melee] south", notes: ["If no melees in room, BP west ranger first before dealing with south."] },
          { step: "14", do: "[Melee] west" },
          { step: "15–16", do: "[BP] west small ranger in lane → [melee]" },
          { step: "17", do: "[Prefire] west mage big (1st tick)", notes: ["Hit twice if it doesn't die on 1st hit."] },
          { step: "18", do: "Clean splits" },
          { step: "19", do: "[Prefire] west mage big", notes: ["Do **not** 1st or 2nd tick — splits come out too early and can stall."], tips: [{ highlight: "If 2+ W17s entered the room, hit smalls instead of insta-prefiring W19 to avoid stalling W20" }] },
        ]},
        { notSizes: "4s", roles: "mdps", title: "Post-Cap", blocks: [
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
        { notSizes: "4s", roles: "mdps", title: "Cleanup", blocks: [
          { step: "—", do: "Prio: [Melee] › [r:Range] › [Mage]", tips: ["Don't destroy a big chin clump", "Don't BP the W31 smalls — ranger prioritizes those"] },
        ]},
      ],
    },

    /* ── Sotetseg ──────────────────────────────────────────────────── */
    {
      id: "sotetseg", art: 'images/tob/sotetseg.webp', focus: '22% 70%', thumb: 'images/tob/sotetseg-thumb.webp',
      title: ["", "Sotetseg"], icon: "👁", group: "Rooms",
      sections: [
        /* 4s: rewritten 2026-12 in the TFA style. 3s and 5s below are still the old text */
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: 'mage', spec: '[Elder Maul] on P1 and P3' },
          { roles: 'mfrz', spec: 'Hit Sotetseg once → [BGS] for each maul that missed', more: {
              '1 maul landed': '1× [BGS]',
              '0 landed': '2× [BGS]',
              'P3, no backup needed': '[Claw] with 50 spec or more' } },
          { roles: 'rdps', spec: '[Elder Maul] on P2 and P3' },
          { roles: 'mdps', spec: '[Elder Maul] on P1 and P2' },
        ]},
        { title: 'Entry', sizes: '4s', blocks: [
          { roles: ['rdps', 'mdps'], step: 'Pre', do: 'Spellbook Swap before entering' },
          { roles: 'rdps', step: 'Start', do: 'Prefire with [Tbow] on accurate → [Scythe] → [Thrall]' },
          { roles: 'mdps', step: 'Start', do: 'Prefire with [Tbow] on rapid → [Scythe] → [Thrall]' },
          { roles: ['mage', 'mfrz'], step: 'Start', do: 'Prefire with [Tbow] on rapid → [Scythe]' },
          { roles: ['mage', 'rdps', 'mdps'], warn: "If your maul is late, don't send it. {mfrz} is already backing it up." },
          { roles: ['rdps', 'mdps'], step: 'Venge', do: 'As often as you can', notes: ['Heal Other a teammate under 50 HP so they can take theirs.'] },
          { roles: ['rdps', 'mdps'], step: 'Death ball', do: 'If you have it and no tick-eat, stall with Spellbook Swap until you are Heal Othered', notes: ['If the other Lunar has it, Heal Other them.'] },
        ]},
        { title: 'Maze', sizes: '4s', blocks: [
          { step: 'Right side', do: 'Run right away' },
          { step: 'Left side', do: 'Wait 2 ticks on the 1st tile, not the 3rd → run' },
          { step: 'On the way', do: 'Eat sharks so you can take Venges next phase' },
          { roles: 'mage', tip: 'Equip your [Elder Maul] in the maze before P3.' },
          { roles: 'rdps', tip: 'Equip your [Elder Maul] in both mazes.' },
          { roles: 'mdps', tip: 'Equip your [Elder Maul] in the maze before P2.' },
          { step: 'End', do: 'Everyone steps off on tick 3', notes: ['You can then attack Sotetseg on the first available tick.'] },
          'Tiles to run to: to be added.',
        ]},
        { notSizes: "4s", title: "General — All Roles", box: true, blocks: [
          "**Entry** SBS before entering the room",
          "**Prefire** Ranger: accurate [Tbow] or [ZCB rag] · everyone else: rapid [Tbow]",
        ]},
        { sizes: "3s", roles: "mage", blocks: [
          { maul: "13", label: "Elder Maul" },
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
        { sizes: "3s", roles: "rdps", blocks: [
          { maul: "23", label: "Elder Maul" },
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { maul: "2nd Backup", label: "Elder Maul" },
        ]},
        { sizes: "5s", roles: "rdps", title: "2nd Backup Role", blocks: [
          { highlight: "If both melees land P1 maul — [ZCB Spec] instead" },
        ]},
        { sizes: "3s", roles: "mdps", blocks: [
          { maul: "12", label: "Elder Maul" },
        ]},
        { sizes: "5s", roles: "mdps", blocks: [
          { maul: "M1: 12  ·  M2: 13", label: "Elder Maul" },
        ]},
        { notSizes: "4s", title: "General Combat", blocks: [
          { step: "Setup", do: "Summon thrall after first [Scythe]" },
          { step: "Veng", do: "Veng as much as possible" },
          "Lunar roles can **Heal Other** to let others take venges if below 50 HP",
          "If another lunar has the death ball and lacks tickeats — they can stall with SBS, Heal Other them to save",
          { warn: "If your hammer is late — do NOT send it. Mager will backup the missed maul" },
        ]},
        { notSizes: "4s", title: "Maze", blocks: [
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
        /* 4s: rewritten 2026-12 in the TFA style. 3s and 5s below are still the old text */
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { roles: 'mage', spec: '1× [Elder Maul] → 1× [Ralos]' },
          { roles: 'mfrz', spec: '1× [Scythe] → 1× [Ralos] → [Claw] after the screech', more: {
              'Defence over 25': '1× [Scythe] → backup [Ralos], and no [Claw]' } },
          { roles: ['rdps', 'mdps'], spec: '1× [Elder Maul] → [Claw] after the screech', more: {
              '0 mauls landed': 'a 2nd [Elder Maul] instead of the [Claw]' } },
        ]},
        { title: 'P1 — Exhumed', sizes: '4s', blocks: [
          { step: 'Start', do: 'Go to your Sotetseg corner' },
          { step: '1st', do: 'Exhumed outside your corner: nudge toward the middle' },
          { step: '2nd', do: 'The closer of the two players who nudged takes it' },
          { step: 'Swap', do: 'The player on the older exhumed takes over the corner that was left empty' },
        ]},
        { title: 'P3 — 22121', sizes: '4s', blocks: [
          { highlight: 'Each number is how many times you [Scythe] before he turns: 2, 2, 1, 2, 1, then repeat.' },
          { step: 'Hit 1', do: '**22121** right away' },
          { step: 'Hit 2', do: '**21** → **22121**' },
          { step: 'Hit 3', do: '**2121** → **22121**' },
          { step: 'Hit 4 (rag hit)', do: '[Claw] spec or scratch → **2121** → **22121**', notes: ['The claw is part of the first **2**.'] },
          { step: 'Hit 5', do: '[BP] → **21** → **22121**, same as Hit 2', notes: ['The blowpipe is part of the first **2**.'] },
        ]},
        { sizes: "3s", title: "P1 Exhumed", blocks: [
          { step: "Setup", do: "Form a triangle" },
        ]},
        { sizes: "3s", roles: ["mage", "mdps"], title: "Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul] · 1× [BGS] (1:1)" },
        ]},
        { sizes: "3s", roles: "mfrz", blocks: [
          { placeholder: "NFrz role not in 3s", text: "Use Mage role instead" },
        ]},
        { sizes: "3s", roles: "rdps", title: "Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul] · [Scythe] (1:0)", notes: ["If 0 or 1 mauls hit after your first hit — 1 more [Scythe] before BGS. If 2 mauls hit — [BGS]. If 3 mauls hit — hold BGS, only re-BGS if def > 25."] },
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
        { notSizes: "4s", title: "P3 — 22121 Pattern", blocks: [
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
           Raid Analysis project's mechanics/verzik notes (Boak, ducktank, tanking), confirmed by the user 2026-12-14 */
        { title: 'Spec', sizes: '4s', box: true, blocks: [
          { spec: '[Dawnbringer] on your P1 ticks + Surge → [Claw] for the P2 skip → [Claw] as your last hit of webs in P3' },
        ]},
        { title: 'P1', sizes: '4s', blocks: [
          { roles: ['mage', 'mfrz', 'rdps'], step: 'Pre', do: 'Pray mage and Piety' },
          { roles: 'mdps', step: 'Pre', do: 'Pray mage and Piety · wear Lightbearer from the start' },
          { roles: ['rdps', 'mdps'], step: 'Thrall', do: 'Melee [Thrall] → Spellbook Swap again' },
          { highlight: 'The numbers are room ticks. Every [Dawnbringer] spec has to be tick perfect. The scythes can drift.' },
          { roles: 'mage', step: '1', do: '[Dawnbringer] + Surge → drop it for {mdps}' },
          { roles: 'mage', step: '5–15', do: '3× [Scythe]: 5, 10, 15' },
          { roles: 'mage', step: '19', do: 'Behind the pillar → [Ayak] on 20' },
          { roles: 'mage', step: '23–38', do: '4× [Scythe]: 23, 28, 33, 38' },
          { roles: 'mage', step: '43–47', do: '2× [Dawnbringer]: 43, 47 → drop it for {mdps}' },
          { roles: 'mage', step: '51+', do: '[Scythe] until dead: 51, 56, 61' },
          { roles: 'mdps', step: '1', do: '[Scythe]' },
          { roles: 'mdps', step: '6', do: '[Dawnbringer] → drop it for {rdps}' },
          { roles: 'mdps', step: '10–15', do: '2× [Scythe]: 10, 15' },
          { roles: 'mdps', step: '19', do: 'Behind the pillar → [Ayak] on 20' },
          { roles: 'mdps', step: '23–33', do: '3× [Scythe]: 23, 28, 33' },
          { roles: 'mdps', step: '38', do: '[Dawnbringer] + Surge → drop it for {mage}' },
          { roles: 'mdps', step: '42–47', do: '2× [Scythe]: 42, 47' },
          { roles: 'mdps', step: '52–56', do: '2× [Dawnbringer]: 52, 56 → [Scythe] on 60' },
          { roles: 'rdps', step: '1–6', do: '2× [Scythe]: 1, 6' },
          { roles: 'rdps', step: '11', do: '[Dawnbringer] + Surge → drop it for {mfrz}' },
          { roles: 'rdps', step: '15', do: '[Scythe]' },
          { roles: 'rdps', step: '19', do: 'Behind the pillar → 2× [Asc. crossbows]: 20, 22' },
          { roles: 'rdps', step: '24', do: '[Scythe]' },
          { roles: 'rdps', step: '29–33', do: '2× [Dawnbringer]: 29, 33 → drop it for {mdps}' },
          { roles: 'rdps', step: '37+', do: '[Scythe] until dead: 37, 42, 47, 52, 57' },
          { roles: 'mfrz', step: '1–11', do: '3× [Scythe]: 1, 6, 11' },
          { roles: 'mfrz', step: '16', do: '[Dawnbringer] + Surge' },
          { roles: 'mfrz', step: '19', do: 'Behind the pillar → 2× [Dawnbringer]: 20, 24 → drop it for {rdps}' },
          { roles: 'mfrz', step: '28+', do: '[Scythe] until dead: 28, 33, 38, 43, 48, 53, 58' },
          { step: 'HP', do: 'Brew after every hit you take', notes: ['Max hit is 68. Leave a gap in your potions when you need to drink Surge.'] },
        ]},
        { title: 'P2', sizes: '4s', blocks: [
          { step: 'Pre', do: 'Restore to 99 → Divine super combat to 118' },
          { roles: 'rdps', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers' },
          { roles: 'mdps', step: 'Spells', do: '[Thrall] → Venge yourself and the freezers → [Death Charge]', notes: ['The purple crab is your [Death Charge] kill.'] },
          { step: 'Side', do: '2 players west, 2 east' },
          { step: 'Cycle', do: '[Scythe] diagonally from 2 tiles back: 3 ticks next to her → step back on the tick she hits melee', notes: ['Keep this timing all phase. Boak is built on it.'] },
        ]},
        { title: 'P2 — West Boak', sizes: '4s', blocks: [
          { step: 'Wait', do: 'Cycle from tile **0** until crabs spawn' },
          { step: '1', do: 'Crabs spawn: tile **1** → [Scythe] → wait 1 tick' },
          { step: '2–4', do: 'Tile **2** → **3** → **4**, one per tick → [Scythe] → wait 1 tick' },
          { step: '5–6', do: 'Tile **5** → [Scythe] → finish on **6**' },
          'Tiles: to be added.',
        ]},
        { title: 'P2 — East Boak', sizes: '4s', blocks: [
          { step: 'Wait', do: 'Cycle from the north-east tile **0** until crabs spawn' },
          { step: '1', do: 'Crabs spawn: tile **1** → [Scythe] → wait 2 ticks' },
          { warn: "Don't leave tile 1 early. It is the most common mistake on this side." },
          { step: '2–3', do: 'Tile **2** → **3**, one per tick → [Scythe] → wait 1 tick' },
          { step: '4–5', do: 'Tile **4** → **5** → [Scythe]', notes: ['Check where you are in her cycle. You may have to step back right away.'] },
          'Only works if the west side does its Boak too. Tiles: to be added.',
        ]},
        { title: 'P2 — Reds Skip', sizes: '4s', blocks: [
          { highlight: 'The goal is to kill P2 with only one set of red crabs.' },
          { step: 'Bouncetech', do: "Your 2nd hit after the reds spawn: stay next to her instead of stepping out", notes: ['One player gets bounced. The other three gain a hit they would have missed.'] },
          { step: 'Spec', do: '1× [Claw] on Verzik' },
          { step: 'Over 4%', do: 'She will not die in time: last [Scythe] on a red crab', notes: ['This gives up the skip, but she heals less.'] },
          { roles: ['mage', 'mfrz'], step: '2nd reds', do: 'Leave them to {rdps} and {mdps} for [Death Charge]' },
          { roles: ['rdps', 'mdps'], step: '2nd reds', do: 'Kill them for [Death Charge]. The freezers leave them to you' },
        ]},
        { title: 'P2 — Spellbook Swap', sizes: '4s', roles: ['rdps', 'mdps'], blocks: [
          { step: 'Item', do: 'Drop an item 2 tiles from Verzik → on the hit you would skip, red-X it and cast while you walk', notes: ['Walk for this, then turn run back on for Boak.'] },
          { step: 'Horse SBS', do: 'After your 2nd [Scythe] of the cycle, click back → click Verzik and cast on the same tick' },
        ]},
        { title: 'P3', sizes: '4s', blocks: [
          { step: 'Start', do: 'Spread out until she picks a tank → tank goes east, everyone else stacks north' },
          { step: 'Potions', do: 'Brew → super combat whenever you can, 1 brew dose at a time' },
          { roles: ['rdps', 'mdps'], step: 'Venge', do: 'Take it with prayer off when you can', notes: ['Brews lower your Magic too far to cast it: restore before it comes off cooldown.', 'Spellbook Swap right after your 1st [Scythe] of P3.'] },
          { roles: ['mage', 'mfrz'], step: 'Venge', do: 'If a teammate Venged you, take the hit with prayer off when you can' },
          { step: 'Webs', do: '[Scythe] the whole way → [Claw] as your last hit', notes: ['The shorter hit sets up the pogtank. No spec: [Scythe] instead.'] },
          { step: 'Yellows', do: 'Aim to kill her before they spawn', notes: ['If they do, tick-eat with hard food. You can attack again right away.'] },
        ]},
        { title: 'P3 — Non-Tank Boak', sizes: '4s', blocks: [
          { step: '1', do: 'Stack on tile **1**, north of her and west of the carpet' },
          { step: '2', do: '2 ticks after the crabs start moving: tile **2** → wait for your [Scythe]' },
          { warn: "Don't move early. Late costs you 7 damage, early hits the whole stack." },
          { step: '3–4', do: 'Tile **3** → **4** → [Scythe]' },
          { step: '5–6', do: 'Back to **5** (the same tile as 1) → finish on **6** (the same tile as 2)' },
          'Tiles: to be added.',
        ]},
        { title: 'P3 — Ducktank', sizes: '4s', blocks: [
          { step: 'Tank', do: 'Stand on the **duck** tile east of her · step under her every time she attacks, every 7 ticks', notes: ['Done right, she never moves. If she does, the stack in the north gets hit by crabs.'] },
          { step: '1', do: '2 ticks after the crabs start moving: tile **1** → [Scythe]' },
          { step: '2–3', do: 'Tile **2** → **3** → drag her to the **3t** tile' },
          { step: 'Fill', do: 'Before webs: [Ayak], or eat a shark' },
          'Tiles: to be added.',
        ]},
        { title: 'P3 — Pogtank', sizes: '4s', blocks: [
          { step: 'Tornados', do: 'Her cycle drops to 5 ticks: [Scythe] → run around her → step under on the 4th tick', notes: ['Non-tanks can do it too. It keeps you away from your tornado.'] },
          { step: 'Green ball', do: 'She takes 7 ticks for that attack: wait 2 extra ticks before you step under' },
          { step: 'Meleed', do: 'As you scythe: you are 1 tick early, so wait 1 tick at her corner before you step under' },
        ]},
        { notSizes: "4s", roles: "mage", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · Mage write-up" },
        ]},
        { notSizes: "4s", roles: "mfrz", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · NFrz write-up" },
        ]},
        { notSizes: "4s", roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · RDPS write-up" },
        ]},
        { notSizes: "4s", roles: "mdps", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · MDPS write-up" },
        ]},
      ],
    },
  ],
});
