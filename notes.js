/* ═══ Notes mode ══════════════════════════════════════════════════════════
   For reading the guide through: tap a step, write what you think of it, tick
   pages off, and copy everything out as text at the end.

   Opened with &notes in the address: guide.html?raid=tfa&notes. It then stays
   on in that browser until "Turn notes off", because the hub and the raid
   links don't carry &notes. guide.html loads this file in notes mode only, so
   nobody else gets any of it.

   Notes and ticks live in localStorage ('guide-notes'), on that one device.
   A page counts once: a room that reads the same on both routes is ticked on
   both, and a page whose text changed since is unread again. */
(() => {
  const KEY = 'guide-notes', ON = 'guide-notes-on';
  try { localStorage.setItem(ON, '1'); } catch (e) {}

  /* notes: [{ id, raid, hash, page, who, room, roomId, size, role, mode, route, sec, step, text, note, sent }]
     read: { page: { who, room, sent } }, by page key. sent: already copied out */
  let db = { notes: [], read: {} };
  function load() {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || '{}');
      db = { notes: Array.isArray(d.notes) ? d.notes : [], read: d.read || {} };
    } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); }
    catch (e) { say('This browser does not keep the notes. Copy them before you close the page.'); }
  }

  /* ── Pages ──────────────────────────────────────────────────────────── */
  const ids = a => (a || [{ id: null }]).map(x => x.id);
  const roomOf = id => raid.rooms.find(r => r.id === id);
  const roomName = r => r.nav || r.title.join(' ').trim();
  const from = (all, x) => { const i = Math.max(0, all.indexOf(x)); return [...all.slice(i), ...all.slice(0, i)]; };
  const viewOf = ({ size, role, room, mode, route }) => ({ size, role, room, mode, route });
  function inView(v, fn) {
    const keep = viewOf(state);
    Object.assign(state, v);
    try { return fn(); } finally { Object.assign(state, keep); }
  }

  /* What is written on a page, as a short key. null: nothing to read there yet */
  const keys = new Map();
  function pageKey(v) {
    const id = [v.size, v.role, v.room, v.mode, v.route].join();
    if (!keys.has(id)) keys.set(id, inView(v, () => {
      const room = roomOf(v.room), role = shownRole(room);
      const text = room.sections.filter(s => inScope(s, role)).map(s => [s.title, s.blocks.filter(b => typeof b === 'string' || inScope(b, role))]).filter(s => s[1].length);
      if (roomIsEmpty({ sections: text.map(s => ({ blocks: s[1] })) })) return null;
      let h = 0;
      for (const c of JSON.stringify(text)) h = (h * 31 + c.codePointAt(0)) | 0;
      return [raid.id, v.size, role, v.room, (h >>> 0).toString(36)].join('-');
    }));
    return keys.get(id);
  }

  /* Every view, starting after the one on screen: the other rooms of this role first, then
     the other route, role, size and mode */
  function* views() {
    const at = viewOf(state);
    for (const mode of from(ids(raid.modes), at.mode)) for (const size of from(Object.keys(raid.sizes), at.size))
      for (const role of from(raid.sizes[size].roles, at.role)) for (const route of from(ids(raid.routes), at.route)) {
        let rooms = raid.rooms.filter(r => !r.route || list(r.route).includes(route)).map(r => r.id);
        if (mode === at.mode && size === at.size && role === at.role && route === at.route) { rooms = from(rooms, at.room); rooms.push(rooms.shift()); }
        for (const room of rooms) yield { size, role, room, mode, route };
      }
  }
  function nextUnread() {
    const here = pageKey(viewOf(state));
    for (const v of views()) { const k = pageKey(v); if (k && k !== here && !db.read[k]) return v; }
    return null;
  }
  /* Pages read per mode, size and role. In the raid file's own order, whatever is on screen */
  function progress() {
    const rows = new Map();
    for (const mode of ids(raid.modes)) for (const size of Object.keys(raid.sizes)) for (const role of raid.sizes[size].roles) {
      const row = { mode, size, role, all: new Set(), todo: null };
      for (const route of ids(raid.routes)) for (const r of raid.rooms) {
        if (r.route && !list(r.route).includes(route)) continue;
        const v = { size, role, room: r.id, mode, route }, k = pageKey(v);
        if (!k) continue;
        row.all.add(k);
        if (!row.todo && !db.read[k]) row.todo = v;
      }
      row.read = [...row.all].filter(k => db.read[k]).length;
      if (row.all.size) rows.set([mode, size, role].join(), row);
    }
    return rows;
  }

  const hashOf = v => [v.size, v.role, v.room, v.mode, !roomOf(v.room).route && v.route].filter(Boolean).join('-');
  function names(v) {
    const room = roomOf(v.room), mode = (raid.modes || []).find(m => m.id === v.mode);
    // The route is part of the name only where the page differs by it
    const route = !room.route && (raid.routes || []).some(r => pageKey({ ...v, route: r.id }) !== pageKey(v)) && raid.routes.find(r => r.id === v.route);
    const role = inView(v, () => roleLabel(v.role, v.size));
    return { who: [raid.short || raid.name, v.size, role, mode && mode.label].filter(Boolean).join(' · '), room: roomName(room) + (route ? ` (${route.label} route)` : '') };
  }
  function goTo(v, raidId = raid.id) {
    if (raidId !== raid.id) { location.href = `guide.html?raid=${encodeURIComponent(raidId)}&notes#${v.hash}`; return; }
    try { history.pushState({ room: v.room }, '', location.href); } catch (e) {}
    applyState(v);
    render();
    window.scrollTo(0, 0);
  }

  /* ── What you can tap ───────────────────────────────────────────────── */
  const SIM = '#sim-map, .sim-clock, .sim-step, .sim-who';
  const PARTS = '.step-notes p, .tip, .spec-line, .step, .section-head, .specs-label, .chart, .gear-image-slot, .gear-size-label, .maul-wrap, .placeholder';
  const clean = el => el ? el.textContent.replace(/\s+/g, ' ').trim() : '';
  function describe(el) {
    if (el.closest('.sim')) {
      const part = document.querySelector('#sim-part [aria-pressed="true"]');
      return { sec: 'Simulation', step: [clean(part), `tick ${simNow.tick}`].filter(Boolean).join(', '), text: [...document.getElementById('sim-step').children].map(clean).join(' ').slice(0, 200) };
    }
    const card = el.closest('.sec'), head = card && card.querySelector(':scope > .section-head, :scope > .specs-label'), step = el.closest('.step');
    const text = el === head ? '' : el.matches('.chart') ? 'Tick chart' : clean(el.matches('.step') ? el.querySelector('.step-action') : el.matches('.gear-image-slot') ? el.querySelector('.gear-slot-label') : el);
    return { sec: clean(head), step: clean(step && step.querySelector('.step-label')), text: text.slice(0, 300) };
  }
  const spot = d => [d.sec, d.step, d.text].join('|');
  const where = n => [n.sec, n.step].filter(Boolean).join(' › ') || (n.text ? '' : 'The whole page');
  /* A note belongs to a size, role and room. On the other route or mode it shows if the same line is there */
  const notesHere = () => db.notes.filter(n => n.raid === raid.id && n.size === state.size && n.role === state.role && n.roomId === state.room);
  const sameView = n => n.mode === state.mode && n.route === state.route;

  function tap(e) {
    if (String(getSelection())) return;   // marking text, not tapping
    const pin = e.target.closest('.note-pin');
    if (pin) return edit(db.notes.find(n => n.id === pin.dataset.note));
    if (e.target.closest('a, button, input, summary')) return;
    const el = e.target.closest(`${SIM}, ${PARTS}`);
    if (el) write(describe(el));
  }
  function write(d) {
    const old = notesHere().find(n => spot(n) === spot(d) && (d.text || sameView(n)));
    if (old) return edit(old);
    const v = viewOf(state);
    edit({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), raid: raid.id, hash: hashOf(v), page: pageKey(v), ...names(v), size: v.size, role: v.role, roomId: v.room, mode: v.mode, route: v.route, ...d, note: '', sent: false });
  }

  /* ── On the page ────────────────────────────────────────────────────── */
  const pinHTML = n => `<button type="button" class="note-pin" data-note="${esc(n.id)}">${n.at ? `<small>${esc(n.at)}</small>` : ''}${esc(n.note)}</button>`;
  function paint() {
    const main = document.getElementById('main'), key = pageKey(viewOf(state));
    main.querySelectorAll('.note-pin, .note-head').forEach(x => x.remove());
    const at = new Map();
    main.querySelectorAll(PARTS).forEach(el => { if (!el.closest('.sim')) { const k = spot(describe(el)); if (!at.has(k)) at.set(k, el); } });
    let top = '';
    for (const n of notesHere()) {
      const el = at.get(spot(n));
      if (!el) { if (sameView(n)) top += pinHTML({ ...n, at: where(n) }); continue; }   // the whole page, the simulation, or a line that has changed since
      if (el.matches('.step')) el.insertAdjacentHTML('beforeend', pinHTML(n)); else el.insertAdjacentHTML('afterend', pinHTML(n));
    }
    const row = progress().get([state.mode, state.size, state.role].join());
    const done = key && db.read[key];
    const head = `<div class="note-head"><div>${done ? '<b>✓ Read</b>' : key ? 'Tap a step to write a note' : 'Nothing written on this page yet'}${row ? ` · ${row.read} of ${row.all.size} pages read for ${esc(roleLabel(state.role, state.size))}, ${esc(state.size)}` : ''}${done ? ' <button type="button" id="note-unread">Mark as unread</button>' : ''}</div>${top}</div>`;
    main.querySelector('.room-header').insertAdjacentHTML('afterend', head);
    const un = document.getElementById('note-unread');
    if (un) un.onclick = () => { delete db.read[key]; save(); paint(); };

    document.querySelectorAll('#sidebar .room-btn').forEach(b => {
      b.querySelectorAll('.note-mark').forEach(x => x.remove());
      const k = pageKey({ ...viewOf(state), room: b.dataset.id }), n = db.notes.filter(x => x.raid === raid.id && x.size === state.size && x.role === state.role && x.roomId === b.dataset.id).length;
      if (n || db.read[k]) b.insertAdjacentHTML('beforeend', `<span class="note-mark">${n ? `<i>${n}</i>` : ''}${db.read[k] ? '✓' : ''}</span>`);
    });
    document.querySelectorAll('#raid-list a').forEach(a => { if (!/&notes/.test(a.search)) a.search += '&notes'; });

    const next = nextUnread(), fresh = db.notes.filter(n => !n.sent).length;
    const go = document.getElementById('note-next');
    go.textContent = key && !done ? (next ? '✓ Read, next ›' : '✓ Read') : next ? 'Next unread ›' : 'All read';
    go.disabled = (!key || !!done) && !next;
    document.getElementById('note-all').innerHTML = `Notes${db.notes.length ? ` <i>${db.notes.length}</i>` : ''}`;
    document.getElementById('note-all').classList.toggle('fresh', !!fresh);
  }
  function readNext() {
    const v = viewOf(state), key = pageKey(v), next = nextUnread();
    if (key && !db.read[key]) { db.read[key] = { ...names(v), sent: false }; save(); }
    if (!next) { paint(); return say(`Every page of ${raid.short || raid.name} is read.`); }
    const moved = next.role !== v.role || next.size !== v.size || next.mode !== v.mode;
    if (moved) say(`${names(v).who}: all read. Next: ${names(next).who}.`);
    else if (next.route !== v.route) say(`Next: the ${raid.routes.find(r => r.id === next.route).label} route.`);
    goTo(next);
  }

  /* ── Writing a note ─────────────────────────────────────────────────── */
  let open = null;   // { note, before, sent } while the note window is up
  const inDb = n => db.notes.includes(n);
  const drop = n => { db.notes = db.notes.filter(x => x !== n); };
  function edit(note) {
    if (!note) return;
    if (simNow.timer) document.getElementById('sim-play').click();   // it would play on behind the window
    open = { note, before: note.note, sent: note.sent, fresh: !inDb(note) };
    $('note-where').textContent = `${note.who} · ${note.room}`;
    $('note-what').innerHTML = `${where(note) ? `<b>${esc(where(note))}</b> ` : ''}${esc(note.text)}`;
    $('note-text').value = note.note;
    $('note-cancel').textContent = open.fresh ? 'Cancel' : 'Delete';
    $('note-cancel').dataset.sure = '';
    $('note-edit').showModal();
    $('note-text').focus();
  }
  // Kept with every letter, so closing the page or tapping outside loses nothing
  function typed() {
    const n = open.note;
    n.note = $('note-text').value.trim();
    n.sent = n.note === open.before && open.sent;
    if (n.note && !inDb(n)) db.notes.push(n);
    if (!n.note) drop(n);
    save();
  }

  /* ── The list, and copying it out ───────────────────────────────────── */
  const byPage = notes => { const m = new Map(); for (const n of notes) { const k = `${n.who} · ${n.room}`; m.set(k, [...(m.get(k) || []), n]); } return m; };
  function asText(notes, read) {
    const out = [`GUIDE NOTES: ${notes.length} note${notes.length === 1 ? '' : 's'}`];
    for (const [page, list] of byPage(notes)) {
      out.push('', `## ${page}`, `#${list[0].hash}`);
      for (const n of list) out.push(`- ${[where(n), n.text && `"${n.text}"`].filter(Boolean).join(': ')}`, ...n.note.split('\n').map(l => `  > ${l}`));
    }
    const quiet = new Map();
    for (const r of read) quiet.set(r.who, [...(quiet.get(r.who) || []), r.room]);
    if (quiet.size) out.push('', '## Read, no note', ...[...quiet].map(([who, rooms]) => `- ${who}: ${rooms.join(', ')}`));
    return out.join('\n');
  }
  function quietPages(newOnly) {   // read and nothing to say about them
    const noted = new Set(db.notes.map(n => n.page));
    return Object.entries(db.read).filter(([k, r]) => !noted.has(k) && !(newOnly && r.sent)).map(([, r]) => r);
  }
  async function copy(newOnly) {
    const notes = db.notes.filter(n => !newOnly || !n.sent), read = quietPages(newOnly), text = asText(notes, read), box = $('note-out');
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {}
    box.value = text;
    box.hidden = false;
    if (!ok) { box.focus(); box.select(); try { ok = document.execCommand('copy'); } catch (e) {} }
    if (ok) { for (const x of [...notes, ...read]) x.sent = true; save(); box.hidden = true; }
    showList();
    $('note-said').textContent = ok ? `Copied ${notes.length} note${notes.length === 1 ? '' : 's'}${read.length ? ` and ${read.length} page${read.length === 1 ? '' : 's'} without one` : ''}. Now paste it in the chat.` : 'This browser does not let me copy. Select the text below and copy it yourself.';
  }
  function showList() {
    const fresh = db.notes.filter(n => !n.sent).length, all = db.notes.length, quiet = quietPages(true).length;
    $('note-said').textContent = '';
    $('note-copy').textContent = fresh ? `Copy ${fresh === all ? 'all' : ''} ${fresh} ${fresh === all ? '' : 'new '}note${fresh === 1 ? '' : 's'}`.replace(/ +/g, ' ') : quiet ? `Copy ${quiet} read page${quiet === 1 ? '' : 's'}` : 'Nothing new to copy';
    $('note-copy').disabled = !fresh && !quiet;
    $('note-copy-all').hidden = !all || fresh === all;
    $('note-copy-all').textContent = `Copy all ${all} again`;
    $('note-rows').innerHTML = all ? [...byPage(db.notes)].map(([page, list]) => `<h3>${esc(page)}</h3>${list.map(n =>
      `<button type="button" class="note-row" data-note="${esc(n.id)}"><small>${esc(where(n) || n.text)}${n.sent ? ' · copied' : ''}</small>${esc(n.note)}</button>`).join('')}`).join('') : '<p>No notes yet. Close this and tap a step.</p>';
    const rows = [...progress().values()];
    $('note-progress').innerHTML = (raid.modes || [{ id: null, label: '' }]).map(m => {
      const mine = rows.filter(r => r.mode === m.id);
      return mine.length ? `<h3>${esc([raid.short || raid.name, m.label].filter(Boolean).join(' · '))}: pages read</h3><div class="note-chips">${mine.map(r =>
        `<button type="button" data-row="${esc([r.mode, r.size, r.role].join())}"${r.todo ? '' : ' disabled'}>${esc(r.size)} ${esc(roleLabel(r.role, r.size))} <b>${r.todo ? `${r.read}/${r.all.size}` : '✓'}</b></button>`).join('')}</div>` : '';
    }).join('');
    $('note-wipe').hidden = !all && !Object.keys(db.read).length;
    $('note-wipe').textContent = 'Delete all notes';
    $('note-wipe').dataset.sure = '';
    if (!$('note-list').open) $('note-list').showModal();
  }

  /* ── Setting it up ──────────────────────────────────────────────────── */
  const $ = id => document.getElementById(id);
  let saidTimer;
  function say(text) {
    $('note-say').textContent = text;
    $('note-say').classList.add('on');
    clearTimeout(saidTimer);
    saidTimer = setTimeout(() => $('note-say').classList.remove('on'), 4000);
  }

  const css = document.createElement('style');
  css.textContent = `
#main{padding-bottom:7rem;cursor:pointer;}
.note-hover{outline:1px dashed var(--brand-bright);outline-offset:-1px;}
.note-head{padding:.6rem var(--pad);border-bottom:1px solid var(--border);color:var(--text-dim);font-size:1rem;cursor:default;}
.note-head b{color:var(--green);}
.note-head #note-unread{font:inherit;color:var(--text-dim);background:none;border:none;text-decoration:underline;cursor:pointer;padding:.2rem .4rem;}
.note-pin{display:block;width:calc(100% - 2*var(--pad));margin:.35rem var(--pad);padding:.4rem .7rem;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;font:500 1rem/1.4 var(--font-body);color:#fff;background:var(--brand-dim);border:1px solid var(--brand-border);border-left:3px solid var(--brand-bright);border-radius:3px;cursor:pointer;}
.step .note-pin,.note-head .note-pin{width:100%;margin-left:0;margin-right:0;}
.note-pin small,.note-row small{display:block;font-size:.85rem;color:var(--text-dim);}
.note-mark{margin-left:auto;display:flex;align-items:center;gap:.35rem;color:var(--green);font-weight:800;}
.note-mark i,#note-all i{font-style:normal;font-size:.8rem;line-height:1.25rem;min-width:1.25rem;padding:0 .3rem;text-align:center;border-radius:1rem;color:#fff;background:var(--brand);}
#note-bar{position:fixed;left:var(--sidebar-w);right:0;bottom:0;z-index:150;display:flex;gap:.5rem;padding:.55rem max(.75rem,env(safe-area-inset-right)) calc(.55rem + env(safe-area-inset-bottom)) max(.75rem,env(safe-area-inset-left));background:var(--panel);border-top:1px solid var(--border-bright);}
#note-bar button,.note-win button:not(.note-row){font-family:var(--font-ui);font-size:1.05rem;font-weight:700;min-height:2.8rem;padding:.3rem .9rem;border-radius:4px;border:1px solid var(--border-bright);background:var(--panel2);color:var(--text);cursor:pointer;touch-action:manipulation;}
#note-bar button:hover,.note-win button:hover{border-color:#5a4a78;color:#fff;}
#note-bar button:disabled,.note-win button:disabled{opacity:.5;cursor:default;}
#note-next{flex:1;max-width:22rem;}
#note-bar #note-next:not(:disabled),.note-win button.main:not(:disabled){background:var(--brand);border-color:var(--brand);color:#fff;}
#note-all{margin-left:auto;white-space:nowrap;}
#note-say{position:fixed;left:calc(var(--sidebar-w) + .75rem);bottom:calc(4.6rem + env(safe-area-inset-bottom));z-index:151;max-width:calc(100vw - var(--sidebar-w) - 1.5rem);padding:.6rem .9rem;border-radius:4px;background:#2a2140;border:1px solid var(--brand-border);color:#fff;opacity:0;visibility:hidden;transition:opacity .2s,visibility .2s;}
#note-say.on{opacity:1;visibility:visible;}
.note-win{width:min(36rem,calc(100vw - 1.5rem));--gap:8vh;max-height:calc(100dvh - var(--gap) - .75rem);margin:var(--gap) auto auto;border:1px solid var(--border-bright);border-radius:6px;background:var(--panel);color:var(--text);font-size:1.05rem;overflow:auto;}
.note-win::backdrop{background:rgba(5,3,10,.7);}
.note-win > div{padding:1rem;}
#note-where{color:var(--text-dim);font-size:.95rem;}
#note-what{margin:.4rem 0 .7rem;max-height:7.5rem;overflow:auto;} #note-what b{color:var(--accent);}
#note-text,#note-out{display:block;width:100%;min-height:7.5rem;padding:.6rem .7rem;font:400 max(16px,1.05rem)/1.45 var(--font-body);color:#fff;background:var(--bg);border:1px solid var(--border-bright);border-radius:4px;resize:vertical;}
#note-out[hidden]{display:none;} #note-out{margin-top:.6rem;}
#note-text:focus-visible,#note-out:focus-visible{outline:2px solid var(--brand-bright);outline-offset:-1px;}
.note-acts{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.8rem;} .note-acts .main{flex:1;}
.note-win h2{font-family:var(--font-ui);font-size:1.3rem;color:#fff;} .note-win h3{margin:1rem 0 .35rem;font-family:var(--font-ui);font-size:1rem;color:var(--accent);}
.note-top{display:flex;align-items:center;justify-content:space-between;gap:1rem;}
.note-row{display:block;width:100%;margin-bottom:.35rem;padding:.45rem .7rem;text-align:left;white-space:pre-wrap;overflow-wrap:anywhere;font:500 1rem/1.4 var(--font-body);color:var(--text);background:var(--bg2);border:1px solid var(--border);border-radius:4px;cursor:pointer;}
#note-said{color:var(--green);font-weight:600;margin-top:.5rem;} #note-said:empty{display:none;}
.note-chips{display:flex;flex-wrap:wrap;gap:.4rem;} .note-chips b{color:var(--green);}
.note-foot{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:1.3rem;padding-top:.9rem;border-top:1px solid var(--border);}
.note-small{color:var(--text-dim);font-size:.95rem;margin-top:.5rem;}
@media (max-width:560px){ .note-win{--gap:.75rem;} .note-mark{margin-left:0;} #note-bar button{padding:.3rem .7rem;} }`;
  document.head.appendChild(css);

  document.body.insertAdjacentHTML('beforeend', `
    <div id="note-say" role="status"></div>
    <div id="note-bar"><button type="button" id="note-page">+ Page note</button><button type="button" id="note-next"></button><button type="button" id="note-all"></button></div>
    <dialog class="note-win" id="note-edit" aria-labelledby="note-where"><div>
      <div id="note-where"></div><div id="note-what"></div>
      <textarea id="note-text" aria-label="Your note" placeholder="What should change here?"></textarea>
      <div class="note-acts"><button type="button" class="main" id="note-save">Save</button><button type="button" id="note-cancel"></button></div>
    </div></dialog>
    <dialog class="note-win" id="note-list" aria-labelledby="note-title"><div>
      <div class="note-top"><h2 id="note-title">Your notes</h2><button type="button" id="note-close">Close</button></div>
      <p class="note-small">Kept in this browser only. Copy them and paste them in the chat.</p>
      <div class="note-acts"><button type="button" class="main" id="note-copy"></button><button type="button" id="note-copy-all"></button></div>
      <p id="note-said" role="status"></p><textarea id="note-out" aria-label="Your notes as text" readonly hidden></textarea>
      <div id="note-rows"></div><div id="note-progress"></div>
      <div class="note-foot"><button type="button" id="note-off">Turn notes off</button><button type="button" id="note-wipe"></button></div>
    </div></dialog>`);

  const main = document.getElementById('main');
  main.addEventListener('click', tap);
  const hover = e => {
    main.querySelectorAll('.note-hover').forEach(x => x.classList.remove('note-hover'));
    const el = e.type === 'mouseover' && !e.target.closest('a, button, input, summary, .note-head') && e.target.closest(`${SIM}, ${PARTS}`);
    if (el) el.classList.add('note-hover');
  };
  if (matchMedia('(hover:hover)').matches) { main.addEventListener('mouseover', hover); main.addEventListener('mouseleave', hover); }

  $('note-page').onclick = () => write({ sec: '', step: '', text: '' });
  $('note-next').onclick = readNext;
  $('note-all').onclick = () => { $('note-out').hidden = true; showList(); };
  $('note-text').oninput = typed;
  $('note-text').onkeydown = e => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) $('note-edit').close(); };
  $('note-save').onclick = () => $('note-edit').close();
  $('note-cancel').onclick = e => {   // Cancel on a new note, Delete on an old one, which asks once more
    if (!open.fresh && !e.target.dataset.sure) { e.target.dataset.sure = '1'; e.target.textContent = 'Sure? Delete it'; return; }
    drop(open.note); save(); $('note-edit').close();
  };
  $('note-edit').addEventListener('close', () => { open = null; paint(); });
  $('note-list').addEventListener('close', paint);
  $('note-close').onclick = () => $('note-list').close();
  $('note-copy').onclick = () => copy(true);
  $('note-copy-all').onclick = () => copy(false);
  $('note-rows').onclick = e => {
    const row = e.target.closest('.note-row'), n = row && db.notes.find(x => x.id === row.dataset.note);
    if (!n) return;
    $('note-list').close();
    goTo({ size: n.size, role: n.role, room: n.roomId, mode: n.mode, route: n.route, hash: n.hash }, n.raid);
    const pin = document.querySelector(`.note-pin[data-note="${CSS.escape(n.id)}"]`);
    if (pin) pin.scrollIntoView({ block: 'center' });
  };
  $('note-progress').onclick = e => {
    const b = e.target.closest('button'), row = b && progress().get(b.dataset.row);
    if (row && row.todo) { $('note-list').close(); goTo(row.todo); }
  };
  $('note-wipe').onclick = e => {   // asks once more on the button itself
    if (!e.target.dataset.sure) { e.target.dataset.sure = '1'; e.target.textContent = `Sure? ${db.notes.length} note${db.notes.length === 1 ? '' : 's'} and all ticks go`; return; }
    db = { notes: [], read: {} };
    save();
    showList();
  };
  $('note-off').onclick = () => {   // the notes themselves stay
    try { localStorage.removeItem(ON); } catch (e) {}
    const url = new URL(location.href);
    url.searchParams.delete('notes');
    if (url.href === location.href) location.reload(); else location.href = url.href;
  };
  for (const id of ['note-edit', 'note-list']) {
    $(id).addEventListener('click', e => { if (e.target === $(id)) $(id).close(); });   // tapped outside it
    $(id).addEventListener('keydown', e => e.stopPropagation());   // the arrow keys change room in the guide
  }
  window.addEventListener('storage', e => { if (e.key === KEY && !open) { load(); paint(); } });   // written in another tab

  load();
  const draw = render;
  render = () => { draw(); paint(); };   // every change of view goes through render()
  paint();
})();
