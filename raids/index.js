/* ── Raid registry ───────────────────────────────────────────────────────
   One entry per raid. guide.html?raid=<id> loads <file>; the first entry
   is the default when no raid is given. The hub (index.html) builds a card
   per entry, in this order: everything but the team sizes and room links
   comes from here. logo, logoScale, art, focus and atmos are optional.

     logoScale  logos share one height; a squarish one needs more to look as wide
     sims   the raid's simulations (sim.js), if it has any
     focus  the point of the art that stays in frame when it is cropped
     atmos  one very dark colour, used only as a glow behind the art

   An entry with no file is a raid still being written: it shows as
   "In development" with nothing to click. Adding the file opens it. */
const RAID_LIST = [
  { id: 'tob', name: 'Theatre of Blood',      file: 'raids/tob.js', sims: 'raids/tob-sims.js',
    desc: 'Room-by-room strategy by role, plus gear and inventory setups.',
    logo: 'images/tob/logo.webp', art: 'images/tob/verzik.webp', focus: '50% 45%', atmos: '#5c1020' },
  { id: 'tfa', name: 'The Fractured Archive', file: 'raids/tfa.js', sims: 'raids/tfa-sims.js',
    desc: 'Room-by-room strategy by role, plus gear and inventory setups.',
    logo: 'images/tfa/logo.webp', art: 'images/tfa/ocellus.webp', focus: '0% 10%', atmos: '#1d4a2a' },
  { id: 'cox', name: 'Chambers of Xeric',
    logo: 'images/cox/logo.webp', logoScale: 1.41, art: 'images/cox/olm.webp', focus: '20% 20%', atmos: '#16463f' },
];

/* Nothing written for any role or size yet: only placeholders and empty gear
   slots. The hub and the guide's room list mark such a room "soon". */
const roomIsEmpty = room => room.sections.every(sec => sec.blocks.every(b =>
  b.placeholder || (b.gear && !Object.values(b.slots || {}).some(Boolean))));
