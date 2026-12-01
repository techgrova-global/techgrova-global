
/* ── A. CFG ── */
const CFG = {
  contact: { email: 'connect@techgrovaglobal.com', wa: 'https://wa.me/911246709558' },
  urls: { home: '/', privacy: '/privacy-policy', terms: '/terms', caseStudies: '/case-studies', calendly: '' },
  api: { endpoint: '/api/consultation', upload: '/api/upload' },
  form: { briefMin: 15, briefMax: 2000, briefWarn: 1800, fileMaxMb: 20, sessionKey: 'tg_contact_v1', page_id: 'contact-lite' },
  sla: {
    tzOff: 5.5, open: 9, close: 18, days: [1, 2, 3, 4, 5],
    holidays: ['01-26', '08-15', '10-02', '12-25'],
    extraHolidays: ['2026-03-19', '2026-03-28', '2026-03-30', '2026-04-03', '2026-04-14', '2026-06-07', '2026-08-09', '2026-08-16', '2026-09-02', '2026-10-01', '2026-10-20', '2026-10-21', '2026-11-11'],
  },
};

/* ── B. STATE ── */
const S = {
  scope: null,
  dial: { code: 'US', dial: '+1', flag: '🇺🇸', name: 'United States' },
  files: [],
  submitting: false,
  submitted: false,
  attempted: false,
};

