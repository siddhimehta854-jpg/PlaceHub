/* ============================================================
   PlaceHub — Views (pure render functions)
   ============================================================ */

/* ---------- helpers ---------- */
function esc(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.2 3.4-5 6.5-5s5.7 1.8 6.5 5"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 15.4c1.6.8 2.6 2.3 3 4.6"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-3.8 4.2-6 8-6s6.8 2.2 8 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  pin: '<path d="M12 21s-7-5.5-7-11a7 7 0 0 1 14 0c0 5.5-7 11-7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18M8 3v4M16 3v4"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
  'arrow-right': '<path d="M4 12h16m-6-6 6 6-6 6"/>',
  check: '<path d="m4 12.5 5 5L20 6.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  'chevron-down': '<path d="m6 9 6 6 6-6"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4 7 7 0 0 0 20 14.5Z"/>',
  star: '<path d="M12 2.8l2.7 5.8 6.3.8-4.6 4.4 1.2 6.2L12 17.1 6.4 20l1.2-6.2L3 9.4l6.3-.8Z"/>',
  sparkle: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9Z"/>',
  graduation: '<path d="M22 9.5 12 4 2 9.5l10 5.5 10-5.5Z"/><path d="M6 12v4.5c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V12"/><path d="M22 9.5V15"/>',
  bell: '<path d="M18 9a6 6 0 1 0-12 0c0 5-2 6-2 6h16s-2-1-2-6M10.5 20a2 2 0 0 0 3 0"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  trending: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
  alert: '<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4m0 3h.01"/>',
  eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4Z"/>',
  filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
  trophy: '<path d="M8 3h8v5a4 4 0 0 1-8 0Z"/><path d="M8 5H4v1a4 4 0 0 0 4 4M16 5h4v1a4 4 0 0 1-4 4M12 12v4m0 0h-2m2 0h2m-2 4v-1"/>',
  download: '<path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
  shield: '<path d="M12 3 5 6v5c0 4.5 3 8.5 7 10 4-1.5 7-5.5 7-10V6Z"/><path d="m9 12 2 2 4-4"/>',
  zap: '<path d="M13 2 4 14h6l-1 8 9-12h-6Z"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z"/><path d="M14 3v6h6"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.3-5.6M20 3v4h-4"/>'
};

const FILLED = ['star', 'sparkle', 'graduation', 'zap'];

function icon(name, size, cls) {
  const p = ICONS[name] || ICONS.sparkle;
  const filled = FILLED.includes(name);
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" ' +
    (cls ? 'class="' + cls + '" ' : '') +
    (filled ? 'fill="currentColor" stroke="none"' : 'fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"') +
    '>' + p + '</svg>';
}

const STATUS_CLASS = {
  'Applied': 'applied', 'Shortlisted': 'shortlisted', 'Interview': 'interview',
  'Offer': 'offer', 'Rejected': 'rejected', 'Upcoming': 'upcoming',
  'Completed': 'completed', 'Pending approval': 'pending'
};

function statusChip(s) {
  return '<span class="status ' + (STATUS_CLASS[s] || 'applied') + '">' + esc(s) + '</span>';
}

function typeChip(t) {
  const col = t === 'Internship' ? 'primary' : '';
  return '<span class="chip ' + col + '">' + esc(t) + '</span>';
}

/* ============================================================
   Navigation
   ============================================================ */
function navHTML(role, route) {
  const db = getDB();
  const notifs = notificationsFor(role);
  const unread = notifs.filter(n => n.unread).length;
  const roleLabel = ROLES[role].label;

  const links = [
    { name: 'home', label: 'Home', href: '#/' },
    { name: 'jobs', label: 'Jobs', href: '#/jobs' },
    { name: 'dashboard', label: 'Dashboard', href: '#/dashboard' }
  ].map(l => {
    const active = route === l.name ? ' active' : '';
    return '<a class="nav-link' + active + '" href="' + l.href + '">' + l.label + '</a>';
  }).join('');

  const notifItems = notifs.slice(0, 4).map(n =>
    '<div class="notif-item' + (n.unread ? ' unread' : '') + '">' +
      '<span class="n-ic">' + icon(n.icon, 16) + '</span>' +
      '<div><p>' + esc(n.text) + '</p><small>' + esc(n.time) + '</small></div>' +
    '</div>'
  ).join('');

  return '<header class="nav"><div class="container nav-inner">' +
    '<a class="brand" href="#/"><span class="logo">' + icon('graduation', 18) + '</span>PlaceHub</a>' +
    '<nav class="nav-links">' + links + '</nav>' +
    '<div class="nav-spacer"></div>' +
    '<button class="icon-btn nav-toggle" data-action="nav-toggle" title="Menu" aria-label="Menu">' +
      '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>' +
    '</button>' +
    '<div class="nav-actions">' +
      '<button class="icon-btn" data-action="theme" title="Toggle theme">' + icon('moon', 18) + '</button>' +
      '<div class="drop-wrap" data-drop="bell">' +
        '<button class="icon-btn" data-action="bell">' + icon('bell', 18) + (unread ? '<span class="dot"></span>' : '') + '</button>' +
        '<div class="dropdown wide">' +
          '<div class="drop-head">Notifications</div>' +
          notifItems +
          '<div class="drop-sep"></div>' +
          '<button class="drop-item" data-action="mark-read">' + icon('check', 15) + ' Mark all as read</button>' +
        '</div>' +
      '</div>' +
      '<div class="drop-wrap" data-drop="role">' +
        '<button class="role-chip" data-action="role-menu">' + icon(ROLES[role].icon, 15) + roleLabel +
          '<span class="mini-avatar">' + roleInitials(role) + '</span>' +
          '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' +
        '</button>' +
        '<div class="dropdown">' +
          '<div class="drop-head">Viewing as</div>' +
          roleOption('student', 'Student profile', role) +
          roleOption('recruiter', 'TechNova Inc', role) +
          roleOption('cell', 'Training & Placement Cell', role) +
        '</div>' +
      '</div>' +
    '</div>' +
  '</div></header>';
}

function roleOption(key, sub, current) {
  const checked = key === current ? ' checked' : '';
  return '<button class="drop-item' + checked + '" data-action="set-role" data-role="' + key + '">' +
    '<span class="di-ic">' + icon(ROLES[key].icon, 16) + '</span>' +
    '<span>' + ROLES[key].label + '<small>' + sub + '</small></span>' +
  '</button>';
}

