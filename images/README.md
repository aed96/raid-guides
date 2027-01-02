# Images

Referenced from `guide.html`, `index.html` and the raid data files by relative path.

## Brand assets

| File | What |
|------|------|
| `clan-logo.png` | Original Resurgent logo as supplied — phoenix over wordmark, 247×203, black background baked in. **Source of truth; don't edit.** |
| `clan-mark.png` | Derived: black keyed out to transparency, cropped to the phoenix alone (191×139). Used in the header and as the favicon, beside the name "Raid Guides". |
| `preview.png` | The picture Discord shows under a link to the site, 1200×630. Named in the `og:image` line of both pages. |

`clan-mark.png` exists because the full logo's baked "RESURGENT" wordmark is
illegible at the ~24px header size, and its opaque black background rendered
as a dark rectangle against the panel.

To regenerate the mark after a logo change, the keying rule is: alpha→0 for
any pixel with R, G and B all below 26, then crop to the bounding box of
content above row 145 (where the wordmark starts).

---

# Boss art and item icons

| Path | What |
|------|------|
| `<raid>/<room>.webp` | Boss, transparent background, up to 1200px high |
| `<raid>/<room>-thumb.webp` | 72×72 head crop for the room list |
| `<raid>/logo.webp` | Raid logo for the hub card |
| `items/<item>.webp` | Large render, up to 144px, for the "Used in this room" strip |
| `items/<item>-icon.webp` | Inventory icon, original pixels, for the coloured tags |

All of it is © Jagex, taken from the [Old School RuneScape Wiki](https://oldschool.runescape.wiki),
and credited on both pages. Full-size originals go in `source/` (git-ignored): run
`node tools/fetch-images.mjs` yourself, then resize with ffmpeg, e.g.

```
ffmpeg -i source/tob-verzik.png -vf "format=rgba,scale=-2:1200:flags=lanczos" -c:v libwebp -quality 86 tob/verzik.webp
```

---

# Gear & inventory screenshots

## Naming

```
<role>-<size>-<slot>.png
```

- **role** — `mage` · `mfrz` · `rdps` · `mdps`
- **size** — `3s` · `4s` · `5s`
- **slot** — `gear` (equipment) · `inv` (inventory)

The rune pouch is one picture per spellbook, shared by its roles: `pouch-lunar.png`,
`pouch-ancient.png` (slot `"Rune Pouch"`).

ToB ones go in `images/tob/gear/`. Examples: `mage-4s-gear.png`, `rdps-3s-inv.png`.
For a setup used in one mode only, give the gear row a `mode:`.

## Using one

In `raids/tob.js`, find the Gear room's section for that role and set the
slot's path in place of `null`:

```js
// before
{ gear: "4s", label: "4s", slots: { "Gear Setup": null, Inventory: null } },

// after
{ gear: "4s", label: "4s", slots: { "Gear Setup": "images/tob/gear/mage-4s-gear.png", Inventory: null } },
```

## The 22 slots

NFrz has no 3-man setup (the role does not exist on 3s), so there are 11
sections of 2 images each:

| Role | Sizes |
|------|-------|
| Mage | 3s · 4s · 5s |
| NFrz | 4s · 5s |
| RDPS | 3s · 4s · 5s |
| MDPS | 3s · 4s · 5s |

5s Mage, NFrz and RDPS have no files of their own: their rows use the 4s pictures.
MDPS 2 shows the MDPS 1 setup.

## TFA

Same idea, in `images/tfa/gear/`, named `<role>-<size>-<slot>.png` with the
TFA role keys: `horn` · `frz` · `dps` (e.g. `frz-3s-inv.png`). Each role
has its own section in the Gear room of `raids/tfa.js`. The 3s ones are
cropped from one in-game screenshot per role (the "Equip Your Character"
panel and the inventory), e.g.

```
ffmpeg -i shot.png -vf "crop=500:325:25:15"  frz-3s-gear.png
ffmpeg -i shot.png -vf "crop=198:272:565:175" frz-3s-inv.png
```

(offsets for a 765×520 fixed-mode client).

Every TFA gear picture is 568×369 and every inventory 232×312, so nothing changes
size between roles, sizes and routes. Scale a new one to that:
`ffmpeg -i in.png -vf "scale=568:369:flags=lanczos" out.png`.

A Dagon'hai setup has the route in its name (Xarth ones don't), and its gear row gets
`route:`, e.g. `dps-2s-dagonhai-gear.png` with `route: 'dagonhai'`. 3s Horn
has one gear picture for both routes and an inventory for each.

The Lunar rune pouch holds the same runes as in ToB, so TFA uses ToB's
`pouch-lunar.png`. The Arceuus one (Mage on Xarth) is `pouch-arceuus.png` here.
Mage on the Dagon'hai route (2s and 3s) has a death rune in place of the astral: `pouch-lunar-mage.png` here.

## Notes

- PNG preferred — screenshots of a game UI keep crisp edges and stay small.
- `.gear-img` caps height at 420px and never upscales, so a screenshot at
  its natural size renders sharp rather than stretched.
- These are committed as binary (`*.png binary` in `.gitattributes`), so
  git will not try to normalize or diff them.
