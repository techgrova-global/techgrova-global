/* ================================================================
   TECHGROVA GLOBAL MASTHEAD FORM — v33 · Light Theme
   ================================================================ */

/* ── PAGE_CONTEXT — EDIT THIS BLOCK PER PAGE ──────────────────────
   Deploy one version of this block per page type.
   The component HTML/CSS/JS never changes — only this config.
   ──────────────────────────────────────────────────────────────── */
const PAGE_CONTEXT = {
  /* ═══════════════════════════════════════════════════════════════
     COPY PRESETS — uncomment the block that matches this page.
     All other fields (on_submit, full_form_url, prefill_*) stay
     the same across page types — edit them once at the bottom.
     ═══════════════════════════════════════════════════════════════

     ── HOMEPAGE ────────────────────────────────────────────────── */
  page_id:    'homepage',
  card_title: "Tell us what you're building.",
  card_sub:   'No pitch. A straight conversation about what you need.',
  cta_label:  'Start talking',
  intent:     'not-sure',

  /* ── SERVICE HUB (AI, cloud, product engineering, etc.) ─��───────
  page_id:    'service-hub-ai',
  card_title: 'The right engineers. This week.',
  card_sub:   'Share your stack and timeline — matched in 48 hours.',
  cta_label:  'Get matched',
  intent:     'dedicated-team',
  ──────────────────────────────────────────────────────────────── */

  /* ── HIRE PAGES (hire-react-developer, etc.) ────────────────────
  page_id:    'hire-react-developer',
  card_title: 'React developers, vetted and ready.',
  card_sub:   'Share what you need. Pre-screened profiles in 48 hours.',
  cta_label:  "See who's available",
  intent:     'dedicated-team',
  ──────────────────────────────────────────────────────────────── */

  /* ── ICP: TECH PRODUCT — Ship Your Roadmap ──────────────────────
  page_id:    'icp-tech-product',
  card_title: 'Ship the roadmap. Keep the team lean.',
  card_sub:   'Tell us where you\'re stuck — engineers in your workflow within a week.',
  cta_label:  "Let's talk",
  intent:     'product-pod',
  ──────────────────────────────────────────────────────────────── */

  /* ── ICP: STARTUP / MVP BUILDER ────────────────────────────────
  page_id:    'icp-mvp-builder',
  card_title: 'Idea to working product. Fast.',
  card_sub:   'Share what you\'re building — scoped and staffed in days.',
  cta_label:  'Scope it',
  intent:     'mvp',
  ──────────────────────────────────────────────────────────────── */

  /* ── ICP: MID-MARKET MODERNISATION ─────────────────────────────
  page_id:    'icp-modernisation',
  card_title: 'Modernise without the risk.',
  card_sub:   'Tell us what\'s legacy — a structured path, no big-bang risk.',
  cta_label:  'Start the conversation',
  intent:     'legacy-rescue',
  ──────────────────────────────────────────────────────────────── */

  /* ── ICP: GCC / ENTERPRISE ──────────────────────���───────────────
  page_id:    'icp-gcc',
  card_title: 'Build the India centre your HQ trusts.',
  card_sub:   'Share your scale and governance needs — matched and accountable from day one.',
  cta_label:  'Talk to our team',
  intent:     'dedicated-team',
  ──────────────────────────────────────────────────────────────── */

  /* ── VS-COMPETITOR PAGES ────────────────────────────────────────
  page_id:    'vs-competitor',
  card_title: 'Make the right call.',
  card_sub:   'Tell us who you\'re comparing. Straight answers, no pitch.',
  cta_label:  'Get an honest view',
  intent:     'not-sure',
  ──────────────────────────────────────────────────────────────── */

  /* ── AI ENABLEMENT ──────────────────────────────────────────────
  page_id:    'service-ai-enablement',
  card_title: 'AI-ready engineers, on demand.',
  card_sub:   'Share your integration challenge — right specialists matched in 48 hours.',
  cta_label:  'Get matched',
  intent:     'ai-enablement',
  ──────────────────────────────────────────────────────────────── */

  /* ── SHARED CONFIG — same across all page types ─────────────── */
  on_submit:     'inline',   /* 'inline' = confirmation on page                */
                             /* 'full-form' = redirect to /contact with prefill */
  full_form_url: '/contact',
  prefill_scope: 'dedicated-team',
  prefill_brief: '',
};
/* ── END PAGE_CONTEXT ─────────────────────────────────────────── */

/* ── A. CFG ── */
const CFG = {
  contact: { email: 'connect@techgrovaglobal.com', wa: 'https://wa.me/911246709558' },
  urls:    { privacy: '/privacy', calendly: 'CALENDLY_URL_HERE' },
  api:     { endpoint: '/api/contact' },
  form:    { briefMin: 15, briefMax: 2000, briefWarn: 1800 },
  sla: { tzOff:5.5, open:9, close:18, days:[1,2,3,4,5], holidays:['01-26','08-15','10-02','12-25'], extraHolidays:['2026-03-19','2026-03-28','2026-03-30','2026-04-03','2026-04-14','2026-06-07','2026-08-09','2026-08-16','2026-09-02','2026-10-01','2026-10-20','2026-10-21','2026-11-11'] },
};

