const API = '/api/students';
const PAGE_SIZE = 8;

let currentStudents = [];
let editingId = null;
let pendingDeleteId = null;
let currentPage = 1;
let totalPages = 1;

const el = (id) => document.getElementById(id);

function showToast(msg, isError = false) {
  const toast = el('toast');
  toast.textContent = msg;
  toast.classList.toggle('error', isError);
  toast.classList.remove('hidden');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function escapeHtml(val) {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function statusClass(status) {
  return status === 'On Leave' ? 'badge-OnLeave' : `badge-${status}`;
}

async function loadStudents() {
  const params = new URLSearchParams();
  if (el('search-input').value.trim()) params.set('search', el('search-input').value.trim());
  if (el('course-filter').value) params.set('course', el('course-filter').value);
  if (el('year-filter').value) params.set('year', el('year-filter').value);
  if (el('status-filter').value) params.set('status', el('status-filter').value);
  const [sortBy, order] = (el('sort-select')?.value || 'enrollmentDate:desc').split(':');
  params.set('sortBy', sortBy);
  params.set('order', order);
  params.set('page', String(currentPage));
  params.set('limit', String(PAGE_SIZE));

  try {
    const res = await fetch(`${API}?${params.toString()}`);
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Failed to load records');

    currentStudents = json.data || [];
    if (json.pagination) {
      currentPage = json.pagination.page;
      totalPages = json.pagination.totalPages;
      el('page-info').textContent = `Page ${currentPage} of ${totalPages} (${json.pagination.totalItems} records)`;
      el('prev-page-btn').disabled = currentPage <= 1;
      el('next-page-btn').disabled = currentPage >= totalPages;
    }
    updateStoragePill(json.storageMode);
    updateStats(json.stats);
    updateCourseDropdown(json.stats.courses || []);
    renderTable();
    if (typeof loadAnalytics === 'function') loadAnalytics();
  } catch (err) {
    showToast(err.message, true);
  }
}

function updateStoragePill(mode) {
  const pill = el('storage-pill');
  pill.classList.remove('mongo', 'json');
  if (mode === 'mongodb') {
    pill.textContent = 'Storage: MongoDB';
    pill.classList.add('mongo');
  } else {
    pill.textContent = 'Storage: Local JSON';
    pill.classList.add('json');
  }
}

function updateStats(stats) {
  el('kpi-total').textContent = stats.total;
  el('kpi-active').textContent = stats.activeCount;
  el('kpi-courses').textContent = stats.coursesCount;
  el('kpi-age').textContent = stats.avgAge;
}

function updateCourseDropdown(courses) {
  const select = el('course-filter');
  const selected = select.value;
  select.innerHTML = '<option value="">All Courses</option>' +
    courses.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
  if (courses.includes(selected)) select.value = selected;
}

function renderTable() {
  const tbody = el('students-tbody');
  const empty = el('empty-state');

  if (!currentStudents.length) {
    tbody.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  tbody.innerHTML = currentStudents
    .map(
      (s) => `
      <tr>
        <td><code>${escapeHtml(s.rollNo)}</code></td>
        <td>
          <div class="student-cell">
            <strong>${escapeHtml(s.name)}</strong>
            <small>${escapeHtml(s.email)}</small>
          </div>
        </td>
        <td>${escapeHtml(s.course)}</td>
        <td>Year ${escapeHtml(s.year)}</td>
        <td>${escapeHtml(s.age)}</td>
        <td><span class="badge ${statusClass(s.status)}">${escapeHtml(s.status)}</span></td>
        <td>${new Date(s.enrollmentDate).toLocaleDateString()}</td>
        <td class="actions">
          <button class="btn btn-sm btn-ghost" data-view="${escapeHtml(s._id)}">View</button>
          <button class="btn btn-sm btn-secondary" data-edit="${escapeHtml(s._id)}">Edit</button>
          <button class="btn btn-sm btn-danger" data-delete="${escapeHtml(s._id)}">Delete</button>
        </td>
      </tr>`
    )
    .join('');
}

function openModal(student = null) {
  el('form-error').classList.add('hidden');
  if (student) {
    editingId = student._id;
    el('modal-title').textContent = 'Edit Student';
    el('save-btn').textContent = 'Update Student';
    el('rollNo').value = student.rollNo;
    el('name').value = student.name;
    el('email').value = student.email;
    el('course').value = student.course;
    el('year').value = student.year;
    el('age').value = student.age;
    el('status').value = student.status;
  } else {
    editingId = null;
    el('student-form').reset();
    el('age').value = 20;
    el('year').value = 2;
    el('status').value = 'Active';
    el('modal-title').textContent = 'Add Student';
    el('save-btn').textContent = 'Save Student';
  }
  el('student-modal').classList.remove('hidden');
}

function closeModal() {
  el('student-modal').classList.add('hidden');
}

function openDeleteModal(student) {
  pendingDeleteId = student._id;
  el('delete-message').textContent = `Are you sure you want to remove ${student.name} (${student.rollNo}) from the system?`;
  el('delete-modal').classList.remove('hidden');
}

function closeDeleteModal() {
  pendingDeleteId = null;
  el('delete-modal').classList.add('hidden');
}

el('student-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    rollNo: el('rollNo').value.trim(),
    name: el('name').value.trim(),
    email: el('email').value.trim(),
    course: el('course').value.trim(),
    year: Number(el('year').value),
    age: Number(el('age').value),
    status: el('status').value,
  };

  try {
    const res = await fetch(editingId ? `${API}/${editingId}` : API, {
      method: editingId ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      el('form-error').textContent = json.error || 'Could not save student.';
      el('form-error').classList.remove('hidden');
      return;
    }
    closeModal();
    showToast(json.message);
    await loadStudents();
  } catch (err) {
    el('form-error').textContent = err.message;
    el('form-error').classList.remove('hidden');
  }
});

el('students-tbody').addEventListener('click', (e) => {
  const viewId = e.target.getAttribute('data-view');
  const editId = e.target.getAttribute('data-edit');
  const deleteId = e.target.getAttribute('data-delete');
  if (viewId) {
    const student = currentStudents.find((s) => s._id === viewId);
    if (student) openDetailModal(student);
  }
  if (editId) {
    const student = currentStudents.find((s) => s._id === editId);
    if (student) openModal(student);
  }
  if (deleteId) {
    const student = currentStudents.find((s) => s._id === deleteId);
    if (student) openDeleteModal(student);
  }
});

el('confirm-delete-btn').addEventListener('click', async () => {
  if (!pendingDeleteId) return;
  try {
    const res = await fetch(`${API}/${pendingDeleteId}`, { method: 'DELETE' });
    const json = await res.json();
    if (!res.ok) throw new Error(json.error || 'Delete failed');
    closeDeleteModal();
    showToast(json.message);
    await loadStudents();
  } catch (err) {
    showToast(err.message, true);
  }
});

el('export-csv-btn').addEventListener('click', () => {
  if (!currentStudents.length) return showToast('No students to export.', true);
  const headers = ['Roll No', 'Name', 'Email', 'Course', 'Year', 'Age', 'Status', 'Enrollment Date'];
  const rows = currentStudents.map((s) => [
    s.rollNo, s.name, s.email, s.course, s.year, s.age, s.status,
    new Date(s.enrollmentDate).toISOString().split('T')[0],
  ]);
  const csv = [headers, ...rows]
    .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'students_export.csv';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('CSV exported successfully.');
});

// Theme toggle
el('theme-toggle').addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  el('theme-toggle').textContent = isDark ? '🌙 Dark' : '☀️ Light';
});

