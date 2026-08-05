/* ============================================================
   PlaceHub — App (router, interactions, toasts)
   ============================================================ */

const App = {
  route: 'home',

  init() {
    setTheme(getTheme());
    this.bind();
    this.route = parseRoute();
    this.render();
    window.addEventListener('hashchange', () => {
      this.route = parseRoute();
      this.render();
      window.scrollTo({ top: 0 });
    });
  },

  bind() {
    document.addEventListener('click', e => this.onClick(e));
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'js-search') {
        e.preventDefault();
        setJobFilters({ q: document.activeElement.value });
        refreshJobsGrid();
      }
    });
  },

  render() {
    const role = getRole();
    let html;
    if (this.route === 'jobs') html = viewJobs();
    else if (this.route === 'dashboard') html = viewDashboard();
    else html = viewHome();
    document.getElementById('app').innerHTML = navHTML(role, this.route) + html;
    runCountUps();
    observeReveals();
  },

  onClick(e) {
    const el = e.target.closest('[data-action]');
    if (!el) {
      // close open dropdowns when clicking outside
      document.querySelectorAll('.drop-wrap.open').forEach(d => d.classList.remove('open'));
      return;
    }
    const action = el.dataset.action;

    if (action === 'modal-close') {
      const isBtn = el.classList.contains('modal-x') || el.classList.contains('btn-ghost');
      if (e.target === el || isBtn) closeModal();
      return;
    }
    if (action === 'theme') { toggleTheme(); return; }
    if (action === 'nav-toggle') {
      const links = document.querySelector('.nav-links');
      if (links) links.classList.toggle('open');
      return;
    }
    if (action === 'bell') { toggleDrop('bell'); return; }
    if (action === 'role-menu') { toggleDrop('role'); return; }
    if (action === 'mark-read') {
      markAllRead(); this.render();
      toast('All notifications marked as read', 'info');
      return;
    }
    if (action === 'set-role') {
      const r = el.dataset.role;
      setRole(r); closeDropdowns();
      toast('Now viewing as ' + ROLES[r].label, 'info');
      this.render();
      return;
    }
    if (action === 'set-role-apply') {
      setRole('student'); closeDropdowns();
      toast('Switched to Student — apply now!', 'success');
      this.render();
      openModal(modalJobDetail(el.dataset.id));
      return;
    }

    if (action === 'job-open') { openModal(modalJobDetail(el.dataset.id)); return; }
    if (action === 'modal-close') { closeModal(); return; }

    if (action === 'apply') {
      this.applyJob(el.dataset.id);
      return;
    }
    if (action === 'post-job-open') { openModal(modalPostJob()); return; }
    if (action === 'post-job') { this.submitJob(); return; }
    if (action === 'app-status') {
      updateApplicantStatus(el.dataset.job, el.dataset.sid, el.dataset.status);
      toast('Applicant moved to ' + el.dataset.status, 'success');
      this.render();
      return;
    }
    if (action === 'approve-drive') {
      approveDrive(el.dataset.id);
      toast('Drive approved &amp; announced to students', 'success');
      this.render();
      return;
    }
    if (action === 'reset') {
      resetDB();
      toast('Demo data has been reset', 'info');
      this.render();
      return;
    }
    if (action === 'export-report') {
      exportReport();
      return;
    }
  },

  applyJob(id) {
    if (getRole() !== 'student') {
      toast('Switch to the Student role to apply', 'error');
      return;
    }
    const job = findJob(id);
    if (!job) return;
    if (applyToJob(id)) {
      toast('Application sent to ' + job.company + ' 🎉', 'success');
      closeModal();
      this.render();
    } else {
      toast('You have already applied for this role', 'info');
    }
  },

  submitJob() {
    const title = val('pj-title').trim();
    if (!title) { toast('Please add a job title', 'error'); return; }
    const id = addJob({
      title,
      city: val('pj-city').trim() || 'Remote',
      remote: document.getElementById('pj-remote') ? document.getElementById('pj-remote').checked : false,
      type: val('pj-type') || 'Full-time',
      salary: val('pj-salary').trim() || 'Negotiable',
      tags: val('pj-tags').split(',').map(s => s.trim()).filter(Boolean).slice(0, 5),
      openings: val('pj-openings'),
      deadline: val('pj-deadline').trim() || 'Rolling',
      desc: val('pj-desc').trim() || 'Join our team and build impactful products.',
      req: val('pj-req').trim() || 'Strong fundamentals\nA portfolio of projects'
    });
    closeModal();
    toast('Job published — it’s now live for students', 'success');
    this.render();
    return id;
  }
};

