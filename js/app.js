/* MYST prototype: screens, navigation and saved progress. */
const STORE = 'myst-online-version-1';

function freshState() {
  return { lang: 'en', profiles: { Mimi: JSON.parse(JSON.stringify(DEMO_PROFILE)) }, current: null, pending: null };
}
function loadState() {
  try { const s = JSON.parse(localStorage.getItem(STORE)); if (s && s.profiles) return s; } catch (e) {}
  return freshState();
}
var S = loadState();
function save() { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) {} }

const me = () => (S.current && S.profiles[S.current]) || null;
const L = (o, base = '') => o[(S.lang === 'ar' ? 'ar' : 'en') + base] ?? o['en' + base];   // pick en/ar field
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const go = (path) => { location.hash = '#' + path; };
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const avatarColor = (i) => (AVATARS[i] || AVATARS[0]).color;

// temporary (not saved) screen state
const G = { gate: null, draft: null, login: null, quiz: null, result: null };

/* ---------- small helpers ---------- */
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2600);
}
function floatPoints(n, from) {
  const el = document.createElement('div');
  el.className = 'plus'; el.textContent = '+' + n;
  const r = from ? from.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 2, width: 0 };
  el.style.left = r.left + r.width / 2 + 'px'; el.style.top = r.top + 'px';
  document.body.appendChild(el); setTimeout(() => el.remove(), 1300);
}
function addPoints(n, from) {
  const u = me(); if (!u || !n) return;
  u.points += n; save(); floatPoints(n, from); updateHeader();
  const pill = document.getElementById('pointsPill');
  pill.classList.remove('bump'); void pill.offsetWidth; pill.classList.add('bump');
}
window.missing = function (el, file) {     // neat placeholder when an asset is missing
  const box = document.createElement('div');
  box.className = 'missing'; box.textContent = t('missingFile', { f: file });
  el.replaceWith(box);
};
function homeBtn() { return `<div class="row center"><button class="btn btn--dark" data-go="/home">${t('backHome')}</button></div>`; }
function avatarBadge(i, size = '') { return `<span class="avatar ${size}" style="--c:${avatarColor(i)}">${catSVG(avatarColor(i), { label: false })}</span>`; }

/* ---------- header ---------- */
function updateHeader() {
  const u = me();
  document.getElementById('langBtn').textContent = t('langBtn');
  document.getElementById('langBtn').setAttribute('aria-label', t('langLabel'));
  document.getElementById('resetBtn').textContent = t('reset');
  document.getElementById('aboutBtn').textContent = t('about');
  const pill = document.getElementById('pointsPill');
  const who = document.getElementById('who');
  if (u) {
    pill.hidden = false; pill.innerHTML = `${iconSVG('sun', 'icon--sm')}<b>${u.points}</b> <span>${t('pts')}</span>`;
    who.hidden = false; who.innerHTML = avatarBadge(u.avatar, 'avatar--sm') + `<span>${esc(u.nick)}</span>`;
  } else { pill.hidden = true; who.hidden = true; }
  document.getElementById('logo').setAttribute('data-go', u ? '/home' : '/welcome');
}

/* ---------- screens ---------- */
const screens = {};

screens['/welcome'] = () => `
<section class="screen welcome">
  <div class="welcome__cat">${catSVG('#F0C560', { anim: true })}</div>
  <h1 class="logo-big" tabindex="-1">MYST</h1>
  <p class="lead">${t('welcomeTag')}</p>
  <div class="stack">
    <button class="btn btn--big" data-act="new">${t('imNew')}</button>
    <button class="btn btn--big btn--wood" data-go="/login">${t('beenHere')}</button>
  </div>
</section>`;

screens['/consent'] = () => {
  if (!G.gate) { const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4); G.gate = { a, b }; }
  return `
<section class="screen narrow">
  <div class="card card--consent">
    <div class="mascot-row">${catSVG('#F0C560', { cls: 'cat--sm' })}<h1 tabindex="-1">${t('consentTitle')}</h1></div>
    <p class="lead">${t('consentAsk')}</p>
    <ul class="checks"><li>${t('consentP1')}</li><li>${t('consentP2')}</li><li>${t('consentP3')}</li></ul>
    <div class="gate">
      <label for="gate">${t('gateLabel')}: <b dir="ltr">${G.gate.a} × ${G.gate.b} = ?</b></label>
      <input id="gate" inputmode="numeric" autocomplete="off" dir="ltr" maxlength="3">
      <p class="msg" id="gateMsg" aria-live="polite"></p>
    </div>
    <label class="tick"><input type="checkbox" id="agree"> <span>${t('agree')}</span></label>
    <div class="row">
      <button class="btn btn--ghost" data-go="/welcome">${t('notNow')}</button>
      <button class="btn" id="consentGo" data-act="consent" disabled>${t('continue')}</button>
    </div>
  </div>
</section>`;
};

