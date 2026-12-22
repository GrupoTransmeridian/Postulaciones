/* Generador de vacantes · Grupo Transmeridian
   Plantilla 1080 × 1080 (modelo «Recurso_3Mp»): arriba, sobre gris, el logo del grupo, el cargo,
   la descripción editable y el botón; al centro la foto; abajo la franja de la empresa con
   ciudad, modalidad y su logo. Solo cambian el color y el logo según la empresa. */
{
const W = 1080;
const E = window.EMPRESAS[window.EMP_ID], C = E.c, SLUG = window.EMP_ID;

/* ---- medidas del modelo ---- */
const BLUE = '#003ad7', ACERO = '#b2d2e5', GRIS = '#efefef';
const G = {
  top: { y: 0, h: 508.37 },
  photo: { y: 508.37, h: 457.03 },
  foot: { y: 965.4, h: 97.83 },
  strip: { y: 1063.23, h: 16.77 },
  l: 46.69, r: 1033.33,
  sub: { x: 46.69, y: 145.6, size: 22.83 },
  title: { capTop: 180.4, max: 72, min: 40, maxLines: 3, gapDesc: 61.7, gapCta: 56 },
  desc: { size: 23, line: 29, maxLines: 3, gapCta: 27.5 },
  limitBottom: 484,
  loc: { x: 46.7, y: 1025.78, size: 26.8, maxW: 620 },
  cta: { x: 45.15, y: 433.56, h: 42.64, r: 4.9, size: 23, padL: 16.66, padR: 22, base: 462.7 }
};
const SUB = 'ESTAMOS BUSCANDO TALENTO';

/* ---- catálogo de fotos: las de la empresa y las corporativas ---- */
const FOTOS = [
  ...E.fotos.map(f => ({ key: SLUG + '/' + f.id, label: f.label, grupo: E.name, dir: SLUG, id: f.id })),
  ...(window.CORPORATIVO || []).map(f => ({ key: 'corporativo/' + f.id, label: f.label, grupo: 'Corporativo', dir: 'corporativo', id: f.id }))
];
const FOTO = k => FOTOS.find(f => f.key === k) || FOTOS[0];
const src = (f, thumb) => `../img/${f.dir}/${thumb ? 't/' : ''}${f.id}.jpg`;

const DEF = {
  cargo: E.def.cargo, ciudad: 'Lima', modal: 'Presencial',
  foto: SLUG + '/' + E.def.foto, fy: 0.3, flip: false,
  descOn: true, cta: 'Conoce la vacante y postula',
  desc: 'Escribe aquí las funciones principales, los requisitos o lo que hace especial a este puesto.',
  auto: true, size: 72, lh: 1.15
};
const KEY = 'gt-vacantes-v3-' + SLUG;
let S = Object.assign({}, DEF);
try { const s = JSON.parse(localStorage.getItem(KEY) || 'null'); if (s) for (const k in DEF) if (k in s) S[k] = s[k]; } catch (e) {}
if (!FOTOS.some(f => f.key === S.foto)) S.foto = DEF.foto;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

const $ = id => document.getElementById(id);
const cv = $('cv'), ctx = cv.getContext('2d');
const FAM = { r: 'Archivo', b: 'Archivo', rs: 'sustituta (Archivo)', bs: 'sustituta (Archivo)' };
const fileImg = s => new Promise(res => { const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = s; });

const IMG = {};            // fotos ya cargadas
let LOGO = null, GRUPO = null;
let FADE = null;           // {from, t0} mientras dura el fundido entre fotos
const FADE_MS = 520;

/* ---- medición de texto ---- */
function capH(fam, wt) { ctx.font = `${wt} 100px ${fam}`; const m = ctx.measureText('H'); return (m.actualBoundingBoxAscent || 70) / 100; }
function wrap(c, text, maxW) {
  const out = [];
  for (const para of text.split('\n')) {
    const ws = para.trim().split(/\s+/).filter(Boolean); let line = '';
    for (const w of ws) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width <= maxW || !line) line = t; else { out.push(line); line = w; } }
    out.push(line);
  }
  return out;
}
function blockLayout(c, st, s) {
  const T = G.title, D = G.desc, cap = capH(FAM.b, 700);
  c.font = `700 ${s}px ${FAM.b}`;
  const ls = wrap(c, st.cargo.trim() || ' ', G.r - G.l), mw = Math.max(...ls.map(l => c.measureText(l).width));
  const b1 = T.capTop + cap * s, last = b1 + (ls.length - 1) * s * st.lh;
  c.font = `400 ${D.size}px ${FAM.r}`;
  const dl = st.descOn && st.desc.trim() ? wrap(c, st.desc.trim(), G.r - G.l) : [];
  const d1 = last + T.gapDesc, dLast = d1 + (dl.length - 1) * D.line;
  const ctaY = dl.length ? dLast + D.gapCta : last + T.gapCta;
  const fits = ctaY + G.cta.h <= G.limitBottom;
  return { s, ls, b1, lh: st.lh, dl, d1, ctaY, ok: ls.length <= T.maxLines && mw <= G.r - G.l + .5 && dl.length <= D.maxLines && fits, descOk: dl.length <= D.maxLines };
}
function layoutTitle(c, st = S) {
  const T = G.title;
  let a = null; for (let s = T.max; s >= T.min; s -= 1) { const r = blockLayout(c, st, s); if (r.ok) { a = r; break; } }
  if (!a) { const r = blockLayout(c, st, T.min); r.ok = false; r.max = T.min; return r; }
  if (st.auto) { a.max = a.s; return a; }
  const r = blockLayout(c, st, Math.min(st.size, a.s)); r.max = a.s; return r;
}
const descLayout = (c, st = S) => { const t = layoutTitle(c, st); return { ls: t.dl, ok: t.descOk && t.ok }; };
function locLayout(c, st = S) {
  c.font = `400 ${G.loc.size}px ${FAM.r}`;
  const loc = [st.ciudad.trim(), st.modal.trim()].filter(Boolean).join(' • ');
  return { loc, ok: c.measureText(loc).width <= G.loc.maxW };
}
function ctaLayout(c, st = S) {
  const A = G.cta; c.font = `400 ${A.size}px ${FAM.r}`;
  const t = st.cta.trim(), w = c.measureText(t).width + A.padL + A.padR;
  return { t, w, ok: !!t && A.x + w <= G.r };
}
function valid(st) {
  return ctaLayout(ctx, st).ok && layoutTitle(ctx, st).ok && locLayout(ctx, st).ok && st.cargo.split('\n').length <= G.title.maxLines && descLayout(ctx, st).ok;
}