/* ── C. COUNTRIES ── */
const COUNTRIES = [
  { code: 'US', flag: '🇺🇸', name: 'United States', dial: '+1' },
  { code: 'CA', flag: '🇨🇦', name: 'Canada', dial: '+1' },
  { code: 'MX', flag: '🇲🇽', name: 'Mexico', dial: '+52' },
  { code: 'BR', flag: '🇧🇷', name: 'Brazil', dial: '+55' },
  { code: 'AR', flag: '🇦🇷', name: 'Argentina', dial: '+54' },
  { code: 'CO', flag: '🇨🇴', name: 'Colombia', dial: '+57' },
  { code: 'CL', flag: '🇨🇱', name: 'Chile', dial: '+56' },
  { code: 'PE', flag: '🇵🇪', name: 'Peru', dial: '+51' },
  { code: 'GB', flag: '🇬🇧', name: 'United Kingdom', dial: '+44' },
  { code: 'IE', flag: '🇮🇪', name: 'Ireland', dial: '+353' },
  { code: 'DE', flag: '🇩🇪', name: 'Germany', dial: '+49' },
  { code: 'FR', flag: '🇫🇷', name: 'France', dial: '+33' },
  { code: 'NL', flag: '🇳🇱', name: 'Netherlands', dial: '+31' },
  { code: 'BE', flag: '🇧🇪', name: 'Belgium', dial: '+32' },
  { code: 'CH', flag: '🇨🇭', name: 'Switzerland', dial: '+41' },
  { code: 'AT', flag: '🇦🇹', name: 'Austria', dial: '+43' },
  { code: 'SE', flag: '🇸🇪', name: 'Sweden', dial: '+46' },
  { code: 'NO', flag: '🇳🇴', name: 'Norway', dial: '+47' },
  { code: 'DK', flag: '🇩🇰', name: 'Denmark', dial: '+45' },
  { code: 'FI', flag: '🇫🇮', name: 'Finland', dial: '+358' },
  { code: 'IS', flag: '🇮🇸', name: 'Iceland', dial: '+354' },
  { code: 'ES', flag: '🇪🇸', name: 'Spain', dial: '+34' },
  { code: 'PT', flag: '🇵🇹', name: 'Portugal', dial: '+351' },
  { code: 'IT', flag: '🇮🇹', name: 'Italy', dial: '+39' },
  { code: 'GR', flag: '🇬🇷', name: 'Greece', dial: '+30' },
  { code: 'PL', flag: '🇵🇱', name: 'Poland', dial: '+48' },
  { code: 'CZ', flag: '🇨🇿', name: 'Czech Republic', dial: '+420' },
  { code: 'SK', flag: '🇸🇰', name: 'Slovakia', dial: '+421' },
  { code: 'HU', flag: '🇭🇺', name: 'Hungary', dial: '+36' },
  { code: 'RO', flag: '🇷🇴', name: 'Romania', dial: '+40' },
  { code: 'BG', flag: '🇧🇬', name: 'Bulgaria', dial: '+359' },
  { code: 'HR', flag: '🇭🇷', name: 'Croatia', dial: '+385' },
  { code: 'RS', flag: '🇷🇸', name: 'Serbia', dial: '+381' },
  { code: 'SI', flag: '🇸🇮', name: 'Slovenia', dial: '+386' },
  { code: 'LT', flag: '🇱🇹', name: 'Lithuania', dial: '+370' },
  { code: 'LV', flag: '🇱🇻', name: 'Latvia', dial: '+371' },
  { code: 'EE', flag: '🇪🇪', name: 'Estonia', dial: '+372' },
  { code: 'LU', flag: '🇱🇺', name: 'Luxembourg', dial: '+352' },
  { code: 'MT', flag: '🇲🇹', name: 'Malta', dial: '+356' },
  { code: 'CY', flag: '🇨🇾', name: 'Cyprus', dial: '+357' },
  { code: 'UA', flag: '🇺🇦', name: 'Ukraine', dial: '+380' },
  { code: 'RU', flag: '🇷🇺', name: 'Russia', dial: '+7' },
  { code: 'AE', flag: '🇦🇪', name: 'UAE', dial: '+971' },
  { code: 'SA', flag: '🇸🇦', name: 'Saudi Arabia', dial: '+966' },
  { code: 'QA', flag: '🇶🇦', name: 'Qatar', dial: '+974' },
  { code: 'KW', flag: '🇰🇼', name: 'Kuwait', dial: '+965' },
  { code: 'BH', flag: '🇧🇭', name: 'Bahrain', dial: '+973' },
  { code: 'OM', flag: '🇴🇲', name: 'Oman', dial: '+968' },
  { code: 'JO', flag: '🇯🇴', name: 'Jordan', dial: '+962' },
  { code: 'LB', flag: '🇱🇧', name: 'Lebanon', dial: '+961' },
  { code: 'IL', flag: '🇮🇱', name: 'Israel', dial: '+972' },
  { code: 'IN', flag: '🇮🇳', name: 'India', dial: '+91' },
  { code: 'SG', flag: '🇸🇬', name: 'Singapore', dial: '+65' },
  { code: 'AU', flag: '🇦🇺', name: 'Australia', dial: '+61' },
  { code: 'NZ', flag: '🇳🇿', name: 'New Zealand', dial: '+64' },
  { code: 'JP', flag: '🇯🇵', name: 'Japan', dial: '+81' },
  { code: 'KR', flag: '🇰🇷', name: 'South Korea', dial: '+82' },
  { code: 'CN', flag: '🇨🇳', name: 'China', dial: '+86' },
  { code: 'TW', flag: '🇹🇼', name: 'Taiwan', dial: '+886' },
  { code: 'HK', flag: '🇭🇰', name: 'Hong Kong', dial: '+852' },
  { code: 'MY', flag: '🇲🇾', name: 'Malaysia', dial: '+60' },
  { code: 'PH', flag: '🇵🇭', name: 'Philippines', dial: '+63' },
  { code: 'ID', flag: '🇮🇩', name: 'Indonesia', dial: '+62' },
  { code: 'TH', flag: '🇹🇭', name: 'Thailand', dial: '+66' },
  { code: 'VN', flag: '🇻🇳', name: 'Vietnam', dial: '+84' },
  { code: 'LK', flag: '🇱🇰', name: 'Sri Lanka', dial: '+94' },
  { code: 'NP', flag: '🇳🇵', name: 'Nepal', dial: '+977' },
  { code: 'BD', flag: '🇧🇩', name: 'Bangladesh', dial: '+880' },
  { code: 'PK', flag: '🇵🇰', name: 'Pakistan', dial: '+92' },
  { code: 'MM', flag: '🇲🇲', name: 'Myanmar', dial: '+95' },
  { code: 'KZ', flag: '🇰🇿', name: 'Kazakhstan', dial: '+7' },
  { code: 'ZA', flag: '🇿🇦', name: 'South Africa', dial: '+27' },
  { code: 'NG', flag: '🇳🇬', name: 'Nigeria', dial: '+234' },
  { code: 'KE', flag: '🇰🇪', name: 'Kenya', dial: '+254' },
  { code: 'EG', flag: '🇪🇬', name: 'Egypt', dial: '+20' },
  { code: 'GH', flag: '🇬🇭', name: 'Ghana', dial: '+233' },
  { code: 'MA', flag: '🇲🇦', name: 'Morocco', dial: '+212' },
  { code: 'ET', flag: '🇪🇹', name: 'Ethiopia', dial: '+251' },
  { code: 'TZ', flag: '🇹🇿', name: 'Tanzania', dial: '+255' },
  { code: 'UG', flag: '🇺🇬', name: 'Uganda', dial: '+256' },
  { code: 'SN', flag: '🇸🇳', name: 'Senegal', dial: '+221' },
];