screens['/create'] = () => {
  const d = G.draft || (G.draft = { avatar: null, nick: '', generated: false, pics: [] });
  return `
<section class="screen narrow">
  <h1 tabindex="-1">${t('createTitle')}</h1>
  <div class="card">
    <h2>${t('pickAvatar')}</h2>
    <div class="avatars" role="radiogroup" aria-label="${t('pickAvatar')}">
      ${AVATARS.map((a) => `<button class="avatar-pick ${d.avatar === a.id ? 'on' : ''}" role="radio" aria-checked="${d.avatar === a.id}" aria-label="${L(a)}" data-act="avatar" data-i="${a.id}">${catSVG(a.color, { label: false })}</button>`).join('')}
    </div>
  </div>
  <div class="card">
    <h2><label for="nick">${t('pickNick')}</label></h2>
    <div class="row">
      <input id="nick" value="${esc(d.nick)}" maxlength="16" autocomplete="off" aria-describedby="nickMsg">
      <button class="btn btn--wood" data-act="gen">${t('makeOne')}</button>
    </div>
    <p class="hint">${t('nickHint')}</p>
    <p class="msg" id="nickMsg" aria-live="polite"></p>
  </div>
  <div class="card">
    <h2>${t('pickPics')}</h2>
    <p class="hint">${t('picsHint')}</p>
    ${picGrid(d.pics, 'pic')}
    <div class="row"><button class="btn btn--ghost" data-act="clearpics">${t('clearPics')}</button></div>
  </div>
  <div class="row center"><button class="btn btn--big" id="createGo" data-act="create" disabled>${t('createBtn')}</button></div>
</section>`;
};

function picGrid(sel, act) {
  return `<div class="pics">${PICS.map((p) => {
    const n = sel.indexOf(p.id);
    return `<button class="pic ${n >= 0 ? 'on' : ''}" data-act="${act}" data-id="${p.id}" aria-label="${L(p)}" aria-pressed="${n >= 0}">${iconSVG(p.id)}${n >= 0 ? `<span class="pic__n">${n + 1}</span>` : ''}</button>`;
  }).join('')}</div>
  <div class="dots" aria-hidden="true">${[0, 1, 2, 3].map((i) => `<i class="${i < sel.length ? 'on' : ''}"></i>`).join('')}</div>`;
}

screens['/code'] = () => {
  const u = me();
  return `
<section class="screen narrow center-text">
  <div class="mascot-row center">${catSVG(avatarColor(u.avatar), { anim: true, cls: 'cat--md' })}</div>
  <h1 tabindex="-1">${t('codeTitle')}</h1>
  <div class="code-card"><span dir="ltr" id="myCode">${u.code}</span><button class="btn btn--wood" data-act="copy">${t('copy')}</button></div>
  <p class="lead">${t('codeText')}</p>
  <div class="row center"><button class="btn btn--big" data-go="/home">${t('goHome')}</button></div>
</section>`;
};

screens['/login'] = () => {
  const lg = G.login || (G.login = { user: null, pics: [] });
  const users = Object.values(S.profiles);
  if (!users.length) return `<section class="screen narrow center-text"><h1 tabindex="-1">${t('loginTitle')}</h1><p class="lead">${t('noUsers')}</p><button class="btn btn--big" data-act="new">${t('makeNew')}</button></section>`;
  return `
<section class="screen narrow">
  <h1 tabindex="-1">${t('loginTitle')}</h1>
  <div class="card">
    <h2>${t('whoAreYou')}</h2>
    <div class="users">${users.map((u) => `<button class="user ${lg.user === u.nick ? 'on' : ''}" data-act="pickuser" data-nick="${esc(u.nick)}" aria-pressed="${lg.user === u.nick}">${avatarBadge(u.avatar, 'avatar--md')}<span>${esc(u.nick)}</span></button>`).join('')}</div>
    <p class="hint">${t('demoHint')}</p>
  </div>
  ${lg.user ? `<div class="card" id="loginPics"><h2>${t('tapPics')}</h2>${picGrid(lg.pics, 'loginpic')}<p class="msg" id="loginMsg" aria-live="polite"></p></div>` : ''}
  <div class="row center"><button class="btn btn--ghost" data-act="new">${t('makeNew')}</button></div>
</section>`;
};

