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
// A tap outside the open menu closes it, as on any native sheet.
document.addEventListener('pointerdown', (event) => {
  if (menuButton.getAttribute('aria-expanded') !== 'true') return;
  if (!navigation.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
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
window.matchMedia('(min-width: 961px)').addEventListener('change', closeMenu);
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
  const nameInput = form.querySelector('#name');
  const areaSelect = form.querySelector('#area');
  const submitButton = form.querySelector('button[type="submit"]');
  const status = form.querySelector('#form-status');
  const fallback = form.querySelector('#whatsapp-fallback');
  const fallbackLink = fallback.querySelector('a');
  const messageInput = form.querySelector('#message');
  const preview = form.querySelector('#message-preview-text');
  // The template ships with this placeholder number. While it is in place the form runs in demo mode:
  // it shows the prepared message instead of opening WhatsApp on a number that doesn't exist.
  const PLACEHOLDER_NUMBER = '5500000000000';

  function buildMessage() {
    const name = nameInput.value.trim() || '[seu nome]';
    const area = areaSelect.value;
    const subject =
      area === 'outro'
        ? 'Gostaria de uma orientação jurídica.'
        : `Gostaria de orientação sobre ${area || '[assunto]'}.`;
    const details = messageInput.value.trim();
    return `Olá! Meu nome é ${name}. ${subject}${details ? `\n\n${details}` : ''}`;
  }
  // A live preview, so nobody leaves the site without seeing exactly what will be sent.
  function updatePreview() {
    preview.textContent = buildMessage();
  }
  for (const field of [nameInput, areaSelect, messageInput]) {
    field.addEventListener('input', updatePreview);
    field.addEventListener('change', updatePreview);
  }
  updatePreview();

  // The submit button ships disabled so a form sent before this script runs can't leak name and message into the URL.
  submitButton.disabled = false;

  // Errors sit under their own field, in Portuguese, instead of the browser's native bubbles (the form is novalidate).
  const checks = [
    {
      field: nameInput,
      valid: () => nameInput.value.trim() !== '',
      message: 'Informe como podemos chamar você.',
    },
    {
      field: areaSelect,
      valid: () => areaSelect.value !== '',
      message: 'Escolha um assunto, ou "Outro assunto".',
    },
  ];
  function setError(field, message) {
    const error = form.querySelector(`#${field.id}-error`);
    error.textContent = message;
    error.hidden = !message;
    if (message) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
    describe(field);
  }
  // A field is described by whichever of its hint and error are showing.
  function describe(field) {
    const ids = [`${field.id}-note`, `${field.id}-error`].filter((id) => {
      const element = form.querySelector(`#${id}`);
      return element && !element.hidden;
    });
    if (ids.length) field.setAttribute('aria-describedby', ids.join(' '));
    else field.removeAttribute('aria-describedby');
  }
  const areaNote = form.querySelector('#area-note');
  areaSelect.addEventListener('change', () => {
    areaNote.hidden = true;
    describe(areaSelect);
  });
  for (const { field, valid } of checks) {
    const clear = () => {
      if (valid()) setError(field, '');
    };
    field.addEventListener('input', clear);
    field.addEventListener('change', clear);
  }

  // A practice card carries its subject into the form. It scrolls to the form and moves focus to the form itself,
  // not to an input, so a phone doesn't pop the keyboard on someone who only tapped a card.
  document.querySelectorAll('.practice-card[data-area]').forEach((card) => {
    card.addEventListener('click', (event) => {
      event.preventDefault();
      areaSelect.value = card.dataset.area;
      setError(areaSelect, '');
      updatePreview();
      history.pushState(null, '', '#contato');
      form.scrollIntoView({ block: 'start' });
      form.focus({ preventScroll: true });
      areaNote.textContent = `Assunto preenchido pelo card de ${card.dataset.area}. Você pode trocar, se quiser.`;
      areaNote.hidden = false;
      describe(areaSelect);
    });
  });

  function showFallback(blocked) {
    fallback.hidden = !blocked;
    // When the popup is blocked, the link becomes the one filled action in view and the button steps back.
    submitButton.classList.toggle('button-outline', blocked);
  }

  let lastOpen = 0;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (Date.now() - lastOpen < 1500) return;
    let firstInvalid = null;
    for (const { field, valid, message } of checks) {
      const ok = valid();
      setError(field, ok ? '' : message);
      if (!ok && !firstInvalid) firstInvalid = field;
    }
    if (firstInvalid) {
      status.textContent = '';
      firstInvalid.focus();
      return;
    }
    const text = buildMessage();
    if (form.dataset.whatsapp === PLACEHOLDER_NUMBER) {
      showFallback(false);
      status.textContent =
        'Modo demonstração: este site ainda usa um número de exemplo, então o WhatsApp não foi aberto. Com o número do escritório, este botão abre a conversa com a mensagem acima.';
      return;
    }
    const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
    fallbackLink.href = url;
    const opened = window.open(url, '_blank');
    if (opened) {
      lastOpen = Date.now();
      opened.opener = null;
      showFallback(false);
      status.textContent = `Abrimos o WhatsApp com a sua mensagem pronta. Revise e envie; o escritório responde ${form.dataset.responseTime}.`;
    } else {
      showFallback(true);
      status.textContent =
        'Não foi possível abrir o WhatsApp automaticamente. Use o botão abaixo para continuar.';
      fallbackLink.focus();
    }
  });
}