/* ---- dibujo ---- */
function drawPhoto(c, im, alpha) {
  const P = G.photo, sc = Math.max(W / im.width, P.h / im.height), dw = im.width * sc, dh = im.height * sc;
  const x = (W - dw) / 2, y = P.y - (dh - P.h) * S.fy;
  c.save(); c.globalAlpha = alpha; c.beginPath(); c.rect(0, P.y, W, P.h); c.clip();
  if (S.flip) { c.translate(W, 0); c.scale(-1, 1); }
  c.drawImage(im, x, y, dw, dh); c.restore();
}
function rr(c, x, y, w, h, r) { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }

function draw(c, k, live) {
  c.setTransform(k, 0, 0, k, 0, 0); c.clearRect(0, 0, W, W);
  // zona superior del grupo
  c.fillStyle = GRIS; c.fillRect(0, G.top.y, W, G.top.h);
  // foto (con fundido en la vista previa)
  c.fillStyle = '#dfe3ea'; c.fillRect(0, G.photo.y, W, G.photo.h);
  const cur = IMG[S.foto];
  if (live && FADE && FADE.from && IMG[FADE.from]) {
    const t = Math.min(1, (performance.now() - FADE.t0) / FADE_MS), e = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    drawPhoto(c, IMG[FADE.from], 1);
    if (cur) drawPhoto(c, cur, e);
  } else if (cur) drawPhoto(c, cur, 1);
  else { c.fillStyle = '#7a8094'; c.font = `400 26px ${FAM.r}`; c.textAlign = 'center'; c.fillText('Cargando foto…', W / 2, G.photo.y + G.photo.h / 2); c.textAlign = 'start'; }
  // franja de la empresa
  c.fillStyle = C.soft; c.fillRect(0, G.foot.y, W, G.foot.h);
  c.fillStyle = C.strip; c.fillRect(0, G.strip.y, W, G.strip.h);
  // logos
  if (GRUPO) c.drawImage(GRUPO, 0, 0, W, W);
  if (LOGO) c.drawImage(LOGO, 0, 0, W, W);
  // textos del grupo (siempre en azul)
  c.textBaseline = 'alphabetic'; c.fillStyle = BLUE;
  c.font = `400 ${G.sub.size}px ${FAM.r}`; c.fillText(SUB, G.sub.x, G.sub.y);
  const t = layoutTitle(c); c.font = `700 ${t.s}px ${FAM.b}`;
  t.ls.forEach((l, i) => c.fillText(l, G.l, t.b1 + i * t.s * t.lh));
  c.font = `400 ${G.desc.size}px ${FAM.r}`;
  t.dl.forEach((l, i) => c.fillText(l, G.l, t.d1 + i * G.desc.line));
  // botón
  const A = G.cta, dy = t.ctaY - A.y, B = ctaLayout(c);
  if (B.t) {
    c.fillStyle = BLUE; rr(c, A.x, t.ctaY, B.w, A.h, A.r); c.fill();
    c.font = `400 ${A.size}px ${FAM.r}`; c.fillStyle = ACERO; c.fillText(B.t, A.x + A.padL, A.base + dy);
  }
  // ciudad y modalidad, en el color de la empresa
  const L = locLayout(c); c.fillStyle = C.loc; c.font = `400 ${G.loc.size}px ${FAM.r}`; c.fillText(L.loc, G.loc.x, G.loc.y);
  return t;
}
function guides(c) {
  c.save(); c.setLineDash([8, 6]); c.lineWidth = 2; c.strokeStyle = 'rgba(255,40,120,.85)';
  [[G.l, 0, G.l, W], [G.r, 0, G.r, W], [0, G.title.capTop, W, G.title.capTop], [0, G.limitBottom, W, G.limitBottom]].forEach(([a, b, x, y]) => { c.beginPath(); c.moveTo(a, b); c.lineTo(x, y); c.stroke(); });
  c.restore();
}
let raf = 0;
function render() {
  const t = draw(ctx, 1, true);
  if ($('guides').checked) guides(ctx);
  const dl = descLayout(ctx), okAll = ctaLayout(ctx).ok && t.ok && locLayout(ctx).ok && S.cargo.split('\n').length <= G.title.maxLines && dl.ok && !!IMG[S.foto];
  $('dJpg').disabled = $('dPdf').disabled = !okAll;
  $('err').textContent = okAll || !IMG[S.foto] ? '' : 'La pieza se sale de la plantilla: acorta el cargo, la descripción, la ciudad o la modalidad. La descarga se activa cuando todo entre.';
  $('lhVal').textContent = S.lh.toFixed(2);
  $('size').max = Math.round(t.max || G.title.max);
  $('sizeNote').textContent = `${Math.round(t.s)} px · ${t.ls.length} ${t.ls.length === 1 ? 'línea' : 'líneas'}`;
  if (S.auto) $('size').value = Math.round(t.s);
  $('descCount').textContent = S.descOn ? `${dl.ls.length} de ${G.desc.maxLines} líneas` : '';
  if (FADE) { if (performance.now() - FADE.t0 < FADE_MS) { cancelAnimationFrame(raf); raf = requestAnimationFrame(render); } else { FADE = null; draw(ctx, 1, true); if ($('guides').checked) guides(ctx); } }
}