/* ── D. TZ_MAP ── */
const TZ_MAP = {
  'America/New_York': 'US', 'America/Chicago': 'US', 'America/Denver': 'US',
  'America/Los_Angeles': 'US', 'America/Phoenix': 'US', 'America/Anchorage': 'US',
  'Pacific/Honolulu': 'US', 'America/Indiana/Indianapolis': 'US', 'America/Detroit': 'US',
  'America/Toronto': 'CA', 'America/Vancouver': 'CA', 'America/Edmonton': 'CA',
  'America/Mexico_City': 'MX', 'America/Sao_Paulo': 'BR',
  'America/Argentina/Buenos_Aires': 'AR', 'America/Argentina/Cordoba': 'AR',
  'America/Bogota': 'CO', 'America/Santiago': 'CL', 'America/Lima': 'PE',
  'Europe/London': 'GB', 'Europe/Dublin': 'IE',
  'Europe/Paris': 'FR', 'Europe/Berlin': 'DE', 'Europe/Amsterdam': 'NL',
  'Europe/Stockholm': 'SE', 'Europe/Oslo': 'NO', 'Europe/Copenhagen': 'DK',
  'Europe/Helsinki': 'FI', 'Europe/Zurich': 'CH', 'Europe/Rome': 'IT',
  'Europe/Madrid': 'ES', 'Europe/Lisbon': 'PT', 'Europe/Brussels': 'BE',
  'Europe/Vienna': 'AT', 'Europe/Warsaw': 'PL', 'Europe/Bucharest': 'RO',
  'Europe/Kiev': 'UA', 'Europe/Kyiv': 'UA',
  'Europe/Athens': 'GR', 'Europe/Prague': 'CZ', 'Europe/Budapest': 'HU',
  'Europe/Bratislava': 'SK', 'Europe/Sofia': 'BG', 'Europe/Zagreb': 'HR',
  'Europe/Belgrade': 'RS', 'Europe/Ljubljana': 'SI', 'Europe/Vilnius': 'LT',
  'Europe/Riga': 'LV', 'Europe/Tallinn': 'EE', 'Europe/Luxembourg': 'LU',
  'Atlantic/Reykjavik': 'IS', 'Europe/Valletta': 'MT', 'Asia/Nicosia': 'CY',
  'Europe/Moscow': 'RU', 'Europe/Samara': 'RU', 'Asia/Yekaterinburg': 'RU',
  'Asia/Novosibirsk': 'RU',
  'Australia/Sydney': 'AU', 'Australia/Melbourne': 'AU', 'Australia/Brisbane': 'AU',
  'Australia/Perth': 'AU', 'Australia/Adelaide': 'AU',
  'Pacific/Auckland': 'NZ',
  'Asia/Singapore': 'SG', 'Asia/Dubai': 'AE', 'Asia/Riyadh': 'SA',
  'Asia/Qatar': 'QA', 'Asia/Kuwait': 'KW', 'Asia/Bahrain': 'BH',
  'Asia/Muscat': 'OM', 'Asia/Amman': 'JO', 'Asia/Beirut': 'LB',
  'Asia/Jerusalem': 'IL', 'Asia/Tel_Aviv': 'IL',
  'Asia/Kolkata': 'IN', 'Asia/Calcutta': 'IN',
  'Asia/Tokyo': 'JP', 'Asia/Seoul': 'KR',
  'Asia/Shanghai': 'CN', 'Asia/Chongqing': 'CN',
  'Asia/Taipei': 'TW', 'Asia/Hong_Kong': 'HK',
  'Asia/Kuala_Lumpur': 'MY', 'Asia/Manila': 'PH',
  'Asia/Jakarta': 'ID', 'Asia/Bangkok': 'TH',
  'Asia/Ho_Chi_Minh': 'VN', 'Asia/Saigon': 'VN',
  'Asia/Colombo': 'LK', 'Asia/Kathmandu': 'NP',
  'Asia/Dhaka': 'BD', 'Asia/Karachi': 'PK',
  'Asia/Yangon': 'MM', 'Asia/Rangoon': 'MM',
  'Asia/Almaty': 'KZ',
  'Africa/Johannesburg': 'ZA', 'Africa/Lagos': 'NG', 'Africa/Nairobi': 'KE',
  'Africa/Cairo': 'EG', 'Africa/Accra': 'GH',
  'Africa/Casablanca': 'MA', 'Africa/Addis_Ababa': 'ET',
  'Africa/Dar_es_Salaam': 'TZ', 'Africa/Kampala': 'UG', 'Africa/Dakar': 'SN',
};

/* ── F. UTILS ── */
const $ = id => document.getElementById(id);
const announce = msg => { const e = $('srAnnounce'); if (!e) return; e.textContent = ''; requestAnimationFrame(() => e.textContent = msg); };
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function shake(id) {
  const e = $(id); if (!e) return;
  e.classList.remove('shaking'); void e.offsetWidth;
  e.classList.add('shaking');
  e.addEventListener('animationend', () => e.classList.remove('shaking'), { once: true });
}

/* ── INIT ── */
function init() {
  const set = (id, prop, val) => {
    const e = $(id); if (e) e[prop] = val;
  };

  //set('logoLink','href',CFG.urls.home);
  //set('sideBackLink','href',CFG.urls.home);
  //set('sideBackLinkBottom','href',CFG.urls.home);
  //set('footEmail','href','mailto:'+CFG.contact.email);
  //set('footWa','href',CFG.contact.wa);
  //set('footPrivacy','href',CFG.urls.privacy);
  //set('privacyLink','href',CFG.urls.privacy);
  //set('termsLink','href',CFG.urls.terms);
  //set('confHomeLink','href',CFG.urls.home);
  //set('confCaseStudies','href',CFG.urls.caseStudies);

  /* Calendly guard */
  if (CFG.urls.calendly && CFG.urls.calendly !== 'CALENDLY_URL_HERE') {
    set('confCalendly', 'href', CFG.urls.calendly);
  } else {
    const cb = $('confCalendly');
    if (cb) { cb.style.display = 'none'; }
  }

  /* UTM + meta */
  try {
    const p = new URLSearchParams(location.search);
    set('u_src', 'value', p.get('utm_source') || '');
    set('u_med', 'value', p.get('utm_medium') || '');
    set('u_cmp', 'value', p.get('utm_campaign') || '');
    set('u_lp', 'value', location.href);
    set('u_ref', 'value', document.referrer);
  } catch (e) { }

  const pid = $('h_page_id'); if (pid) pid.value = CFG.form.page_id;

  buildDialList(COUNTRIES);
  detectCountry();
  restoreDraft();
}