screens['/home'] = () => {
  const u = me();
  const tip = u.lessonsDone.includes(3) ? t('tipDone') : u.filmDone ? t('tipQuiz') : t('tipStart');
  return `
<section class="screen">
  <div class="hello">
    ${avatarBadge(u.avatar, 'avatar--lg')}
    <div><h1 tabindex="-1">${t('hello', { name: esc(u.nick) })}</h1><p class="lead">${t('youHave', { n: u.points })}</p></div>
  </div>
  <div class="cards3">
    <button class="big-card big-card--lessons" data-go="/lessons">${iconSVG('pyramid', 'icon--xl')}<b>${t('cardLessons')}</b><span>${t('cardLessonsSub')}</span></button>
    <button class="big-card big-card--profile" data-go="/profile">${iconSVG('crown', 'icon--xl')}<b>${t('cardProfile')}</b><span>${t('cardProfileSub')}</span></button>
    <button class="big-card big-card--friends" data-go="/friends">${iconSVG('cat', 'icon--xl')}<b>${t('cardFriends')}</b><span>${t('cardFriendsSub')}</span></button>
  </div>
  <div class="tip">${catSVG('#F0C560', { anim: true, cls: 'cat--sm' })}<p class="bubble">${tip}</p></div>
</section>`;
};

screens['/lessons'] = () => {
  const u = me();
  return `
<section class="screen section--lessons">
  <h1 tabindex="-1">${t('lessonsTitle')}</h1>
  <div class="lessons">
    ${LESSONS.map((l) => l.open ? `
      <div class="lesson lesson--open">
        <span class="lesson__n">${t('lesson', { n: l.n })}</span>
        ${iconSVG('crown', 'icon--lg')}
        <b>${L(l)}</b>
        ${u.lessonsDone.includes(l.n) ? `<span class="done">${t('done')}</span>` : ''}
        <button class="btn" data-go="/lesson/3/intro">${u.lessonsDone.includes(l.n) ? t('again') : t('start')}</button>
      </div>` : `
      <div class="lesson lesson--locked" aria-disabled="true">
        <span class="lesson__n">${t('lesson', { n: l.n })}</span>
        <span class="lock" aria-hidden="true">🔒</span>
        <b>${t('comingSoon')}</b>
      </div>`).join('')}
  </div>
  ${homeBtn()}
</section>`;
};

screens['/lesson/3/intro'] = () => `
<section class="screen section--lessons">
  <h1 tabindex="-1">${t('introTitle')}</h1>
  <div class="tip">${catSVG('#F0C560', { anim: true, cls: 'cat--sm' })}<p class="bubble">${t('introText')}</p></div>
  <ol class="timeline">
    ${ERAS.map((e, i) => `<li><span class="timeline__n">${i + 1}</span><b>${L(e)}</b><span>${S.lang === 'ar' ? e.dar : e.den}</span></li>`).join('')}
  </ol>
  <div class="card"><h2>${t('meetCharacters')}</h2>
    <img class="lineup" src="assets/lineup.png" alt="${t('meetCharacters')}" onerror="missing(this,'assets/lineup.png')">
  </div>
  <div class="row center"><button class="btn btn--big" data-go="/lesson/3/film">${t('watchFilm')}</button></div>
</section>`;

screens['/lesson/3/film'] = () => `
<section class="screen section--lessons">
  <h1 tabindex="-1">${t('filmTitle')}</h1>
  <p class="hint">${t('filmHint')}</p>
  <div class="player">
    <video id="film" controls playsinline preload="metadata" src="assets/film.mp4" onerror="missing(this,'assets/film.mp4')"></video>
  </div>
  <div class="row center">
    <button class="link" data-act="skipfilm">${t('skipDemo')}</button>
    <button class="btn btn--big" id="toQuiz" data-act="startquiz" ${me().filmDone ? '' : 'disabled'}>${t('toQuiz')}</button>
  </div>
</section>`;

function filmFinished(from) {
  const u = me();
  if (!u.filmDone) { u.filmDone = true; save(); addPoints(10, from); toast(t('filmPoints')); }
  const b = document.getElementById('toQuiz'); if (b) b.disabled = false;
}

