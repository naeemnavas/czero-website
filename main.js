const button = document.querySelector('.menu-button');
const nav = document.getElementById('site-nav');

function setMenu(open) {
  button.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
  document.documentElement.classList.toggle('menu-open', open);
  // Keep keyboard focus inside the open menu
  document.querySelectorAll('main, footer').forEach((el) => { el.inert = open; });
}
button.addEventListener('click', () => setMenu(button.getAttribute('aria-expanded') !== 'true'));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    button.focus();
  }
});

matchMedia('(min-width: 641px)').addEventListener('change', () => setMenu(false));

const form = document.querySelector('.contact-form');
if (form) {
  form.noValidate = true;
  const status = form.querySelector('.form-status');
  const fields = [...form.querySelectorAll('input, textarea')];
  const missing = {
    'first-name': 'Enter your first name.',
    'last-name': 'Enter your last name.',
    email: 'Enter your email address.',
    message: 'Write a short message.'
  };

  const check = (field) => {
    let text = '';
    if (field.required && !field.value.trim()) text = missing[field.id];
    else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
      text = 'Enter an email address like name@company.com.';
    }
    document.getElementById(field.id + '-error').textContent = text;
    field.setAttribute('aria-invalid', String(Boolean(text)));
    return !text;
  };

  fields.forEach((field) => field.addEventListener('input', () => {
    status.textContent = '';
    if (field.getAttribute('aria-invalid') === 'true') check(field);
  }));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const invalid = fields.filter((field) => !check(field));
    if (invalid.length) {
      status.textContent = '';
      invalid[0].focus();
      return;
    }
    status.textContent = "This is a draft, so the form isn't connected yet. Please email mail@c-zero.in.";
  });
}
