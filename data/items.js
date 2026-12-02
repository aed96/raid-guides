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
    'Tbow', 'Twisted bow', 'BP', 'Blowpipe', 'Chin',
    'Asc. crossbow', 'Asc. crossbows', 'Venator bow', 'ZCB rag',
  ],
  melee: [
    'Obligator', 'Scythe', 'Inq mace', 'Soulreaper axe', 'Emberlight',
    'Bludgeon', 'Hasta', 'Melee',
  ],
  magic: [
    'DC', 'DCs', 'Death Charge', 'Death Charges', 'Freeze', 'Barrage',
    'Shadow', "Tumeken's shadow", 'Undead Grasp', 'Ayak', 'Prefire', 'Volly',
  ],
  spec: [
    'Ralos', 'Ralos Spec', 'Kisten', 'Crimson Kisten', 'Elder Maul',
    'ZCB Spec', 'ZCB Auto', 'Horn', "Dinh's", 'Claw', 'Chally', 'BGS',
  ],
});
