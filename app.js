/* Page behaviour: menu, altimeter, hour control, villas, seasons, booking. The 3D scene lives in scene.js and reads window.stay. */
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], root = document.documentElement;
window.stay = { story: 0, tod: 'morning', cheer: 0, hidden: false };

/* ---------- villas ---------- */
const P = { l: 'stroke="#05262f" stroke-width="2" fill="none"', w: 'fill="#05262f"', d: 'fill="#fff" stroke="#05262f" stroke-width="1.500"', g: 'fill="#0a858c"', s: 'fill="none" stroke="#05262f" stroke-width="1.2"' };
const deckLines = (x, y, w, h) => { let s = ''; for (let i = 8; i < h; i += 8) s += `<path d="M${x} ${y + i}H${x + w}" stroke="#05262f" stroke-opacity=".22"/>`; return s; };
const bed = (x, y) => `<rect x="${x}" y="${y}" width="44" height="40" rx="4" ${P.s}/><rect x="${x + 4}" y="${y + 4}" width="11" height="14" rx="3" ${P.s}/><rect x="${x + 4}" y="${y + 22}" width="11" height="14" rx="3" ${P.s}/>`;
const rooms = [
  { id: 'reef', n: 'Reef villa', p: 940, a: 180, s: 2, q: 5, t: 'At the drop-off, with the glass floor from this page and the reef at the bottom of the ladder.', l: ['A daybed, two loungers and the net', 'Glass floor over the reef edge', 'Sunrise side, last on the jetty'], alt: 'The reef villa on its stilts, thatched roof and deck facing the open sea', plan: `<rect x="20" y="40" width="112" height="92" ${P.d}/>${bed(28, 66)}<rect x="84" y="62" width="30" height="48" ${P.g}/><rect x="132" y="20" width="110" height="78" ${P.d}/>${deckLines(132, 20, 110, 78)}<rect x="164" y="98" width="62" height="48" rx="3" ${P.s} stroke-dasharray="3 3"/><rect x="146" y="30" width="26" height="36" rx="4" fill="#fff" stroke="#05262f"/><path d="M242 34h18M242 44h18M242 54h18" ${P.s}/>` },
  { id: 'lagoon', n: 'Lagoon villa', p: 690, a: 140, s: 2, q: 8, t: 'Close to the beach over waist-deep, pale water. The calmest place on the island to learn to snorkel.', l: ['Plunge pool set into the deck', 'Water you can stand up in', 'Three minutes from breakfast'], alt: 'The island and its jetty from the air, with villas curving over the pale lagoon', plan: `<rect x="34" y="42" width="100" height="84" ${P.d}/>${bed(42, 64)}<rect x="134" y="34" width="88" height="96" ${P.d}/>${deckLines(134, 34, 88, 96)}<rect x="166" y="52" width="42" height="26" rx="4" ${P.g}/><rect x="146" y="92" width="26" height="28" rx="4" fill="#fff" stroke="#05262f"/><path d="M222 100h18M222 110h18M222 120h18" ${P.s}/>` },
  { id: 'two', n: 'Two-bedroom villa', p: 1680, a: 290, s: 5, q: 2, t: 'Two rooms, two glass floors and one long deck between them. For families, or friends who snore.', l: ['Two king rooms with a door between them', 'Net rail and a gate for small children', 'A long table for dinner at home'], alt: 'The deck at sunset with a daybed and loungers', plan: `<rect x="10" y="30" width="92" height="64" ${P.d}/>${bed(16, 42)}<rect x="68" y="42" width="22" height="38" ${P.g}/><rect x="10" y="94" width="92" height="64" ${P.d}/>${bed(16, 106)}<rect x="68" y="106" width="22" height="38" ${P.g}/><rect x="102" y="22" width="150" height="144" ${P.d}/>${deckLines(102, 22, 150, 144)}<rect x="180" y="58" width="56" height="70" rx="4" ${P.g}/><rect x="116" y="38" width="26" height="36" rx="4" fill="#fff" stroke="#05262f"/><rect x="116" y="112" width="26" height="36" rx="4" fill="#fff" stroke="#05262f"/>` }
];
$('#rail').innerHTML = rooms.map(r => `<article class="card"><img src="img/${r.id}.jpg" width="1200" height="900" loading="lazy" alt="${r.alt}"><div><h3>${r.n}</h3><p>${r.t}</p><ul>${r.l.map(x => `<li>${x}</li>`).join('')}</ul><div class="plan"><svg viewBox="0 0 270 180" role="img" aria-label="Floor plan. Teal areas are glass floor or pool.">${r.plan}</svg></div><dl><div><dt>Size</dt><dd>${r.a} m²</dd></div><div><dt>Sleeps</dt><dd>${r.s}</dd></div><div><dt>A night</dt><dd>$${r.p.toLocaleString('en')}</dd></div></dl><a class="btn dark" href="#book" data-room="${r.id}">Choose this villa</a></div></article>`).join('');
const rail = $('#rail'), cards = $$('.card'), at = () => { let b = 0, d = 1e9; cards.forEach((c, i) => { const x = Math.abs(c.offsetLeft - rail.scrollLeft - parseFloat(getComputedStyle(rail).paddingLeft)); if (x < d) { d = x; b = i; } }); if (rail.scrollLeft + rail.clientWidth > rail.scrollWidth - 8) b = cards.length - 1; return b; };
const go = n => rail.scrollTo({ left: cards[Math.max(0, Math.min(cards.length - 1, n))].offsetLeft - parseFloat(getComputedStyle(rail).paddingLeft), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
const ends = () => { const i = at(); $('#prev').disabled = i === 0; $('#next').disabled = i === cards.length - 1; }; rail.addEventListener('scroll', ends, { passive: true }); ends();
$('#prev').onclick = () => go(at() - 1); $('#next').onclick = () => go(at() + 1); rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); go(at() + (e.key === 'ArrowRight' ? 1 : -1)); } });