function newQuiz() {
  G.quiz = {
    items: shuffle(QUESTIONS).map((q) => ({ q, order: shuffle([0, 1, 2]) })),
    i: 0, score: 0, picked: null, earned: 0,
  };
}

screens['/lesson/3/quiz'] = () => {
  if (!G.quiz) newQuiz();
  const z = G.quiz, it = z.items[z.i], q = it.q, opts = L(q, '') && (S.lang === 'ar' ? q.oar : q.oen);
  const n = z.items.length;
  return `
<section class="screen narrow section--lessons">
  <div class="quiz-top"><h1 tabindex="-1">${t('quizTitle')}</h1><span>${t('qOf', { i: z.i + 1, n })}</span></div>
  <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${z.i + (z.picked !== null ? 1 : 0)}"><i style="width:${((z.i + (z.picked !== null ? 1 : 0)) / n) * 100}%"></i></div>
  <div class="card card--quiz">
    <h2 class="question">${L(q)}</h2>
    <div class="answers">
      ${it.order.map((k) => {
        let cls = '';
        if (z.picked !== null) { if (k === 0) cls = 'right'; else if (k === z.picked) cls = 'wrong'; }
        return `<button class="answer ${cls}" data-act="answer" data-k="${k}" ${z.picked !== null ? 'disabled' : ''}>${opts[k]}</button>`;
      }).join('')}
    </div>
    <p class="msg big" aria-live="polite">${z.picked === null ? '' : z.picked === 0 ? t('correct') : t('wrong', { a: opts[0] })}</p>
  </div>
  ${z.picked !== null ? `<div class="row center"><button class="btn btn--big" data-act="nextq">${z.i + 1 < n ? t('next') : t('seeResult')}</button></div>` : ''}
</section>`;
};

function finishQuiz() {
  const u = me(), z = G.quiz, pass = z.score >= PASS_MARK;
  let newBadge = false;
  if (pass && !u.badges.includes('crown')) {
    u.badges.push('crown'); newBadge = true;
    if (!u.lessonsDone.includes(3)) u.lessonsDone.push(3);
    u.points += 50; z.earned += 50;
  }
  save();
  G.result = { score: z.score, n: z.items.length, pass, newBadge, earned: z.earned };
  G.quiz = null;
  go('/lesson/3/result');
}

screens['/lesson/3/result'] = () => {
  const r = G.result;
  if (!r) { setTimeout(() => go('/lessons')); return ''; }
  if (r.pass) return `
<section class="screen narrow center-text">
  <div class="badge-big">${iconSVG('crown', 'icon--xxl')}</div>
  <h1 tabindex="-1">${t('passTitle')}</h1>
  <p class="lead">${t('passText', { s: r.score, n: r.n })}</p>
  ${r.newBadge ? `<p class="win">${t('newBadge')}</p><p class="lead">${t('bonus')}</p>` : `<p class="lead">${t('alreadyBadge')}</p>`}
  <p class="hint">${t('earned', { n: r.earned })}</p>
  ${homeBtn()}
</section>`;
  return `
<section class="screen narrow center-text">
  <div class="mascot-row center">${catSVG('#F0C560', { anim: true, cls: 'cat--md' })}</div>
  <h1 tabindex="-1">${t('failTitle')}</h1>
  <p class="lead">${t('failText', { s: r.score, n: r.n, p: PASS_MARK })}</p>
  <p class="hint">${t('earned', { n: r.earned })}</p>
  <div class="row center">
    <button class="btn btn--big" data-go="/lesson/3/film">${t('watchAgain')}</button>
    <button class="btn btn--big btn--dark" data-go="/home">${t('backHome')}</button>
  </div>
</section>`;
};

