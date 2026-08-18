// ===== 1. DATA ORDERS (dari API) =====
let orders = [];
const ORDERS_API = '/api/orders';

async function fetchOrders() {
  setLoading(true);
  try {
    const response = await fetch(ORDERS_API);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    orders = await response.json();
    orders = (orders.data || orders).map(normalizeOrder);
    renderStats();
    renderOrders();
  } catch (error) {
    orders = [];
    renderStats();
    renderOrders();
    setError('Gagal memuat data orders dari server. Coba lagi nanti.');
  }
}

function setLoading(isLoading) {
  if (!isLoading) return;
  ordersBody.innerHTML = '';
  const tr = document.createElement('tr');
  tr.innerHTML = `<td colspan="6" class="orders-empty">Memuat data...</td>`;
  ordersBody.appendChild(tr);
}

function setError(message) {
  ordersEmpty.hidden = false;
  ordersEmpty.textContent = message;
}

// ===== 2. ELEMEN =====
const ordersBody = document.getElementById('ordersBody');
const ordersEmpty = document.getElementById('ordersEmpty');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'semua';
let searchTerm = '';

// ===== 3. HELPER =====
function normalizeOrder(order) {
  return {
    id: order.id !== undefined ? `#${order.id}` : 'N/A',
    name: order.name || 'Tanpa Nama',
    email: order.email || '-',
    package: order.package ? order.package.charAt(0).toUpperCase() + order.package.slice(1) : '-',
    date: (order.created_at || order.date || '').slice(0, 10),
    status: order.status || 'aktif',
  };
}

function formatDate(dateStr) {
  if (!dateStr) return '-';
  const date = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(date.getTime())) return '-';
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

const statusLabels = {
  aktif: { text: 'Aktif', class: 'status-active' },
  pending: { text: 'Menunggu', class: 'status-pending' },
  batal: { text: 'Dibatalkan', class: 'status-canceled' },
};

// ===== 4. RENDER =====
function getFilteredOrders() {
  return orders.filter((order) => {
    const matchStatus = currentFilter === 'semua' || order.status === currentFilter;
    const q = searchTerm.toLowerCase();
    const matchSearch =
      !q ||
      order.name.toLowerCase().includes(q) ||
      order.email.toLowerCase().includes(q) ||
      order.id.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });
}

function renderOrders() {
  ordersEmpty.hidden = true;
  const filtered = getFilteredOrders();
  ordersBody.innerHTML = '';

  filtered.forEach((order) => {
    const status = statusLabels[order.status];
    const tr = document.createElement('tr');

    tr.innerHTML = `
      <td class="order-id">${order.id}</td>
      <td><strong>${order.name}</strong></td>
      <td>${order.email}</td>
      <td><span class="package-badge">${order.package}</span></td>
      <td>${formatDate(order.date)}</td>
      <td><span class="status ${status.class}">${status.text}</span></td>
    `;

    ordersBody.appendChild(tr);
  });

  ordersEmpty.hidden = filtered.length > 0;
}

function renderStats() {
  document.getElementById('statTotal').textContent = orders.length;
  document.getElementById('statActive').textContent = orders.filter((o) => o.status === 'aktif').length;
  document.getElementById('statPending').textContent = orders.filter((o) => o.status === 'pending').length;
  document.getElementById('statCanceled').textContent = orders.filter((o) => o.status === 'batal').length;
}

// ===== 5. EVENT LISTENER =====
searchInput.addEventListener('input', (event) => {
  searchTerm = event.target.value.trim();
  renderOrders();
});

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderOrders();
  });
});

// ===== 6. NAVBAR (sticky + hamburger) =====
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 10);
});

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== 7. INIT =====
fetchOrders();
