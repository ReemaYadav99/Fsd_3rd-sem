const API_URL = '/books';

let allBooks = [];
let editingId = null;

const form = document.getElementById('book-form');
const formTitle = document.getElementById('form-title');
const submitBtn = document.getElementById('submit-btn');
const cancelBtn = document.getElementById('cancel-btn');
const tbody = document.getElementById('books-tbody');
const emptyState = document.getElementById('empty-state');
const searchInput = document.getElementById('search-input');
const statusFilter = document.getElementById('status-filter');
const toast = document.getElementById('toast');

function showToast(message, isError = false) {
  toast.textContent = message;
  toast.classList.toggle('error', isError);
  toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.add('hidden'), 2800);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function updateStats() {
  const availableCount = allBooks.filter((b) => b.available).length;
  const issuedCount = allBooks.length - availableCount;
  document.getElementById('stat-total').textContent = `${allBooks.length} Books`;
  document.getElementById('stat-available').textContent = `${availableCount} Available`;
  document.getElementById('stat-issued').textContent = `${issuedCount} Issued`;
}

function renderBooks() {
  const q = searchInput.value.trim().toLowerCase();
  const status = statusFilter.value;

  const filtered = allBooks.filter((book) => {
    const matchesSearch =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.genre.toLowerCase().includes(q);
    const matchesStatus =
      status === 'all' ||
      (status === 'available' && book.available) ||
      (status === 'issued' && !book.available);
    return matchesSearch && matchesStatus;
  });

  if (filtered.length === 0) {
    tbody.innerHTML = '';
    emptyState.classList.remove('hidden');
    return;
  }

  emptyState.classList.add('hidden');
  tbody.innerHTML = filtered
    .map(
      (book) => `
      <tr>
        <td>#${book.id}</td>
        <td><strong>${escapeHtml(book.title)}</strong></td>
        <td>${escapeHtml(book.author)}</td>
        <td>${escapeHtml(book.genre)}</td>
        <td>${escapeHtml(book.year)}</td>
        <td>
          <span class="badge ${book.available ? 'badge-available' : 'badge-issued'}">
            ${book.available ? 'Available' : 'Issued'}
          </span>
        </td>
        <td class="actions">
          <button class="btn btn-sm btn-edit" data-edit="${book.id}">Edit</button>
          <button class="btn btn-sm btn-delete" data-delete="${book.id}">Delete</button>
        </td>
      </tr>`
    )
    .join('');
}

async function fetchBooks() {
  try {
    const res = await fetch(API_URL);
    const json = await res.json();
    allBooks = json.data || [];
    updateStats();
    renderBooks();
  } catch (err) {
    showToast('Failed to load books from server.', true);
  }
}

function resetForm() {
  editingId = null;
  form.reset();
  document.getElementById('available').checked = true;
  formTitle.textContent = 'Add New Book';
  submitBtn.textContent = 'Add Book';
  cancelBtn.classList.add('hidden');
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const payload = {
    title: document.getElementById('title').value.trim(),
    author: document.getElementById('author').value.trim(),
    genre: document.getElementById('genre').value.trim(),
    year: Number(document.getElementById('year').value),
    available: document.getElementById('available').checked,
  };

  try {
    const url = editingId ? `${API_URL}/${editingId}` : API_URL;
    const method = editingId ? 'PUT' : 'POST';
    const res = await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const json = await res.json();
    if (!res.ok) {
      throw new Error(json.error || 'Operation failed');
    }
    showToast(json.message);
    resetForm();
    await fetchBooks();
  } catch (err) {
    showToast(err.message, true);
  }
});

tbody.addEventListener('click', async (e) => {
  const editId = e.target.getAttribute('data-edit');
  const deleteId = e.target.getAttribute('data-delete');

  if (editId) {
    const book = allBooks.find((b) => b.id === Number(editId));
    if (!book) return;
    editingId = book.id;
    document.getElementById('title').value = book.title;
    document.getElementById('author').value = book.author;
    document.getElementById('genre').value = book.genre;
    document.getElementById('year').value = book.year;
    document.getElementById('available').checked = book.available;
    formTitle.textContent = `Edit Book #${book.id}`;
    submitBtn.textContent = 'Update Book';
    cancelBtn.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (deleteId) {
    if (!confirm(`Delete book #${deleteId}?`)) return;
    try {
      const res = await fetch(`${API_URL}/${deleteId}`, { method: 'DELETE' });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || 'Delete failed');
      showToast(json.message);
      await fetchBooks();
    } catch (err) {
      showToast(err.message, true);
    }
  }
});

cancelBtn.addEventListener('click', resetForm);
searchInput.addEventListener('input', renderBooks);
statusFilter.addEventListener('change', renderBooks);

fetchBooks();
