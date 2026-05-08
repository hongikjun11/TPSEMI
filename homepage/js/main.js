// ── NAV scroll effect
const nav = document.querySelector('nav');
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

hamburger?.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});

// Close mobile menu on link click
document.querySelectorAll('.mobile-menu a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// Active nav link
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ── Scroll fade-in
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ── Counter animation
function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const suffix = el.dataset.suffix || '';
  const duration = 1800;
  const start = performance.now();

  function step(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(eased * target) + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.animated) {
      e.target.dataset.animated = 'true';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// ── Contact form → mailto
const form = document.querySelector('#contact-form');
form?.addEventListener('submit', e => {
  e.preventDefault();

  const name    = document.getElementById('name')?.value.trim() || '';
  const company = document.getElementById('company')?.value.trim() || '';
  const email   = document.getElementById('email')?.value.trim() || '';
  const phone   = document.getElementById('phone')?.value.trim() || '';
  const subject = document.getElementById('subject')?.value || '';
  const message = document.getElementById('message')?.value.trim() || '';

  const mailSubject = encodeURIComponent(`[다믈파워반도체 문의] ${subject} - ${name}`);
  const mailBody = encodeURIComponent(
    `성함: ${name}\n` +
    `회사명: ${company || '미입력'}\n` +
    `이메일: ${email}\n` +
    `연락처: ${phone || '미입력'}\n` +
    `문의 유형: ${subject}\n` +
    `\n` +
    `─────────────────────\n` +
    `문의 내용:\n` +
    `${message}\n` +
    `─────────────────────\n` +
    `\n※ 본 메일은 다믈파워반도체 홈페이지 문의 양식을 통해 발송되었습니다.`
  );

  const btn = form.querySelector('button[type=submit]');
  btn.textContent = '메일 앱 열기 중...';
  btn.disabled = true;

  window.location.href = `mailto:shoutrock2@naver.com?subject=${mailSubject}&body=${mailBody}`;

  // 버튼 상태 복원
  setTimeout(() => {
    btn.textContent = '✅ 메일 앱이 열렸습니다';
    btn.style.background = '#22c55e';
    setTimeout(() => {
      btn.textContent = '문의 보내기 →';
      btn.style.background = '';
      btn.disabled = false;
      form.reset();
    }, 4000);
  }, 1000);
});
