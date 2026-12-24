---
name: rewrite-room
description: Rewrite, complete or check one room of a raid guide (raids/*.js) against the user's source notes - compare, ask, edit, check, review. Use when the user asks to rewrite, finish, fill in or check a room, a size or a role of a raid, or sends strategy notes for one.
---

# Rewrite a room

One room at a time, for one raid and one size unless the user says otherwise. All of a raid lives in one file, so never have two sessions or agents write the same raid file at once.

## 1. Read first

- `CONTENT.md` (writing rules, item tag colours, roles) and the format notes at the top of `raids/tfa.js`.
- The room in `raids/<raid>.js`, and how it already reads for each role at that size.
- The user's notes for it: `sources/<raid>-<size>.txt` (for example `sources/tob-4s.txt`), anything pasted in chat, and for TFA the sheets in `TFA/`. Other clans' files in `sources/` are for comparing strategy only: never copy their wording.
- `.todo` for decisions already made about this room.

If there are no notes for what is asked, say so and ask the user for them. Never write strategy from your own game knowledge.

## 2. Compare and ask

List, role by role, only what needs a decision:
- the guide and the notes disagree, or the notes disagree with themselves;
- a case the notes or the guide leave open (a missing spawn, who covers whom);
- two roles told incompatible things in the same team;
- anything that would confuse a new player.

Number the questions, quote both sides briefly, and say what you will leave alone (decisions already in `.todo` or `CONTENT.md`). Wait for the answers. Skipped questions leave those lines unchanged. Add the open questions to `.todo` so a later session can pick them up.

## 3. Edit

- Small, targeted edits in the room's existing style. Scope with `sizes` / `roles` / `mode`; write shared content once with a `roles:` list.
- Follow `CONTENT.md`: `→ › ·`, en-dash ranges, short step labels, no question-and-answer phrasing, abbreviations, `warn` / `highlight` use, ZCB colour rule, "3s" never "Trio", no size in a section title.
- Unknown items go in `data/items.js` once, not as inline colours.
- Leave placeholders the user has parked (tiles, clips) as they are.

## 4. Check

- `node tools/check.mjs` must pass (the Stop hook also runs it). It finds Chrome or Edge by itself.
- Look at the room in the browser pane (`.claude/launch.json` serves the site on localhost) for each role you changed, at a desktop and a phone width.

## 5. Review

Run the `content-reviewer` agent on just this room and size, cold. Pass on to the user only findings that hold up, as questions, and fix only what they decide. Run `design-reviewer` only if layout or styling changed.

## 6. Hand back

Summarise what changed per role, what is still open, and update `.todo`, including its Status section. Don't commit or push until the user says so; commit to the branch in use (`wip`) with a message like `ToB: Maiden 4s - freezer S2 calls, MDPS no-N1`.
