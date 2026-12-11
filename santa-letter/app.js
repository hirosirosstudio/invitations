(function () {
  const $ = id => document.getElementById(id);
  const T = window.TEXTS;
  const SIZES = { letter: { w: 816, h: 1056, mmW: 215.9, mmH: 279.4, fmt: 'letter' }, a4: { w: 794, h: 1123, mmW: 210, mmH: 297, fmt: 'a4' } };
  const PAPERS = {
    vintage: { top: 422, bot: 154, side: 11 },
    classic: { top: 322, bot: 215, side: 11 },
    kids: { top: 330, bot: 353, side: 10 }
  };
  const S = { lang: 'en', size: 'letter', design: 'vintage', style: 'warm', deeds: [0, 1, 2], bodyEdited: false, reasonEdited: false, closeEdited: false, dateEdited: false };
  const esc = s => String(s || '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const MM = 3.7795;

  function L() { return T[S.lang]; }
  function gender() { return +$('gender').value; }
  function genderize(s) {
    if (S.lang !== 'fr') return s;
    const g = gender();
    return g === 0 ? s.replace(/·e/g, '') : g === 1 ? s.replace(/·e/g, 'e') : s;
  }
  function joinList(arr, andWord) {
    if (arr.length <= 1) return arr.join('');
    return arr.slice(0, -1).join(', ') + andWord + arr[arr.length - 1];
  }
  function fill(s, v) { return s.replace(/\{(\w+)\}/g, (m, k) => v[k] !== undefined ? v[k] : m); }

  function vars() {
    const l = L();
    const deeds = S.deeds.map(i => l.deeds[i]);
    const x = $('deedx').value.trim(); if (x) deeds.push(x);
    if (!deeds.length) deeds.push(l.deeds[0]);
    const age = $('age').value.trim();
    const wish = $('wish').value.trim();
    const v = { name: $('name').value.trim() || '___', age: age, town: $('town').value.trim() || l.townDefault, pet: $('pet').value.trim(), wish: wish };
    v.deeds = joinList(deeds, l.and);
    v.wishline = wish ? fill(l.wish, v) : '';
    v.agephrase = fill(age ? l.agePhrase[1] : l.agePhrase[0], v);
    return v;
  }
  function makeBody() {
    const l = L(), v = vars();
    let b = fill(l.styles[S.style].body, v).replace(/\n\n\n\n/g, '\n\n').replace(/^\n+|\n+$/g, '');
    return genderize(b);
  }
  function defaultDate() { return L().date(new Date(2026, 11, 24)); }

  // ---------- form setup ----------
  function buildChips() {
    const l = L();
    $('deeds').innerHTML = l.deeds.map((d, i) => `<span class="chip ${S.deeds.includes(i) ? 'on' : ''}" data-i="${i}">${esc(d)}</span>`).join('');
    $('styles').innerHTML = Object.entries(l.styles).map(([k, s]) => `<span class="chip ${S.style === k ? 'on' : ''}" data-k="${k}">${esc(s.label)}</span>`).join('');
    const pet = $('pet').value.trim();
    $('ps').innerHTML = `<option value="-1">No P.S.</option>` + l.ps.map((p, i) => (i === 3 && !pet) ? '' : `<option value="${i}">${esc(fill(genderize(p), { pet: pet }))}</option>`).join('');
    if ($('ps').dataset.v) $('ps').value = $('ps').dataset.v; else $('ps').value = '0';
  }
  function regen(force) {
    const l = L();
    if (force || !S.bodyEdited) { $('body').value = makeBody(); S.bodyEdited = false; }
    if (force || !S.closeEdited) $('close').value = l.styles[S.style].close;
    if (force || !S.reasonEdited) $('reason').value = l.cert.reason;
    if (force || !S.dateEdited) $('date').value = defaultDate();
    if (!$('tagnames').dataset.edited) $('tagnames').value = $('name').value;
  }
  $('deeds').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; const i = +c.dataset.i; S.deeds = S.deeds.includes(i) ? S.deeds.filter(x => x !== i) : [...S.deeds, i].sort((a, b) => a - b); S.bodyEdited = false; buildChips(); regen(); render(); });
  $('styles').addEventListener('click', e => { const c = e.target.closest('.chip'); if (!c) return; S.style = c.dataset.k; S.bodyEdited = false; S.closeEdited = false; buildChips(); regen(); render(); });
  $('designs').addEventListener('click', e => { const c = e.target.closest('[data-v]'); if (!c) return; S.design = c.dataset.v; [...$('designs').children].forEach(d => d.classList.toggle('on', d === c)); render(); });
  $('lang').addEventListener('change', () => { S.lang = $('lang').value; $('ps').dataset.v = ''; buildChips(); regen(true); render(); });
  $('size').addEventListener('change', () => { S.size = $('size').value; render(); });
  ['name', 'age', 'town', 'pet', 'wish', 'deedx', 'gender'].forEach(id => $(id).addEventListener('input', () => { if (id === 'pet' || id === 'gender') buildChips(); regen(); render(); }));
  $('body').addEventListener('input', () => { S.bodyEdited = true; render(); });
  $('close').addEventListener('input', () => { S.closeEdited = true; render(); });
  $('reason').addEventListener('input', () => { S.reasonEdited = true; render(); });
  $('date').addEventListener('input', () => { S.dateEdited = true; render(); });
  $('tagnames').addEventListener('input', () => { $('tagnames').dataset.edited = '1'; render(); });
  ['ps', 'psx', 'a1', 'a2', 'i_letter', 'i_cert', 'i_env', 'i_tags'].forEach(id => $(id).addEventListener('input', () => { if (id === 'ps') $('ps').dataset.v = $('ps').value; render(); }));

  // ---------- page builders ----------
  function pageLetter() {
    const z = SIZES[S.size], p = PAPERS[S.design], l = L();
    const ratio = z.w / z.h, H = 1024 / ratio;
    const top = p.top / H * 100, bot = p.bot / H * 100;
    const v = vars();
    const psIdx = +$('ps').value; const psx = $('psx').value.trim();
    const ps = psx || (psIdx >= 0 ? fill(genderize(l.ps[psIdx]), v) : '');
    const dear = fill(l.dear[gender()], v);
    return `<div class="page letter d-${S.design}" data-kind="letter" style="width:${z.w}px;height:${z.h}px">
      <img class="bg" src="img/paper_${S.design}_${S.size}.jpg" alt="">
      <div class="box fit" style="left:${p.side}%;right:${p.side}%;top:${top}%;bottom:${bot}%;font-size:17px">
        <div class="hdr">${esc(l.header.toUpperCase())}</div>
        <div class="date">${esc($('date').value)}</div>
        <div class="dear">${esc(dear)}</div>
        <div class="body">${esc($('body').value)}</div>
        <div class="close">${esc($('close').value)}</div>
        <div class="sig">${esc(l.sign)}</div>
        ${ps ? `<div class="ps">${esc(ps)}</div>` : ''}
      </div></div>`;
  }
  function pageCert() {
    const z = SIZES[S.size], l = L(), v = vars();
    const W = z.h, H = z.w;
    const c = l.cert;
    return `<div class="page cert" data-kind="cert" style="width:${W}px;height:${H}px">
      <img class="bg" src="img/cert_${S.size}.jpg" alt="">
      <div class="t" style="top:${S.lang === 'en' ? 15.5 : 13.5}%;font-family:Cinzel;font-weight:700;font-size:${S.lang === 'en' ? 30 : 21}px;line-height:1.35;letter-spacing:.08em;color:#8E1B2B;padding:0 ${S.lang === 'en' ? 16 : 24}%">${esc(c.title.toUpperCase())}</div>
      <div class="t" style="top:31%;font-family:Corm;font-style:italic;font-size:21px;color:#4a3a2a">${esc(c.certify)}</div>
      <div class="t" style="top:36%"><span style="display:inline-block;font-family:GV;font-size:76px;color:#9E1B2F;line-height:1.15;padding:0 40px;border-bottom:1.5px solid #C9A24B;min-width:46%">${esc(v.name)}</span></div>
      <div class="t" style="top:55%;font-family:Corm;font-size:19px;line-height:1.35;color:#3b2a1f;padding:0 21%">${esc(genderize($('reason').value))}</div>
      <div class="t" style="top:63%;font-family:Corm;font-style:italic;font-size:15px;color:#6d5a48">${esc(fill(c.issued, { date: $('date').value }))}</div>
      <div style="position:absolute;left:15%;width:22%;top:73%;text-align:center"><div style="font-family:GV;font-size:38px;color:#9E1B2F;line-height:1">${esc(c.s1)}</div><div style="border-top:1px solid #8a6a3a;margin-top:2px;padding-top:3px;font-family:Cinzel;font-size:11px;letter-spacing:.15em;color:#6d5a48">${esc(c.s1l.toUpperCase())}</div></div>
      <div style="position:absolute;right:15%;width:22%;top:73%;text-align:center"><div style="font-family:GV;font-size:38px;color:#1F4D3A;line-height:1">${esc(c.s2)}</div><div style="border-top:1px solid #8a6a3a;margin-top:2px;padding-top:3px;font-family:Cinzel;font-size:11px;letter-spacing:.15em;color:#6d5a48">${esc(c.s2l.toUpperCase())}</div></div>
    </div>`;
  }
  function pageEnv() {
    const z = SIZES[S.size], l = L(), e = l.env, v = vars();
    const pw = z.mmW, ph = z.mmH;
    const W = 152, Hh = 118, SF = 20, TF = 60, BF = 64;
    const x0 = (pw - W) / 2, y0 = (ph - (TF + Hh + BF)) / 2, yp = y0 + TF, yb = yp + Hh;
    const flap = '#f1e6d0', panel = '#fbf5ea';
    const cut = `M${x0},${yp} C${x0 + 30},${y0 + 22} ${x0 + 58},${y0} ${x0 + W / 2},${y0} C${x0 + W - 58},${y0} ${x0 + W - 30},${y0 + 22} ${x0 + W},${yp}
      L${x0 + W + SF},${yp + 12} L${x0 + W + SF},${yb - 12} L${x0 + W},${yb} L${x0 + W - 14},${yb + BF} L${x0 + 14},${yb + BF} L${x0},${yb} L${x0 - SF},${yb - 12} L${x0 - SF},${yp + 12} Z`;
    const pm = { cx: x0 + W - 46, cy: yp + 22, r: 13 };
    const svg = `<svg viewBox="0 0 ${pw} ${ph}" width="${z.w}" height="${z.h}" xmlns="http://www.w3.org/2000/svg">
      <defs><path id="pmc" d="M${pm.cx - pm.r + 2.2},${pm.cy} a${pm.r - 2.2},${pm.r - 2.2} 0 1,1 ${2 * (pm.r - 2.2)},0 a${pm.r - 2.2},${pm.r - 2.2} 0 1,1 ${-2 * (pm.r - 2.2)},0"/></defs>
      <path d="${cut}" fill="${flap}" stroke="#7a6a55" stroke-width=".35"/>
      <rect x="${x0}" y="${yp}" width="${W}" height="${Hh}" fill="${panel}" stroke="#a89a85" stroke-width=".3" stroke-dasharray="2 1.5"/>
      ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(i => `<rect x="${x0 + i * 8}" y="${yb - 3.2}" width="4" height="3.2" fill="${i % 2 ? '#1F4D3A' : '#B3202E'}" opacity=".85"/>`).join('')}
      <circle cx="${pm.cx}" cy="${pm.cy}" r="${pm.r}" fill="none" stroke="#5a4a6a" stroke-width=".45" opacity=".75"/>
      <circle cx="${pm.cx}" cy="${pm.cy}" r="${pm.r - 4.6}" fill="none" stroke="#5a4a6a" stroke-width=".35" opacity=".75"/>
      <text font-family="Georgia,serif" font-size="2.6" letter-spacing=".25" fill="#5a4a6a" opacity=".85"><textPath href="#pmc">${esc(e.post)} ★ ${esc(e.postDate)} ★ ${esc(e.post)} ★</textPath></text>
      <text x="${pm.cx}" y="${pm.cy + 1}" text-anchor="middle" font-family="Georgia,serif" font-size="3.2" fill="#5a4a6a" opacity=".85">★</text>
      ${[0, 1, 2, 3].map(i => `<path d="M${pm.cx + 6},${pm.cy - 6 + i * 4} q4,-2 8,0 t8,0 t8,0" fill="none" stroke="#5a4a6a" stroke-width=".4" opacity=".55"/>`).join('')}
      <text x="${x0 + W / 2}" y="${y0 + TF * 0.72}" text-anchor="middle" font-family="Georgia,serif" font-size="3" fill="#9a8a75">${esc(e.fold)}</text>
      <text x="${x0 + W / 2}" y="${yb + BF * 0.55}" text-anchor="middle" font-family="Georgia,serif" font-size="3" fill="#9a8a75">${esc(e.glue)} · ${esc(e.fold)}</text>
      <text x="${x0 - SF / 2}" y="${yp + Hh / 2}" text-anchor="middle" font-family="Georgia,serif" font-size="2.8" fill="#9a8a75" transform="rotate(-90 ${x0 - SF / 2} ${yp + Hh / 2})">${esc(e.glue)} · ${esc(e.fold)}</text>
      <text x="${x0 + W + SF / 2}" y="${yp + Hh / 2}" text-anchor="middle" font-family="Georgia,serif" font-size="2.8" fill="#9a8a75" transform="rotate(90 ${x0 + W + SF / 2} ${yp + Hh / 2})">${esc(e.glue)} · ${esc(e.fold)}</text>
      <text x="${x0 - SF - 3}" y="${yp + 6}" font-family="Georgia,serif" font-size="5" fill="#7a6a55">✂</text>
    </svg>`;
    const px = mm => (mm * MM).toFixed(1) + 'px';
    const addr = [$('a1').value.trim(), $('a2').value.trim()].filter(Boolean);
    return `<div class="page env" data-kind="env" style="width:${z.w}px;height:${z.h}px">${svg}
      <img src="img/seal.png" style="position:absolute;left:${px(x0 + W / 2 - 11)};top:${px(y0 + 12)};width:${px(22)}" alt="">
      <div style="position:absolute;left:${px(x0 + 6)};top:${px(yp + 6)};font-family:Cinzel;font-size:9.5px;line-height:1.45;letter-spacing:.06em;color:#6a4a2a">${e.from.map(esc).join('<br>')}</div>
      <img src="img/stamp_santa.png" style="position:absolute;left:${px(x0 + W - 27)};top:${px(yp + 5)};width:${px(21)};transform:rotate(3deg)" alt="">
      <div style="position:absolute;left:${px(x0)};width:${px(W)};top:${px(yp + 38)};text-align:center">
        <div style="font-family:GV;font-size:28px;color:#9E1B2F;line-height:1">${esc(e.special)}</div>
        <div style="font-family:Cinzel;font-size:10px;letter-spacing:.2em;color:#6a4a2a;margin-top:8px">${esc(e.to.toUpperCase())}</div>
        <div style="font-family:GV;font-size:46px;color:#2B2420;line-height:1.1">${esc(v.name)}</div>
        ${addr.map(a => `<div style="font-family:Corm;font-size:17px;color:#3b2a1f">${esc(a)}</div>`).join('')}
      </div>
      <img src="img/sleigh.png" style="position:absolute;left:${px(x0 + 5)};top:${px(yb - 24)};width:${px(42)}" alt="">
      <div style="position:absolute;right:${px(pw - x0 - W + 6)};top:${px(yb - 9.5)};font-family:Cinzel;font-weight:700;font-size:9px;letter-spacing:.18em;color:#B3202E">${esc(e.airmail)}</div>
    </div>`;
  }
  function pageTags() {
    const z = SIZES[S.size], l = L();
    const names = ($('tagnames').value || $('name').value || '').split(',').map(s => s.trim()).filter(Boolean);
    if (!names.length) names.push('');
    const tw = 92, th = tw / 2.05, gap = 9, cols = 2, rows = 4;
    const x0 = (z.mmW - (cols * tw + gap)) / 2, y0 = (z.mmH - (rows * th + (rows - 1) * gap)) / 2 + 4;
    const px = mm => (mm * MM).toFixed(1) + 'px';
    let h = '';
    for (let i = 0; i < 8; i++) {
      const c = i % 2, r = Math.floor(i / 2);
      const x = x0 + c * (tw + gap), y = y0 + r * (th + gap);
      const n = names[i % names.length];
      h += `<div style="position:absolute;left:${px(x)};top:${px(y)};width:${px(tw)};height:${px(th)}">
        <img src="img/tag_${i + 1}.png" style="width:100%;height:100%;display:block" alt="">
        <div style="position:absolute;left:49%;width:42%;top:22%;height:56%;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;color:#5a2a1a">
          <div style="font-family:Corm;font-size:11px;letter-spacing:.08em">${esc(l.tag.to)}</div>
          <div class="tagname" style="font-family:GV;font-size:30px;line-height:1.05;color:#9E1B2F;white-space:nowrap">${esc(n)}</div>
          <div style="font-family:Corm;font-size:11px;letter-spacing:.08em;margin-top:2px">${esc(l.tag.from)} <span style="font-family:GV;font-size:20px;color:#1F4D3A">${esc(l.tag.santa)}</span></div>
        </div></div>`;
    }
    return `<div class="page tags" data-kind="tags" style="width:${z.w}px;height:${z.h}px;background:#fff">
      <div style="position:absolute;left:0;right:0;top:${px(y0 - 14)};text-align:center;font-family:Cinzel;font-size:12px;letter-spacing:.25em;color:#9E1B2F">✂ &nbsp; ${esc(S.lang === 'en' ? 'GIFT TAGS FROM SANTA' : S.lang === 'es' ? 'ETIQUETAS DE PAPÁ NOEL' : 'ÉTIQUETTES DU PÈRE NOËL')} &nbsp; ✂</div>${h}</div>`;
  }
  function pages() {
    const out = [];
    if ($('i_letter').checked) out.push(pageLetter());
    if ($('i_cert').checked) out.push(pageCert());
    if ($('i_env').checked) out.push(pageEnv());
    if ($('i_tags').checked) out.push(pageTags());
    return out;
  }
  // shrink text to fit its box
  function fitAll(root) {
    root.querySelectorAll('.fit').forEach(b => {
      let fs = 21; b.style.fontSize = fs + 'px';
      while (b.scrollHeight > b.clientHeight + 1 && fs > 9) { fs -= 0.5; b.style.fontSize = fs + 'px'; }
    });
    root.querySelectorAll('.tagname').forEach(t => {
      let fs = 30; const max = t.parentElement.clientWidth - 6;
      while (t.scrollWidth > max && fs > 12) { fs -= 1; t.style.fontSize = fs + 'px'; }
    });
  }

  // ---------- preview ----------
  let timer = null;
  function render() { clearTimeout(timer); timer = setTimeout(doRender, 120); }
  function doRender() {
    const pv = $('preview');
    const avail = Math.min(pv.clientWidth - 10, 820);
    const labels = { letter: 'LETTER', cert: 'CERTIFICATE', env: 'ENVELOPE · CUT, FOLD & GLUE', tags: 'GIFT TAGS' };
    pv.innerHTML = '';
    const list = pages();
    if (!list.length) { pv.innerHTML = '<p>Select at least one item to include.</p>'; return; }
    list.forEach(h => {
      const tmp = document.createElement('div'); tmp.innerHTML = h; const el = tmp.firstElementChild;
      const w = parseFloat(el.style.width), hh = parseFloat(el.style.height), s = avail / w;
      const lab = document.createElement('div'); lab.className = 'pvlabel'; lab.textContent = labels[el.dataset.kind];
      const box = document.createElement('div'); box.className = 'pv'; box.style.width = (w * s) + 'px'; box.style.height = (hh * s) + 'px';
      box.appendChild(el); pv.appendChild(lab); pv.appendChild(box);
      fitAll(el); el.style.transform = `scale(${s})`;
    });
  }
  window.addEventListener('resize', render);

  // ---------- PDF ----------
  async function waitImages(root) {
    await Promise.all([...root.querySelectorAll('img')].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; })));
    if (document.fonts) await document.fonts.ready;
  }
  $('dl').addEventListener('click', async () => {
    const list = pages(); if (!list.length) return;
    $('dl').disabled = true; $('busy').style.display = 'flex';
    try {
      const off = $('offscreen'); off.innerHTML = list.join('');
      await waitImages(off); fitAll(off);
      const { jsPDF } = window.jspdf; const z = SIZES[S.size];
      const mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
      let pdf = null;
      for (const el of off.querySelectorAll('.page')) {
        const land = el.dataset.kind === 'cert';
        const canvas = await html2canvas(el, { scale: mobile ? 2 : 2.6, backgroundColor: '#ffffff', logging: false });
        const img = canvas.toDataURL('image/jpeg', 0.92);
        const o = land ? 'landscape' : 'portrait';
        if (!pdf) pdf = new jsPDF({ orientation: o, unit: 'mm', format: z.fmt }); else pdf.addPage(z.fmt, o);
        const w = land ? z.mmH : z.mmW, h = land ? z.mmW : z.mmH;
        pdf.addImage(img, 'JPEG', 0, 0, w, h);
      }
      const nm = ($('name').value.trim() || 'Santa').replace(/[^\w\- ]+/g, '');
      pdf.save(`Letter from Santa - ${nm}.pdf`);
      off.innerHTML = '';
    } catch (err) { alert('Sorry, something went wrong while creating the PDF. Please try again, or use the Print button. (' + err.message + ')'); }
    $('dl').disabled = false; $('busy').style.display = 'none';
  });
  $('pr').addEventListener('click', async () => {
    const list = pages(); if (!list.length) return;
    let pa = $('printarea');
    if (!pa) { pa = document.createElement('div'); pa.id = 'printarea'; document.body.appendChild(pa); }
    const z = SIZES[S.size];
    let st = $('printstyle'); if (!st) { st = document.createElement('style'); st.id = 'printstyle'; document.head.appendChild(st); }
    st.textContent = `#printarea{display:none} @media print{ body>*:not(#printarea){display:none!important} #printarea{display:block!important}
      @page{size:${z.fmt} portrait;margin:0} @page land{size:${z.fmt} landscape;margin:0}
      #printarea .page{break-after:page;page-break-after:always} #printarea .page.cert{page:land} }`;
    pa.innerHTML = list.join(''); await waitImages(pa); pa.style.display = 'block'; fitAll(pa); pa.style.display = '';
    window.print();
  });

  // init
  buildChips(); regen(true); render();
})();