function roleInitials(role) {
  return role === 'student' ? 'AS' : role === 'recruiter' ? 'TN' : 'TP';
}

function notificationsFor(role) {
  const roleRead = JSON.parse(localStorage.getItem(NOTIF_READ_KEY) || '[]');
  const markRead = roleRead.includes(role);
  let list;
  if (role === 'recruiter') {
    list = [
      { icon: 'users',  text: '5 new applications for Software Engineer', time: '1h ago', unread: true },
      { icon: 'check',  text: 'Sneha Iyer moved to Interview stage',        time: '3h ago', unread: true },
      { icon: 'briefcase', text: 'Job posted: Full-Stack Developer',       time: '1d ago', unread: false }
    ];
  } else if (role === 'cell') {
    list = [
      { icon: 'alert',  text: 'SkyLabs drive awaiting your approval', time: '3h ago', unread: true },
      { icon: 'users',  text: '512 registered for FinEdge drive',     time: '6h ago', unread: true },
      { icon: 'trophy', text: 'July placement report published',      time: '2d ago', unread: false }
    ];
  } else {
    return getDB().notifications;
  }
  return markRead ? list.map(n => Object.assign({}, n, { unread: false })) : list;
}

function footerHTML() {
  return '<footer class="footer"><div class="container">' +
    '<div class="f-grid">' +
      '<div><a class="brand" href="#/"><span class="logo">' + icon('graduation', 18) + '</span>PlaceHub</a>' +
        '<p class="f-desc">One system connecting students, recruiters and training &amp; placement cells. Built for the 2026–27 placement season.</p></div>' +
      '<div><h4>For Students</h4><a class="fl" href="#/jobs">Browse jobs</a><a class="fl" href="#/dashboard">My applications</a><a class="fl" href="#/jobs">Resume builder</a></div>' +
      '<div><h4>For Recruiters</h4><a class="fl" href="#/dashboard">Post a job</a><a class="fl" href="#/dashboard">Applicant pipeline</a><a class="fl" href="#/jobs">Drive calendar</a></div>' +
      '<div><h4>Placement Cell</h4><a class="fl" href="#/dashboard">Analytics</a><a class="fl" href="#/dashboard">Approve drives</a><a class="fl" href="mailto:cell@placehub.edu">Contact</a></div>' +
    '</div>' +
    '<div class="f-bottom">' +
      '<small>© 2026 PlaceHub · Training &amp; Placement Cell · Campus Demo</small>' +
      '<button class="btn btn-ghost btn-sm" data-action="reset">' + icon('refresh', 14) + ' Reset demo data</button>' +
    '</div>' +
  '</div></footer>';
}

/* ============================================================
   Landing
   ============================================================ */