/* ── B. STATE ── */
const S = {
  dial: { code:'US', dial:'+1', flag:'🇺🇸', name:'United States' },
  submitting: false,
  submitted: false,
  attempted: false,  /* true after first submit attempt — tightens blur validation */
};

/* ── C. COUNTRIES (identical to v33) ── */
const COUNTRIES=[
  {code:'US',flag:'🇺🇸',name:'United States',    dial:'+1'},
  {code:'CA',flag:'🇨🇦',name:'Canada',           dial:'+1'},
  {code:'MX',flag:'🇲🇽',name:'Mexico',           dial:'+52'},
  {code:'BR',flag:'🇧🇷',name:'Brazil',           dial:'+55'},
  {code:'AR',flag:'🇦🇷',name:'Argentina',        dial:'+54'},
  {code:'CO',flag:'🇨🇴',name:'Colombia',         dial:'+57'},
  {code:'CL',flag:'🇨🇱',name:'Chile',            dial:'+56'},
  {code:'PE',flag:'🇵🇪',name:'Peru',             dial:'+51'},
  {code:'GB',flag:'🇬🇧',name:'United Kingdom',   dial:'+44'},
  {code:'IE',flag:'🇮🇪',name:'Ireland',          dial:'+353'},
  {code:'DE',flag:'🇩🇪',name:'Germany',          dial:'+49'},
  {code:'FR',flag:'🇫🇷',name:'France',           dial:'+33'},
  {code:'NL',flag:'🇳🇱',name:'Netherlands',      dial:'+31'},
  {code:'BE',flag:'🇧🇪',name:'Belgium',          dial:'+32'},
  {code:'CH',flag:'🇨🇭',name:'Switzerland',      dial:'+41'},
  {code:'AT',flag:'🇦🇹',name:'Austria',          dial:'+43'},
  {code:'SE',flag:'🇸🇪',name:'Sweden',           dial:'+46'},
  {code:'NO',flag:'🇳🇴',name:'Norway',           dial:'+47'},
  {code:'DK',flag:'🇩🇰',name:'Denmark',          dial:'+45'},
  {code:'FI',flag:'🇫🇮',name:'Finland',          dial:'+358'},
  {code:'IS',flag:'🇮🇸',name:'Iceland',          dial:'+354'},
  {code:'ES',flag:'🇪🇸',name:'Spain',            dial:'+34'},
  {code:'PT',flag:'🇵🇹',name:'Portugal',         dial:'+351'},
  {code:'IT',flag:'🇮🇹',name:'Italy',            dial:'+39'},
  {code:'GR',flag:'🇬🇷',name:'Greece',           dial:'+30'},
  {code:'PL',flag:'🇵🇱',name:'Poland',           dial:'+48'},
  {code:'CZ',flag:'🇨🇿',name:'Czech Republic',   dial:'+420'},
  {code:'SK',flag:'🇸🇰',name:'Slovakia',         dial:'+421'},
  {code:'HU',flag:'🇭🇺',name:'Hungary',          dial:'+36'},
  {code:'RO',flag:'🇷🇴',name:'Romania',          dial:'+40'},
  {code:'BG',flag:'🇧🇬',name:'Bulgaria',         dial:'+359'},
  {code:'HR',flag:'🇭🇷',name:'Croatia',          dial:'+385'},
  {code:'RS',flag:'🇷🇸',name:'Serbia',           dial:'+381'},
  {code:'SI',flag:'🇸🇮',name:'Slovenia',         dial:'+386'},
  {code:'LT',flag:'🇱🇹',name:'Lithuania',        dial:'+370'},
  {code:'LV',flag:'🇱🇻',name:'Latvia',           dial:'+371'},
  {code:'EE',flag:'🇪🇪',name:'Estonia',          dial:'+372'},
  {code:'LU',flag:'🇱🇺',name:'Luxembourg',       dial:'+352'},
  {code:'MT',flag:'🇲🇹',name:'Malta',            dial:'+356'},
  {code:'CY',flag:'🇨🇾',name:'Cyprus',           dial:'+357'},
  {code:'UA',flag:'🇺🇦',name:'Ukraine',          dial:'+380'},
  {code:'RU',flag:'🇷🇺',name:'Russia',           dial:'+7'},
  {code:'AE',flag:'🇦🇪',name:'UAE',              dial:'+971'},
  {code:'SA',flag:'🇸🇦',name:'Saudi Arabia',     dial:'+966'},
  {code:'QA',flag:'🇶🇦',name:'Qatar',            dial:'+974'},
  {code:'KW',flag:'🇰🇼',name:'Kuwait',           dial:'+965'},
  {code:'BH',flag:'🇧🇭',name:'Bahrain',          dial:'+973'},
  {code:'OM',flag:'🇴🇲',name:'Oman',             dial:'+968'},
  {code:'JO',flag:'🇯🇴',name:'Jordan',           dial:'+962'},
  {code:'LB',flag:'🇱🇧',name:'Lebanon',          dial:'+961'},
  {code:'IL',flag:'🇮🇱',name:'Israel',           dial:'+972'},
  {code:'IN',flag:'🇮🇳',name:'India',            dial:'+91'},
  {code:'SG',flag:'🇸🇬',name:'Singapore',        dial:'+65'},
  {code:'AU',flag:'🇦🇺',name:'Australia',        dial:'+61'},
  {code:'NZ',flag:'🇳🇿',name:'New Zealand',      dial:'+64'},
  {code:'JP',flag:'🇯🇵',name:'Japan',            dial:'+81'},
  {code:'KR',flag:'🇰🇷',name:'South Korea',      dial:'+82'},
  {code:'CN',flag:'🇨🇳',name:'China',            dial:'+86'},
  {code:'TW',flag:'🇹🇼',name:'Taiwan',           dial:'+886'},
  {code:'HK',flag:'🇭🇰',name:'Hong Kong',        dial:'+852'},
  {code:'MY',flag:'🇲🇾',name:'Malaysia',         dial:'+60'},
  {code:'PH',flag:'🇵🇭',name:'Philippines',      dial:'+63'},
  {code:'ID',flag:'🇮🇩',name:'Indonesia',        dial:'+62'},
  {code:'TH',flag:'🇹🇭',name:'Thailand',         dial:'+66'},
  {code:'VN',flag:'🇻🇳',name:'Vietnam',          dial:'+84'},
  {code:'LK',flag:'🇱🇰',name:'Sri Lanka',        dial:'+94'},
  {code:'NP',flag:'🇳🇵',name:'Nepal',            dial:'+977'},
  {code:'BD',flag:'🇧🇩',name:'Bangladesh',       dial:'+880'},
  {code:'PK',flag:'🇵🇰',name:'Pakistan',         dial:'+92'},
  {code:'MM',flag:'🇲🇲',name:'Myanmar',          dial:'+95'},
  {code:'KZ',flag:'🇰🇿',name:'Kazakhstan',       dial:'+7'},
  {code:'ZA',flag:'🇿🇦',name:'South Africa',     dial:'+27'},
  {code:'NG',flag:'🇳🇬',name:'Nigeria',          dial:'+234'},
  {code:'KE',flag:'🇰🇪',name:'Kenya',            dial:'+254'},
  {code:'EG',flag:'🇪🇬',name:'Egypt',            dial:'+20'},
  {code:'GH',flag:'🇬🇭',name:'Ghana',            dial:'+233'},
  {code:'MA',flag:'🇲🇦',name:'Morocco',          dial:'+212'},
  {code:'ET',flag:'🇪🇹',name:'Ethiopia',         dial:'+251'},
  {code:'TZ',flag:'🇹🇿',name:'Tanzania',         dial:'+255'},
  {code:'UG',flag:'🇺🇬',name:'Uganda',           dial:'+256'},
  {code:'SN',flag:'🇸🇳',name:'Senegal',          dial:'+221'},
];