/* ── G. SCOPE PILLS ── */
function selectScope(val) {
  document.querySelectorAll('#scopePills .sp').forEach(c => {
    c.setAttribute('aria-checked', c.dataset.value === val ? 'true' : 'false');
  });
  S.scope = val;
  const h = $('h_scope');
  if (h) h.value = val;

  const icpNode = $('h_icp');
  if (icpNode && val === "DEDICATED_TEAM_ODC") {
    icpNode.value = "dt";
  } else {
    icpNode.value = "";
  }
}

function initScopeKeys() {
  const g = $('scopePills'); if (!g) return;
  g.addEventListener('keydown', e => {
    const cards = [...g.querySelectorAll('.sp')];
    const i = cards.indexOf(document.activeElement); if (i < 0) return;
    const cols = window.innerWidth <= 420 ? 1 : 3;
    let n = i;
    if (e.key === 'ArrowRight') { n = (i + 1) % cards.length; e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { n = (i - 1 + cards.length) % cards.length; e.preventDefault(); }
    else if (e.key === 'ArrowDown') { n = Math.min(i + cols, cards.length - 1); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { n = Math.max(i - cols, 0); e.preventDefault(); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); cards[i].click(); return; }
    if (n !== i) cards[n].focus();
  });
}

/* ── PHONE DIAL ── */
let dialHi = -1;
let dialFiltered = [...COUNTRIES];

function buildDialList(list) {
  const el = $('dialList'); if (!el) return;
  dialFiltered = list;
  el.innerHTML = list.map((c, i) => `
    <button type="button" class="dial-opt${c.code === S.dial.code ? ' sel' : ''}"
      data-i="${i}" role="option" aria-selected="${c.code === S.dial.code}">
      <span class="dial-opt-flag" aria-hidden="true">${c.flag}</span>
      <span class="dial-opt-name">${esc(c.name)}</span>
      <span class="dial-opt-code">${esc(c.dial)}</span>
    </button>`).join('');
  el.querySelectorAll('.dial-opt').forEach((btn, i) => {
    btn.addEventListener('click', () => pickDial(dialFiltered[i]));
  });
}

function pickDial(c) {
  S.dial = c;
  const f = $('dialFlag'), d = $('dialCode'), b = $('dialBtn');
  if (f) f.textContent = c.flag;
  if (d) d.textContent = c.dial;
  if (b) b.setAttribute('aria-label', `Select country code, currently ${c.name} ${c.dial}`);
  const h = $('h_dial'); if (h) h.value = c.dial;
  const hc = $('h_country'); if (hc) hc.value = c.name;
  closeDial();
  $('phoneNum') && $('phoneNum').focus();
}

function positionDrop() {
  const wrap = $('phoneWrapInner');
  if (!wrap) return;
  const r = wrap.getBoundingClientRect();
  const dd = $('dialDrop'); if (!dd) return;
  dd.style.top = (r.bottom + 4) + 'px';
  const left = Math.min(r.left, window.innerWidth - 296);
  dd.style.left = Math.max(12, left) + 'px';
}

function openDial() {
  const dd = $('dialDrop'), btn = $('dialBtn');
  if (!dd) return;
  positionDrop();
  dd.classList.add('open');
  btn && btn.setAttribute('aria-expanded', 'true');
  dialHi = -1;
  const s = $('dialSearch');
  if (s) { s.value = ''; setTimeout(() => s.focus(), 40); }
  buildDialList(COUNTRIES);
  setTimeout(() => $('dialList')?.querySelector('.sel')?.scrollIntoView({ block: 'nearest' }), 60);
}

function closeDial() {
  const dd = $('dialDrop'), btn = $('dialBtn');
  if (!dd) return;
  dd.classList.remove('open');
  btn && btn.setAttribute('aria-expanded', 'false');
  dialHi = -1;
}

function filterDial(q) {
  const l = q.toLowerCase();
  buildDialList(q ? COUNTRIES.filter(c => c.name.toLowerCase().includes(l) || c.dial.includes(q) || c.code.toLowerCase() === l) : COUNTRIES);
  dialHi = -1;
}

function moveDial(delta) {
  const opts = [...$('dialList').querySelectorAll('.dial-opt')];
  if (!opts.length) return;
  dialHi = Math.max(0, Math.min(dialHi + delta, opts.length - 1));
  opts.forEach((o, i) => o.classList.toggle('hi', i === dialHi));
  opts[dialHi]?.scrollIntoView({ block: 'nearest' });
}

/* ── H. VALIDATION ── */
const valEmail = v => /^(?!.*\.\.)[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]{0,62}[a-zA-Z0-9])?@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(v.trim());

function valField(iid, eid, wid, test) {
  const inp = $(iid), err = $(eid), wrap = $(wid); if (!inp) return true;
  const ok = test(inp.value);
  if (wrap) { wrap.classList.toggle('ok', ok); wrap.classList.toggle('err', !ok); }
  if (err) err.classList.toggle('show', !ok);
  if (!ok) shake(wid);
  return ok;
}