/* ---- formulario ---- */
const binds = ['cargo', 'ciudad', 'modal', 'desc', 'cta'];
const LIM = {
  cargo: ['limCargo', 'Llegaste al límite: el cargo ya no entra en el espacio del título. Prueba con un nombre más corto.'],
  ciudad: ['limLoc', 'Llegaste al límite: ciudad y modalidad ya ocupan todo el ancho disponible.'],
  modal: ['limLoc', 'Llegaste al límite: ciudad y modalidad ya ocupan todo el ancho disponible.'],
  cta: ['limCta', 'Llegaste al límite: el botón ya ocupa todo el ancho disponible.'],
  desc: ['limDesc', `La descripción llegó al máximo de ${G.desc.maxLines} líneas, o ya no deja espacio para el cargo.`]
};
function sync() {
  binds.forEach(k => $(k).value = S[k]);
  $('auto').checked = S.auto; $('size').disabled = S.auto; $('size').value = S.size; $('lh').value = S.lh;
  $('fy').value = S.fy; $('flip').checked = S.flip; $('descOn').checked = S.descOn;
  $('descFields').classList.toggle('off', !S.descOn);
  document.querySelectorAll('#fotos .ph').forEach(b => b.setAttribute('aria-pressed', b.dataset.key === S.foto));
  $('fotoSel').textContent = FOTO(S.foto).label + (FOTO(S.foto).grupo === 'Corporativo' ? ' · Corporativo' : '');
}
const BLK = {};
binds.forEach(k => $(k).addEventListener('input', e => {
  const el = e.target, prev = S[k], nx = Object.assign({}, S, { [k]: el.value }), grow = el.value.length > prev.length;
  if (!grow) BLK[k] = false;
  if ((grow && BLK[k]) || (!valid(nx) && (valid(S) || grow))) {
    BLK[k] = true; const pos = Math.max(0, el.selectionStart - (el.value.length - prev.length));
    el.value = prev; el.setSelectionRange(pos, pos); $(LIM[k][0]).textContent = LIM[k][1]; return;
  }
  $(LIM[k][0]).textContent = el.value.length >= el.maxLength ? `Máximo ${el.maxLength} caracteres.` : '';
  S[k] = el.value; save(); render();
}));
$('guides').onchange = render;
$('auto').onchange = e => { S.auto = e.target.checked; if (!S.auto) S.size = +$('size').value; $('size').disabled = S.auto; save(); render(); };
$('size').oninput = e => { let v = +e.target.value; while (v > G.title.min && !valid(Object.assign({}, S, { size: v }))) v--; S.size = v; e.target.value = v; save(); render(); };
$('lh').oninput = e => {
  let v = +e.target.value; const asked = v;
  while (v > 0.85 && !valid(Object.assign({}, S, { lh: v }))) v = +(v - 0.01).toFixed(2);
  S.lh = v; e.target.value = v; $('limTit').textContent = v < asked ? `Con este cargo el interlineado máximo es ${v.toFixed(2)}.` : ''; save(); render();
};
$('fy').oninput = e => { S.fy = +e.target.value; save(); render(); };
$('flip').onchange = e => { S.flip = e.target.checked; save(); render(); };
$('descOn').onchange = e => {
  const nx = Object.assign({}, S, { descOn: e.target.checked });
  if (nx.descOn && !valid(nx)) { e.target.checked = false; $('limDesc').textContent = LIM.desc[1]; return; }
  S.descOn = nx.descOn; $('descFields').classList.toggle('off', !S.descOn); save(); render();
};