/* ---------- helpers ---------- */
function val(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function parseRoute() {
  const h = window.location.hash.replace(/^#\/?/, '');
  if (h === 'jobs' || h === 'dashboard') return h;
  return 'home';
}

function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark');
  App.render();
}

function toggleDrop(name) {
  const wrap = document.querySelector('[data-drop="' + name + '"]');
  const isOpen = wrap && wrap.classList.contains('open');
  closeDropdowns();
  if (wrap && !isOpen) wrap.classList.add('open');
}

function closeDropdowns() {
  document.querySelectorAll('.drop-wrap.open').forEach(d => d.classList.remove('open'));
}

/* ---------- modal ---------- */
function openModal(html) {
  if (!html) return;
  const root = document.getElementById('modal-root');
  root.innerHTML = html;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const root = document.getElementById('modal-root');
  root.innerHTML = '';
  document.body.style.overflow = '';
}

/* ---------- CSV export (placement cell) ---------- */
function exportReport() {
  const db = getDB();
  const lines = [
    'PlaceHub Placement Report,Season 2026-27',
    '',
    'Department,Offers',
    ...db.deptOffers.map(o => o.d + ',' + o.v),
    '',
    'Year,Placements',
    ...db.yearPlacements.map(p => p.y + ',' + p.v),
    '',
    'Company,Hires',
    ...db.topRecruiters.map(r => r.name + ',' + r.hires)
  ];
  const blob = new Blob([lines.join('\n')], { type: 'text/csv' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'placehub-season-report.csv';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Season report exported as CSV', 'success');
}

/* ---------- toast ---------- */
function toast(msg, type) {
  const root = document.getElementById('toast-root');
  const icons = { success: 'check', info: 'sparkle', error: 'alert' };
  const t = document.createElement('div');
  t.className = 'toast ' + (type || 'info');
  t.innerHTML = '<span class="t-ic">' + icon(icons[type] || 'sparkle', 16) + '</span>' + msg;
  root.appendChild(t);
  setTimeout(() => {
    t.classList.add('hide');
    setTimeout(() => t.remove(), 260);
  }, 3200);
}

/* ---------- animations ---------- */
function runCountUps() {
  document.querySelectorAll('[data-count]').forEach(el => {
    const target = parseFloat(el.dataset.count);
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const suffix = el.dataset.suffix || '';
    const dur = 900, t0 = performance.now();
    function tick(now) {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(decimals) + suffix;
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
}

function observeReveals() {
  const els = document.querySelectorAll('.reveal');
  const addIn = el => el.classList.add('in');
  if (!('IntersectionObserver' in window)) { els.forEach(addIn); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) { addIn(en.target); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => {
    // Reveal immediately if already within the viewport
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight && r.bottom > 0) { addIn(el); return; }
    io.observe(el);
  });
  // Safety net: never leave content invisible
  setTimeout(() => {
    document.querySelectorAll('.reveal:not(.in)').forEach(addIn);
  }, 1800);
}

/* ---------- input / change delegation ---------- */
const handleInput = (e) => {
  const t = e.target;
  if (t && t.id === 'js-search') {
    setJobFilters({ q: t.value });
    refreshJobsGrid();
  }
};

const handleChange = (e) => {
  const t = e.target;
  if (!t) return;
  if (t.id === 'js-type') setJobFilters({ type: t.value });
  else if (t.id === 'js-city') setJobFilters({ city: t.value });
  else if (t.id === 'js-sort') setJobFilters({ sort: t.value });
  else return;
  refreshJobsGrid();
};

document.addEventListener('input', handleInput);
document.addEventListener('change', handleChange);

App.init();