function viewHome() {
  const db = getDB();
  const featured = db.jobs.slice().sort((a, b) => a.posted - b.posted).filter(j => j.featured).slice(0, 4);

  const heroBoard = '<div class="hero-visual">' +
    '<div class="hero-board"><div class="hb-head">' +
      '<span style="width:10px;height:10px;border-radius:50%;background:#f43f5e"></span>' +
      '<span style="width:10px;height:10px;border-radius:50%;background:#f59e0b"></span>' +
      '<span style="width:10px;height:10px;border-radius:50%;background:#22c55e"></span>' +
      '<small style="color:var(--muted);font-weight:700;font-size:12px;margin-left:auto">placehub · season 26-27</small>' +
    '</div>' +
    '<div class="hb-lines">' +
      barRow('TechNova Inc · Software Eng', 86, '#6366f1') +
      barRow('FinEdge · Data Analyst', 62, '#0ea371') +
      barRow('SkyLabs · SDE Intern', 74, '#0891b2') +
      barRow('DataWorks · ML Engineer', 48, '#7c3aed') +
    '</div></div>' +
    '<div class="hv-card hv-1" style="background:var(--green-bg)"><span class="hv-ic" style="background:var(--green);color:#fff">' + icon('check', 18) + '</span><div><b style="color:var(--green)">Offer received</b><small>SkyLabs · SDE Intern</small></div></div>' +
    '<div class="hv-card hv-2" style="background:var(--amber-bg)"><span class="hv-ic" style="background:var(--amber);color:#fff">' + icon('users', 18) + '</span><div><b style="color:var(--amber)">512 applied</b><small>FinEdge · drive live</small></div></div>' +
    '<div class="hv-card hv-3" style="background:var(--violet-bg)"><span class="hv-ic" style="background:var(--violet);color:#fff">' + icon('trending', 18) + '</span><div><b style="color:var(--violet)">+24% offers</b><small>vs last season</small></div></div>' +
  '</div>';

  const partners = [['TechNova', '#6366f1'], ['FinEdge', '#0ea371'], ['DataWorks', '#7c3aed'], ['SkyLabs', '#0891b2'], ['CloudMatrix', '#f59e0b'], ['PixelForge', '#ec4899']]
    .map(p => '<span class="ls-name">' + icon('layers', 15) + p[0] + '</span>').join('');

  const stats = [
    { ic: 'users', bg: 'var(--blue-bg)', fg: 'var(--blue)', count: '2400', suffix: '+', label: 'Students placed' },
    { ic: 'building', bg: 'var(--violet-bg)', fg: 'var(--violet)', count: '380', suffix: '+', label: 'Partner companies' },
    { ic: 'trophy', bg: 'var(--amber-bg)', fg: 'var(--amber)', count: '1900', suffix: '+', label: 'Offers made' },
    { ic: 'trending', bg: 'var(--green-bg)', fg: 'var(--green)', count: '18.5', suffix: ' LPA', decimals: 1, label: 'Average package' }
  ].map(s =>
    '<div class="card stat-card"><span class="s-ic" style="background:' + s.bg + ';color:' + s.fg + '">' + icon(s.ic, 22) + '</span>' +
    '<div><div class="s-val"><span data-count="' + s.count + '" data-suffix="' + s.suffix + '" data-decimals="' + (s.decimals || 0) + '">0' + s.suffix + '</span></div>' +
    '<div class="s-lab">' + s.label + '</div></div></div>'
  ).join('');

  const features = [
    { ic: 'zap', title: 'Smart matching', d: 'Jobs scored against your skills, CGPA and preferences — so you apply to the roles that actually fit.' },
    { ic: 'target', title: 'Live pipeline tracking', d: 'Watch every application move from Applied → Shortlisted → Interview → Offer in real time.' },
    { ic: 'shield', title: 'Placement cell oversight', d: 'Cells approve drives, track season analytics and keep every placement above board.' }
  ].map(f => '<div class="card feature hover reveal"><span class="f-ic">' + icon(f.ic, 24) + '</span><h3>' + f.title + '</h3><p>' + f.d + '</p></div>').join('');

  const steps = [
    { t: 'Build your profile', d: 'Fill your skills, CGPA and upload your resume. Your profile powers the smart matching.' },
    { t: 'Apply to curated jobs', d: 'Browse verified openings from partner companies and apply in one click.' },
    { t: 'Track to your offer', d: 'Follow your pipeline live and get coached through interviews by your placement cell.' }
  ].map(s => '<div class="card step reveal"><h3>' + s.t + '</h3><p>' + s.d + '</p></div>').join('');

  const quotes = [
    { q: 'The dashboard made the whole process feel organised. I tracked three offers to completion without a single missed deadline.', n: 'Sneha Iyer', r: 'Placed at DataWorks · ECE' },
    { q: 'We closed 18 hires this season and shortlisted in hours, not weeks. The pipeline view is a game changer for campus hiring.', n: 'Neha Kapoor', r: 'Talent Acquisition · TechNova Inc' },
    { q: 'Live analytics let us publish the season report in minutes. Students trust the numbers because they see them first.', n: 'Dr. Meera Krishnan', r: 'Placement Officer' }
  ].map(c =>
    '<div class="card quote-card reveal"><div class="q-stars">' + Array(5).fill(icon('star', 14)).join('') + '</div>' +
    '<p>“' + c.q + '”</p>' +
    '<div class="q-who"><span class="avatar" style="width:38px;height:38px;font-size:12px">' + c.n.split(' ').map(w => w[0]).join('') + '</span>' +
    '<div><b>' + c.n + '</b><small>' + c.r + '</small></div></div></div>'
  ).join('');

  return '' +
  '<section class="hero"><div class="container hero-inner">' +
    '<div>' +
      '<span class="h-badge">' + icon('sparkle', 14) + ' Season 2026–27 is live · 380+ companies hiring</span>' +
      '<h1>Your career starts <span class="grad-text">at campus.</span></h1>' +
      '<p class="lede">One portal where students, recruiters and the training &amp; placement cell come together — discover roles, apply in a click, and track every step to your offer.</p>' +
      '<div class="hero-cta">' +
        '<a class="btn btn-primary btn-lg" href="#/jobs">' + icon('search', 18) + ' Explore jobs</a>' +
        '<a class="btn btn-outline btn-lg" href="#/dashboard">' + icon('layout', 18) + ' My dashboard</a>' +
      '</div>' +
      '<div class="hero-trust">' +
        '<div class="t-row">' + ['AS', 'PN', 'SI', 'RV'].map(a => '<span class="t-ava" style="background:var(--grad)">' + a + '</span>').join('') + '</div>' +
        '<small>Trusted by <b style="color:var(--text)">12,400+</b> students &amp; 380 partner companies</small>' +
      '</div>' +
    '</div>' +
    heroBoard +
  '</div></section>' +

  '<div class="logo-strip"><div class="container ls-inner">' + partners + '</div></div>' +

  '<section class="section tight"><div class="container"><div class="grid grid-4">' + stats + '</div></div></section>' +

  '<section class="section"><div class="container">' +
    '<div class="section-head"><div><div class="eyebrow">For everyone</div><h2 style="font-size:30px;letter-spacing:-.02em">Three roles. One system.</h2></div></div>' +
    '<div class="grid grid-3">' + features + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:0"><div class="container">' +
    '<div class="section-head"><div><div class="eyebrow">How it works</div><h2 style="font-size:30px;letter-spacing:-.02em">From profile to offer letter</h2></div></div>' +
    '<div class="steps">' + steps + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:0"><div class="container">' +
    '<div class="section-head"><div><div class="eyebrow">Trending now</div><h2 style="font-size:30px;letter-spacing:-.02em">Featured openings</h2></div>' +
      '<a class="btn btn-soft" href="#/jobs">View all jobs ' + icon('arrow-right', 15) + '</a></div>' +
    '<div class="jobs-grid">' + featured.map(j => jobCard(j, appliedJobIds().includes(j.id))).join('') + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:0"><div class="container">' +
    '<div class="section-head"><div><div class="eyebrow">Wall of love</div><h2 style="font-size:30px;letter-spacing:-.02em">Season stories</h2></div></div>' +
    '<div class="grid grid-3">' + quotes + '</div>' +
  '</div></section>' +

  '<section class="section" style="padding-top:0"><div class="container">' +
    '<div class="cta-band"><h2>Ready to land your first offer?</h2><p>Join 12,400+ students, 380+ companies and your placement cell — all in one place.</p>' +
      '<a class="btn btn-light btn-lg" href="#/dashboard">Get started — it’s free</a></div>' +
  '</div></section>' +

  footerHTML();
}

function barRow(label, pct, color) {
  return '<div class="hb-row"><span style="font-size:12px;font-weight:700;color:var(--muted);width:150px;flex:none">' + label + '</span>' +
    '<div class="hb-bar"><i style="width:' + pct + '%;background:' + color + '"></i></div>' +
    '<span style="font-size:11.5px;font-weight:800;color:var(--faint);width:30px;text-align:right">' + pct + '%</span></div>';
}

/* ============================================================
   Job card / jobs page
   ============================================================ */