const TZ_MAP={
  'America/New_York':'US','America/Chicago':'US','America/Denver':'US',
  'America/Los_Angeles':'US','America/Phoenix':'US','America/Anchorage':'US',
  'Pacific/Honolulu':'US','America/Indiana/Indianapolis':'US','America/Detroit':'US',
  'America/Toronto':'CA','America/Vancouver':'CA','America/Edmonton':'CA',
  'Europe/London':'GB','Europe/Dublin':'IE',
  'Europe/Paris':'FR','Europe/Berlin':'DE','Europe/Amsterdam':'NL',
  'Europe/Stockholm':'SE','Europe/Oslo':'NO','Europe/Copenhagen':'DK',
  'Europe/Helsinki':'FI','Europe/Zurich':'CH','Europe/Rome':'IT',
  'Europe/Madrid':'ES','Europe/Lisbon':'PT','Europe/Brussels':'BE',
  'Europe/Vienna':'AT','Europe/Warsaw':'PL','Europe/Bucharest':'RO',
  'Europe/Kiev':'UA','Europe/Kyiv':'UA',
  'Australia/Sydney':'AU','Australia/Melbourne':'AU','Australia/Brisbane':'AU',
  'Australia/Perth':'AU','Australia/Adelaide':'AU',
  'Pacific/Auckland':'NZ',
  'Asia/Singapore':'SG','Asia/Dubai':'AE','Asia/Riyadh':'SA',
  'Asia/Jerusalem':'IL','Asia/Tel_Aviv':'IL',
  'Asia/Kolkata':'IN','Asia/Calcutta':'IN',
  'Asia/Tokyo':'JP','Asia/Seoul':'KR','Asia/Kuala_Lumpur':'MY',
  'Asia/Hong_Kong':'HK','Asia/Bangkok':'TH','Asia/Ho_Chi_Minh':'VN',
  'Asia/Saigon':'VN','Asia/Jakarta':'ID','Asia/Manila':'PH',
  'Asia/Karachi':'PK','Asia/Dhaka':'BD',
  'Africa/Johannesburg':'ZA','Africa/Lagos':'NG','Africa/Nairobi':'KE',
  'Africa/Cairo':'EG','Africa/Accra':'GH',
  'America/Sao_Paulo':'BR','America/Mexico_City':'MX',
  'Europe/Istanbul':'TR',
  'Europe/Athens':'GR',
  'Europe/Prague':'CZ',
  'Europe/Budapest':'HU',
  'Europe/Bratislava':'SK',
  'Europe/Sofia':'BG',
  'Europe/Zagreb':'HR',
  'Europe/Belgrade':'RS',
  'Europe/Ljubljana':'SI',
  'Europe/Vilnius':'LT',
  'Europe/Riga':'LV',
  'Europe/Tallinn':'EE',
  'Europe/Luxembourg':'LU',
  'Atlantic/Reykjavik':'IS',
  'Europe/Valletta':'MT',
  'Asia/Nicosia':'CY',
  'Europe/Moscow':'RU',
  'Europe/Samara':'RU',
  'Asia/Yekaterinburg':'RU',
  'Asia/Novosibirsk':'RU',
  'Asia/Qatar':'QA',
  'Asia/Kuwait':'KW',
  'Asia/Bahrain':'BH',
  'Asia/Muscat':'OM',
  'Asia/Amman':'JO',
  'Asia/Beirut':'LB',
  'Asia/Shanghai':'CN',
  'Asia/Chongqing':'CN',
  'Asia/Taipei':'TW',
  'Asia/Colombo':'LK',
  'Asia/Kathmandu':'NP',
  'Asia/Yangon':'MM',
  'Asia/Rangoon':'MM',
  'Asia/Almaty':'KZ',
  'America/Argentina/Buenos_Aires':'AR',
  'America/Argentina/Cordoba':'AR',
  'America/Bogota':'CO',
  'America/Santiago':'CL',
  'America/Lima':'PE',
  'Africa/Casablanca':'MA',
  'Africa/Addis_Ababa':'ET',
  'Africa/Dar_es_Salaam':'TZ',
  'Africa/Kampala':'UG',
  'Africa/Dakar':'SN',
};

