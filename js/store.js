/* ============================================================
   PlaceHub — Store (localStorage persistence + actions)
   ============================================================ */

const DB_KEY = 'placehub_db_v1';
const THEME_KEY = 'placehub_theme_v1';
const ROLE_KEY = 'placehub_role_v1';
const NOTIF_READ_KEY = 'placehub_notif_read_v1';

const ROLES = {
  student:   { label: 'Student',   dash: 'Student Dashboard', icon: 'graduation' },
  recruiter: { label: 'Recruiter', dash: 'Recruiter Console', icon: 'briefcase'  },
  cell:      { label: 'Placement Cell', dash: 'Placement Cell Console', icon: 'building' }
};

let dbCache = null;

function getDB() {
  if (dbCache) return dbCache;
  try {
    const raw = localStorage.getItem(DB_KEY);
    if (raw) {
      dbCache = JSON.parse(raw);
      return dbCache;
    }
  } catch (e) { /* corrupted storage -> reseed */ }
  dbCache = buildSeed();
  saveDB();
  return dbCache;
}

function saveDB() {
  try { localStorage.setItem(DB_KEY, JSON.stringify(dbCache)); } catch (e) {}
}

function resetDB() {
  dbCache = buildSeed();
  saveDB();
}

/* ---------- theme & role ---------- */
function getTheme() { return localStorage.getItem(THEME_KEY) || 'light'; }
function setTheme(t) {
  localStorage.setItem(THEME_KEY, t);
  document.documentElement.setAttribute('data-theme', t);
}
function getRole() { return localStorage.getItem(ROLE_KEY) || 'student'; }
function setRole(r) { localStorage.setItem(ROLE_KEY, r); }

function uid(prefix) { return prefix + '_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

/* ---------- actions ---------- */
function findJob(jobId) { return getDB().jobs.find(j => j.id === jobId); }

function appliedJobIds() {
  return getDB().applications.map(a => a.jobId);
}

function applyToJob(jobId) {
  const db = getDB();
  if (appliedJobIds().includes(jobId)) return false;
  db.applications.unshift({ id: uid('a'), jobId, status: 'Applied', date: 'Aug 5, 2026' });
  db.notifications.unshift({
    id: uid('n'),
    text: 'Application sent — ' + findJob(jobId).title + ' at ' + findJob(jobId).company,
    time: 'just now', unread: true, icon: 'send'
  });
  saveDB();
  return true;
}

function applicationFor(jobId) { return getDB().applications.find(a => a.jobId === jobId); }

/* ---------- recruiter actions ---------- */
function addJob(data) {
  const db = getDB();
  const job = {
    id: uid('j'),
    title: data.title,
    company: db.recruiter.company,
    city: data.city,
    remote: data.remote,
    type: data.type,
    tags: data.tags,
    salary: data.salary,
    posted: 0,
    openings: parseInt(data.openings, 10) || 1,
    deadline: data.deadline,
    logo: db.recruiter.company.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase(),
    color: '#6366f1',
    mine: true,
    desc: data.desc,
    req: data.req.split('\n').map(s => s.trim()).filter(Boolean),
    applicants: []
  };
  db.jobs.unshift(job);
  saveDB();
  return job.id;
}

function updateApplicantStatus(jobId, studentId, status) {
  const db = getDB();
  const job = db.jobs.find(j => j.id === jobId);
  if (!job || !job.applicants) return;
  const ap = job.applicants.find(a => a.id === studentId);
  if (ap) { ap.status = status; saveDB(); }
}

/* ---------- cell actions ---------- */
function approveDrive(driveId) {
  const db = getDB();
  const d = db.drives.find(x => x.id === driveId);
  if (d) { d.status = 'Upcoming'; saveDB(); return true; }
  return false;
}

function markAllRead() {
  getDB().notifications.forEach(n => { n.unread = false; });
  const read = JSON.parse(localStorage.getItem(NOTIF_READ_KEY) || '[]');
  const role = getRole();
  if (!read.includes(role)) read.push(role);
  localStorage.setItem(NOTIF_READ_KEY, JSON.stringify(read));
  saveDB();
}

/* ---------- derived stats ---------- */
function appStats() {
  const apps = getDB().applications;
  return {
    total: apps.length,
    shortlisted: apps.filter(a => a.status === 'Shortlisted').length,
    interview: apps.filter(a => a.status === 'Interview').length,
    offer: apps.filter(a => a.status === 'Offer').length,
    rejected: apps.filter(a => a.status === 'Rejected').length
  };
}

function recruiterStats() {
  const db = getDB();
  const mine = db.jobs.filter(j => j.mine);
  const allApps = mine.reduce((n, j) => n + (j.applicants ? j.applicants.length : 0), 0);
  return {
    jobs: mine.length,
    applicants: allApps,
    shortlisted: mine.reduce((n, j) => n + (j.applicants ? j.applicants.filter(a => a.status === 'Shortlisted' || a.status === 'Interview' || a.status === 'Offer').length : 0), 0),
    offers: mine.reduce((n, j) => n + (j.applicants ? j.applicants.filter(a => a.status === 'Offer').length : 0), 0)
  };
}

function cellStats() {
  const db = getDB();
  const placed = db.peers.filter(p => p.placed).length + db.topRecruiters.reduce((n, r) => n + r.hires, 0);
  return {
    drives: db.drives.length,
    upcoming: db.drives.filter(d => d.status === 'Upcoming' || d.status === 'Pending approval').length,
    placed: placed,
    recruiters: db.topRecruiters.length
  };
}