function jobCard(job, applied) {
  const appliedMark = applied
    ? '<button class="btn btn-soft btn-sm" disabled>' + icon('check', 14) + ' Applied</button>'
    : '<button class="btn btn-primary btn-sm" data-action="apply" data-id="' + job.id + '">Apply now</button>';

  return '<article class="card job-card hover reveal" data-action="job-open" data-id="' + job.id + '">' +
    '<div class="jc-top">' +
      '<span class="job-logo" style="background:' + job.color + '">' + job.logo + '</span>' +
      '<div style="min-width:0"><h3>' + esc(job.title) + '</h3>' +
      '<div class="jc-company">' + icon('building', 13) + esc(job.company) +
        (job.remote ? '<span class="chip primary" style="margin-left:4px">' + icon('zap', 11) + ' Remote</span>' : '') + '</div></div>' +
    '</div>' +
    '<div class="jc-meta">' +
      '<span class="meta-line">' + icon('pin', 14) + esc(job.city) + '</span>' +
      typeChip(job.type) +
      '<span class="meta-line">' + icon('clock', 14) + 'Posted ' + job.posted + 'd ago</span>' +
    '</div>' +
    '<div class="jc-meta">' + job.tags.map(t => '<span class="chip">' + esc(t) + '</span>').join('') + '</div>' +
    '<div class="jc-foot">' +
      '<span class="jc-salary">' + esc(job.salary) + '<small> · ' + job.openings + ' openings</small></span>' +
      appliedMark +
    '</div>' +
  '</article>';
}

function viewJobs() {
  const db = getDB();
  const jobs = filteredJobs();
  const cities = ['All', ...db.jobs.map(j => j.city).filter((v, i, a) => a.indexOf(v) === i)];
  const cityOpts = cities.map(c => '<option' + (jobFilters.city === c ? ' selected' : '') + '>' + c + '</option>').join('');
  const types = ['All', 'Full-time', 'Internship', 'Contract'];
  const typeOpts = types.map(t => '<option' + (jobFilters.type === t ? ' selected' : '') + '>' + t + '</option>').join('');
  const sortOpts = [
    ['newest', 'Newest first'], ['salary', 'Highest pay'], ['match', 'Best match for you']
  ].map(s => '<option value="' + s[0] + '"' + (jobFilters.sort === s[0] ? ' selected' : '') + '>' + s[1] + '</option>').join('');

  return '' +
  '<section class="section tight"><div class="container">' +
    '<div class="section-head"><div><div class="eyebrow">Opportunity board</div><h2 style="font-size:30px;letter-spacing:-.02em">Browse jobs &amp; internships</h2>' +
    '<p style="color:var(--muted);margin-top:6px">' + db.jobs.length + ' verified openings from partner companies — updated daily.</p></div></div>' +

    '<div class="jobs-toolbar">' +
      '<div class="field"><span class="f-ic">' + icon('search', 16) + '</span>' +
        '<input class="input pl" id="js-search" type="text" placeholder="Search roles, companies, skills…" value="' + esc(jobFilters.q) + '"></div>' +
      '<select class="select" id="js-type" style="min-width:130px">' + typeOpts + '</select>' +
      '<select class="select" id="js-city" style="min-width:140px">' + cityOpts + '</select>' +
      '<select class="select" id="js-sort" style="min-width:160px">' + sortOpts + '</select>' +
    '</div>' +

    '<div id="jobs-count" style="font-weight:700;color:var(--muted);margin-bottom:14px;font-size:14px">' +
      jobs.length + ' job' + (jobs.length === 1 ? '' : 's') + ' found</div>' +
    '<div class="jobs-grid" id="jobs-grid">' +
      (jobs.length ? jobs.map(j => jobCard(j, appliedJobIds().includes(j.id))).join('') :
        '<div class="empty-state" style="grid-column:1/-1"><span class="e-ic">' + icon('search', 26) + '</span><h3 style="margin-bottom:6px">No jobs match your filters</h3><p style="color:var(--muted)">Try clearing the search or picking a different city.</p></div>') +
    '</div>' +
  '</div></section>' + footerHTML();
}

/* ---------- job filters ---------- */
let jobFilters = { q: '', type: 'All', city: 'All', sort: 'newest' };

function setJobFilters(partial) {
  Object.assign(jobFilters, partial);
}

function filteredJobs() {
  const db = getDB();
  const q = jobFilters.q.trim().toLowerCase();
  let jobs = db.jobs.filter(j => {
    if (jobFilters.type !== 'All' && j.type !== jobFilters.type) return false;
    if (jobFilters.city !== 'All' && j.city !== jobFilters.city) return false;
    if (q && !(j.title + ' ' + j.company + ' ' + j.tags.join(' ')).toLowerCase().includes(q)) return false;
    return true;
  });
  if (jobFilters.sort === 'salary') {
    jobs = jobs.slice().sort((a, b) => parseSalary(b.salary) - parseSalary(a.salary));
  } else if (jobFilters.sort === 'match') {
    const skills = getDB().user.skills.map(s => s.toLowerCase());
    jobs = jobs.slice().sort((a, b) => matchScore(b, skills) - matchScore(a, skills));
  } else {
    jobs = jobs.slice().sort((a, b) => a.posted - b.posted);
  }
  return jobs;
}

function matchScore(job, skills) {
  return job.tags.filter(t => skills.includes(t.toLowerCase())).length;
}

function parseSalary(s) {
  const m = String(s).match(/(\d+(?:\.\d+)?)/);
  const n = m ? parseFloat(m[1]) : 0;
  return /k|mo/.test(String(s)) ? n / 10 : n;
}

function refreshJobsGrid() {
  const jobs = filteredJobs();
  const grid = document.getElementById('jobs-grid');
  const count = document.getElementById('jobs-count');
  if (!grid) return;
  grid.innerHTML = jobs.length
    ? jobs.map(j => jobCard(j, appliedJobIds().includes(j.id))).join('')
    : '<div class="empty-state" style="grid-column:1/-1"><span class="e-ic">' + icon('search', 26) + '</span><h3 style="margin-bottom:6px">No jobs match your filters</h3><p style="color:var(--muted)">Try clearing the search or picking a different city.</p></div>';
  grid.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
  if (count) count.textContent = jobs.length + ' job' + (jobs.length === 1 ? '' : 's') + ' found';
}

/* ============================================================
   Dashboard (role-aware)
   ============================================================ */
function viewDashboard() {
  const role = getRole();
  const inner = role === 'recruiter' ? viewRecruiter() : role === 'cell' ? viewCell() : viewStudent();
  return inner + footerHTML();
}