// Phones: a slim contact bar appears once the hero is gone, and steps away while the contact section or the
// footer is on screen, so a long page never leaves the visitor without a way to reach the office.
const mobileCta = document.querySelector('.mobile-cta');
if (mobileCta && 'IntersectionObserver' in window) {
  const onScreen = new Map();
  const ctaObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) onScreen.set(entry.target, entry.isIntersecting);
    mobileCta.classList.toggle('is-visible', ![...onScreen.values()].some(Boolean));
  });
  for (const element of document.querySelectorAll('.hero, #contato, footer')) {
    onScreen.set(element, true);
    ctaObserver.observe(element);
  }
}

// The nav marks the section in view (aria-current), so a long single page always says where you are.
const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
const navSections = navLinks.map((link) => document.querySelector(link.hash)).filter(Boolean);
if (navSections.length && 'IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        for (const link of navLinks) {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        }
      }
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  navSections.forEach((section) => sectionObserver.observe(section));
}

// Hero mark: its light loop pauses off screen, and on a fine pointer it leans a few degrees toward the cursor.
const heroArt = document.querySelector('.hero-art');
if (heroArt) {
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) =>
      heroArt.classList.toggle('is-paused', !entry.isIntersecting),
    ).observe(heroArt);
  }
  const canTilt = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
  );
  const hero = heroArt.closest('.hero');
  const clamp = (value) => Math.max(-1, Math.min(1, value));
  let pointer = null;
  let frame = 0;
  hero.addEventListener('pointermove', (event) => {
    if (!canTilt.matches) return;
    pointer = event;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      const box = heroArt.getBoundingClientRect();
      heroArt.classList.add('is-tilting');
      heroArt.style.setProperty(
        '--px',
        clamp(((pointer.clientX - box.left) / box.width) * 2 - 1).toFixed(3),
      );
      heroArt.style.setProperty(
        '--py',
        clamp(((pointer.clientY - box.top) / box.height) * 2 - 1).toFixed(3),
      );
    });
  });
  hero.addEventListener('pointerleave', () => {
    heroArt.style.setProperty('--px', '0');
    heroArt.style.setProperty('--py', '0');
  });
}

// Hero sculpture in 3D: three.js (~145 kB gzip) loads after the page, only with a real GPU and without reduced motion or
// data saver. Software renderers (SwiftShader, llvmpipe) are turned away: there WebGL would stall the page.
// ?hero3d forces it (reviews and tests on machines without a GPU). Until it is ready, or if it fails, the SVG mark stays.
const hasHardwareWebGL = () => {
  const gl = document.createElement('canvas').getContext('webgl2', {
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return false;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : '';
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software/i.test(renderer);
};
if (heroArt) {
  const forced = new URLSearchParams(location.search).has('hero3d');
  const wants3d =
    forced ||
    (window.matchMedia('(prefers-reduced-motion: no-preference)').matches &&
      !navigator.connection?.saveData &&
      hasHardwareWebGL());
  if (wants3d) {
    heroArt.classList.add('has-3d');
    const load = () =>
      import('./hero-3d.js')
        .then(({ mountHeroSculpture }) => mountHeroSculpture(heroArt))
        .catch(() => heroArt.classList.remove('has-3d', 'is-3d-ready'));
    if (document.readyState === 'complete') load();
    else window.addEventListener('load', load, { once: true });
  }
}