el('add-btn').addEventListener('click', () => openModal());
el('modal-close').addEventListener('click', closeModal);
el('cancel-modal-btn').addEventListener('click', closeModal);
el('delete-close').addEventListener('click', closeDeleteModal);
el('cancel-delete-btn').addEventListener('click', closeDeleteModal);

let searchTimer;
el('search-input').addEventListener('input', () => {
  currentPage = 1;
  clearTimeout(searchTimer);
  searchTimer = setTimeout(loadStudents, 200);
});
el('course-filter').addEventListener('change', () => { currentPage = 1; loadStudents(); });
el('year-filter').addEventListener('change', () => { currentPage = 1; loadStudents(); });
el('status-filter').addEventListener('change', () => { currentPage = 1; loadStudents(); });
el('sort-select').addEventListener('change', () => { currentPage = 1; loadStudents(); });
el('prev-page-btn').addEventListener('click', () => {
  if (currentPage > 1) { currentPage -= 1; loadStudents(); }
});
el('next-page-btn').addEventListener('click', () => {
  if (currentPage < totalPages) { currentPage += 1; loadStudents(); }
});
el('clear-filters-btn').addEventListener('click', () => {
  currentPage = 1;
  el('search-input').value = '';
  el('course-filter').value = '';
  el('year-filter').value = '';
  el('status-filter').value = '';
  el('sort-select').value = 'enrollmentDate:desc';
  loadStudents();
});

loadStudents();

function renderBarGroup(containerId, counts, total) {
  const target = el(containerId);
  if (!target) return;
  const entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  if (!entries.length) {
    target.innerHTML = '<small style="color:var(--muted)">No data yet</small>';
    return;
  }
  target.innerHTML = entries
    .map(([label, count]) => {
      const pct = total ? Math.round((count / total) * 100) : 0;
      return `
        <div class="bar-row">
          <div class="bar-meta"><span>${escapeHtml(label)}</span><span>${count} (${pct}%)</span></div>
          <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
        </div>`;
    })
    .join('');
}

async function loadAnalytics() {
  try {
    const res = await fetch(`${API}/stats`);
    if (!res.ok) return;
    const json = await res.json();
    renderBarGroup('course-bars', json.byCourse || {}, json.total || 0);
    renderBarGroup('status-bars', json.byStatus || {}, json.total || 0);
  } catch {
    // Non-critical widget
  }
}

function openDetailModal(s) {
  const fields = [
    ['Roll Number', s.rollNo],
    ['Full Name', s.name],
    ['Email', s.email],
    ['Course', s.course],
    ['Year', `Year ${s.year}`],
    ['Age', s.age],
    ['Status', s.status],
    ['Enrolled On', new Date(s.enrollmentDate).toLocaleDateString()],
  ];
  el('detail-body').innerHTML = fields
    .map(([k, v]) => `<div class="detail-item"><small>${escapeHtml(k)}</small><strong>${escapeHtml(v)}</strong></div>`)
    .join('');
  el('detail-modal').classList.remove('hidden');
}

function closeDetailModal() {
  el('detail-modal').classList.add('hidden');
}

el('detail-close').addEventListener('click', closeDetailModal);
el('detail-close-btn').addEventListener('click', closeDetailModal);

// Print report button
el('print-btn').addEventListener('click', () => window.print());

// Keyboard shortcuts: "/" focuses search, "Escape" closes open modals
document.addEventListener('keydown', (e) => {
  if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    el('search-input').focus();
  }
  if (e.key === 'Escape') {
    closeModal();
    closeDeleteModal();
    closeDetailModal();
  }
});