/* ---------- student ---------- */
function viewStudent() {
  const db = getDB();
  const u = db.user;
  const st = appStats();
  const applied = appliedJobIds();

  const recJobs = db.jobs.slice().sort((a, b) => matchScore(b, u.skills.map(s => s.toLowerCase())) - matchScore(a, u.skills.map(s => s.toLowerCase())))
    .filter(j => !applied.includes(j.id)).slice(0, 3);

  const stats = [
    { ic: 'send', bg: 'var(--blue-bg)', fg: 'var(--blue)', val: st.total, lab: 'Applications sent' },
    { ic: 'users', bg: 'var(--amber-bg)', fg: 'var(--amber)', val: st.shortlisted + st.interview + st.offer, lab: 'In active pipeline' },
    { ic: 'calendar', bg: 'var(--violet-bg)', fg: 'var(--violet)', val: st.interview, lab: 'Interviews scheduled' },
    { ic: 'trophy', bg: 'var(--green-bg)', fg: 'var(--green)', val: st.offer, lab: 'Offers received' }
  ].map(s =>
    '<div class="card stat-card"><span class="s-ic" style="background:' + s.bg + ';color:' + s.fg + '">' + icon(s.ic, 22) + '</span>' +
    '<div><div class="s-val">' + s.val + '</div><div class="s-lab">' + s.lab + '</div></div></div>'
  ).join('');

  const active = db.applications.find(a => a.status !== 'Rejected');
  const timeline = active ? appTimeline(active) :
    '<p style="color:var(--muted);font-size:14px;margin-top:6px">No active applications yet — browse <a href="#/jobs" style="color:var(--primary);font-weight:700">jobs</a> to get started.</p>';

  const appRows = db.applications.map(a => {
    const job = db.jobs.find(j => j.id === a.jobId);
    if (!job) return '';
    return '<tr><td><div class="cell-main">' + esc(job.title) + '</div><div class="cell-sub">' + esc(job.company) + '</div></td>' +
      '<td><span class="cell-sub">' + esc(job.city) + '</span></td>' +
      '<td>' + a.date + '</td>' +
      '<td>' + statusChip(a.status) + '</td>' +
      '<td><button class="btn btn-ghost btn-xs" data-action="job-open" data-id="' + job.id + '">View</button></td></tr>';
  }).join('');

  return '' +
  '<section class="section tight"><div class="container">' +
    '<div class="dash-head"><span class="dh-ava">' + u.avatar + '</span>' +
      '<div class="dh-txt"><h1>Welcome back, ' + u.name.split(' ')[0] + ' 👋</h1>' +
      '<p>' + u.program + ' · Batch ' + u.batch + ' · ' + u.location + '</p></div>' +
      '<a class="btn btn-primary" href="#/jobs" style="margin-left:auto">' + icon('search', 16) + ' Find more jobs</a></div>' +

    '<div class="grid grid-4" style="margin-bottom:18px">' + stats + '</div>' +

    '<div class="grid grid-2" style="grid-template-columns:1.05fr .95fr;margin-bottom:18px">' +

      '<div class="card card-pad">' +
        '<h3 style="font-size:16px;margin-bottom:14px">Your profile</h3>' +
        '<div style="display:flex;align-items:center;gap:10px;margin-bottom:6px"><span style="font-size:13px;font-weight:700;color:var(--muted)">Resume strength</span>' +
          '<span style="margin-left:auto;font-weight:800;color:var(--primary);font-size:14px">' + u.resume + '%</span></div>' +
        '<div class="progress" style="margin-bottom:16px"><i style="width:' + u.resume + '%"></i></div>' +
        '<div class="profile-card" style="padding:0">' +
          '<div class="pc-line"><span class="pc-key">CGPA</span><span class="pc-val">' + u.cgpa + ' / 10</span></div>' +
          '<div class="pc-line"><span class="pc-key">Skills</span><span class="skill-tags">' + u.skills.map(s => '<span class="chip primary">' + s + '</span>').join('') + '</span></div>' +
          '<div class="pc-line"><span class="pc-key">Status</span><span class="pc-val">' + (u.placed ? 'Placed 🎉' : 'Actively applying') + '</span></div>' +
          '<div class="pc-line"><span class="pc-key">Email</span><span class="pc-val" style="font-weight:500">' + u.email + '</span></div>' +
        '</div>' +
        '<div style="margin-top:16px">' +
          '<h3 style="font-size:14px;margin-bottom:10px">Application journey</h3>' + timeline +
        '</div>' +
      '</div>' +

      '<div class="card card-pad">' +
        '<div class="section-head" style="margin-bottom:12px"><div><h3 style="font-size:16px">Recommended for you</h3>' +
        '<p style="color:var(--muted);font-size:13px">Matched to your skills &amp; profile</p></div>' +
        '<a class="btn btn-ghost btn-sm" href="#/jobs">See all</a></div>' +
        '<div class="pipe-list">' + recJobs.map(j => recCard(j)).join('') +
          (recJobs.length ? '' : '<p style="color:var(--muted);font-size:14px">You’ve applied everywhere! Check back soon.</p>') +
        '</div>' +
      '</div>' +

    '</div>' +

    '<div class="card">' +
      '<div class="card-pad" style="padding-bottom:6px"><h3 style="font-size:16px">My applications</h3>' +
        '<p style="color:var(--muted);font-size:13px;margin-top:2px">Track every application from submission to offer.</p></div>' +
      '<div class="table-wrap"><table class="table">' +
        '<thead><tr><th>Role</th><th>Location</th><th>Applied</th><th>Status</th><th></th></tr></thead>' +
        '<tbody>' + appRows + '</tbody></table></div>' +
    '</div>' +
  '</div></section>';
}

function recCard(job) {
  return '<div class="pipe-item" data-action="job-open" data-id="' + job.id + '" style="cursor:pointer">' +
    '<span class="job-logo" style="width:42px;height:42px;font-size:13px;border-radius:12px;background:' + job.color + '">' + job.logo + '</span>' +
    '<div class="p-main"><b>' + esc(job.title) + '</b><small>' + esc(job.company) + ' · ' + esc(job.salary) + '</small></div>' +
    '<span class="chip primary">' + matchScore(job, getDB().user.skills.map(s => s.toLowerCase())) + ' matches</span>' +
    '<button class="btn btn-outline btn-sm" data-action="apply" data-id="' + job.id + '">Apply</button>' +
  '</div>';
}

