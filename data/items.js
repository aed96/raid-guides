/* ── Item glossary ───────────────────────────────────────────────────────
   Every [Item] tag in every raid takes its colour from this list, so an
   item is coloured the same way everywhere and nobody has to remember the
   colour rules while writing content.

     range → green · melee → red · magic → blue · spec → yellow

   Names match case-insensitively but must otherwise be exact - list each
   spelling that content actually uses (singular and plural, short and long).

   Deliberately NOT listed: bare "ZCB". Its colour depends on what the line
   means (rag auto = green, spec = yellow), so content must say which with
   [g:ZCB] or [y:ZCB]. The page flags any unlisted item, so a forgotten
   choice shows up instead of silently picking a colour. */
registerItems({
  range: [
    'Tbow', 'Twisted bow', 'BP', 'Blowpipe', 'Chin', 'Chins',
    'Asc. crossbow', 'Asc. crossbows', 'Venator bow', 'ZCB rag', 'Bolt rag',
  ],
  melee: [
    'Obligator', 'Scythe', 'Inq mace', 'Soulreaper axe', 'Emberlight',
    'Bludgeon', 'Hasta', 'Melee',
  ],
  magic: [
    'DC', 'DCs', 'Death Charge', 'Death Charges', 'Freeze', 'Barrage',
    'Shadow Barrage', 'Shadow', "Tumeken's shadow", 'Harmonised staff', 'Undead Grasp', 'Thrall', 'Ayak', 'Tome', 'Elemental spell', 'Prefire', 'Volly',
    'Volly Spec', 'Mage',
  ],
  spec: [
    'Ralos', 'Ralos Spec', 'Kisten', 'Crimson Kisten', 'Elder Maul', 'Elder Maul Spec',
    'ZCB Spec', 'ZCB Auto', 'Horn', "Dinh's", 'Dinhs', 'Claw', 'Claw Spec',
    'Chally', 'Chally Spec', 'BGS', 'BGS Spec', 'Dawnbringer',
  ],
  /* Not items, so not listed: directions and damage types that ToB colours
     by meaning - [m:West] (melee nylo side), [r:Range] in a prio chain. */
});

/* ── Spellbooks ──────────────────────────────────────────────────────────
   A role's book: 'lunar' shows this beside its gear setup.
   icon: a small image in images/items/, or null for the name alone. */
registerSpellbooks({
  standard: { label: 'Standard', icon: 'images/items/spellbook-standard.webp' },
  ancient:  { label: 'Ancient', icon: 'images/items/spellbook-ancient.webp' },
  lunar:    { label: 'Lunar', icon: 'images/items/spellbook-lunar.webp' },
  arceuus:  { label: 'Arceuus', icon: 'images/items/spellbook-arceuus.webp' },
});

/* ── Item icons ──────────────────────────────────────────────────────────
   images/items/<id>-icon.webp is the small inventory icon, shown inside the
   coloured tags. images/items/<id>.webp is the large render, shown in the
   "Used in this room" strip; spells have only the small one.

   <id>: [short name for the strip, ...every [Item] spelling that means it].
   Separate from the colours above so bare ZCB can have an icon while still
   needing an explicit colour. No entry = the tag is just text. */
registerIcons({
  'twisted-bow':             ['Tbow', 'Twisted bow'],
  'toxic-blowpipe':          ['BP', 'Blowpipe'],
  'scythe-of-vitur':         ['Scythe'],
  'zaryte-crossbow':         ['ZCB', 'ZCB Spec', 'ZCB Auto', 'ZCB rag', 'Bolt rag'],
  'ascension-crossbows':     ['Asc. crossbows', 'Asc. crossbow'],
  'venator-bow':             ['Venator bow'],
  'black-chinchompa':        ['Chins', 'Chin'],
  'obligator':               ['Obligator'],
  'inquisitors-mace':        ['Inq mace'],
  'soulreaper-axe':          ['Soulreaper axe'],
  'emberlight':              ['Emberlight'],
  'abyssal-bludgeon':        ['Bludgeon'],
  'zamorakian-hasta':        ['Hasta'],
  'tumekens-shadow':         ['Shadow', "Tumeken's shadow"],
  'eye-of-ayak':             ['Ayak'],
  'zoryas-tome':             ["Zorya's tome", 'Tome'],
  'volatile-nightmare-staff':['Volly', 'Volly Spec'],
  'tonalztics-of-ralos':     ['Ralos', 'Ralos Spec'],
  'crimson-kisten':          ['Kisten', 'Crimson Kisten'],
  'elder-maul':              ['Elder Maul', 'Elder Maul Spec'],
  'dinhs-bulwark':           ["Dinh's", 'Dinhs'],
  'dragon-claws':            ['Claws', 'Claw', 'Claw Spec'],
  'crystal-halberd':         ['Chally', 'Chally Spec'],
  'bandos-godsword':         ['BGS', 'BGS Spec'],
}, {
  'death-charge':            ['Death Charge', 'Death Charges', 'DC', 'DCs'],
  'ice-barrage':             ['Barrage'],
  'undead-grasp':            ['Undead Grasp'],
  'thrall':                  ['Thrall'],
  'melee-thrall':            ['m:Thrall'],   // red: write [m:Thrall]
});
