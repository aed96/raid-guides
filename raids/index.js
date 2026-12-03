/* ── Raid registry ───────────────────────────────────────────────────────
   One entry per raid. guide.html?raid=<id> loads <file>; the first entry
   is the default when no raid is given. The hub (index.html) builds a card
   per entry, in this order: name + desc from here, team sizes read from
   the raid file itself. */
const RAID_LIST = [
  { id: 'tob', name: 'Theatre of Blood',      file: 'raids/tob.js',
    desc: 'Room-by-room strategy by seat and team size, plus gear and inventory setups.' },
  { id: 'tfa', name: 'The Fractured Archive', file: 'raids/tfa.js',
    desc: 'Spec procedure by seat, plus casual and efficient standards for every room.' },
];
