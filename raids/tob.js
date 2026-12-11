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
    '3s': { label: 'Trio', roles: ['mage', 'rdps', 'mdps'] },
    '4s': { roles: ['mage', 'mfrz', 'rdps', 'mdps'],          labels: { mage: 'SFrz' } },
    '5s': { roles: ['mage', 'mfrz', 'rdps', 'mdps', 'mdps2'], labels: { mage: 'SFrz', mdps: 'MDPS 1' } },
  },
  roleFallback: { mdps2: 'mdps' },

  rooms: [

    /* ── Maiden ────────────────────────────────────────────────────── */
    {
      id: "maiden", art: 'images/tob/maiden.webp', focus: '50% 8%', thumb: 'images/tob/maiden-thumb.webp',
      title: ["Maiden", "of Sugadinti"], nav: "Maiden", icon: "⚔", group: "Rooms",
      sections: [
        { sizes: "3s", roles: "mage", title: "Trio — Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] + Surge → [Tbow] (accurate)", notes: ["This puts you 2 ticks behind ranger/mdps — projectile travel time means your hit lands the same tick as the scythes, critical for consistent procs."] },
        ]},
        { sizes: "3s", roles: "mage", title: "Trio — 70s Proc", blocks: [
          { step: "Freeze", do: "Prio: S1 → S2 → N2", notes: ["If no S1 and S2 exists — first tick the S2. Ping teammates if late.", "If no S1 and no S2 — freeze N2 a tick late and eye fill."] },
          { step: "DPS", do: "[Tbow] until 50s proc", tips: ["If 50s looks doomed, ZCB early to ensure an 18-tick 50s proc"] },
        ]},
        { sizes: "3s", roles: "mage", title: "Trio — 50s Proc", blocks: [
          { step: "Freeze", do: "Same freeze priority · tick fill on clump" },
          { step: "Push", do: "After freezing 4s: [Barrage] clump once → [ZCB Spec]", notes: ["After ZCB: pre-click clump to barrage again if crabs don't spawn."] },
        ]},
        { sizes: "3s", roles: "mage", title: "Trio — 30s Proc", blocks: [
          { step: "Freeze", do: "Same freeze priority" },
          { step: "DPS", do: "[Scythe] until dead · if Bu-Ralos'd → [Claw] Maiden" },
          { warn: "Do NOT stand south of Maiden — you need to take venges off prayer" },
          "Can stack S2 with no 3s and eye fill to clump S2 in a 124 spawn",
        ]},
        { sizes: "4s", roles: "mage", title: "4s — Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] → [Tbow] (accurate) → rapid bow until proc", notes: ["Sip surge pot immediately after Ralos spec. Use TOB Predicted Hit plugin."] },
        ]},
        { sizes: "4s", roles: "mage", title: "4s — 70s Proc", blocks: [
          { step: "Freeze", do: "Delay 1t → freeze N1 → freeze S2", notes: ["If no N1 — ice rush S2. Move 2 tiles closer after delay so bow projectile still lands on tick with scythes."] },
          "If MFrz is late — catch 3s yourself",
        ]},
        { sizes: "4s", roles: "mage", title: "4s — 50s Proc", blocks: [
          { step: "Freeze", do: "Freeze N1 + S2 · if no S2 → freeze clump", notes: ["If 70s S1 is still 40+ HP after freezing S2 — scythe it once."] },
          { step: "Push", do: "[ZCB Spec] Maiden together with MFrz when live HP drops below 38%" },
          "If MFrz is late — catch 3s yourself",
          "On 18s proc: pull closer to hit existing crabs too",
        ]},
        { sizes: "4s", roles: "mage", title: "4s — 30s Proc", blocks: [
          { step: "Freeze", do: "Freeze N1 + S2 → [Ayak] fill on Maiden → freeze 4s (clump)", notes: ["If either S2 or N1 spawn — barrage the clump instead."] },
          { step: "DPS", do: "[Scythe] until dead" },
          { warn: "Only stand south when not venged — let MFrz take venges" },
        ]},
        { sizes: "5s", roles: "mage", title: "5s — SFrz (South Freeze)", blocks: [
          { highlight: "If NFrz is late: catch 3s on 70s/50s, 4s on 30s" },
          "Use predicted hit plugin — switch after bow when Maiden drops under 3.5% of proc HP",
        ]},
        { sizes: "5s", roles: "mage", title: "5s — Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] + Surge → [Tbow] (accurate)" },
        ]},
        { sizes: "5s", roles: "mage", title: "5s — 70s Proc", blocks: [
          { step: "Freeze", do: "Delay 1t on N1 → S2" },
          { step: "Push", do: "1 [Tbow] → [ZCB Spec] for 12s push", notes: ["If damage is bad: 2 bows → ZCB for 15s push. If already nuclear and 12 is natural: save ZCB for 30s, use it after 3 chins instead."] },
        ]},
        { sizes: "5s", roles: "mage", title: "5s — 50s Proc", blocks: [
          { step: "Freeze", do: "Delay 1t on N1 → S2 → triple [Chin]", notes: ["Stand 4–6 tiles away for max accuracy. Click 50s 3s for 1st chin, click 50s 4s for last 2 chins."] },
        ]},
        { sizes: "5s", roles: "mage", title: "5s — 30s Proc", blocks: [
          { step: "Freeze", do: "N1 → S2 → 4s" },
          "Advanced: freeze N1 → S2 → chin clump → catch 4s on clump",
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — Notes", blocks: [
          { highlight: "Camp Lightbearer · switch to Ultor after freezing 30s" },
          { highlight: "If late to any freeze — comm via VC or ping immediately" },
          "On 18s proc: pull closer to hit existing crabs too",
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] → [Tbow] (accurate) → rapid bow until proc", notes: ["If Maiden's defence is still 60+ after Ralos — Ralos spec again and continue rapid bowing.", "When freezing 3s: click S3 to hit the clump as well."] },
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — 70s Proc", blocks: [
          { step: "Freeze", do: "S1 → N234" },
          { step: "DPS", do: "[Tbow] until 50s proc" },
          "If late: Mage catches 3s — you catch 4s instead",
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — 50s Proc", blocks: [
          { step: "Freeze", do: "S1 → N234 · if no spawn → freeze clump" },
          { step: "Push", do: "[Tbow] until Maiden ~38% HP → [ZCB Spec] together with Mage", notes: ["If Maiden is fast and ZCB not regened — keep bowing into proc, freeze as normal. Leave 4s to Mage, ZCB after freezing 3s.", "If Maiden is ~34% after freezing 4s — do NOT ZCB, get ready to freeze instead."] },
          "If late: Mage catches 3s — you catch 4s instead",
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — 30s Proc", blocks: [
          { step: "Freeze", do: "S1 → N2 → 3s · Mage catches 4s · if no spawn → freeze clump" },
          { step: "DPS", do: "[Scythe] until dead · leftover spec: [ZCB Spec] / Claw / Chally" },
          { warn: "Do NOT stand south of Maiden — you need to take venges off prayer" },
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — Advanced", blocks: [
          "Ice rush S2 if no S1 spawn on 70s — gains Mage a bow",
          "Pre-click stack to be first tick on it. If S1 does spawn — immediately click it to freeze instead of clump",
        ]},
        { sizes: "5s", roles: "mfrz", title: "5s — NFrz (North Freeze)", blocks: [
          { highlight: "If late: SFrz catches 3s on 70s/50s, 4s on 30s" },
          "Use predicted hit plugin — switch after bow when Maiden drops under 3.5% of proc HP",
        ]},
        { sizes: "5s", roles: "mfrz", title: "5s — Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate) → [Ralos Spec] + Surge → [Tbow] (accurate)", notes: ["Ralos backup if 60 def or higher."] },
        ]},
        { sizes: "5s", roles: "mfrz", title: "5s — 70s Proc", blocks: [
          { step: "Freeze", do: "Cross-freeze 1 → 2 → 3 → 4" },
        ]},
        { sizes: "5s", roles: "mfrz", title: "5s — 50s Proc", blocks: [
          { step: "Freeze", do: "Cross-freeze 1 → 2 → 3 → 4" },
          { step: "Push", do: "[ZCB Spec] to push 30s" },
        ]},
        { sizes: "5s", roles: "mfrz", title: "5s — 30s Proc", blocks: [
          { step: "Freeze", do: "S1 → N2 → 3s → hit boss" },
        ]},
        { sizes: "3s", roles: "rdps", title: "Trio — Notes", blocks: [
          { highlight: "Cast SBS before entering. Do NOT cast Death Charge before entering" },
          { highlight: "Venge off cooldown · flinch so MDPS can proc veng" },
          "Look at crab spawn before deciding which crabs to hit",
          "Be ready to flinch back on scythe EXP drop to reach N2 without losing ticks",
          "Swing on N1 if it spawns while deciding whether to hit N2",
          "On no-N1 + N2 spawn: can scythe N2 twice. Can also scythe N2 while standing next to boss on 2nd hit for 3rd scythe hitsplat on Maiden",
        ]},
        { sizes: "3s", roles: "rdps", title: "Trio — Entry", blocks: [
          { step: "Entry", do: "[Tbow] → [Elder Maul Spec] + Surge · summon thrall ASAP" },
          { step: "Setup", do: "On first scythe after Maiden attacks: SBS → Death Charge" },
          { step: "DPS", do: "[Scythe] Maiden until 70s" },
        ]},
        { sizes: "3s", roles: "rdps", title: "Trio — 70s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure" },
          { step: "Push", do: "[ZCB Spec] right after hitting crabs — push for 15s 50s proc ideally" },
          { step: "DPS", do: "[Scythe] Maiden until 50s" },
        ]},
        { sizes: "3s", roles: "rdps", title: "Trio — 50s Proc", blocks: [
          { highlight: "Prioritize damaging Maiden to push 18s 30s proc — melee is Dinhs'ing for Death Charge" },
          { step: "General", do: "Handle leaking 50s crabs → N2 (70s/50s crab) → [Scythe] Maiden · let melee handle south crabs", notes: ["Example: 50s proc with no N1, N2 + 70s S1 — scythe N2 twice."] },
        ]},
        { sizes: "3s", roles: "rdps", title: "Trio — 30s Proc", blocks: [
          { step: "With melee claw", do: "Stay on Maiden · ignore N1" },
          { step: "1122 spawn", do: "[Scythe] N2 once · rescythe if above 20 HP" },
          { step: "No melee claw", do: "General crab procedure with MDPS" },
        ]},
        { sizes: "4s", roles: "rdps", title: "4s — Notes", blocks: [
          { highlight: "Cast SBS before entering · venge off cooldown · stay south unless taking a veng (walk east)" },
          "It is NOT worth hitting crabs below 25 HP",
        ]},
        { sizes: "4s", roles: "rdps", title: "4s — Entry", blocks: [
          { step: "Entry", do: "Rapid [Tbow] → [Elder Maul Spec] · summon thrall ASAP", notes: ["Stagger entry: walk a tile before the Tbow line to be \"behind\" MDPS — lets them tank first hit so you can Maul without risking a drain."] },
          { step: "Setup", do: "On first scythe after Maiden attacks: SBS → Death Charge" },
          { step: "DPS", do: "[Scythe] Maiden until 70s" },
        ]},
        { sizes: "3s", roles: "mdps", title: "Trio — Notes", blocks: [
          { highlight: "Cast SBS before entering. Do NOT cast Death Charge before entering · venge off cooldown" },
          "Look at crab spawn before deciding which crabs to hit",
          "Be ready to flinch back on scythe EXP drop to reach N2 without losing ticks",
          "Swing N1 if it spawns while deciding whether to hit N2",
          "On no-N1 + N2 spawn: can scythe N2 twice. Can also scythe N2 next to boss on 2nd hit for 3rd hitsplat",
        ]},
        { sizes: "3s", roles: "mdps", title: "Trio — Entry", blocks: [
          { step: "Entry", do: "[Tbow] → [Elder Maul Spec] + Surge · summon thrall ASAP" },
          { step: "Setup", do: "On first scythe after Maiden attacks: SBS → Death Charge" },
          { step: "DPS", do: "[Scythe] Maiden until 70s proc" },
        ]},
        { sizes: "3s", roles: "mdps", title: "Trio — 70s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure" },
          { step: "DPS", do: "[Scythe] Maiden until 50s" },
        ]},
        { sizes: "3s", roles: "mdps", title: "Trio — 50s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure · Dinhs tile changes based on crab spawns", notes: ["Ideally Dinhs the 70s S1 at 24 as it walks in.", "Example — 18s 50s proc: scythe N1 → Dinhs S1 as it walks in."] },
          { step: "Push", do: "Kill remaining crabs → [Scythe] Maiden until 30s proc", notes: ["Death Charge for ZCB skip is important here."] },
        ]},
        { sizes: "3s", roles: "mdps", title: "Trio — 30s Proc", blocks: [
          { step: "Crabs", do: "General crab procedure" },
          { step: "ZCB regen", do: "[Claw] N1 · if no N1 and N2 leaking → [Claw] N2 instead" },
          { step: "1122 spawn", do: "[Claw] N1 → check N2 HP · if over 50 → [Scythe] with ranger" },
          { step: "Double DC", do: "General crab procedure → [ZCB Spec] → [Scythe] until dead" },
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — Notes", blocks: [
          { highlight: "Cast SBS before entering · venge off cooldown · flinch so ranger can take venges" },
          "It is NOT worth hitting crabs below 25 HP",
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — Entry", blocks: [
          { step: "Entry", do: "[g:ZCB] bolt rag → [Scythe] · summon thrall ASAP" },
          { step: "Setup", do: "On first scythe after Maiden attacks: SBS → Death Charge" },
          { step: "DPS", do: "[Scythe] Maiden until 70s proc" },
        ]},
        { sizes: "4s", roles: ["rdps", "mdps"], title: "4s — 70s Proc", blocks: [
          { step: "DPS", do: "[Scythe] Maiden until 50s · Death Charge before 50s proc" },
        ]},
        { sizes: "4s", roles: "rdps", title: "4s — 50s Proc", blocks: [
          { step: "Crabs", do: "[Scythe] 70s S1 once · sip Range Potion to return to 112 Range" },
          { step: "Chins", do: "Throw 3 [Chins] at the pile · stand 4–6 tiles away · Medium Fuse", notes: ["If no DC off clump — throw 2 more chins. Still no DC = bad RNG."] },
          { step: "Push", do: "[ZCB Spec] Maiden → [Scythe] until 30s proc" },
        ]},
        { sizes: "4s", roles: "rdps", title: "4s — 30s Proc", blocks: [
          { step: "DPS", do: "[Scythe] until dead", notes: ["If 50s S1 is high HP — hit it as it walks into Maiden (gained a tick from chinning)."] },
          "Usually tick-perfect timing matters, but ZCBs let freezers control 30s proc — being on tick is less critical here",
        ]},
        { sizes: "5s", roles: "rdps", title: "5s — Notes", blocks: [
          { highlight: "SBS to avoid thrall or veng proc on 70s · stay south before 50s proc — let meleers tank" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "5s — Notes", blocks: [
          { highlight: "SBS to avoid thrall/veng proc on 70s · let MDPS 1 handle high HP crabs" },
        ]},
        { sizes: "5s", roles: ["rdps", "mdps2"], title: "5s — Entry", blocks: [
          { step: "Entry", do: "[Tbow] (accurate)" },
        ]},
        { sizes: "5s", roles: "rdps", title: "5s — 70s Proc", blocks: [
          { step: "DPS", do: "[Scythe] Maiden until 50s" },
        ]},
        { sizes: "5s", roles: "rdps", title: "5s — 50s Proc", blocks: [
          { step: "Crabs", do: "[Claw] 70s S1 → Surge → [ZCB Spec] 30s push", notes: ["If 70s S1 is low HP — scythe it instead and claw 50s S1 if it's high HP after 30s proc."] },
        ]},
        { sizes: "5s", roles: "rdps", title: "5s — 30s Proc", blocks: [
          { step: "DPS", do: "[Scythe] 50s S1 if 20+ HP post barrage → [Scythe] Maiden" },
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — 50s Proc", blocks: [
          { step: "N1", do: "[Scythe] 70s N1" },
          { step: "N2", do: "[Dinhs] N2" },
          { step: "Cleanup", do: "[Scythe] N1 or N2 if 25+ HP, or Maiden", notes: ["Prioritize 70s crabs — they leak soon. Sip surge pot → ZCB spec Maiden.", "See appendix for Dinhs tiles and alternatives (blood spawn / no N2 spawn)."] },
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — 30s Proc", blocks: [
          { step: "DPS", do: "[Scythe] Maiden until dead" },
          { step: "Support", do: "Veng freezers · heal as needed" },
        ]},
        { sizes: "5s", roles: "mdps", title: "5s — Notes", blocks: [
          { highlight: "SBS to avoid thrall/veng proc on 70s · step in to tank right before 50s proc — only you can cast SBS" },
          { highlight: "Death Charge prior to 50s proc · hit high HP crabs that don't get cleaved enough (20+ HP post barrage)" },
        ]},
        { sizes: "5s", roles: "mdps", title: "5s — Entry", blocks: [
          { step: "Entry", do: "Rapid [Tbow] → [Elder Maul Spec] + Surge pot" },
        ]},
        { sizes: "5s", roles: "mdps", title: "5s — 70s Proc", blocks: [
          { step: "DPS", do: "[Scythe] Maiden until 50s proc" },
        ]},
        { sizes: "5s", roles: "mdps", title: "5s — 50s Proc", blocks: [
          { step: "Crabs", do: "[Scythe] Maiden → [Dinhs] N2 + get Death Charge → [Dinhs]", notes: ["Rare: if Dinhs can't get DC, hit boss or a high HP 70s crab instead.", "If Dinhs nukes everything and you realize it early — keep claws for a skip."] },
        ]},
        { sizes: "5s", roles: "mdps", title: "5s — 30s Proc", blocks: [
          { step: "Crabs", do: "Swing healthy 50s N1/N2 — your job to hit those" },
          { step: "DPS", do: "[Scythe] Maiden" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "5s — 70s Proc", blocks: [
          { step: "70s", do: "[Scythe] Maiden until 50s proc" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "5s — 50s Proc", blocks: [
          { step: "50s", do: "Insta [Dinhs] N2 → Surge → [ZCB Spec]" },
        ]},
        { sizes: "5s", roles: "mdps2", title: "5s — 30s Proc", blocks: [
          { step: "30s", do: "[Scythe] Maiden" },
        ]},
      ],
    },

    /* ── Bloat ─────────────────────────────────────────────────────── */
    {
      id: "bloat", art: 'images/tob/bloat.webp', focus: '50% 22%', thumb: 'images/tob/bloat-thumb.webp',
      title: ["Pestilent", "Bloat"], nav: "Bloat", icon: "🪲", group: "Rooms",
      sections: [
        { title: "General Notes — All Roles", box: true, blocks: [
          "**Travel** Eat anglers on the way to free inventory space",
          "**Boost** Make sure you are 118 if drained at Maiden",
          "**SBS** Red-X the door on the way in and cast SBS",
          "**1D threshold** Stay if Bloat is below 10% when head starts moving — tickeat allows an extra swing",
          "**Plugin** Phoenix Necklace Jingle (RuneLite) — plays sound on neck proc",
        ]},
        { sizes: "3s", roles: "mage", title: "Trio — All roles enter together", blocks: [
          { step: "Entry", do: "[ZCB Auto] on corners" },
          { step: "Down", do: "4× [Scythe] → [Chally Spec]", notes: ["If late: 3× [Scythe] → [Chally] instead. Claw spec if further behind."] },
        ]},
        { sizes: "4s", roles: "mage", title: "4s — Entry", blocks: [
          { step: "Timing", do: "Enter ASAP if Bloat is going clockwise · delay 1 tick if counter-clockwise to avoid flying teammates" },
          { step: "Entry", do: "Run in → [BGS Spec] Bloat instantly", notes: ["If hit below 30 — BGS spec again. Run behind pillar and bolt rag until the down."] },
        ]},
        { sizes: "4s", roles: "mage", title: "4s — Down", blocks: [
          { step: "Down", do: "Send remaining spec → [Scythe] until dead" },
        ]},
        { sizes: "5s", roles: "mage", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · Mage write-up" },
        ]},
        { sizes: "3s", roles: ["mfrz", "rdps", "mdps"], title: "Trio — All roles enter together", blocks: [
          { step: "Entry", do: "[ZCB Auto] on corners" },
          { step: "Down", do: "4× [Scythe] → [Chally Spec]", notes: ["If late: 3× [Scythe] → [Chally]. Claw spec if further behind."] },
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — Entry", blocks: [
          { step: "Entry", do: "[Bolt rag] · 5-tick the [y:ZCB]", notes: ["Watch your Mager's HP — be aware if they've already procced their neck before using your own pneck."] },
        ]},
        { sizes: "4s", roles: "mfrz", title: "4s — Down", blocks: [
          { step: "Down", do: "[ZCB Spec] running in → [Scythe] once" },
          { step: "Finish", do: "Sip surge pot → [Claw Spec] → [Scythe] until dead" },
        ]},
        { sizes: "5s", roles: "mfrz", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · MFrz write-up" },
        ]},
        { sizes: "4s", roles: "rdps", title: "4s — Entry (2nd in)", blocks: [
          { step: "Entry", do: "[ZCB Spec] × 4 → [Scythe]" },
          { warn: "Front-necking — watch corners carefully to avoid double-flying your meleer" },
        ]},
        { sizes: "4s", roles: "rdps", title: "4s — Down", blocks: [
          { step: "Down", do: "[ZCB Spec] ASAP — Bloat regens defence fast" },
          { step: "Finish", do: "Sip surge pot → [Claw Spec]" },
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "5s Bloat · RDPS write-up" },
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — Entry (1st in)", blocks: [
          { step: "Entry", do: "[ZCB Spec] → [ZCB Spec] → [BGS Spec] → [Scythe]", notes: ["BGS again if Bloat is still above 10 defence."] },
          { warn: "Back-necking — do NOT double-fly your ranger" },
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — Down", blocks: [
          { step: "Down", do: "[Claw Spec]" },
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
        { roles: "mage", title: "Boss Specs", box: true, blocks: [
          "**Boss** BGS · re-BGS if hit <15",
          "**Boss** If only 1 BGS: sip surge → ZCB",
        ]},
        { roles: "mage", title: "Early Waves", blocks: [
          { step: "1–4", do: "[Ayak] south W1 · west W2 · east W3 · south big W4", notes: ["Commit to W4 south big until dead."] },
          { step: "5", do: "[Ayak] east · hit splits" },
          { step: "6", do: "[Ayak] west" },
          { step: "7", do: "[Ayak] south", notes: ["If instakilled small — help with south range big."] },
          { step: "8", do: "[Ayak] west mage big (1st tick) · commit until dead" },
          { step: "9", do: "[Tbow] west range big · [BP] commit", notes: ["If W8 didn't die — stay on it and BP W9 instead. Clean smalls when big is dead."] },
          { step: "10", do: "Clear splits", notes: ["If west rangers still alive after ranger chins — BP them twice before next prefire."] },
        ]},
        { roles: "mage", title: "Mid Waves", blocks: [
          { step: "11", do: "[Ayak] west mage big (1st tick) · commit until dead" },
          { step: "13", do: "[Ayak] west · hit splits", notes: ["If melee doesn't kill west ranger and no mages to hit — BP it before next prefire."] },
          { step: "14", do: "[Ayak] west · [Ayak] south small" },
          { step: "15", do: "[Ayak] south", notes: ["If instakilled — can ayak W16 east, but don't prio over smalls."] },
          { step: "17", do: "[Ayak] south big (1st tick) · commit until dead" },
          { step: "18", do: "Clean smalls + leftover W17s · prio south then west" },
          { step: "19", do: "[Prefire] W19 big", notes: ["Do **not** 1st or 2nd tick — delay is required."] },
        ]},
        { roles: "mage", title: "Post-Cap", blocks: [
          { step: "20", do: "[Ayak] south big · must die", notes: ["Ayak twice → [Scythe] if needed."] },
          { step: "21", do: "[Barrage] west" },
          { step: "22", do: "[Prefire] east big (1st tick) · [Tbow] west big as it flashes", notes: ["If east big survives — stay on it. Tbow west has more value than hitting smalls (smalls expire before stall risk)."], tips: [{ highlight: "From here: only hit W23+ smalls" }] },
          { step: "23", do: "[Ayak] east big · path south (5t fill)", notes: ["Prio mage splits west. Ayak W23 south if ranger doesn't kill it."] },
          { step: "24", do: "[Ayak] south big · commit until dead", notes: ["If you noodle — path middle of room between hits or you'll be late to W25 prefire."] },
          { step: "25", do: "[Prefire] W25 (1st tick · again if not dead)", notes: ["Up to 6t fill after prefire — try to fill on the west side."] },
          { step: "26–27", do: "[Ayak] east bigs — both must die ASAP", notes: ["Can be 1t late to W26 — ok."], tips: ["W26 one-shot → ayak once in room → stay on W27 until dead", "W26 survives → hit once more → stay on W27 until dead", { highlight: "Do not help MFRZ if he noodles his bigs" }] },
          { step: "28–30", do: "Clean splits · [Prefire] W30 (1st tick)", notes: ["Hit W28 east mage if it walks into room. Queue attacks while waiting on W30 big → 1st tick it on spawn, commit until dead."] },
          { step: "31", do: "[Prefire] east small", notes: ["Always walks to NE pillar. If it will form a barrage — do **not** prefire it."] },
        ]},
        { roles: "mage", title: "Cleanup", blocks: [
          { step: "—", do: "Prio mages south over north · hunt barrage clumps", tips: [{ highlight: "Barrage clumps are your main priority — MFRZ should not be barraging" }, "Watch MFRZ closely — don't double up on targets", "W31 west = MFRZ's job. If MFRZ is busy or almost no mages left — it's yours", "If W31 west will form a barrage — yours regardless"] },
        ]},
        { roles: "mfrz", title: "Specs", box: true, blocks: [
          "**W1** Volatile spec south mage small",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
          "**Prio** Melee › Mage › Range on splits",
        ]},
        { roles: "mfrz", title: "Early Waves", blocks: [
          { step: "1–4", do: "[Volly Spec] south W1 · [Mage] east W3 · [Mage] south big W4", notes: ["Stay on W4 south big until dead."] },
          { step: "5", do: "[Mage] east · [Melee] W4 east", notes: ["Clean surviving smalls and splits until next wave."] },
          { step: "6", do: "[Melee] east big", notes: ["Stay on it if not dead."] },
          { step: "7", do: "[Melee] east" },
          { step: "8", do: "Clean east side + splits from W6/7 big" },
          { step: "9", do: "[Mage] east" },
          { step: "10", do: "[Tbow] east range big (1st tick) · [BP] small range", notes: ["If big didn't die — BP the big instead."] },
        ]},
        { roles: "mfrz", title: "Mid Waves", blocks: [
          { step: "11", do: "[Barrage] east mages", notes: ["Clean W10 range big splits + finish any surviving mages."] },
          { step: "12", do: "[Scythe] east melee doubles", notes: ["Click south small for bigger hitsplat. Sulphur if smalls survive."] },
          { step: "13–14", do: "[Scythe] east melee big", notes: ["Stay on if not dead. Clean smalls/splits."] },
          { step: "15", do: "[Mage] east · prio melee splits nearby" },
          { step: "16", do: "[Mage] east", notes: ["Skip if it would make you late to W17 prefire."] },
          { step: "17", do: "[Prefire] east mage big (1st tick)", notes: ["Stay on if not dead."] },
          { step: "18", do: "Clean splits" },
          { step: "19", do: "[Prefire] west mage big", notes: ["Do **not** 1st or 2nd tick — splits come out too early and can stall.", "After hitting it: BP fill on W18, then back to ayaking W19s."], tips: [{ highlight: "If 2+ W17s entered the room, hit smalls instead of prefiring W19 to avoid stalling W20" }] },
        ]},
        { roles: "mfrz", title: "Post-Cap", blocks: [
          { step: "20", do: "[BP] → [Scythe] east melee big on entry" },
          { step: "21", do: "Clean splits · ready for W22 east prefire" },
          { step: "22", do: "[Prefire] east big (1st tick)", notes: ["Stays alive → stay on it. Dies → [Tbow] west big as it flashes."] },
          { step: "23", do: "[Prefire] east big (1st tick)", notes: ["Stays alive → stay on it. Dies → jump W22 east big splits immediately. Prio melee › mage › range."], tips: [{ highlight: "From here: ignore all W22 and below smalls — they auto-explode before stalling" }] },
          { step: "24", do: "[Scythe] east melee big (1st tick)", notes: ["Big takes time to enter — focus W23+ splits while waiting. 1 BP fill when splits come out before the scythe."] },
          { step: "25", do: "6 tick fill window after W24 scythe", tips: ["Stay on W24 if it survived", "Backup W25 east if mager misses: Ayak in room → prefire W26", "Fill 6 ticks on splits", "Advanced: fill once → BP splits from W25 big once → prefire W26"] },
          { step: "26–27", do: "[Prefire] east mage bigs — both must die ASAP", tips: ["Kill W26 1st hit → fill room → hit W27", "W26 survives → double hit W27 → back to W26"] },
          { step: "28–29", do: "[Prefire] north W28 + W29", notes: ["When south W28 enters room → [melee] it. If north W29 survived prefire → melee that too.", "Can skip melee and head west for cleanup instead — but kill north W29 before it flashes mage."] },
        ]},
        { roles: "mfrz", title: "Cleanup", blocks: [
          { step: "—", do: "Continue killing splits", tips: ["Don't destroy barrage clumps — mage will handle those", "If few mages remain, mager handles it — clean north, **ranging is fine!**", { highlight: "W31 west is yours · W31 east is mager's" }, "If W31 west will clump into a barrage — don't hit it. Prioritize something else if no mages left"] },
        ]},
        { roles: "rdps", title: "Specs", box: true, blocks: [
          "**W8** ZCB spec west mager → Death Charge",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
        ]},
        { roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "Nylocas · RDPS wave write-up" },
        ]},
        { roles: "mdps", title: "Specs", box: true, blocks: [
          "**W9** ZCB spec west range big → Death Charge",
          "**Boss** Scythe › Chally › ZCB if ≤2:57.6 · Chally › ZCB if <3:00 · ignore Chally if >3:00",
          "**Prio** Melee › Range › Mage on splits",
        ]},
        { roles: "mdps", title: "Early Waves", blocks: [
          { step: "1", do: "[m:West] — double with ranger" },
          { step: "2", do: "[m:East] then [m:South melee]" },
          { step: "3", do: "[m:West melee]" },
          { step: "4–5", do: "[BP] west small + big range · [Scythe] W5 south melee", notes: ["Help ranger on west, then move for south melee."] },
          { step: "6–7", do: "Clean west big splits · [Tbow] prefire W7", notes: ["Clean up south lane if nylos remain. If clear, backup [Scythe] W6 east big."] },
          { step: "8", do: "[Prefire] west mage big (1st tick)" },
          { step: "9", do: "[ZCB Spec] west range big → Death Charge" },
          { step: "10", do: "Clean splits" },
        ]},
        { roles: "mdps", title: "Mid Waves", blocks: [
          { step: "11", do: "[Prefire] west mage big (1st tick)", notes: ["Stay on it if not dead. Skip prefire if room is full of nylos."] },
          { step: "12", do: "[Scythe] west melee doubles", notes: ["Be ready to backup W12 big if ranger noodled."] },
          { step: "13", do: "[Melee] south", notes: ["If no melees in room, BP west ranger first before dealing with south."] },
          { step: "14", do: "[Melee] west" },
          { step: "15–16", do: "[BP] west small ranger in lane → [melee]" },
          { step: "17", do: "[Prefire] west mage big (1st tick)", notes: ["Hit twice if it doesn't die on 1st hit."] },
          { step: "18", do: "Clean splits" },
          { step: "19", do: "[Prefire] west mage big", notes: ["Do **not** 1st or 2nd tick — splits come out too early and can stall."], tips: [{ highlight: "If 2+ W17s entered the room, hit smalls instead of insta-prefiring W19 to avoid stalling W20" }] },
        ]},
        { roles: "mdps", title: "Post-Cap", blocks: [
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
        { roles: "mdps", title: "Cleanup", blocks: [
          { step: "—", do: "Prio: [Melee] › [r:Range] › [Mage]", tips: ["Don't destroy a big chin clump", "Don't BP the W31 smalls — ranger prioritizes those"] },
        ]},
      ],
    },

    /* ── Sotetseg ──────────────────────────────────────────────────── */
    {
      id: "sotetseg", art: 'images/tob/sotetseg.webp', focus: '22% 70%', thumb: 'images/tob/sotetseg-thumb.webp',
      title: ["", "Sotetseg"], icon: "👁", group: "Rooms",
      sections: [
        { title: "General — All Roles", box: true, blocks: [
          "**Entry** SBS before entering the room",
          "**Prefire** Ranger: accurate [Tbow] or [ZCB rag] · everyone else: rapid [Tbow]",
        ]},
        { sizes: "3s", roles: "mage", blocks: [
          { maul: "13", label: "Trio · Elder Maul" },
        ]},
        { sizes: "4s", roles: "mage", blocks: [
          { maul: "Backup", label: "4s · Elder Maul" },
        ]},
        { sizes: "4s", roles: "mage", title: "Backup Role", blocks: [
          { step: "Backup", do: "Hit Sote once and equip [Elder Maul]", notes: ["If 0 or 1 mauls have landed — spec until 2 mauls land."] },
          { step: "P3", do: "If 100% spec and no need to backup → double [Claw] Sote" },
        ]},
        { sizes: "5s", roles: "mage", blocks: [
          { maul: "Backup", label: "5s · Elder Maul" },
        ]},
        { sizes: "5s", roles: "mage", title: "Backup Role", blocks: [
          { step: "Backup", do: "Hit Sote once and equip [Elder Maul]", notes: ["If 0 or 1 mauls have landed — spec until 2 mauls land."] },
          { step: "P3", do: "If 100% spec and no need to backup → double [Claw] Sote" },
        ]},
        { sizes: "4s", roles: "mfrz", blocks: [
          { maul: "13", label: "4s · Elder Maul" },
        ]},
        { sizes: "5s", roles: "mfrz", blocks: [
          { maul: "23", label: "5s · Elder Maul" },
        ]},
        { sizes: "3s", roles: "rdps", blocks: [
          { maul: "23", label: "Trio · Elder Maul" },
        ]},
        { sizes: "4s", roles: "rdps", blocks: [
          { maul: "23", label: "4s · Elder Maul" },
        ]},
        { sizes: "5s", roles: "rdps", blocks: [
          { maul: "2nd Backup", label: "5s · Elder Maul" },
        ]},
        { sizes: "5s", roles: "rdps", title: "2nd Backup Role", blocks: [
          { highlight: "If both melees land P1 maul — [ZCB Spec] instead" },
        ]},
        { sizes: "3s", roles: "mdps", blocks: [
          { maul: "12", label: "Trio · Elder Maul" },
        ]},
        { sizes: "4s", roles: "mdps", blocks: [
          { maul: "12", label: "4s · Elder Maul" },
        ]},
        { sizes: "5s", roles: "mdps", blocks: [
          { maul: "M1: 12  ·  M2: 13", label: "5s · Elder Maul" },
        ]},
        { title: "General Combat", blocks: [
          { step: "Setup", do: "Summon thrall after first [Scythe]" },
          { step: "Veng", do: "Veng as much as possible" },
          "Lunar roles can **Heal Other** to let others take venges if below 50 HP",
          "If another lunar has the death ball and lacks tickeats — they can stall with SBS, Heal Other them to save",
          { warn: "If your hammer is late — do NOT send it. Mager will backup the missed maul" },
        ]},
        { title: "Maze", blocks: [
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
        { sizes: "3s", title: "Trio — P1 Exhumed", blocks: [
          { step: "Setup", do: "Form a triangle" },
        ]},
        { sizes: "3s", roles: ["mage", "mdps"], title: "Trio — Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul] · 1× [BGS] (1:1)" },
        ]},
        { sizes: "3s", roles: "mfrz", blocks: [
          { placeholder: "MFrz role not in Trio", text: "Use Mage role instead" },
        ]},
        { sizes: "3s", roles: "rdps", title: "Trio — Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul] · [Scythe] (1:0)", notes: ["If 0 or 1 mauls hit after your first hit — 1 more [Scythe] before BGS. If 2 mauls hit — [BGS]. If 3 mauls hit — hold BGS, only re-BGS if def > 25."] },
        ]},
        { sizes: "4s", title: "4s — P1 Exhumed", blocks: [
          { step: "Start", do: "Everyone goes to their Sote corner" },
          { step: "Spawn", do: "When exhumed spawns outside your corner — nudge toward the middle" },
          { step: "2nd spawn", do: "Of the two players who nudged — closer one takes it" },
          { step: "Swap", do: "The player standing on the older exhumed takes over the new player's corner" },
        ]},
        { sizes: "4s", roles: "mage", title: "4s — Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul] · 2× [BGS]", notes: ["Only send 2nd BGS if Xarpus is 20+ defence."] },
        ]},
        { sizes: "4s", roles: ["mfrz", "rdps"], title: "4s — Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul]", notes: ["Post-screech. If only 1 hammer landed — re-hammer instead."] },
        ]},
        { sizes: "4s", roles: "mdps", title: "4s — Spec Order", blocks: [
          { step: "Spec", do: "1× [Elder Maul] · 1× [BGS]", notes: ["If only 1 Maul landed — delay your BGS and [Scythe] Xarpus once before sending BGS."] },
        ]},
        { sizes: "5s", title: "5s — P1 Exhumed", blocks: [
          { step: "Setup", do: "Stay in your corner all of P1 · floater = whoever was middle at Sote" },
          { step: "Spawn", do: "Exhumed in your corner → go to it immediately. No exhumed → stay on tile" },
          { step: "Between corners", do: "Path toward it · floater calls/pings whose to stay on" },
          { step: "2nd in corner", do: "Floater takes it · you take floater's tile after your exhumed expires" },
          { step: "3rd in corner", do: "Floater takes if closer · ties go to non-floater" },
          { highlight: "Sync metronome: exhumes spawn on tick 1, leave on the 3rd tick 2 (feels like 2nd tick 2)" },
          "Sometimes exhumes are scuffed (tick 2/3 instead of 1/2) — can happen anytime",
        ]},
        { sizes: "5s", roles: "mage", title: "5s — Spec Order (SFrz role)", blocks: [
          { step: "Spec", do: "1× [Elder Maul] — post-screech" },
        ]},
        { sizes: "5s", roles: "mfrz", title: "5s — Spec Order (NFrz role)", blocks: [
          { step: "Spec", do: "3× [Elder Maul] · 1× [BGS] if 25+ def", notes: ["If no BGS needed — send [Chally] instead. Keep Chally for post-screech."] },
        ]},
        { sizes: "5s", roles: "rdps", title: "5s — Spec Order (Ranger role)", blocks: [
          { step: "Spec", do: "2× [Elder Maul]" },
        ]},
        { sizes: "5s", roles: "mdps", title: "5s — Spec Order (Meleers)", blocks: [
          { step: "Spec", do: "1× [Elder Maul] — post-screech" },
        ]},
        { title: "P3 — 22121 Pattern (All Sizes)", blocks: [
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
        { roles: "mage", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · Mage write-up" },
        ]},
        { roles: "mfrz", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · MFrz write-up" },
        ]},
        { roles: "rdps", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · RDPS write-up" },
        ]},
        { roles: "mdps", blocks: [
          { placeholder: "Coming Soon", text: "Add Verzik Vitur · MDPS write-up" },
        ]},
      ],
    },

    /* ── Gear & Inv ────────────────────────────────────────────────── */
    {
      id: "gear", title: ["Gear", "& Inventory"], nav: "Gear & Inv", icon: "🎒", group: "Setup", kind: 'setup',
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
      ],
    },
  ],
});