/* ---------- things to do ---------- */
const acts = [
  ['Guided reef swim', 'Included', '45 minutes', 'Out along the drop-off with our marine guide and back with the current. She knows which hole the octopus is in.', 'turtle', 'A hawksbill turtle swimming over coral'],
  ['Manta dive', '$160', 'June to November', 'Two tanks on the corner where they come to be cleaned. You need a licence and a bit of patience.', 'manta', 'A manta ray passing overhead with its spotted belly showing'],
  ['Your first dive', '$140', 'Half a day', 'No experience needed. An hour in the shallows to learn, then four metres down in the lagoon with an instructor holding on to you.', 'coral', 'Corals and a school of fish on the reef'],
  ['Night swim', '$65', 'After dinner', 'Torches on for the hunters, then torches off for five minutes. Wave your arms and the plankton lights up round you.', 'glow', 'The beach at night with blue light along the waterline'],
  ['Line fishing at sunset', '$55', 'Two hours', 'Handlines off the dhoni, the way the crew learned as children. The kitchen cooks whatever you catch, however small.', 'dhoni', 'The dhoni tied up at sunset'],
  ['Sandbank breakfast', '$120 for two', 'Low tide', 'A strip of sand twenty minutes away that’s only there in the morning. We leave you with coffee, fruit and an umbrella.', 'beach', 'White sand, parasols and palms along the lagoon'],
  ['An afternoon of weaving', '$40', 'Tuesdays', 'A weaver from Gadhdhoo shows you how a thundu kunaa starts: dried reed, three dyes and a great deal of counting.', 'room', 'Woven reed mats on the bedroom wall above the glass floor'],
  ['Boduberu', 'Included', 'Thursdays', 'The name means big drum. It starts slowly, it doesn’t stay slow, and you will be asked to dance.', 'dinner', 'A lantern-lit table on the beach at night']
];
$('#acts').innerHTML = acts.map((a, i) => `<li data-a="${i}" class="${i ? '' : 'on'}"><img src="img/${a[4]}.jpg" width="1000" height="1250" loading="lazy" alt="${a[5]}"><div><h3>${a[0]}</h3><b>${a[1]}</b><p>${a[3]}</p><small>${a[2]}</small></div></li>`).join('');
$('#actpics').innerHTML = acts.map((a, i) => `<img src="img/${a[4]}.jpg" alt="" loading="lazy" class="${i ? '' : 'on'}">`).join('');
const act = i => { $$('#acts li').forEach((l, j) => l.classList.toggle('on', i === j)); $$('#actpics img').forEach((p, j) => p.classList.toggle('on', i === j)); };
$$('#acts li').forEach((l, i) => l.addEventListener('pointerenter', e => e.pointerType === 'mouse' && act(i)));
/* on a touch screen the picture follows the scroll instead */
if (matchMedia('(hover:none)').matches) { const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && act(+e.target.dataset.a)), { rootMargin: '-45% 0px -45% 0px' }); $$('#acts li').forEach(l => o.observe(l)); }