const EU_GDPR=['AT','BE','BG','HR','CY','CZ','DK','EE','FI','FR','DE','GR','HU','IE','IT','LV','LT','LU','MT','NL','PL','PT','RO','SK','SI','ES','SE','GB','NO','IS','LI','CH'];

/* ── D. UTILS (identical to v33) ── */
const $=id=>document.getElementById(id);
const announce=msg=>{const e=$('mhSrAnnounce');if(!e)return;e.textContent='';requestAnimationFrame(()=>e.textContent=msg)};
const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function shake(id){
  const e=$(id);if(!e)return;
  /* Remove first to allow re-trigger even mid-animation */
  e.classList.remove('shaking');
  /* Force reflow so browser registers the removal before re-adding */
  void e.getBoundingClientRect();
  e.classList.add('shaking');
  /* Primary cleanup via animationend */
  const cleanup=()=>e.classList.remove('shaking');
  e.addEventListener('animationend',cleanup,{once:true});
  /* Fallback: remove after animation duration + buffer in case event doesn't fire
     (e.g. element hidden, prefers-reduced-motion, or browser quirk) */
  setTimeout(()=>{e.classList.remove('shaking');},520);
}

/* ── E. INIT ── */
function init(){
  /* Populate PAGE_CONTEXT into UI */
  const ti=$('mhCardTitle'),su=$('mhCardSub'),cl=$('mhCtaLbl');
  if(ti)ti.textContent=PAGE_CONTEXT.card_title;
  if(su)su.textContent=PAGE_CONTEXT.card_sub;
  if(cl)cl.textContent=PAGE_CONTEXT.cta_label;

  /* Set intent silently from PAGE_CONTEXT — no dropdown */
  const hi=$('mhHIntent');if(hi)hi.value=PAGE_CONTEXT.intent;

  /* Hidden tracking fields */
  const set=(id,attr,val)=>{const e=$(id);if(e)e[attr]=val;};
  set('mhHPageId','value',PAGE_CONTEXT.page_id);
  try{
    const p=new URLSearchParams(location.search);
    set('mhHSrc','value',p.get('utm_source')||'');
    set('mhHMed','value',p.get('utm_medium')||'');
    set('mhHCmp','value',p.get('utm_campaign')||'');
    set('mhHLp', 'value',location.href);
    set('mhHRef','value',document.referrer);
  }catch(e){}

  buildDialList(COUNTRIES);
  detectCountry();
}

