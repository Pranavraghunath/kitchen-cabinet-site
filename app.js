/* ----------- Smooth Scrolling for Nav Links ----------- */
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ----------- Fade‑in on scroll (IntersectionObserver) ----------- */
document.querySelectorAll('.section, .feature-card, .gallery-item').forEach(el => {
  el.classList.add('fade-in');
});

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

/* ----------- Contact Form Feedback (Malayalam) ----------- */
const form = document.getElementById('contact-form');
const toast = document.getElementById('toast');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (form.checkValidity()) {
      toast.textContent = '✅ നന്ദി! നിങ്ങളുടെ ഓർഡർ റിക്വസ്റ്റ് ഞങ്ങൾക്ക് ലഭിച്ചു. ഞങ്ങൾ ഉടൻ ബന്ധപ്പെടാം.';
      toast.classList.add('show');
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hidden');
      }, 4000);
      form.reset();
    } else {
      toast.textContent = '⚠️ ദയവായി എല്ലാ കോളങ്ങളും പൂരിപ്പിക്കുക.';
      toast.classList.add('show');
      toast.classList.remove('hidden');
      setTimeout(() => {
        toast.classList.remove('show');
        toast.classList.add('hidden');
      }, 3000);
    }
  });
}

/* ----------- Footer Year (auto) ----------- */
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
