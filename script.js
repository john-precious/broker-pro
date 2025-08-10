// Mobile menu toggle
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Theme toggle (dark/light)
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
});

// Simple form validation (just example)
 document.getElementById('loginForm').addEventListener('submit', e => {
  e.preventDefault();
  const email = e.target.loginEmail.value.trim();
  const password = e.target.loginPassword.value.trim();
  if (!email || !password) {
    alert('Please enter email and password.');
  } else {
    alert('Logged in (demo)');
  }
});

document.getElementById('registerForm').addEventListener('submit', e => {
  e.preventDefault();
  const name = e.target.regName.value.trim();
  const email = e.target.regEmail.value.trim();
  const password = e.target.regPassword.value.trim();
  if (!name || !email || password.length < 6) {
    alert('Please fill all fields correctly.');
  } else {
    alert('Registered (demo)');
  }
});

// Chart.js example for market chart
const ctx = document.getElementById('marketChart').getContext('2d');
const marketChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{
      label: 'S&P 500',
      data: [4300, 4325, 4310, 4350, 4380],
      borderColor: '#0077cc',
      fill: false,
      tension: 0.2
    }]
  },
  options: {
    responsive: true,
    scales: {
      y: {
        beginAtZero: false
      }
    }
  }
});






//JavaScript (expand/collapse logic)
document.querySelectorAll('.read-more-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const post = btn.parentElement;
    const fullText = post.querySelector('.full-text');
    const excerpt = post.querySelector('.excerpt');
    if (fullText.style.display === 'none') {
      fullText.style.display = 'block';
      excerpt.style.display = 'none';
      btn.textContent = 'Read Less';
    } else {
      fullText.style.display = 'none';
      excerpt.style.display = 'block';
      btn.textContent = 'Read More';
    }
  });
});
