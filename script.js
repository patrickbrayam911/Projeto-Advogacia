const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Abrir menu');
  navigation.classList.remove('is-open');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
document.querySelector('#year').textContent = new Date().getFullYear();

// Sticky header: hides while scrolling down so it doesn't cover the reading, comes back on any scroll up.
// It stays put while the mobile menu is open or while focus is inside it (keyboard users never lose it).
const header = document.querySelector('.header');
let lastScrollY = window.scrollY;
function updateHeader() {
  const y = window.scrollY;
  header.classList.toggle('is-stuck', y > 1);
  if (Math.abs(y - lastScrollY) < 6) return;
  const menuOpen = menuButton.getAttribute('aria-expanded') === 'true';
  const hide =
    y > lastScrollY &&
    y > header.offsetHeight &&
    !menuOpen &&
    !header.contains(document.activeElement);
  header.classList.toggle('is-hidden', hide);
  lastScrollY = y;
}
window.addEventListener('scroll', updateHeader, { passive: true });
header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
updateHeader();

// Entrance reveal for the hero art and the office visual: CSS does the motion, this only adds the class.
const revealables = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      }
    },
    { threshold: 0.15 },
  );
  revealables.forEach((element) => observer.observe(element));
} else {
  revealables.forEach((element) => element.classList.add('is-visible'));
}

// Only the home page has the contact form; the privacy page shares this script for the menu and header.
const contactForm = document.querySelector('#contact-form');
if (contactForm) setupContactForm(contactForm);

function setupContactForm(form) {
  const areaSelect = document.querySelector('#area');

  // A practice card carries its subject into the form, so the visitor doesn't pick it twice.
  document.querySelectorAll('.practice-card[data-area]').forEach((card) => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      areaSelect.value = card.dataset.area;
      history.pushState(null, '', '#contato');
      document.querySelector('#contato').scrollIntoView();
      document.querySelector('#name').focus({ preventScroll: true });
    });
  });
  const status = document.querySelector('#form-status');
  const fallback = document.querySelector('#whatsapp-fallback');
  const fallbackLink = fallback.querySelector('a');
  // The submit button ships disabled so a form sent before this script runs can't leak name and message into the URL.
  form.querySelector('button[type="submit"]').disabled = false;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = data.get('name').trim();
    if (!name) {
      status.textContent = 'Informe seu nome para preparar a solicitação.';
      document.querySelector('#name').focus();
      return;
    }
    const details = data.get('message').trim();
    const area = data.get('area');
    const subject =
      area === 'outro'
        ? 'Gostaria de uma orientação jurídica.'
        : `Gostaria de orientação sobre ${area}.`;
    const text = `Olá! Meu nome é ${name}. ${subject}${details ? `\n\n${details}` : ''}`;
    const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
    fallbackLink.href = url;
    const opened = window.open(url, '_blank');
    if (opened) {
      opened.opener = null;
      fallback.hidden = true;
      status.textContent =
        'Abrimos o WhatsApp com a sua mensagem pronta. Revise e envie para falar com o escritório.';
    } else {
      fallback.hidden = false;
      status.textContent =
        'Não foi possível abrir o WhatsApp automaticamente. Use o link abaixo para continuar.';
      fallbackLink.focus();
    }
  });
}