screens['/profile'] = () => {
  const u = me(), done = u.lessonsDone.length, total = LESSONS.length;
  return `
<section class="screen section--profile">
  <h1 tabindex="-1">${t('profileTitle')}</h1>
  <div class="profile-top card">
    ${avatarBadge(u.avatar, 'avatar--xl')}
    <div>
      <h2>${esc(u.nick)}</h2>
      <p>${t('myCode')}: <b dir="ltr">${u.code}</b></p>
    </div>
  </div>
  <div class="stats">
    <div class="stat card"><span>${t('myPoints')}</span><b>${u.points}</b></div>
    <div class="stat card"><span>${t('lessonsDone')}</span><b>${t('ofN', { a: done, b: total })}</b></div>
  </div>
  <div class="card">
    <h2>${t('myBadges')}</h2>
    <div class="badges">${BADGES.map((b) => {
      const has = u.badges.includes(b.id);
      return `<div class="badge ${has ? 'has' : 'locked'}">${iconSVG(b.icon, 'icon--lg')}<b>${L(b)}</b>${has ? '' : `<span>${b.locked ? t('comingSoon') : t('locked')}</span>`}</div>`;
    }).join('')}</div>
  </div>
  <div class="card">
    <h2>${t('myProgress')}</h2>
    <div class="bar bar--big" role="progressbar" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${done}"><i style="width:${(done / total) * 100}%"></i></div>
    <p class="hint">${t('ofN', { a: done, b: total })}</p>
  </div>
  <div class="row center"><button class="btn btn--dark" data-go="/home">${t('backHome')}</button><button class="btn btn--ghost" data-go="/welcome">${t('logout')}</button></div>
</section>`;
};

screens['/friends'] = () => {
  const u = me();
  const list = u.friends.map((c) => FRIENDS[c]).filter(Boolean);
  const byId = (id) => Object.values(FRIENDS).find((f) => f.id === id);
  return `
<section class="screen section--friends">
  <h1 tabindex="-1">${t('friendsTitle')}</h1>
  <div class="card">
    <h2><label for="fcode">${t('addFriend')}</label></h2>
    <div class="row">
      <input id="fcode" dir="ltr" placeholder="${t('codePlaceholder')}" autocomplete="off" maxlength="14">
      <button class="btn" data-act="addfriend">${t('add')}</button>
    </div>
    <p class="msg" id="fmsg" aria-live="polite"></p>
  </div>
  <p class="note">💬🚫 ${t('noChat')}</p>
  <div class="friends">
    ${list.length ? list.map((f) => `
      <div class="friend card">
        <div class="friend__top">${avatarBadge(f.avatar, 'avatar--md')}<div><b>${L(f)}</b><span>${f.points} ${t('pts')} · ${t('lessonsDone')}: ${f.lessons}</span></div></div>
        <div class="friend__badges">${BADGES.filter((b) => f.badges.includes(b.id)).map((b) => `<span class="chip">${iconSVG(b.icon, 'icon--sm')}${L(b)}</span>`).join('') || `<span class="hint">${t('badgesN')}: 0</span>`}</div>
        <div class="reacts" role="group" aria-label="${t('sendReaction')}">
          ${REACTIONS.map((r) => `<button class="react" data-act="react" data-r="${r}" data-f="${f.id}" aria-label="${t('sendReaction')} ${r}">${r}</button>`).join('')}
        </div>
      </div>`).join('') : `<p class="lead">${t('noFriends')}</p>`}
  </div>
  <div class="card">
    <h2>${t('got')}</h2>
    <ul class="got">${u.received.map((x) => { const f = byId(x.from); return f ? `<li>${avatarBadge(f.avatar, 'avatar--sm')}<span>${t('gotFrom', { r: x.r, name: L(f) })}</span></li>` : ''; }).join('')}</ul>
  </div>
  ${homeBtn()}
</section>`;
};

/* ---------- router ---------- */
const NEED_USER = new Set(['/code', '/home', '/lessons', '/lesson/3/intro', '/lesson/3/film', '/lesson/3/quiz', '/lesson/3/result', '/profile', '/friends']);

function render() {
  let path = location.hash.slice(1) || '/welcome';
  if (!screens[path]) path = '/welcome';
  if (NEED_USER.has(path) && !me()) return go('/welcome');
  if (path === '/create' && !(S.pending && S.pending.consent)) return go('/consent');
  if (path === '/welcome' && me()) { S.current = null; save(); }       // going back to welcome = log out
  if (path !== '/lesson/3/quiz' && path !== '/lesson/3/result') G.quiz = null;
  if (path !== '/login') G.login = null;
  document.body.dataset.screen = path.split('/')[1] || 'welcome';
  const app = document.getElementById('app');
  app.innerHTML = screens[path]();
  updateHeader();
  window.scrollTo(0, 0);
  const h = app.querySelector('h1'); if (h) h.focus({ preventScroll: true });
  mount(path);
}

