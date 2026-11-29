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
const prepared = document.querySelector('#prepared-message');
form.addEventListener('submit', async event => {
  event.preventDefault();
  const data = new FormData(form);
  const name = data.get('name').trim();
  if (!name) {
    status.textContent = 'Informe seu nome para preparar a solicitação.';
    document.querySelector('#name').focus();
    return;
  }
  const text = `Olá! Meu nome é ${name}. Gostaria de orientação sobre ${data.get('area')}.${data.get('message').trim() ? `\n\n${data.get('message').trim()}` : ''}`;
  prepared.value = text;
  try {
    await navigator.clipboard.writeText(text);
    prepared.hidden = true;
    status.textContent = 'Solicitação copiada. Compartilhe com o escritório pelo canal de sua preferência. Nenhuma mensagem foi enviada.';
  } catch {
    prepared.hidden = false;
    prepared.focus();
    prepared.select();
    status.textContent = 'A cópia automática não está disponível. Copie o texto abaixo e compartilhe com o escritório. Nenhuma mensagem foi enviada.';
  }
});