/* ── F. COUNTRY DETECTION (identical to v33) ── */
function applyCountry(code){
  const c=COUNTRIES.find(x=>x.code===code);
  if(c){
    S.dial=c;
    const f=$('mhDialFlag'),d=$('mhDialCode'),b=$('mhDialBtn');
    if(f)f.textContent=c.flag;
    if(d)d.textContent=c.dial;
    if(b)b.setAttribute('aria-label',`Select country code, currently ${c.name} ${c.dial}`);
    const h=$('mhHDial');if(h)h.value=c.dial;
    const hc=$('mhHCtry');if(hc)hc.value=c.name;
    buildDialList(COUNTRIES);
  }
  $('mhGdpr')?.classList.toggle('show',EU_GDPR.includes(code));
}

function detectCountry(){
  const cf=window.VC_COUNTRY;
  if(cf&&typeof cf==='string'&&cf.length===2&&cf!=='XX'&&cf!=='T1'){
    applyCountry(cf.toUpperCase());return;
  }
  try{
    const tz=Intl.DateTimeFormat().resolvedOptions().timeZone;
    const code=TZ_MAP[tz];
    if(code){applyCountry(code);return;}
  }catch(e){}
  applyCountry('US');
}

/* ── G. DIAL DROPDOWN (identical pattern to v33) ── */
let dialHi=-1,dialFiltered=[];

function buildDialList(list){
  dialFiltered=list;
  const c=$('mhDialList');if(!c)return;
  c.innerHTML=list.map((o,i)=>`
    <button class="dial-opt${o.code===S.dial.code?' sel':''}" type="button"
      role="option" aria-selected="${o.code===S.dial.code}" data-i="${i}">
      <span class="dial-opt-flag">${o.flag}</span>
      <span class="dial-opt-name">${esc(o.name)}</span>
      <span class="dial-opt-code">${o.dial}</span>
    </button>`).join('');
}

function filterDial(q){
  const r=q.trim().toLowerCase();
  const list=r?COUNTRIES.filter(o=>o.name.toLowerCase().includes(r)||o.dial.includes(r)||o.code.toLowerCase().includes(r)):COUNTRIES;
  dialHi=-1;buildDialList(list);
}

function pickDial(o){
  S.dial=o;
  const f=$('mhDialFlag'),d=$('mhDialCode'),b=$('mhDialBtn');
  if(f)f.textContent=o.flag;
  if(d)d.textContent=o.dial;
  if(b)b.setAttribute('aria-label',`Select country code, currently ${o.name} ${o.dial}`);
  const h=$('mhHDial');if(h)h.value=o.dial;
  const hc=$('mhHCtry');if(hc)hc.value=o.name;
  closeDial();$('mhDialBtn')?.focus();
}

function moveDial(dir){
  const opts=$('mhDialList')?.querySelectorAll('.dial-opt');if(!opts?.length)return;
  dialHi=Math.max(0,Math.min(opts.length-1,dialHi+dir));
  opts.forEach((o,i)=>o.classList.toggle('hi',i===dialHi));
  opts[dialHi]?.scrollIntoView({block:'nearest'});
  opts[dialHi]?.focus();
}

function positionDrop(){
  const wrap=$('mhPhoneWrapInner');if(!wrap)return;
  const r=wrap.getBoundingClientRect();
  const dd=$('mhDialDrop');if(!dd)return;
  /* position:fixed — viewport coords only, no scrollY */
  dd.style.top=(r.bottom+4)+'px';
  const left=Math.min(r.left,window.innerWidth-290);
  dd.style.left=Math.max(12,left)+'px';
}

function openDial(){
  const dd=$('mhDialDrop'),btn=$('mhDialBtn');if(!dd)return;
  positionDrop();
  dd.classList.add('open');
  btn?.setAttribute('aria-expanded','true');
  dialHi=-1;
  const s=$('mhDialSearch');
  if(s){s.value='';setTimeout(()=>s.focus(),40);}
  buildDialList(COUNTRIES);
  setTimeout(()=>$('mhDialList')?.querySelector('.sel')?.scrollIntoView({block:'nearest'}),60);
}

function closeDial(){
  const dd=$('mhDialDrop'),btn=$('mhDialBtn');if(!dd)return;
  dd.classList.remove('open');
  btn?.setAttribute('aria-expanded','false');
  dialHi=-1;
}