// per-screen wiring that is not a simple click
function mount(path) {
  if (path === '/consent') {
    const gate = document.getElementById('gate'), agree = document.getElementById('agree'), btn = document.getElementById('consentGo'), msg = document.getElementById('gateMsg');
    const check = () => {
      const ok = Number(gate.value) === G.gate.a * G.gate.b;
      msg.textContent = gate.value.length >= 2 && !ok ? t('gateWrong') : '';
      btn.disabled = !(ok && agree.checked);
    };
    gate.addEventListener('input', check); agree.addEventListener('change', check);
  }
  if (path === '/create') {
    const nick = document.getElementById('nick');
    nick.addEventListener('input', () => { G.draft.nick = nick.value; G.draft.generated = false; checkCreate(); });
    checkCreate();
  }
  if (path === '/lesson/3/film') {
    const v = document.getElementById('film');
    if (v) v.addEventListener('ended', () => filmFinished(document.getElementById('toQuiz')));
  }
  if (path === '/lesson/3/result' && G.result && G.result.pass) confetti();
  if (path === '/friends') {
    document.getElementById('fcode').addEventListener('keydown', (e) => { if (e.key === 'Enter') act('addfriend', e.target); });
  }
}

function nickProblem(n) {
  n = n.trim();
  if (n.length < 3) return t('nickShort');
  if (n.length > 16) return t('nickLong');
  if (!G.draft.generated && /\S+\s+\S+/.test(n)) return t('nickReal');
  if (S.profiles[n]) return t('nickTaken');
  return '';
}
function checkCreate() {
  const d = G.draft, msg = document.getElementById('nickMsg');
  const p = d.nick.trim() ? nickProblem(d.nick) : '';
  msg.textContent = p;
  document.getElementById('createGo').disabled = !(d.avatar !== null && d.nick.trim() && !p && d.pics.length === 4);
}

/* ---------- clicks ---------- */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-go],[data-act]');
  if (!el || el.disabled) return;
  if (el.dataset.go) { e.preventDefault(); return go(el.dataset.go); }
  act(el.dataset.act, el);
});

function act(a, el) {
  const u = me();
  switch (a) {
    case 'new':
      S.current = null; S.pending = null; G.gate = null; G.draft = null; save(); go('/consent'); break;
    case 'consent':
      S.pending = { consent: true, date: new Date().toISOString().slice(0, 10) }; save(); go('/create'); break;
    case 'avatar':
      G.draft.avatar = Number(el.dataset.i); rerenderKeep(); break;
    case 'gen': {
      const w = NAME_WORDS[S.lang], adj = w.adj[Math.floor(Math.random() * w.adj.length)], noun = w.noun[Math.floor(Math.random() * w.noun.length)];
      G.draft.nick = S.lang === 'ar' ? `${noun} ${adj}` : `${adj} ${noun}`; G.draft.generated = true;
      document.getElementById('nick').value = G.draft.nick; checkCreate(); break;
    }
    case 'pic': {
      const d = G.draft, id = el.dataset.id, i = d.pics.indexOf(id);
      if (i >= 0) d.pics.splice(i, 1); else if (d.pics.length < 4) d.pics.push(id);
      rerenderKeep(); break;
    }
    case 'clearpics': G.draft.pics = []; rerenderKeep(); break;
    case 'create': {
      const d = G.draft, nick = d.nick.trim();
      if (nickProblem(nick)) return checkCreate();
      const code = CODE_WORDS[Math.floor(Math.random() * CODE_WORDS.length)] + '-' + (1000 + Math.floor(Math.random() * 9000));
      S.profiles[nick] = { nick, avatar: d.avatar, pics: d.pics.slice(), code, points: 0, badges: [], filmDone: false, correctEver: [],
        lessonsDone: [], friends: [], received: [{ from: 'nour', r: '👏' }], consent: true, consentDate: S.pending.date };
      S.current = nick; S.pending = null; G.draft = null; G.gate = null; save(); go('/code'); break;
    }
    case 'copy': {
      const code = u.code;
      const done = () => { el.textContent = t('copied'); toast(t('copied')); };
      if (navigator.clipboard) navigator.clipboard.writeText(code).then(done, done); else done();
      break;
    }
    case 'pickuser': G.login = { user: el.dataset.nick, pics: [] }; rerenderKeep(); break;
    case 'loginpic': {
      const lg = G.login, id = el.dataset.id;
      if (lg.pics.includes(id) || lg.pics.length >= 4) return;
      lg.pics.push(id);
      if (lg.pics.length < 4) return rerenderKeep();
      const p = S.profiles[lg.user];
      if (p && p.pics.join() === lg.pics.join()) { S.current = p.nick; save(); G.login = null; go('/home'); }
      else {
        rerenderKeep();
        const box = document.getElementById('loginPics');
        box.classList.add('shake'); document.getElementById('loginMsg').textContent = t('tryAgain');
        setTimeout(() => { lg.pics = []; rerenderKeep(); document.getElementById('loginMsg').textContent = t('tryAgain'); }, 700);
      }
      break;
    }
    case 'skipfilm': filmFinished(document.getElementById('toQuiz')); break;
    case 'startquiz': newQuiz(); go('/lesson/3/quiz'); break;
    case 'answer': {
      const z = G.quiz, k = Number(el.dataset.k), q = z.items[z.i].q;
      z.picked = k;
      let gain = 0;
      if (k === 0) { z.score++; if (!u.correctEver.includes(q.id)) { u.correctEver.push(q.id); gain = 10; z.earned += 10; } }
      rerenderKeep();
      if (gain) addPoints(gain, document.querySelector('.answer.right'));
      save(); break;
    }
    case 'nextq': {
      const z = G.quiz;
      if (z.i + 1 < z.items.length) { z.i++; z.picked = null; rerenderKeep(true); } else finishQuiz();
      break;
    }
    case 'addfriend': {
      const box = document.getElementById('fcode'), msg = document.getElementById('fmsg');
      const code = box.value.trim().toUpperCase().replace(/\s+/g, '');
      if (!code) return;
      if (code === u.code) { msg.textContent = t('ownCode'); return; }
      const f = FRIENDS[code];
      if (!f) { msg.textContent = t('notFound'); msg.className = 'msg bad'; return; }
      if (u.friends.includes(code)) { msg.textContent = t('already', { name: L(f) }); return; }
      u.friends.push(code); save(); render(); toast(t('added', { name: L(f) })); break;
    }
    case 'react': {
      const f = Object.values(FRIENDS).find((x) => x.id === el.dataset.f);
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
      toast(t('sent', { r: el.dataset.r, name: L(f) })); break;
    }
  }
}

