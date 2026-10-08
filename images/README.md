# Gear & inventory screenshots

Dropped in here and referenced from `tob-guide.html` by relative path.

## Naming

```
<role>-<size>-<slot>.png
```

- **role** — `mage` · `mfrz` · `rdps` · `mdps`
- **size** — `3s` · `4s` · `5s`
- **slot** — `gear` (equipment) · `inv` (inventory)

Examples: `mage-4s-gear.png`, `rdps-3s-inv.png`

## Using one

In the Gear room, replace the placeholder inside the matching
`gear-image-slot`:

```html
<!-- before -->
<div class="gear-placeholder">Add image URL</div>

<!-- after -->
<img class="gear-img" src="images/mage-4s-gear.png" alt="Mage 4s gear setup">
```

## The 22 slots

MFrz has no 3-man setup (the role does not exist on 3s), so there are 11
sections of 2 images each:

| Role | Sizes |
|------|-------|
| Mage | 3s · 4s · 5s |
| MFrz | 4s · 5s |
| RDPS | 3s · 4s · 5s |
| MDPS | 3s · 4s · 5s |

## Notes

- PNG preferred — screenshots of a game UI keep crisp edges and stay small.
- `.gear-img` caps height at 420px and never upscales, so a screenshot at
  its natural size renders sharp rather than stretched.
- These are committed as binary (`*.png binary` in `.gitattributes`), so
  git will not try to normalize or diff them.