function valAll() {
  const a = valField('fName', 'nameErr', 'nameWrap', v => v.trim().length >= 2);
  const b = valField('fEmail', 'emailErr', 'emailWrap', v => valEmail(v));
  const c = valField('fBrief', 'briefErr', 'briefWrap', v => v.trim().length >= CFG.form.briefMin);
  if (!a) $('fName')?.focus();
  else if (!b) $('fEmail')?.focus();
  else if (!c) $('fBrief')?.focus();
  return a && b && c;
}

/* ── BRIEF PROGRESS ── */
function updateBrief(v) {
  const len = v.length;
  const min = CFG.form.briefMin;
  const max = CFG.form.briefMax;
  const unlocked = len >= min;

  const fill = $('briefFill');
  const track = fill?.closest('.brief-track');

  if (fill) {
    const pct = Math.min(len / min * 100, 100);
    fill.style.width = pct + '%';
    fill.classList.remove('stage-1', 'stage-2', 'stage-3', 'stage-4', 'has-text');
    if (len === 0) {/* empty */ }
    else if (unlocked) { fill.classList.add('stage-4', 'has-text'); }
    else if (len >= 11) { fill.classList.add('stage-3', 'has-text'); }
    else if (len >= 6) { fill.classList.add('stage-2', 'has-text'); }
    else { fill.classList.add('stage-1', 'has-text'); }
  }

  if (track) {
    const wasUnlocked = track.classList.contains('unlocked');
    if (unlocked && !wasUnlocked) {
      track.classList.add('unlocked');
      setTimeout(() => track.classList.remove('unlocked'), 600);
    }
  }

  const ht = $('briefHint');
  const hintWrap = $('briefHintWrap');
  if (ht) {
    if (!unlocked) ht.textContent = (min - len) + ' character' + (min - len !== 1 ? 's' : '') + ' to unlock';
    else if (len < 100) ht.textContent = 'Any deadlines, tech stack, or constraints?';
    else ht.textContent = 'Great brief — plenty to work with';
  }
  hintWrap?.classList.toggle('ok', unlocked);

  const bc = $('briefCount');
  if (bc) { bc.textContent = len + ' / ' + max; bc.classList.toggle('warn', len >= CFG.form.briefWarn); }

  $('briefCheck')?.classList.toggle('show', unlocked);

  /* Live-clear error on meeting threshold */
  if (unlocked && S.attempted) {
    $('briefWrap')?.classList.remove('err');
    $('briefErr')?.classList.remove('show');
  }
}

/* ── I. FILES ── */
function addFiles(list) {
  const max = CFG.form.fileMaxMb * 1024 * 1024;
  [...list].forEach(f => {
    if (f.size > max) { announce(f.name + ' exceeds ' + CFG.form.fileMaxMb + ' MB limit'); return; }
    if (!S.files.some(x => x.name === f.name && x.size === f.size)) S.files.push(f);
  });
  renderPills();
}

function renderPills() {
  const c = $('filePills'); if (!c) return;
  c.innerHTML = S.files.map((f, i) => `
    <div class="fpill">
      <span>${esc(f.name)}</span>
      <button class="fpill-rm" type="button" data-i="${i}" aria-label="Remove ${esc(f.name)}">
        <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>`).join('');
}

/* ── J. COUNTRY DETECTION ── */
function applyCountry(code) {
  const c = COUNTRIES.find(x => x.code === code);
  if (c) {
    S.dial = c;
    const f = $('dialFlag'), d = $('dialCode'), b = $('dialBtn');
    if (f) f.textContent = c.flag;
    if (d) d.textContent = c.dial;
    if (b) b.setAttribute('aria-label', `Select country code, currently ${c.name} ${c.dial}`);
    const h = $('h_dial'); if (h) h.value = c.dial;
    const hc = $('h_country'); if (hc) hc.value = c.name;
    buildDialList(COUNTRIES);
  }
}

function detectCountry() {
  const cf = window.VC_COUNTRY;
  if (cf && typeof cf === 'string' && cf.length === 2 && cf !== 'XX' && cf !== 'T1') {
    applyCountry(cf.toUpperCase()); return;
  }
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const code = TZ_MAP[tz];
    if (code) { applyCountry(code); return; }
  } catch (e) { }
  applyCountry('US');
}