function appTimeline(app) {
  const order = { Applied: 1, Shortlisted: 2, Interview: 3, Offer: 4 };
  const step = order[app.status] || 1;
  const labels = ['Applied', 'Shortlisted', 'Interview', 'Offer'];
  const steps = labels.map((l, i) =>
    '<div class="at-step' + (i < step ? ' done' : '') + '"><small>' + l + '</small></div>').join('');
  const job = findJob(app.jobId);
  return '<p style="font-size:13px;color:var(--muted);font-weight:600;margin-bottom:6px">' + esc(job ? job.title : '') + ' · ' + statusChip(app.status) + '</p><div class="app-timeline">' + steps + '</div>';
}

/* ---------- recruiter ---------- */
function viewRecruiter() {
  const db = getDB();
  const r = db.recruiter;
  const st = recruiterStats();

  const stats = [
    { ic: 'briefcase', bg: 'var(--blue-bg)', fg: 'var(--blue)', val: st.jobs, lab: 'Active jobs' },
    { ic: 'users', bg: 'var(--violet-bg)', fg: 'var(--violet)', val: st.applicants, lab: 'Total applicants' },
    { ic: 'target', bg: 'var(--amber-bg)', fg: 'var(--amber)', val: st.shortlisted, lab: 'Shortlisted / interviewing' },
    { ic: 'trophy', bg: 'var(--green-bg)', fg: 'var(--green)', val: st.offers, lab: 'Offers extended' }
  ].map(s =>
    '<div class="card stat-card"><span class="s-ic" style="background:' + s.bg + ';color:' + s.fg + '">' + icon(s.ic, 22) + '</span>' +
    '<div><div class="s-val">' + s.val + '</div><div class="s-lab">' + s.lab + '</div></div></div>'
  ).join('');

  const mine = db.jobs.filter(j => j.mine);
  const jobPipes = mine.map(job => {
    const aps = (job.applicants || []);
    const rows = aps.map(a =>
      '<div class="pipe-item">' +
        '<span class="job-logo" style="width:42px;height:42px;font-size:12px;border-radius:12px;background:var(--grad)">' + a.name.split(' ').map(w => w[0]).join('') + '</span>' +
        '<div class="p-main"><b>' + esc(a.name) + '</b><small>CGPA ' + a.cgpa + ' · applied ' + a.date + '</small></div>' +
        statusChip(a.status) +
        (a.status === 'Rejected' || a.status === 'Offer'
          ? '<span class="btn btn-outline btn-xs" style="opacity:.5;cursor:default">' + (a.status === 'Offer' ? 'Offered' : 'Closed') + '</span>'
          : '<div class="pipe-actions">' +
              (a.status !== 'Interview' ? '<button class="btn btn-soft btn-xs" data-action="app-status" data-job="' + job.id + '" data-sid="' + a.id + '" data-status="Interview">Shortlist</button>' : '') +
              (a.status !== 'Offer' ? '<button class="btn btn-primary btn-xs" data-action="app-status" data-job="' + job.id + '" data-sid="' + a.id + '" data-status="Offer">Offer</button>' : '') +
              '<button class="btn btn-danger btn-xs" data-action="app-status" data-job="' + job.id + '" data-sid="' + a.id + '" data-status="Rejected">Reject</button>' +
            '</div>') +
      '</div>'
    ).join('');

    return '<div class="card card-pad">' +
      '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
        '<span class="job-logo" style="background:' + job.color + '">' + job.logo + '</span>' +
        '<div style="min-width:0"><h3 style="font-size:17px">' + esc(job.title) + '</h3>' +
        '<div style="display:flex;gap:14px;flex-wrap:wrap;margin-top:3px">' +
          '<span class="meta-line">' + icon('clock', 13) + 'Posted ' + job.posted + 'd ago</span>' +
          '<span class="meta-line">' + icon('users', 13) + aps.length + ' applicants</span>' +
          '<span class="meta-line">' + icon('layers', 13) + job.openings + ' openings</span>' +
          '<span class="meta-line">' + icon('pin', 13) + esc(job.city) + '</span>' +
        '</div></div>' +
        '<button class="btn btn-outline btn-sm" data-action="job-open" data-id="' + job.id + '" style="margin-left:auto">View posting</button>' +
      '</div>' +
      (aps.length
        ? '<div class="pipe-list" style="margin-top:16px">' + rows + '</div>'
        : '<div class="empty-state" style="padding:26px 10px"><p style="color:var(--muted)">No applicants yet — this job was just posted.</p></div>') +
    '</div>';
  }).join('');

  return '' +
  '<section class="section tight"><div class="container">' +
    '<div class="dash-head"><span class="dh-ava">TN</span>' +
      '<div class="dh-txt"><h1>' + r.company + ' <span class="status verified" style="vertical-align:2px">' + icon('shield', 11) + ' Verified</span></h1>' +
      '<p>' + r.role + ' · ' + r.employees + ' employees · ' + r.industry + '</p></div>' +
      '<button class="btn btn-primary" data-action="post-job-open" style="margin-left:auto">' + icon('plus', 16) + ' Post a job</button></div>' +

    '<div class="grid grid-4" style="margin-bottom:18px">' + stats + '</div>' +

    '<div class="section-head"><div><div class="eyebrow">Pipeline</div><h2 style="font-size:24px;letter-spacing:-.02em">Your job postings</h2></div></div>' +
    '<div class="pipe-list" style="display:grid;gap:18px">' + jobPipes + '</div>' +
  '</div></section>';
}