/* ---------- the hour at the villa ---------- */
const hours = { morning: ['Coffee on the deck before anyone else is up. The first light comes over the reef and the water is flat enough to see the bottom.', 78, 38], sunset: ['The sun goes down behind the island and the lamps come on along the jetty. This is when the daybed fills up.', 338, 38], night: ['No street lights for a hundred kilometres. Lie in the net over the water and look up, then down.', 408, 118] };
const hour = h => { stay.tod = h; $('#hourtext').textContent = hours[h][0]; $('#sunball').style.transform = `translate(${hours[h][1]}px,${hours[h][2]}px)`; $('#sunball').style.opacity = h === 'night' ? 0 : 1; $$('[data-tod]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tod === h)); };
$$('[data-tod]').forEach(b => b.onclick = () => hour(b.dataset.tod)); hour('morning');

/* ---------- the year ---------- */
const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const dry = 'Iruvai, the dry north-east wind. ', wet = 'Hulhangu, the wet south-west wind. ';
const yr = [dry + 'Blue skies, flat water and the clearest diving of the year. It’s also the busiest month, so book early. Good for divers, first-timers and anyone escaping a northern winter.', dry + 'Usually the driest weeks we get, with ten hours of sun a day. If you only want blue sky, come now. The reef is at its clearest, and evenings on the sandbar stay dry.', dry + 'Hot, still and quiet. The lagoon is like glass before breakfast, which makes it the best month for paddleboards and for learning to swim.', 'The winds change over. Mostly sunny, with a short storm now and then, and the warmest water of the year. Come if you feel the cold.', wet + 'The first proper rain arrives, usually in bursts with sun in between. The first mantas arrive with it, and prices drop until December.', wet + 'Rain on about half the days, and one of the best months for mantas. Surfers come now too, for the swell on the outer reefs.', wet + 'Warm water, passing storms and plenty of plankton. Bring a book and a snorkel. You’ll use both, sometimes on the same afternoon.', wet + 'Mantas feed in big groups. Expect a grey morning or two in a week and some spectacular skies in the evening.', wet + 'Fewer guests, lower prices and good manta days. The rain is hard to predict, so we keep the boats flexible and decide after breakfast.', wet + 'Often the wettest month on paper, though it comes in short, heavy falls. A good time if you like the island half empty and the garden very green.', 'The winds change back. Showers fade and the water clears week by week. The last mantas leave and the first winter guests land.', dry + 'The dry wind returns, with a few showers still about early on. The last two weeks fill up first, often a year ahead.'];
const wx = [[30, 31, 31, 32, 31, 30, 30, 30, 30, 30, 30, 30], [28, 28, 29, 30, 30, 29, 29, 29, 28, 28, 28, 28], [9, 10, 9, 9, 8, 7, 7, 7, 7, 8, 6, 7], [5, 5, 7, 10, 15, 14, 13, 14, 15, 16, 14, 13]]; /* Malé, long-term averages: day °C, sea °C, sun hours, days with rain */
$('#months').innerHTML = M.map((m, i) => `<button type="button" data-m="${i}" aria-label="${m}">${m.slice(0, 3)}</button>`).join('');
const seg = (a, b, r, c, t) => `<span style="grid-column:${a}/${b};grid-row:${r};background:${c}">${t}</span>`;
$('#bands').innerHTML = innerWidth < 821 ? '' : seg(1, 5, 1, 'var(--reed)', 'Iruvai, dry') + seg(5, 12, 1, 'var(--shallow)', 'Hulhangu, wet') + seg(12, 13, 1, 'var(--reed)', '') + seg(6, 12, 2, 'var(--coral)', 'Mantas');
const month = i => { $('#mn').textContent = M[i]; $('#mt').textContent = yr[i]; $('#md').innerHTML = [['Warmest in the day', wx[0][i] + ' °C'], ['Sea', wx[1][i] + ' °C'], ['Sun', wx[2][i] + ' h a day'], ['Days with some rain', wx[3][i]]].map(d => `<div><dt>${d[0]}</dt><dd>${d[1]}</dd></div>`).join(''); $$('[data-m]').forEach((b, j) => b.setAttribute('aria-pressed', i === j)); };
$$('[data-m]').forEach(b => b.onclick = () => month(+b.dataset.m)); month((new Date().getMonth() + 2) % 12);
/* border woven like a thundu kunaa mat: reed, black, saffron, maroon */
const weave = el => { const S = 9, n = 32, m = 8; let s = ''; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = Math.abs(i % 16 - 7.5), b = Math.abs(j - 3.5), d = Math.floor(a + b); let c = '#e4cf9f'; if (j === 0 || j === m - 1) c = i % 2 ? '#17110c' : '#e4cf9f'; else if (d % 5 === 0) c = '#17110c'; else if (d % 5 === 1) c = '#e09a2f'; else if (d % 5 === 3) c = '#6b2f1c'; s += `<rect x="${i * S}" y="${j * S}" width="${S}" height="${S}" fill="${c}"/>` + ((i + j) % 2 ? `<rect x="${i * S}" y="${j * S}" width="${S}" height="${S}" fill="#000" fill-opacity=".13"/>` : ''); } const id = 'p' + el.id; el.innerHTML = `<defs><pattern id="${id}" width="${n * S}" height="${m * S}" patternUnits="userSpaceOnUse">${s}</pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/>`; }; weave($('#w1')); weave($('#w2'));

/* ---------- booking ---------- */
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`, now = new Date(), tom = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1), feb = new Date(now.getFullYear() + (now.getMonth() > 0 ? 1 : 0), 1, 6);
$('#date').min = iso(tom); $('#date').value = iso(feb); $('#room').innerHTML = rooms.map(r => `<option value="${r.id}">${r.n}, $${r.p.toLocaleString('en')} a night</option>`).join('');
const nights = $('#nights'), room = () => rooms.find(r => r.id === $('#room').value), nn = () => Math.min(21, Math.max(3, Math.round(+nights.value) || 3)), sum = () => { $('#total').innerHTML = `$${(room().p * nn()).toLocaleString('en')}<small>for ${nn()} nights, before taxes and transfers</small>`; };
$$('.step button').forEach(b => b.onclick = () => { nights.value = Math.min(21, Math.max(3, nn() + +b.dataset.d)); nights.dispatchEvent(new Event('input', { bubbles: true })); }); nights.onchange = () => { nights.value = nn(); sum(); };
$('#form').addEventListener('input', sum); sum(); $$('[data-room]').forEach(a => a.addEventListener('click', () => { $('#room').value = a.dataset.room; sum(); }));
$('#form').onsubmit = e => {
  e.preventDefault(); const bad = (id, m) => { $('#err').textContent = m; $('#err').hidden = false; $(id).focus(); };
  if (!$('#date').value || $('#date').value < $('#date').min) return bad('#date', 'Pick an arrival day from tomorrow onwards.');
  if (!$('#who').value.trim()) return bad('#who', 'Add your name so we know who to meet at the airport.');
  if (!$('#mail').value || !$('#mail').checkValidity()) return bad('#mail', 'Check the email address. It should look like name@example.com.');
  $('#err').hidden = true; const d = new Date($('#date').value + 'T12:00'), f = { day: 'numeric', month: 'long', year: 'numeric' }, out = new Date(d); out.setDate(out.getDate() + nn());
  $('#dh').textContent = 'We’ll leave the lamps on'; $('#dt').textContent = `${room().n}, ${d.toLocaleDateString('en-GB', f)} to ${out.toLocaleDateString('en-GB', f)}. On a real site, this is where the confirmation email would go out.`;
  $('#form').hidden = true; $('#hint').hidden = true; $('#done').hidden = false; $('#done').focus({ preventScroll: true }); stay.cheer = 1;
};
$('#again').onclick = () => { $('#done').hidden = true; $('#form').hidden = false; $('#hint').hidden = false; $('#room').focus(); };
if (matchMedia('(hover:none)').matches) $('#hint').textContent = 'The blue light is plankton. Drag a finger through the water.';

/* ---------- menu ---------- */
const links = [['air', '600 m', 'From the air', 'lagoon'], ['island', '60 m', 'The island', 'lagoon'], ['villa', '3 m', 'Your villa', 'reef'], ['reef', '−5 m', 'The reef', 'turtle'], ['deep', '−15 m', 'The mantas', 'manta'], ['villas', '', 'Rooms and prices', 'two'], ['do', '', 'Things to do', 'dhoni'], ['year', '', 'Seasons', 'beach'], ['table', '', 'Food', 'dinner'], ['here', '', 'Getting here', 'lagoon'], ['ask', '', 'Questions', 'room'], ['book', '0 m', 'Plan a stay', 'dinner']];
$('#menu').innerHTML = links.map(l => `<li><a href="#${l[0]}" data-pic="${l[3]}"><i>${l[1]}</i>${l[2]}</a></li>`).join('');
const dial = $('#dial'), sheet = $('#sheet'), rest = [$('main'), $('.top'), $('footer'), $('#line')]; let opener = null;
const menu = on => { root.classList.toggle('open', on); sheet.inert = !on; rest.forEach(e => e.inert = on); dial.setAttribute('aria-expanded', on); dial.setAttribute('aria-label', on ? 'Close menu' : 'Menu'); $('#word').textContent = on ? 'Close' : 'Menu';
  if (on) { if (!$('#pics').children.length) $('#pics').innerHTML = [...new Set(links.map(l => l[3]))].map((p, i) => `<img src="img/${p}.jpg" data-p="${p}" alt="" class="${i ? '' : 'on'}">`).join(''); sheet.querySelector('a').focus({ preventScroll: true }); } };
$$('[data-menu]').forEach(b => b.onclick = () => { const on = sheet.inert; if (on) opener = b; menu(on); if (!on) opener?.focus({ preventScroll: true }); });
$$('#menu a').forEach(l => { l.addEventListener('click', () => menu(false)); for (const e of ['pointerenter', 'focus']) l.addEventListener(e, () => $$('#pics img').forEach(p => p.classList.toggle('on', p.dataset.p === l.dataset.pic))); });
addEventListener('keydown', e => { if (e.key === 'Escape' && !sheet.inert) { menu(false); opener?.focus({ preventScroll: true }); } });

/* ---------- where you are ---------- */
const calmly = matchMedia('(prefers-reduced-motion:reduce)').matches, beats = $$('.beat'), stops = $$('[data-k]'), alts = [600, 60, 3.4, 1.6, -5, -15, 0], names = ['From the air', 'The island', 'Your villa', 'Glass floor', 'The reef', 'The mantas']; let marks = [], end = 1;
$('#line').innerHTML = names.map((n, i) => `<a href="#${stops[i].id}" style="top:${i * 20}%"><span>${n}</span></a>`).join('') + '<i id="mark"></i>';
const measure = () => { const v = innerHeight, small = innerWidth < 821; marks = stay.marks = stops.map((s, i) => { if (!i) return 0; const r = s.firstElementChild.getBoundingClientRect(); return scrollY + (small && i < 6 ? r.bottom + v * .1 - v : r.top + r.height / 2 - v / 2); }); };
const story = () => { const y = scrollY; for (let i = 0; i < marks.length - 1; i++) if (y < marks[i + 1]) return i + Math.max(0, (y - marks[i]) / (marks[i + 1] - marks[i])); return marks.length - 1; };
const high = s => { const i = Math.min(alts.length - 2, Math.floor(s)), f = s - i, a = alts[i], b = alts[i + 1]; return a > 3 && b > 3 ? Math.exp(Math.log(a) + (Math.log(b) - Math.log(a)) * f) : a + (b - a) * f; };
const tick = () => {
  const s = story(), q = $('#solid').getBoundingClientRect(), v = innerHeight, h = high(Math.min(s, 6)), r = Math.round(Math.abs(h) > 100 ? h / 10 : h) * (Math.abs(h) > 100 ? 10 : 1); $('#alt').textContent = (r < 0 ? '−' + -r : r || 0) + ' m';
  root.classList.toggle('moved', scrollY > 90); $('#mark').style.top = Math.min(100, s * 20) + '%'; $$('#line a').forEach((a, i) => i === Math.round(s) ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  stay.read = Math.max(0, ...beats.map(b => { const r = b.getBoundingClientRect(), c = (r.top + r.height / 2) / v; return Math.min(1, Math.max(0, 2.6 - Math.abs(c - .5) * 4)); })); stay.story = s <= 5 ? s : q.bottom > v * 1.3 ? 5 : 6; stay.hidden = q.top < -v * .12 && q.bottom > v * 1.02; $('#line').classList.toggle('off', q.top < v * .9 || s > 5.4);
};
/* links to a stop land where its picture is composed, not at the edge of its section */
document.addEventListener('click', e => { const l = e.target.closest?.('a[href^="#"]'), i = l ? stops.findIndex(x => '#' + x.id === l.getAttribute('href')) : -1; if (i < 0 || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); measure(); scrollTo({ top: marks[i], behavior: calmly ? 'auto' : 'smooth' }); });
addEventListener('scroll', tick, { passive: true }); new ResizeObserver(() => { measure(); tick(); }).observe(document.body); measure(); tick();
}