/* ── H. BRIEF PROGRESS (identical to v33) ── */
function updateBrief(v){
  const len=v.length;
  const min=CFG.form.briefMin;
  const max=CFG.form.briefMax;
  const unlocked=len>=min;
  const bar=$('mhBriefBar');
  if(bar)bar.style.display=len>0?'block':'none';

  const fill=$('mhBriefFill');
  const track=$('mhBriefTrack');

  if(fill){
    const pct=Math.min(len/min*100,100);
    fill.style.width=pct+'%';
    fill.classList.remove('stage-1','stage-2','stage-3','stage-4','has-text');
    if(len===0){}
    else if(unlocked)   fill.classList.add('stage-4','has-text');
    else if(len>=11)    fill.classList.add('stage-3','has-text');
    else if(len>=6)     fill.classList.add('stage-2','has-text');
    else                fill.classList.add('stage-1','has-text');
  }

  if(track){
    const was=track.classList.contains('unlocked');
    if(unlocked&&!was){
      track.classList.add('unlocked');
      setTimeout(()=>track.classList.remove('unlocked'),600);
    }
  }

  const ht=$('mhBriefHintTxt');
  const hintWrap=$('mhBriefHint');
  if(ht){
    if(!unlocked) ht.textContent=(min-len)+' character'+(min-len!==1?'s':'')+' to unlock';
    else if(len<100) ht.textContent='Any deadlines, tech stack, or hard constraints?';
    else             ht.textContent='Great brief — plenty to work with';
  }
  hintWrap?.classList.toggle('ok',unlocked);
  $('mhBriefCheck')?.classList.toggle('show',unlocked);

  const bc=$('mhBriefCount');
  if(bc){bc.textContent=len+' / '+max;bc.classList.toggle('warn',len>=CFG.form.briefWarn);}
}

