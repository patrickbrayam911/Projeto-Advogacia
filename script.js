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
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
window.matchMedia('(min-width: 701px)').addEventListener('change', closeMenu);
document.querySelector('#year').textContent = new Date().getFullYear();

const form = document.querySelector('#contact-form');
const status = document.querySelector('#form-status');
const fallback = document.querySelector('#whatsapp-fallback');
const fallbackLink = fallback.querySelector('a');
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  if (!name) {
    status.textContent = 'Informe seu nome para preparar a solicitação.';
    document.querySelector('#name').focus();
    return;
  }
  const details = data.get('message').trim();
  const text = `Olá! Meu nome é ${name}. Gostaria de orientação sobre ${data.get('area')}.${details ? `\n\n${details}` : ''}`;
  const url = `https://wa.me/${form.dataset.whatsapp}?text=${encodeURIComponent(text)}`;
  fallbackLink.href = url;
  const opened = window.open(url, '_blank');
  if (opened) {
    opened.opener = null;
    fallback.hidden = true;
    status.textContent = 'Abrimos o WhatsApp com a sua mensagem pronta. Revise e envie para falar com o escritório.';
  } else {
    fallback.hidden = false;
    status.textContent = 'Não foi possível abrir o WhatsApp automaticamente. Use o link abaixo para continuar.';
    fallbackLink.focus();
  }
});