// re-render the current screen without moving the page or focus
function rerenderKeep(focusTop) {
  const y = window.scrollY, path = location.hash.slice(1);
  const active = document.activeElement && document.activeElement.closest('[data-act]');
  const sel = active ? `[data-act="${active.dataset.act}"]${active.dataset.id ? `[data-id="${active.dataset.id}"]` : ''}${active.dataset.i ? `[data-i="${active.dataset.i}"]` : ''}${active.dataset.nick ? `[data-nick="${active.dataset.nick}"]` : ''}` : null;
  document.getElementById('app').innerHTML = screens[path]();
  mount(path); updateHeader();
  window.scrollTo(0, focusTop ? 0 : y);
  if (focusTop) { const h = document.querySelector('#app h1'); if (h) h.focus({ preventScroll: true }); }
  else if (sel) { const n = document.querySelector(sel); if (n) n.focus({ preventScroll: true }); }
}

/* ---------- header buttons ---------- */
function applyLang() {
  document.documentElement.lang = S.lang;
  document.documentElement.dir = S.lang === 'ar' ? 'rtl' : 'ltr';
  document.title = 'MYST';
}
document.getElementById('langBtn').addEventListener('click', () => {
  S.lang = S.lang === 'ar' ? 'en' : 'ar'; save(); applyLang();
  const path = location.hash.slice(1);
  if (screens[path]) rerenderKeep(); else render();
});
document.getElementById('resetBtn').addEventListener('click', () => {
  if (!confirm(t('resetAsk'))) return;
  const lang = S.lang; S = freshState(); S.lang = lang; window.S = S; save();
  Object.keys(G).forEach((k) => (G[k] = null));
  toast(t('resetDone')); location.hash = '#/welcome'; render();
});
const dlg = document.getElementById('about');
document.getElementById('aboutBtn').addEventListener('click', () => {
  dlg.querySelector('p').textContent = t('aboutText');
  dlg.querySelector('button').textContent = t('close');
  dlg.querySelector('h2').textContent = t('about');
  dlg.showModal();
});
dlg.querySelector('button').addEventListener('click', () => dlg.close());

window.addEventListener('hashchange', render);
document.getElementById('logoCat').innerHTML = catSVG('#F0C560', { label: false });
applyLang();
render();