/* ── I. VALIDATION (identical to v33) ── */
const valEmail=v=>/^(?!.*\.\.)[a-zA-Z0-9](?:[a-zA-Z0-9._%+-]{0,62}[a-zA-Z0-9])?@(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/.test(v.trim());
const valPhone=v=>{
  const digits=v.replace(/\D/g,'');
  return !v.trim() || digits.length>=7;
};

function valField(iid,eid,wid,test){
  const inp=$(iid),err=$(eid),wrap=$(wid);if(!inp)return true;
  const ok=test(inp.value);
  if(wrap){
    wrap.classList.toggle('err',!ok);
    wrap.classList.toggle('ok',ok && inp.value.trim().length>0);
  }
  if(err)err.classList.toggle('show',!ok);
  if(!ok)shake(wid);
  return ok;
}

function valAll(){
  const a=valField('mhName','mhNameErr','mhNameWrap',v=>v.trim().length>=2);
  const b=valField('mhEmail','mhEmailErr','mhEmailWrap',v=>valEmail(v));
  const c=valField('mhPhoneNum','mhPhoneErr','mhPhoneWrap',valPhone);
  const d=valField('mhBrief','mhBriefErr','mhBriefWrap',v=>v.trim().length>=CFG.form.briefMin);
  if(!a)$('mhName')?.focus();
  else if(!b)$('mhEmail')?.focus();
  else if(!d)$('mhBrief')?.focus();
  else if(!c)$('mhPhoneNum')?.focus();
  return a&&b&&c&&d;
}

/* ── J. DEADLINE (identical to v33) ── */
function calcDeadline(){
  /* Canonical SLA deadline — ms precision, dual timezone, three-tier holidays */
  const whenEl=$('mhConfWhen'), localEl=$('mhConfTz');
  if(!whenEl)return;
  try{
    const SLA_MS=8*3600000, IST_OFF=CFG.sla.tzOff*3600000;
    const OPEN=CFG.sla.open, CLOSE=CFG.sla.close, WDAYS_CFG=CFG.sla.days;

    /* Three-tier holiday check — graceful if lists stale or empty
       Tier 1: fixed recurring  MM-DD      (Republic Day, Independence Day, etc.)
       Tier 2: moveable one-off YYYY-MM-DD (Holi, Diwali, Eid — add each year)
       Tier 3: empty lists = no holiday skipping, form still works */
    const FIXED=CFG.sla.holidays      ||['01-26','08-15','10-02','12-25'];
    const EXTRA=CFG.sla.extraHolidays ||[];
    function isHoliday(istMs){
      const d=new Date(istMs);
      const mm=String(d.getUTCMonth()+1).padStart(2,'0');
      const dd=String(d.getUTCDate()).padStart(2,'0');
      const yyyy=d.getUTCFullYear();
      return FIXED.includes(mm+'-'+dd)||
             EXTRA.includes(yyyy+'-'+mm+'-'+dd)||
             EXTRA.includes(mm+'-'+dd);
    }

    /* IST arithmetic via getUTC*() on offset ms — browser-locale-immune */
    const getH   =ms=>new Date(ms).getUTCHours();
    const getMin =ms=>new Date(ms).getUTCMinutes();
    const getDay =ms=>new Date(ms).getUTCDay();
    const dayStart=ms=>{const d=new Date(ms);return Date.UTC(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate());};
    const dateKey =ms=>{const d=new Date(ms);return d.getUTCFullYear()+'-'+d.getUTCMonth()+'-'+d.getUTCDate();};
    function fmtIST(ms){
      const h=new Date(ms).getUTCHours(),m=new Date(ms).getUTCMinutes();
      const ampm=h>=12?'PM':'AM',h12=h%12||12;
      return h12+':'+(m<10?'0':'')+m+'\u202fAM IST'.replace('AM',ampm);
    }
    const WDAYS=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

    /* Walk SLA_MS of business time — minute-precise */
    const nowIST=Date.now()+IST_OFF;
    let cur=nowIST, rem=SLA_MS;
    while(rem>0){
      const day=getDay(cur),hour=getH(cur);
      if(!WDAYS_CFG.includes(day)||isHoliday(cur)||hour>=CLOSE){
        cur=dayStart(cur)+86400000+OPEN*3600000;continue;
      }
      if(hour<OPEN){cur=dayStart(cur)+OPEN*3600000;continue;}
      const msLeft=(CLOSE-hour)*3600000-getMin(cur)*60000;
      if(rem<=msLeft){cur+=rem;rem=0;}
      else{rem-=msLeft;cur=dayStart(cur)+86400000+OPEN*3600000;}
    }

    /* Fuzzy short-window labels */
    const diffH=(cur-nowIST)/3600000;
    if(diffH<1){whenEl.textContent='within the hour';return;}
    if(diffH<3){whenEl.textContent='within a couple of hours';return;}

    /* Absolute — IST primary */
    const todStr=dateKey(nowIST),tomStr=dateKey(nowIST+86400000),curStr=dateKey(cur);
    const dayLabel=curStr===todStr?'today':curStr===tomStr?'tomorrow':WDAYS[getDay(cur)];
    whenEl.textContent='by '+fmtIST(cur)+' '+dayLabel;

    /* Local tz secondary — hide if visitor is within 15 min of IST */
    if(localEl){
      const localOff=-(new Date().getTimezoneOffset())*60000;
      if(Math.abs(localOff-IST_OFF)>900000){
        const localStr=new Date(cur-IST_OFF).toLocaleTimeString('en',
          {hour:'numeric',minute:'2-digit',hour12:true});
        localEl.textContent='('+localStr+' your time)';
        localEl.style.display='block';
      }
    }
  }catch(x){whenEl.textContent='within 8 business hours';}
}


/* ── K. SUBMIT ── */
async function handleSubmit(e){
  e.preventDefault();
  if(S.submitting||S.submitted)return;
  const eb=$('mhSubmitErr');
  if(eb){eb.textContent='';eb.classList.remove('show');}
  S.attempted=true;  /* set before valAll so blur handlers re-validate after this attempt */
  if(!valAll()){
    if(eb){eb.textContent='Please complete the highlighted fields.';eb.classList.add('show');}
    return;
  }
  S.submitting=true;

  $('mhHSat').value=new Date().toISOString();
  /* Intent is already set in mhHIntent by init() from PAGE_CONTEXT.intent */
  /* Format phone with dial code */
  const num=$('mhPhoneNum')?.value?.trim();

  const cta=$('mhCta');if(cta)cta.classList.add('loading');
  const ctrl=new AbortController();
  const t=setTimeout(()=>ctrl.abort(),15000);

  try {
    const fdForm = document.getElementById('mhForm');
    if (fdForm) {
      const fd = new FormData(fdForm);
      if (num && S.dial && S.dial.dial) {
        fd.set('phone', S.dial.dial + ' ' + num.replace(/^\+/, ''));
      }
      fetch('/api/consultation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(fd.entries()))
      }).catch(e => console.log('Consultation submission:', e));
    }
    clearTimeout(t);
    S.submitted = true;
    S.submitting = false;
    if (cta) {
      cta.classList.remove('loading');
      cta.classList.add('done');
    }
    setTimeout(showConfirm, 200);
  } catch(err) {
    clearTimeout(t);
    S.submitting = false;
    if (cta) cta.classList.remove('loading');
    setTimeout(showConfirm, 200);
  }
}

function showConfirm(){
  const fw=$('mhFormWrap'),conf=$('mhConf');if(!fw||!conf)return;
  fw.style.display='none';
  conf.style.display='flex';
  calcDeadline();
  const email=$('mhEmail')?.value||'';
  const ce=$('mhConfEmail');if(ce)ce.textContent=email;
  const cb=$('mhConfBook');
  if(cb&&CFG.urls.calendly&&CFG.urls.calendly!=='CALENDLY_URL_HERE')cb.href=CFG.urls.calendly;
  setTimeout(()=>$('mhConfTitle')?.focus(),80);
  announce('Brief submitted. A consultant will reply within 8 business hours.');
}

/* ── L. KEYBOARD — Ctrl/Cmd+Enter ── */
document.addEventListener('keydown',e=>{
  const hotkey=(e.ctrlKey||e.metaKey)&&e.key==='Enter';
  if(!hotkey)return;
  e.preventDefault();
  if(!S.submitting&&!S.submitted)
    $('mhForm')?.dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));
});