/* ---- selector de fotos ---- */
async function setFoto(k) {
  if (k === S.foto) return;
  const from = S.foto; S.foto = k; save(); sync();
  if (!IMG[k]) { $('fotos').classList.add('loading'); IMG[k] = await fileImg(src(FOTO(k))); $('fotos').classList.remove('loading'); }
  if (S.foto !== k) return;
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  FADE = reduce ? null : { from, t0: performance.now() };
  render();
}
{
  const box = $('fotos'); const groups = {};
  FOTOS.forEach(f => (groups[f.grupo] = groups[f.grupo] || []).push(f));
  box.innerHTML = '';
  for (const [g, list] of Object.entries(groups)) {
    const h = document.createElement('p'); h.className = 'phg'; h.textContent = g + ' · ' + list.length; box.appendChild(h);
    const grid = document.createElement('div'); grid.className = 'phs';
    list.forEach(f => {
      const b = document.createElement('button'); b.type = 'button'; b.className = 'ph'; b.dataset.key = f.key; b.dataset.q = (f.label + ' ' + f.grupo).toLowerCase();
      const im = document.createElement('img'); im.loading = 'lazy'; im.alt = ''; im.src = src(f, true);
      const s = document.createElement('span'); s.textContent = f.label;
      b.append(im, s); b.onclick = () => setFoto(f.key); grid.appendChild(b);
    });
    box.appendChild(grid);
  }
  $('fotoBuscar').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    box.querySelectorAll('.ph').forEach(b => { b.hidden = !!q && !b.dataset.q.normalize('NFD').replace(/[\u0300-\u036f]/g, '').includes(q); });
    box.querySelectorAll('.phs').forEach(g => { const any = [...g.children].some(b => !b.hidden); g.hidden = !any; g.previousElementSibling.hidden = !any; });
    $('fotoVacio').hidden = [...box.querySelectorAll('.ph')].some(b => !b.hidden);
  });
}