/* ---------- placement cell ---------- */
function viewCell() {
  const db = getDB();
  const st = cellStats();

  const stats = [
    { ic: 'calendar', bg: 'var(--blue-bg)', fg: 'var(--blue)', val: st.upcoming, lab: 'Upcoming drives' },
    { ic: 'trophy', bg: 'var(--green-bg)', fg: 'var(--green)', val: st.placed, lab: 'Offers this season' },
    { ic: 'building', bg: 'var(--violet-bg)', fg: 'var(--violet)', val: st.recruiters, lab: 'Top partners' },
    { ic: 'layers', bg: 'var(--amber-bg)', fg: 'var(--amber)', val: st.drives, lab: 'Drives managed' }
  ].map(s =>
    '<div class="card stat-card"><span class="s-ic" style="background:' + s.bg + ';color:' + s.fg + '">' + icon(s.ic, 22) + '</span>' +
    '<div><div class="s-val">' + s.val + '</div><div class="s-lab">' + s.lab + '</div></div></div>'
  ).join('');

  const driveRows = db.drives.map(d =>
    '<tr><td><div class="cell-main">' + esc(d.company) + '</div><div class="cell-sub">' + esc(d.role) + '</div></td>' +
    '<td>' + d.date + '</td>' +
    '<td><span class="cell-sub">' + esc(d.venue) + '</span></td>' +
    '<td><b>' + (d.registered || '—') + '</b></td>' +
    '<td>' + statusChip(d.status) + '</td>' +
    '<td>' + (d.status === 'Pending approval'
      ? '<button class="btn btn-primary btn-xs" data-action="approve-drive" data-id="' + d.id + '">' + icon('check', 13) + ' Approve</button>'
      : '') + '</td></tr>'
  ).join('');

  const peerRows = db.peers.map(p =>
    '<tr><td><div style="display:flex;align-items:center;gap:10px"><span class="avatar" style="width:30px;height:30px;font-size:10px;border-radius:9px">' + p.avatar + '</span><div class="cell-main">' + p.name + '</div></div></td>' +
    '<td><span class="cell-sub">' + p.program + '</span></td>' +
    '<td><b>' + p.cgpa + '</b></td>' +
    '<td>' + (p.placed ? '<span class="status offer">' + icon('trophy', 11) + ' ' + p.placed + '</span>' : '<span class="status applied">Available</span>') + '</td></tr>'
  ).join('');

  const recruiters = db.topRecruiters.map(r =>
    '<span class="chip primary" style="padding:8px 14px">' + icon('building', 12) + r.name + ' <b style="margin-left:2px">' + r.hires + '</b> hires</span>'
  ).join('');

  return '' +
  '<section class="section tight"><div class="container">' +
    '<div class="dash-head"><span class="dh-ava">' + icon('building', 24) + '</span>' +
      '<div class="dh-txt"><h1>Training &amp; Placement Cell</h1>' +
      '<p>Season 2026–27 · overseeing drives, approvals &amp; analytics</p></div>' +
      '<button class="btn btn-outline" data-action="export-report" style="margin-left:auto">' + icon('download', 15) + ' Export report</button></div>' +

    '<div class="grid grid-4" style="margin-bottom:18px">' + stats + '</div>' +

    '<div class="grid grid-2" style="margin-bottom:18px">' +
      '<div class="card chart-card">' +
        '<h3>Offers by department</h3><p class="cc-sub">Placements finalised · 2026 season</p>' +
        barChart(db.deptOffers) +
      '</div>' +
      '<div class="card chart-card">' +
        '<h3>Placements over the years</h3><p class="cc-sub">Annual placement count, 2021 – 2026</p>' +
        lineChart(db.yearPlacements) +
        '<div class="legend"><span><i style="background:var(--primary)"></i>Placed students</span>' +
          '<span><i style="background:var(--faint)"></i>Season target: 150</span></div>' +
      '</div>' +
    '</div>' +

    '<div class="card" style="margin-bottom:18px">' +
      '<div class="card-pad" style="padding-bottom:6px"><h3 style="font-size:16px">Placement drives</h3>' +
        '<p style="color:var(--muted);font-size:13px;margin-top:2px">Approve upcoming drives and track registrations.</p></div>' +
      '<div class="table-wrap"><table class="table">' +
        '<thead><tr><th>Company</th><th>Date</th><th>Venue</th><th>Registered</th><th>Status</th><th></th></tr></thead>' +
        '<tbody>' + driveRows + '</tbody></table></div>' +
    '</div>' +

    '<div class="grid grid-2">' +
      '<div class="card">' +
        '<div class="card-pad" style="padding-bottom:6px"><h3 style="font-size:16px">Top recruiters</h3>' +
          '<p style="color:var(--muted);font-size:13px;margin-top:2px">This season’s hiring leaders</p></div>' +
        '<div class="card-pad" style="display:flex;flex-wrap:wrap;gap:10px">' + recruiters + '</div>' +
      '</div>' +
      '<div class="card">' +
        '<div class="card-pad" style="padding-bottom:6px"><h3 style="font-size:16px">Star students</h3>' +
          '<p style="color:var(--muted);font-size:13px;margin-top:2px">Top performers this season</p></div>' +
        '<div class="table-wrap"><table class="table">' +
          '<thead><tr><th>Student</th><th>Program</th><th>CGPA</th><th>Status</th></tr></thead>' +
          '<tbody>' + peerRows + '</tbody></table></div>' +
      '</div>' +
    '</div>' +
  '</div></section>';
}

/* ---------- charts ---------- */
function barChart(data) {
  const max = Math.max(...data.map(d => d.v));
  const bars = data.map((d, i) => {
    const h = Math.max(6, Math.round((d.v / max) * 100));
    return '<div class="bar-col"><div class="bar' + (i % 2 ? ' alt' : '') + '" style="height:' + h + '%">' +
      '<span class="b-val">' + d.v + '</span></div><span class="b-lab">' + d.d + '</span></div>';
  }).join('');
  return '<div class="bars">' + bars + '</div>';
}