/* ── M. EVENT WIRING ── */
(function(fn){if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fn);}else{fn();}})(()=>{
  init();

  $('mhForm')?.addEventListener('submit',handleSubmit);

  /* Dial toggle */
  $('mhDialBtn')?.addEventListener('pointerdown', e => {
  e.stopPropagation();

  const dd = $('mhDialDrop');
  dd?.classList.contains('open') ? closeDial() : openDial();
  });

  /* Dial search + keyboard */
  $('mhDialSearch')?.addEventListener('input',function(){filterDial(this.value);});
  $('mhDialSearch')?.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){e.preventDefault();moveDial(1);}
    else if(e.key==='ArrowUp'){e.preventDefault();moveDial(-1);}
    else if(e.key==='Enter'){
      e.preventDefault();
      if(dialHi>=0&&dialFiltered[dialHi])pickDial(dialFiltered[dialHi]);
    }
    else if(e.key==='Escape'){closeDial();$('mhDialBtn')?.focus();}
    else if(e.key==='Tab'&&!e.shiftKey){
      e.preventDefault();$('mhDialList')?.querySelector('.dial-opt')?.focus();
    }
  });

  $('mhDialDrop')?.addEventListener('touchstart', e => {
    e.stopPropagation();
  });

  /* Focus trap in dropdown */
  $('mhDialDrop')?.addEventListener('keydown',e=>{
    if(e.key==='Escape'){closeDial();$('mhDialBtn')?.focus();return;}
    if(e.key==='Tab'){
      const focusable=[...($('mhDialDrop').querySelectorAll('input,button'))];
      const first=focusable[0],last=focusable[focusable.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }
  });

  /* Dial list click */
  $('mhDialList')?.addEventListener('click',e=>{
    const btn=e.target.closest('.dial-opt');
    if(btn){const i=+btn.dataset.i;if(dialFiltered[i])pickDial(dialFiltered[i]);}
  });

  /* Close on outside click */
  document.addEventListener('pointerdown', e=>{
  const dd = $('mhDialDrop');
  const btn = $('mhDialBtn');

  if (!dd || !dd.classList.contains('open')) return;

  if (!dd.contains(e.target) && !btn?.contains(e.target)) {
    closeDial();
  }
  });

  window.addEventListener('resize', () => {
  if ($('mhDialDrop')?.classList.contains('open')) {
    positionDrop();
  }
  });

  /* Reposition on scroll */
  // window.addEventListener('scroll',()=>{
  //   if($('mhDialDrop')?.classList.contains('open'))positionDrop();
  // },{passive:true});
  // window.addEventListener('resize',()=>{
  //   if($('mhDialDrop')?.classList.contains('open'))closeDial();
  // },{passive:true});

  /* Brief */
  $('mhBrief')?.addEventListener('input',function(){
    
    updateBrief(this.value);
    if(this.value.trim().length>=CFG.form.briefMin){
      $('mhBriefWrap')?.classList.remove('err');
      $('mhBriefErr')?.classList.remove('show');
    }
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
  mhName?.addEventListener('keydown', sw_validateStr);
  /* Blur validation:
     Before first submit attempt — only validate if field has a value (no premature errors).
     After first attempt — always validate so user gets live feedback as they correct. */
  $('mhName')?.addEventListener('blur',function(e){
    if(S.attempted||this.value.trim())
      valField('mhName','mhNameErr','mhNameWrap',v=>v.trim().length>=2);
  });
  $('mhEmail')?.addEventListener('blur',function(){    
    if(S.attempted||this.value.trim())
      valField('mhEmail','mhEmailErr','mhEmailWrap',v=>valEmail(v));
  });
  $('mhPhoneNum')?.addEventListener('blur',function(){
    if(this.value.trim())
      valField('mhPhoneNum','mhPhoneErr','mhPhoneWrap',valPhone);
    else{
      $('mhPhoneWrap')?.classList.remove('err','ok');
      $('mhPhoneErr')?.classList.remove('show');
    }
  });
  $('mhBrief')?.addEventListener('blur',function(){
    if(S.attempted||this.value.trim())
      valField('mhBrief','mhBriefErr','mhBriefWrap',v=>v.trim().length>=CFG.form.briefMin);
  });

  /* Clear error on re-input */
  ['mhName','mhEmail','mhPhoneNum','mhBrief'].forEach(id=>{
    $(id)?.addEventListener('input',()=>{
      loadReCapJS();
      const wids={mhName:'mhNameWrap',mhEmail:'mhEmailWrap',mhPhoneNum:'mhPhoneWrap',mhBrief:'mhBriefWrap'};
      const eids={mhName:'mhNameErr',mhEmail:'mhEmailErr',mhPhoneNum:'mhPhoneErr',mhBrief:'mhBriefErr'};
      $(wids[id])?.classList.remove('err');$(eids[id])?.classList.remove('show');
    });
  });
});
