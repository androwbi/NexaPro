// ===== 1. NAVBAR STICKY (shadow saat scroll) =====
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ===== 2. HAMBURGER MENU (mobile) =====
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Tutup menu mobile setelah klik link
navLinks.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ===== 3. COUNTDOWN TIMER (7 hari dari sekarang) =====
const endTime = new Date();
endTime.setDate(endTime.getDate() + 7);

let countdownInterval;

function updateCountdown() {
  const now = new Date();
  const diff = endTime - now;

  if (diff <= 0) {
    document.getElementById('countDays').textContent = '00';
    document.getElementById('countHours').textContent = '00';
    document.getElementById('countMins').textContent = '00';
    document.getElementById('countSecs').textContent = '00';
    clearInterval(countdownInterval);
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const secs = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById('countDays').textContent = String(days).padStart(2, '0');
  document.getElementById('countHours').textContent = String(hours).padStart(2, '0');
  document.getElementById('countMins').textContent = String(mins).padStart(2, '0');
  document.getElementById('countSecs').textContent = String(secs).padStart(2, '0');
}

updateCountdown();
countdownInterval = setInterval(updateCountdown, 1000);

// ===== 4. FAQ ACCORDION =====
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    // Tutup semua item lain
    faqItems.forEach((other) => {
      other.classList.remove('active');
    });

    // Buka item yang diklik jika belum aktif
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// ===== 5. FORM VALIDASI & ORDER =====
const orderForm = document.getElementById('orderForm');
const formSuccess = document.getElementById('formSuccess');

orderForm.addEventListener('submit', (event) => {
  event.preventDefault();
  let valid = true;

  // Reset error
  orderForm.querySelectorAll('input').forEach((input) => {
    input.classList.remove('error');
    const errorEl = document.querySelector(`[data-error-for="${input.id}"]`);
    errorEl.textContent = '';
  });

  // Validasi nama
  const nameInput = document.getElementById('name');
  if (nameInput.value.trim().length < 3) {
    nameInput.classList.add('error');
    document.querySelector('[data-error-for="name"]').textContent =
      'Nama minimal 3 karakter.';
    valid = false;
  }

  // Validasi email
  const emailInput = document.getElementById('email');
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(emailInput.value.trim())) {
    emailInput.classList.add('error');
    document.querySelector('[data-error-for="email"]').textContent =
      'Masukkan alamat email yang valid.';
    valid = false;
  }

  if (!valid) return;

  // Kirim data ke backend (Flask API)
  const submitBtn = orderForm.querySelector('button[type="submit"]');
  const formData = {
    name: nameInput.value.trim(),
    email: emailInput.value.trim(),
    package: document.getElementById('package').value,
  };

  submitBtn.disabled = true;
  submitBtn.textContent = 'Mengirim...';

  fetch('/api/orders', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  })
    .then((response) => response.json())
    .then((result) => {
      if (result.success) {
        formSuccess.hidden = false;
        orderForm.reset();
        setTimeout(() => {
          formSuccess.hidden = true;
        }, 5000);
      } else {
        const errors = result.errors || [];
        errors.forEach((err) => {
          const input = document.getElementById(err.field);
          if (input) {
            input.classList.add('error');
            document.querySelector(`[data-error-for="${err.field}"]`).textContent =
              err.message;
          }
        });
      }
    })
    .catch(() => {
      alert('Terjadi kesalahan. Pastikan server berjalan di localhost:5000.');
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Kirim Permintaan';
    });
});

// ===== 6. REVEAL ANIMATION (fade-in saat scroll) =====
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => observer.observe(el));