/* ---- tipografía ---- */
function fontNote() {
  $('fontState').innerHTML = ''; const a = document.createElement('span'); const good = FAM.b !== 'Archivo'; a.className = good ? 'ok' : 'warn';
  a.textContent = `Regular: ${FAM.rs} · Bold: ${FAM.bs}.` + (good ? '' : ' Si tienes el archivo .otf de PP Formula Extended Bold, cárgalo aquí para que el cargo salga con la tipografía oficial.');
  $('fontState').appendChild(a);
}
async function face(name, s, wt) { try { const f = new FontFace(name, s, { weight: wt }); await f.load(); document.fonts.add(f); return true; } catch (e) { return false; } }
async function initFonts() {
  try { await document.fonts.load('700 40px Archivo'); await document.fonts.load('400 40px Archivo'); } catch (e) {}
  try { await document.fonts.load('400 40px "GT Formula UI"'); if (document.fonts.check('400 40px "GT Formula UI"')) { FAM.r = '"GT Formula UI"'; FAM.rs = 'PP Formula (incluida)'; } } catch (e) {}
  if (await face('GTR', "local('PP Formula Extended Regular'),local('PPFormula-ExtendedRegular'),local('PP Formula Extended')", '400')) { FAM.r = 'GTR'; FAM.rs = 'PP Formula (instalada)'; }
  if (await face('GTB', "local('PP Formula Extended Bold'),local('PPFormula-ExtendedBold')", '700')) { FAM.b = 'GTB'; FAM.bs = 'PP Formula (instalada)'; }
  for (const [k, n, w] of [['r', 'GTUR', '400'], ['b', 'GTUB', '700']]) {
    let d = null; try { d = localStorage.getItem('gt-font-' + k); } catch (e) {}
    if (d && await face(n, `url(${d})`, w)) { FAM[k] = n; FAM[k + 's'] = 'PP Formula (cargada)'; }
  }
  fontNote(); render();
}
for (const [id, k, n, w] of [['fR', 'r', 'GTUR2', '400'], ['fB', 'b', 'GTUB2', '700']]) {
  $(id).onchange = async e => {
    const f = e.target.files[0]; if (!f) return; const buf = await f.arrayBuffer(); const nm = n + Date.now();
    if (await face(nm, buf, w)) {
      FAM[k] = nm; FAM[k + 's'] = 'PP Formula (cargada)';
      const rd = new FileReader(); rd.onload = () => { try { localStorage.setItem('gt-font-' + k, rd.result); } catch (err) {} }; rd.readAsDataURL(f);
    } else FAM[k + 's'] = 'no se pudo leer el archivo';
    fontNote(); render(); e.target.value = '';
  };
}

/* ---- exportar ---- */
let DL = null;
(async () => { try { DL = window.claude && window.claude.use ? await window.claude.use('downloads') : null; } catch (e) { DL = null; } })();
const msg = t => $('msg').textContent = t;
function fname(ext) {
  const clean = s => s.normalize('NFC').replace(/[^\p{L}\p{N} ._-]/gu, '').replace(/\s+/g, ' ').trim();
  return clean(`Vacante ${E.name} - ${S.cargo.replace(/\n/g, ' ')} - ${S.ciudad}`).slice(0, 120) + '.' + ext;
}
function out(k) { const c = document.createElement('canvas'); c.width = c.height = W * k; draw(c.getContext('2d'), k, false); return c; }
const toBlob = (c, q) => new Promise(r => c.toBlob(r, 'image/jpeg', q));
async function give(name, blob) {
  if (DL) {
    try { await DL.save({ filename: name, data: blob }); msg('Listo: ' + name); return; }
    catch (e) { if (e && e.code === 'declined') { msg('Descarga cancelada.'); return; } if (e && e.code === 'rate_limited') { msg('Espera un momento y vuelve a intentar.'); return; } }
  }
  if (window.top === window) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); msg('Listo: ' + name); return; }
  if (name.endsWith('.jpg')) { $('mdlImg').src = URL.createObjectURL(blob); $('mdl').classList.add('on'); msg(''); }
  else msg('Esta vista no permite descargar el PDF. Abre la página en un navegador de escritorio.');
}
$('dJpg').onclick = async () => { msg('Generando JPG…'); const b = await toBlob(out(+$('res').value), .95); give(fname('jpg'), b); };
$('dPdf').onclick = async () => {
  if (!window.jspdf) { msg('Cargando el generador de PDF, intenta en un segundo…'); return; }
  msg('Generando PDF…'); const k = Math.max(2, +$('res').value), c = out(k);
  const pdf = new window.jspdf.jsPDF({ orientation: 'p', unit: 'px', format: [W, W], hotfixes: ['px_scaling'], compress: true });
  pdf.addImage(c.toDataURL('image/jpeg', .95), 'JPEG', 0, 0, W, W); give(fname('pdf'), pdf.output('blob'));
};
$('mdlX').onclick = () => $('mdl').classList.remove('on');

/* ---- arranque ---- */
sync(); render();
(async () => {
  const r = await Promise.all([fileImg(`../logos/pie/${SLUG}.svg?v=6`), fileImg('../logos/grupo-top.svg?v=6'), fileImg(src(FOTO(S.foto)))]);
  LOGO = r[0]; GRUPO = r[1]; IMG[S.foto] = r[2]; render(); initFonts();
})();
}