/* ── K. DEADLINE ── */
function calcDeadline() {
  const whenEl = $('confWhen'), localEl = $('confLocal');
  if (!whenEl) return;
  try {
    const SLA_MS = 8 * 3600000, IST_OFF = CFG.sla.tzOff * 3600000;
    const OPEN = CFG.sla.open, CLOSE = CFG.sla.close, WDAYS_CFG = CFG.sla.days;
    const FIXED = CFG.sla.holidays || ['01-26', '08-15', '10-02', '12-25'];
    const EXTRA = CFG.sla.extraHolidays || [];
    function isHoliday(istMs) {
      const d = new Date(istMs);
      const mm = String(d.getUTCMonth() + 1).padStart(2, '0');
      const dd = String(d.getUTCDate()).padStart(2, '0');
      const yyyy = d.getUTCFullYear();
      return FIXED.includes(mm + '-' + dd) ||
        EXTRA.includes(yyyy + '-' + mm + '-' + dd) ||
        EXTRA.includes(mm + '-' + dd);
    }
    const getH = ms => new Date(ms).getUTCHours();
    const getMin = ms => new Date(ms).getUTCMinutes();
    const getDay = ms => new Date(ms).getUTCDay();
    const dayStart = ms => { const d = new Date(ms); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()); };
    const dateKey = ms => { const d = new Date(ms); return d.getUTCFullYear() + '-' + d.getUTCMonth() + '-' + d.getUTCDate(); };
    function fmtIST(ms) {
      const h = new Date(ms).getUTCHours(), m = new Date(ms).getUTCMinutes();
      const ampm = h >= 12 ? 'PM' : 'AM', h12 = h % 12 || 12;
      return h12 + ':' + (m < 10 ? '0' : '') + m + '\u202f' + ampm + ' IST';
    }
    const WDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const nowIST = Date.now() + IST_OFF;
    let cur = nowIST, rem = SLA_MS;
    while (rem > 0) {
      const day = getDay(cur), hour = getH(cur);
      if (!WDAYS_CFG.includes(day) || isHoliday(cur) || hour >= CLOSE) {
        cur = dayStart(cur) + 86400000 + OPEN * 3600000; continue;
      }
      if (hour < OPEN) { cur = dayStart(cur) + OPEN * 3600000; continue; }
      const msLeft = (CLOSE - hour) * 3600000 - getMin(cur) * 60000;
      if (rem <= msLeft) { cur += rem; rem = 0; }
      else { rem -= msLeft; cur = dayStart(cur) + 86400000 + OPEN * 3600000; }
    }
    const diffH = (cur - nowIST) / 3600000;
    if (diffH < 1) { whenEl.textContent = 'within the hour'; return; }
    if (diffH < 3) { whenEl.textContent = 'within a couple of hours'; return; }
    const todStr = dateKey(nowIST), tomStr = dateKey(nowIST + 86400000), curStr = dateKey(cur);
    const dayLabel = curStr === todStr ? 'today' : curStr === tomStr ? 'tomorrow' : WDAYS[getDay(cur)];
    whenEl.textContent = 'by ' + fmtIST(cur) + ' ' + dayLabel;
    if (localEl) {
      const localOff = -(new Date().getTimezoneOffset()) * 60000;
      if (Math.abs(localOff - IST_OFF) > 900000) {
        const localStr = new Date(cur - IST_OFF).toLocaleTimeString('en', { hour: 'numeric', minute: '2-digit', hour12: true });
        localEl.textContent = '(' + localStr + ' your time)';
        localEl.style.display = 'block';
      }
    }
  } catch (x) { whenEl.textContent = 'within 8 business hours'; }
}

/* ── L. SESSION DRAFT ── */
function saveDraft() {
  try {
    sessionStorage.setItem(CFG.form.sessionKey, JSON.stringify({
      name: $('fName')?.value || '',
      email: $('fEmail')?.value || '',
      phone: $('phoneNum')?.value || '',
      brief: $('fBrief')?.value || '',
      scope: S.scope,
    }));
  } catch (e) { }
}

function restoreDraft() {
  try {
    const raw = sessionStorage.getItem(CFG.form.sessionKey); if (!raw) return;
    const d = JSON.parse(raw);
    [['fName', d.name], ['fEmail', d.email], ['phoneNum', d.phone], ['fBrief', d.brief]]
      .forEach(([id, v]) => { const e = $(id); if (e && v) e.value = v; });
    if (d.brief) updateBrief(d.brief);
    if (d.scope) selectScope(d.scope);
  } catch (e) { }
}

/* ── M. SUBMIT ── */
async function handleSubmit(e) {
  e.preventDefault();
  if (S.submitting || S.submitted) return;
  S.attempted = true;
  const eb = $('submitErr');
  if (eb) { eb.textContent = ''; eb.classList.remove('show'); }

  if (!valAll()) {
    //if(eb){eb.textContent='Please fix the errors above.';eb.classList.add('show');}
    return;
  }
  S.submitting = true;
  $('h_sat').value = new Date().toISOString();

  /* Set phone hidden field */
  const num = $('phoneNum')?.value?.trim();
  if (num) { const hp = $('h_phone'); if (hp) hp.value = S.dial.dial + ' ' + num.replace(/^\+/, ''); }

  const cta = $('submitBtn'); if (cta) cta.classList.add('loading');
  try {
    if (typeof grecaptcha !== 'undefined' && grecaptcha && typeof grecaptcha.ready === 'function') {
      const pxlToken = await new Promise(resolve => {
        grecaptcha.ready(function () {
          grecaptcha.execute('6LfpW60nAAAAAO38ivvX-w6ZqaRR4FcrjuaeBc6w', {
            action: 'validate_captcha'
          }).then(resolve).catch(() => resolve(null));
        });
      });
      if (pxlToken) {
        const rcFld = document.getElementById('g-recaptcha-response');
        if (rcFld) rcFld.value = pxlToken;
      }
    }
  } catch (e) { }

  try {
    const formEl = $('liteForm');
    if (formEl) {
      const fd = new FormData(formEl);
      const payload = {};
      fd.forEach((value, key) => { payload[key] = value; });
      fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => { });
    }
  } catch (err) {
    console.warn('Submission network fallback:', err);
  }

  await new Promise(res => setTimeout(res, 600));
  S.submitted = true;
  if (cta) { cta.classList.remove('loading'); cta.classList.add('done'); }
  setTimeout(showConfirm, 350);
  try { sessionStorage.removeItem(CFG.form.sessionKey); } catch (x) { }
}