function lineChart(points) {
  const W = 600, H = 200, padL = 28, padR = 14, padT = 18, padB = 30;
  const max = Math.max(...points.map(p => p.v)) * 1.12;
  const x = i => padL + (i * (W - padL - padR)) / (points.length - 1);
  const y = v => H - padB - ((v / max) * (H - padT - padB));
  const line = points.map((p, i) => (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(p.v).toFixed(1)).join(' ');
  const area = line + ' L' + x(points.length - 1).toFixed(1) + ' ' + (H - padB) + ' L' + padL + ' ' + (H - padB) + ' Z';
  const dots = points.map((p, i) =>
    '<circle cx="' + x(i).toFixed(1) + '" cy="' + y(p.v).toFixed(1) + '" r="4" fill="var(--surface)" stroke="var(--primary)" stroke-width="2.5"/>' +
    '<text x="' + x(i).toFixed(1) + '" y="' + (y(p.v) - 11).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="700" fill="var(--muted)">' + p.v + '</text>'
  ).join('');
  const labels = points.map((p, i) =>
    '<text x="' + x(i).toFixed(1) + '" y="' + (H - 8) + '" text-anchor="middle" font-size="11" font-weight="600" fill="var(--faint)">' + p.y + '</text>').join('');
  return '<div class="line-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Placements by year">' +
    '<defs><linearGradient id="lg1" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="var(--primary)" stop-opacity=".28"/><stop offset="1" stop-color="var(--primary)" stop-opacity="0"/>' +
    '</linearGradient></defs>' +
    '<path d="' + area + '" fill="url(#lg1)"/>' +
    '<path d="' + line + '" fill="none" stroke="var(--primary)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' +
    dots + labels +
  '</svg></div>';
}

/* ============================================================
   Modals
   ============================================================ */
function modalJobDetail(jobId) {
  const db = getDB();
  const job = findJob(jobId);
  if (!job) return null;
  const role = getRole();
  const applied = applicationFor(jobId);

  let cta;
  if (applied) {
    cta = '<button class="btn btn-soft btn-lg btn-block" disabled>' + icon('check', 18) + ' Applied · ' + applied.status + '</button>';
  } else if (role === 'student') {
    cta = '<button class="btn btn-primary btn-lg btn-block" data-action="apply" data-id="' + job.id + '">' + icon('send', 18) + ' Apply now</button>';
  } else {
    cta = '<button class="btn btn-outline btn-lg btn-block" data-action="set-role-apply" data-id="' + job.id + '">' + icon('user', 18) + ' Switch to Student to apply</button>';
  }

  return '<div class="modal-back" data-action="modal-close">' +
    '<div class="modal" data-stop="1" role="dialog" aria-modal="true">' +
      '<div class="modal-head">' +
        '<div style="display:flex;gap:14px;align-items:center">' +
          '<span class="job-logo" style="width:54px;height:54px;font-size:16px;background:' + job.color + '">' + job.logo + '</span>' +
          '<div><h2>' + esc(job.title) + '</h2>' +
          '<div class="jc-company" style="color:var(--muted);font-size:14px;font-weight:600">' + icon('building', 13) + esc(job.company) +
            '<span class="status verified" style="margin-left:6px">Verified</span></div></div>' +
        '</div>' +
        '<button class="modal-x" data-action="modal-close">' + icon('x', 16) + '</button>' +
      '</div>' +
      '<div class="modal-body">' +
        '<div class="jd-meta">' +
          '<span class="chip primary">' + icon('pin', 12) + esc(job.city) + (job.remote ? ' · Remote' : '') + '</span>' +
          typeChip(job.type) +
          '<span class="chip">' + icon('trophy', 12) + esc(job.salary) + '</span>' +
          '<span class="chip">' + icon('users', 12) + job.openings + ' openings</span>' +
          '<span class="chip">' + icon('calendar', 12) + 'Apply by ' + job.deadline + '</span>' +
        '</div>' +
        '<div class="jd-section"><h4>About the role</h4><p>' + esc(job.desc) + '</p></div>' +
        '<div class="jd-section"><h4>What we’re looking for</h4><ul>' + job.req.map(r => '<li>' + esc(r) + '</li>').join('') + '</ul></div>' +
        '<div class="jd-section"><h4>Skills</h4><div class="skill-tags">' + job.tags.map(t => '<span class="chip primary">' + esc(t) + '</span>').join('') + '</div></div>' +
        '<div style="display:flex;gap:10px">' + cta + '</div>' +
        '<p style="text-align:center;color:var(--faint);font-size:12px;margin-top:12px">Posted ' + job.posted + 'd ago · Applications reviewed by ' + esc(job.company) + '</p>' +
      '</div>' +
    '</div></div>';
}

function modalPostJob() {
  return '<div class="modal-back" data-action="modal-close">' +
    '<div class="modal" data-stop="1" role="dialog" aria-modal="true">' +
      '<div class="modal-head">' +
        '<div><h2>' + icon('plus', 18) + ' Post a new job</h2>' +
        '<p style="color:var(--muted);font-size:13px;margin-top:4px">Publishing as <b>' + esc(getDB().recruiter.company) + '</b> — students can apply instantly.</p></div>' +
        '<button class="modal-x" data-action="modal-close">' + icon('x', 16) + '</button>' +
      '</div>' +
      '<div class="modal-body"><div class="form-grid">' +
        '<div class="form-group full"><label>Job title *</label><input class="input" id="pj-title" placeholder="e.g. Backend Developer" required></div>' +
        '<div class="form-group"><label>Location</label><input class="input" id="pj-city" placeholder="e.g. Bengaluru"></div>' +
        '<div class="form-group"><label>Job type</label><select class="select" id="pj-type">' +
          '<option>Full-time</option><option>Internship</option><option>Contract</option></select></div>' +
        '<div class="form-group"><label>Salary / stipend</label><input class="input" id="pj-salary" placeholder="e.g. ₹18–24 LPA"></div>' +
        '<div class="form-group"><label>Openings</label><input class="input" id="pj-openings" type="number" min="1" value="3"></div>' +
        '<div class="form-group full"><label>Skills (comma separated)</label><input class="input" id="pj-tags" placeholder="e.g. Python, Django, PostgreSQL"></div>' +
        '<div class="form-group full"><label>Apply deadline</label><input class="input" id="pj-deadline" placeholder="e.g. Sep 15, 2026"></div>' +
        '<div class="form-group full"><label>Job description</label><textarea class="textarea" id="pj-desc" placeholder="Describe the role…"></textarea></div>' +
        '<div class="form-group full"><label>Requirements (one per line)</label><textarea class="textarea" id="pj-req" placeholder="3+ years…\nStrong DSA…"></textarea>' +
        '<span class="form-hint">Everything can be edited later from your dashboard.</span></div>' +
        '<div class="form-group full"><label style="display:flex;align-items:center;gap:8px;cursor:pointer">' +
          '<input type="checkbox" id="pj-remote" style="width:16px;height:16px;accent-color:var(--primary)"> Remote friendly</label></div>' +
      '</div>' +
      '<div style="display:flex;gap:10px;margin-top:18px">' +
        '<button class="btn btn-ghost" data-action="modal-close">Cancel</button>' +
        '<button class="btn btn-primary btn-block" data-action="post-job">' + icon('send', 16) + ' Publish job</button>' +
      '</div></div>' +
    '</div></div>';
}
