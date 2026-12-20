/* Runs inside guide.html (node tools/check.mjs sheet ...): swaps the page for
   a one-page sheet of the whole raid, one row per room, in the guide's look.
   Spec sheet: every role's spec box, straight from the guide's data.
   Standards sheet: options.standards, the text of tools/standards-<raid>.js. */
(options => {
  // Rooms whose Start step says more than their spec box (censers, the shot after the specs)
  const START_STEP = { tfa: ['p1'] };
  const { size, standards } = options, mode = standards ? 'casual' : options.mode;   // Team Specs boxes are in Casual
  applyState({ size, mode });
  const roles = raid.sizes[size].roles;

  const line = (room, role) => {
    const where = `sheet ${room.id}`, scoped = room.sections.filter(s => inScope(s, role));
    const blocks = scoped.filter(s => s.box).flatMap(s => s.blocks).filter(b => b.spec && inScope(b, role));
    const start = (START_STEP[raid.id] || []).includes(room.id) &&
      scoped.flatMap(s => s.blocks).find(b => b.step === 'Start' && inScope(b, role));
    return blocks.map((b, i) => boxLineHTML(start && !i ? { ...b, spec: start.do } : b, where)).join('');
  };
  const badge = id => `<span class="role c-${raid.roles[id].color}">${esc(roleLabel(id, size))}</span>`;

  const points = (list, where, icons) => `<ul>${list.map(t => t[0] === '!' ? `<li class="no">${inline(t.slice(1), where, icons)}</li>`
    : `<li>${inline(t, where, icons)}</li>`).join('')}</ul>`;
  const teamSpecs = room => room.sections.filter(s => s.box && s.title === 'Team Specs' && inScope(s)).flatMap(s => s.blocks.map(b => b.spec));
  const columns = room => [teamSpecs(room), ...standards.rooms[room.id]].map((list, i) => `<div class="col c${i}">${points(list, `standards ${room.id}`, true)}</div>`).join('');

  const rows = raid.rooms.filter(r => r.kind !== 'setup' && r.sheet !== false).map(room => {
    const lines = roles.map(id => [badge(id), line(room, id)]);
    const same = lines.every(l => l[1] === lines[0][1]);
    return `<section><div class="boss"><img src="${esc(room.art)}" style="object-position:${esc((room.focus || '50%').split(' ')[0])} 0" alt="">
      <h2>${esc(room.title[0])}<span>${esc(room.title[1] || '')}</span></h2></div>
      ${standards ? columns(room) : `<div class="lines">${(same ? [['<span class="role all">All</span>', lines[0][1]]] : lines).map(([who, text]) =>
        `<div class="who">${who}</div><div class="what">${text}</div>`).join('')}</div>`}</section>`;
  }).join('');

  const label = [size, !standards && (raid.modes || []).find(m => m.id === mode)?.label].filter(Boolean).join(' ');
  const intro = !standards ? '' : `<div class="intro"><h3>${esc(standards.intro[0])}</h3>${points(standards.intro[1], 'standards intro', true)}</div>
    <div class="heads"><span></span>${standards.columns.map((c, i) => `<span class="c${i}">${esc(c)}</span>`).join('')}</div>`;
  document.body.innerHTML = `<div id="sheet"><header><img src="images/clan-mark.png" alt=""><div><h1>${esc(raid.name)}</h1>
    <p><b>${esc(label)}</b> · ${esc(standards ? standards.title : 'Specs by role')} · Orb order ${roles.map(badge).join(' → ')}</p></div></header>${intro}${rows}
    <footer>Boss and item art © Jagex, via the Old School RuneScape Wiki. Fan-made; not affiliated with Jagex.</footer></div>`;
  document.head.insertAdjacentHTML('beforeend', `<style>
    html{font-size:17px;} body{background:var(--bg);}
    #sheet{width:100vw;padding:28px 30px 18px;}
    #sheet header{display:flex;align-items:center;justify-content:center;gap:1.4rem;padding-bottom:1.3rem;}
    #sheet header img{height:5rem;}
    #sheet h1{font-family:var(--font-title);font-size:2.6rem;font-weight:800;letter-spacing:.05em;line-height:1.15;text-transform:uppercase;color:#f2f0f5;}
    #sheet header p{font-size:1.1rem;color:var(--text-dim);} #sheet header b{color:var(--accent);}
    #sheet section{display:flex;min-height:9.6rem;margin-bottom:.7rem;background:var(--panel);border:1px solid var(--border);border-radius:5px;overflow:hidden;}
    .boss{position:relative;flex:0 0 18.5rem;background:radial-gradient(circle at 70% 45%,var(--brand-dim),var(--panel2) 75%);border-right:1px solid var(--border);}
    .boss img{position:absolute;right:0;top:0;width:54%;height:100%;object-fit:cover;-webkit-mask-image:linear-gradient(90deg,transparent,#000 35%);}
    .boss h2{position:absolute;left:1.1rem;top:50%;transform:translateY(-50%);width:9.4rem;font-family:var(--font-title);font-size:1.45rem;font-weight:800;line-height:1.15;letter-spacing:.03em;text-transform:uppercase;color:#f2f0f5;}
    .boss h2 span{display:block;color:var(--brand-bright);}
    .lines{flex:1;display:grid;grid-template-columns:4.2rem 1fr;gap:.6rem .6rem;align-content:center;padding:.9rem 1.3rem;}
    .who{padding-top:.1rem;} .who .role{font-size:.95rem;line-height:1.45rem;padding:0 .45rem;} .role.all{color:var(--text);}
    .what .spec-line{padding:0;margin:0;font-size:1.05rem;line-height:1.55;} .what .spec-line.main{font-size:1.14rem;}
    .what .tag{font-size:.86rem;line-height:1.35rem;}
    .boss:has(~ .col){flex-basis:16rem;} .boss:has(~ .col) h2{font-size:1.25rem;left:.9rem;} .boss:has(~ .col) img{width:50%;}
    .col{flex:1;padding:.9rem 1.1rem;display:flex;align-items:center;border-left:1px solid var(--border);} .boss + .col{border-left:none;}
    .c0{flex:0 0 17.5rem!important;}
    #sheet ul{list-style:none;} #sheet li{position:relative;padding-left:1rem;font-size:1.05rem;line-height:1.5;margin:.28rem 0;color:#d8e2ec;}
    #sheet li::before{content:'›';position:absolute;left:0;color:var(--label);} #sheet li.no::before{content:'!';color:var(--warn);font-weight:800;}
    #sheet li .tag,#sheet li .role{font-size:.8rem;line-height:1.25rem;}
    .intro{background:var(--panel);border:1px solid var(--border);border-radius:5px;margin-bottom:1rem;overflow:hidden;}
    .intro h3,.heads span{font-family:var(--font-title);font-size:1.1rem;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:var(--text);}
    .intro h3{background:var(--panel2);border-bottom:1px solid var(--border);padding:.45rem 1.2rem;} .intro ul{columns:2;column-gap:2.5rem;padding:.6rem 1.2rem;} .intro li{break-inside:avoid;}
    .heads{display:flex;padding:0 1px .5rem;} .heads span{flex:1;padding:0 1.1rem;color:var(--accent)!important;} .heads span:first-child{flex:0 0 16rem;}
    #sheet footer{text-align:center;font-size:.8rem;color:var(--label);padding-top:.3rem;}
  </style>`);
  return Promise.all([...document.images].map(i => i.decode())).then(() => document.fonts.ready)
    .then(() => Math.ceil(document.getElementById('sheet').getBoundingClientRect().height));
})