function showConfirm() {
  const fc = $('formCard');
  if (fc) fc.style.display = 'none';
  const cs = $('confirmScreen');
  if (!cs) return;
  cs.removeAttribute('hidden');
  cs.classList.add('open');

  /* Echo email */
  const emailEl = $('fEmail');
  const confEmail = $('confEmail');
  if (confEmail && emailEl) confEmail.textContent = emailEl.value.trim();

  calcDeadline();
  setTimeout(() => $('confTitle')?.focus(), 100);
  announce("Brief submitted. We'll reply within 8 business hours.");
}

/* ── N. EVENT WIRING ── */
(function(fn){if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fn);}else{fn();}})(() => {
  if (typeof loadReCapJS === 'function') {
    loadReCapJS();
  }
  init();

  /* Scope pills */
  document.querySelectorAll('#scopePills .sp').forEach(c => {
    c.addEventListener('click', () => selectScope(c.dataset.value));
  });
  initScopeKeys();

  /* Dial button */
  $('dialBtn')?.addEventListener('click', e => {
    e.stopPropagation();
    $('dialDrop')?.classList.contains('open') ? closeDial() : openDial();
  });

  /* Dial search */
  $('dialSearch')?.addEventListener('input', function () { filterDial(this.value); });
  $('dialSearch')?.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); moveDial(1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); moveDial(-1); }
    else if (e.key === 'Enter') {
      e.preventDefault();
      if (dialHi >= 0 && dialFiltered[dialHi]) pickDial(dialFiltered[dialHi]);
    }
    else if (e.key === 'Escape') { closeDial(); $('dialBtn')?.focus(); }
    else if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault();
      $('dialList')?.querySelector('.dial-opt')?.focus();
    }
  });

  /* Focus trap inside dial dropdown */
  $('dialDrop')?.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeDial(); $('dialBtn')?.focus(); return; }
    if (e.key === 'Tab') {
      const focusable = [...($('dialDrop').querySelectorAll('input,button'))];
      const first = focusable[0], last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* Close dial on outside click */
  document.addEventListener('click', e => {
    if (!$('dialDrop')?.classList.contains('open')) return;
    if (!$('dialDrop').contains(e.target) && !$('dialBtn')?.contains(e.target)) closeDial();
  });

  /* Reposition dial on scroll */
  window.addEventListener('scroll', () => {
    if (!$('dialDrop')?.classList.contains('open')) return;
    positionDrop();
  }, { passive: true });

  /* Close dial on resize */
  window.addEventListener('resize', () => {
    if ($('dialDrop')?.classList.contains('open')) closeDial();
  }, { passive: true });

  /* Brief textarea */
  $('fBrief')?.addEventListener('input', function () {
    updateBrief(this.value);
    saveDraft();
  });

  //File Upload Handler Check

  //const $ = (id) => document.getElementById(id);

  /* Toggle attach area */
  $('attachToggle')?.addEventListener('click', () => {
    const uz = $('uploadZone');
    const expanded = $('attachToggle').getAttribute('aria-expanded') === 'true';

    $('attachToggle').setAttribute('aria-expanded', (!expanded).toString());

    if (uz) {
      uz.classList.toggle('visible', !expanded);
      uz.setAttribute('aria-hidden', expanded.toString());
    }
  });


  /* Browse button */
  $('browseBtn')?.addEventListener('click', e => {
    e.stopPropagation();
    $('fFiles')?.click();
  });


  /* Click upload zone */
  $('uploadZone')?.addEventListener('click', e => {
    if (e.target === $('browseBtn')) return;
    $('fFiles')?.click();
  });


  /* Drag drop */
  $('uploadZone')?.addEventListener('dragover', e => {
    e.preventDefault();
    $('uploadZone').classList.add('drag');
  });

  $('uploadZone')?.addEventListener('dragleave', () => {
    $('uploadZone').classList.remove('drag');
  });

  $('uploadZone')?.addEventListener('drop', e => {
    e.preventDefault();
    $('uploadZone').classList.remove('drag');

    if (e.dataTransfer?.files) {
      handleFiles(e.dataTransfer.files);
    }
  });


  /* File input change */
  $('fFiles')?.addEventListener('change', function () {
    handleFiles(this.files);
    this.value = '';
  });


  /* Error handler */
  function setFileError(msg) {
    const container = $('file-type-error');
    if (!container) return;

    container.innerHTML = msg;

    setTimeout(() => {
      container.innerHTML = '';
    }, 3000);
  }


  /* Validate files */
  function handleFiles(files) {

    setFileError("");

    const filePills = $('filePills');
    const maxFiles = 10;

    if (filePills.children.length >= maxFiles) {
      setFileError("You can not upload more then 10 media files.");
      return;
    }

    if ((files.length + filePills.children.length) > maxFiles) {
      setFileError("You can not upload more then 10 media files.");
      return;
    }

    files = [...files];
    files.forEach(uploadFile);
  }


  /* Upload file */
  function uploadFile(file) {
    setFileError("");
    let uldCounter = document.getElementById("uplcounter");
    if (parseInt(uldCounter?.value || '0') >= 10) {
      setFileError("You can not upload more than 10 media files.");
      return;
    }
    const filePills = $('filePills');

    const fileSize = file.size / 1024 / 1024;
    if (fileSize > 20) {
      setFileError("Uploaded document exceeds the maximum size limit of 20 MB");
      return;
    }

    const fileName = file.name;
    const dotIndex = fileName.lastIndexOf('.');
    const baseName = dotIndex !== -1 ? fileName.substring(0, dotIndex) : fileName;
    const extension = dotIndex !== -1 ? fileName.substring(dotIndex) : '';
    let trimmedBaseName = baseName.length > 60 ? baseName.substring(0, 60) : baseName;
    const trimmedFileName = trimmedBaseName + extension;

    const addPillLocally = (storedName) => {
      let counterValue = parseInt(uldCounter?.value || '0');
      counterValue++;
      if (uldCounter) uldCounter.value = counterValue;

      let uploadedField = $('Uploadedfilename');
      if (uploadedField) {
        if (uploadedField.value === '') {
          uploadedField.value = storedName;
        } else {
          uploadedField.value += ',' + storedName;
        }
      }

      let pill = document.createElement('div');
      pill.classList.add('fpill');
      pill.innerHTML = `
      <span class="fpill-name">${esc(trimmedFileName)}</span>
      <button type="button" class="fpill-rm" data-file="${esc(storedName)}" aria-label="Remove file">&times;</button>
    `;
      filePills?.appendChild(pill);
    };

    try {
      let form_data = new FormData();
      form_data.append('file', file);
      const xhttp = new XMLHttpRequest();
      const targetUrl = CFG.api.upload || "/api/upload";
      xhttp.open("POST", targetUrl, true);
      xhttp.onload = function () {
        if (xhttp.status === 200) {
          try {
            let response = JSON.parse(xhttp.responseText);
            if (response.status === true) {
              addPillLocally(response.file || fileName);
            } else {
              addPillLocally(fileName);
            }
          } catch (e) {
            addPillLocally(fileName);
          }
        } else {
          addPillLocally(fileName);
        }
      };
      xhttp.onerror = function () {
        addPillLocally(fileName);
      };
      xhttp.send(form_data);
    } catch (e) {
      addPillLocally(fileName);
    }
  }

  /* Remove file */
  $('filePills')?.addEventListener('click', e => {
    const btn = e.target.closest('.fpill-rm');
    if (!btn) return;

    const pill = btn.closest('.fpill');
    const imageName = btn.dataset.file;
    const uldCounter = document.getElementById("uplcounter");
    if (uldCounter) {
      let counterValue = parseInt(uldCounter.value || '0');
      if (counterValue > 0) counterValue--;
      uldCounter.value = counterValue;
    }

    let uploadedField = document.getElementById('Uploadedfilename');
    if (uploadedField && imageName) {
      let files = uploadedField.value.split(',').filter(Boolean);
      files = files.filter(f => f !== imageName);
      uploadedField.value = files.join(',');
    }

    try {
      const xhttp = new XMLHttpRequest();
      const targetUrl = (CFG.api.upload || "/api/upload") + "?delete=1&imageName=" + encodeURIComponent(imageName);
      xhttp.open("GET", targetUrl, true);
      xhttp.send();
    } catch (e) { }

    pill?.remove();
  });

  function sw_validateStr(e) {
    const input = e.target;
    const maxLen = 50;

    // Allowed control keys
    const controlKeys = [
      "Backspace", "Delete", "ArrowLeft", "ArrowRight",
      "ArrowUp", "ArrowDown", "Tab"
    ];

    // Stop typing if max length reached (except control keys)
    if (input.value.length >= maxLen && !controlKeys.includes(e.key)) {
      e.preventDefault();
      return false;
    }

    // Allow control keys
    if (controlKeys.includes(e.key)) return true;

    // Allow letters, space, comma, apostrophe, hyphen
    const allowedPattern = /^[a-zA-Z\s,'-]$/;

    if (!allowedPattern.test(e.key)) {
      e.preventDefault();
      return false;
    }

    return true;
  }
  $('fName')?.addEventListener('keydown', sw_validateStr);
  /* Blur validation */
  $('fName')?.addEventListener('blur', function () {
    if (this.value.trim()) valField('fName', 'nameErr', 'nameWrap', v => v.trim().length >= 2);
  });
  $('fEmail')?.addEventListener('blur', function () {
    if (this.value.trim()) valField('fEmail', 'emailErr', 'emailWrap', v => valEmail(v));
  });

  /* Clear errors on input */
  $('fName')?.addEventListener('input', () => {
    $('nameWrap')?.classList.remove('err');
    $('nameErr')?.classList.remove('show');
    saveDraft();
  });
  $('fEmail')?.addEventListener('input', () => {
    $('emailWrap')?.classList.remove('err');
    $('emailErr')?.classList.remove('show');
    saveDraft();
  });
  $('phoneNum')?.addEventListener('input', saveDraft);

  /* Ctrl/Cmd+Enter submits form */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!S.submitting && !S.submitted) {
        $('liteForm')?.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    }
  });

  /* Form submit */
  $('liteForm')?.addEventListener('submit', handleSubmit);
});
