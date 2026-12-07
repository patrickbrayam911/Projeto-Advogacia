import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// The template ships with a placeholder number that switches the form to demo mode; flows that must reach
// WhatsApp swap in a valid-looking number first.
const useRealNumber = (page) =>
  page.locator('#contact-form').evaluate((form) => (form.dataset.whatsapp = '5511999999999'));

for (const width of [360, 390, 768, 1440]) {
  test(`layout e revelação em ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('e o seu negócio');
    await expect(page.locator('.hero-art')).toHaveCSS('visibility', 'visible');
    await expect(page.locator('.vertex-mark')).toBeVisible();
    await expect
      .poll(() => page.locator('.hero-art').evaluate((el) => Number(getComputedStyle(el).opacity)))
      .toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    for (const href of await page
      .locator('a[href^="#"]')
      .evaluateAll((links) => links.map((link) => link.hash))) {
      expect(await page.locator(href).count()).toBe(1);
    }
    expect(errors).toEqual([]);
  });
}

test('menu móvel, navegação e Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await toggle.click();
  await page.getByRole('navigation').getByText('Áreas de atuação').click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL(/#atuacao$/);
});

test('FAQ e formulário abrem o WhatsApp com mensagem pronta', async ({ page }) => {
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url) => {
      window.__opened.push(url);
      return {};
    };
  });
  await page.goto('/');
  await useRealNumber(page);
  await page.getByText('Como funciona o primeiro atendimento?').click();
  await expect(page.getByText('A conversa inicial permite', { exact: false })).toBeVisible();
  await page.getByLabel('Como podemos chamar você?').fill('Maria Teste');
  await page.getByLabel('Sobre qual assunto').selectOption('Direito Civil');
  await page.getByLabel('Uma breve descrição').fill('Preciso revisar um contrato.');
  await page.getByRole('button', { name: 'Continuar no WhatsApp' }).click();
  await expect(page.getByRole('status')).toContainText('Abrimos o WhatsApp');
  const [url] = await page.evaluate(() => window.__opened);
  expect(url).toMatch(/^https:\/\/wa\.me\/\d+\?text=/);
  const text = decodeURIComponent(new URL(url).searchParams.get('text'));
  expect(text).toBe(
    'Olá! Meu nome é Maria Teste. Gostaria de orientação sobre Direito Civil.\n\nPreciso revisar um contrato.',
  );
});

test('pop-up bloqueado mostra link para o WhatsApp', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null;
  });
  await page.goto('/');
  await useRealNumber(page);
  await page.getByLabel('Como podemos chamar você?').fill('Ana');
  await page.getByLabel('Sobre qual assunto').selectOption('Outro assunto');
  await page.getByRole('button', { name: 'Continuar no WhatsApp' }).click();
  await expect(page.getByRole('status')).toContainText('Não foi possível abrir o WhatsApp');
  const link = page.getByRole('link', { name: 'Abrir conversa no WhatsApp' });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute(
    'href',
    /wa\.me\/\d+\?text=Ol%C3%A1!%20Meu%20nome%20%C3%A9%20Ana/,
  );
});

test('movimento reduzido preserva conteúdo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero-art')).toBeVisible();
  await expect(page.locator('.hero-art')).toHaveCSS('opacity', '1');
});

test('card de área preenche o assunto no formulário', async ({ page }) => {
  await page.goto('/');
  await page.locator('.practice-card', { hasText: 'Família e Sucessões' }).click();
  await expect(page).toHaveURL(/#contato$/);
  await expect(page.getByLabel('Sobre qual assunto')).toHaveValue('Família e Sucessões');
  await expect(page.locator('#contact-form')).toBeFocused();
  await expect(page.getByLabel('Como podemos chamar você?')).not.toBeFocused();
  await expect(page.getByLabel('Sobre qual assunto')).toHaveAccessibleDescription(
    /Assunto preenchido pelo card de Família e Sucessões/,
  );
  await expect(
    page
      .locator('.practice-card', { hasText: 'Família e Sucessões' })
      .getByText('Conversar sobre Família e Sucessões'),
  ).toBeVisible();
});

for (const width of [390, 1440]) {
  test(`acessibilidade automática (axe) em ${width}px`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(
      violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}

test('link de pular leva ao conteúdo principal', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Pular para o conteúdo' });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
});

test('menu móvel devolve o foco, oferece contato e fecha ao alargar a tela', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await page
    .getByRole('navigation')
    .getByRole('link', { name: 'Conversar com o escritório' })
    .focus();
  await page.keyboard.press('Escape');
  await expect(toggle).toBeFocused();
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.setViewportSize({ width: 1024, height: 844 });
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(
    page.getByRole('navigation').getByRole('link', { name: 'Conversar com o escritório' }),
  ).toBeHidden();
});

test('símbolos decorativos ficam fora dos nomes acessíveis', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('button', { name: 'Continuar no WhatsApp', exact: true }),
  ).toBeVisible();
  await expect(
    page.locator('.hero').getByRole('link', { name: 'Conversar com o escritório', exact: true }),
  ).toBeVisible();
  await expect(page.getByRole('link', { name: 'CONHEÇA O ESCRITÓRIO', exact: true })).toBeVisible();
});

test('"Outro assunto" gera uma mensagem natural', async ({ page }) => {
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url) => {
      window.__opened.push(url);
      return {};
    };
  });
  await page.goto('/');
  await useRealNumber(page);
  await page.getByLabel('Como podemos chamar você?').fill('Ana');
  await page.getByLabel('Sobre qual assunto').selectOption('Outro assunto');
  await page.getByRole('button', { name: 'Continuar no WhatsApp' }).click();
  const [url] = await page.evaluate(() => window.__opened);
  expect(new URL(url).searchParams.get('text')).toBe(
    'Olá! Meu nome é Ana. Gostaria de uma orientação jurídica.',
  );
});

test.describe('sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('formulário não envia dados e oferece link direto', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('button', { name: 'Continuar no WhatsApp' })).toBeDisabled();
    await expect(
      page.getByRole('link', { name: 'abrir uma conversa no WhatsApp' }),
    ).toHaveAttribute('href', /^https:\/\/wa\.me\/\d+$/);
  });
});

test('cabeçalho some ao rolar para baixo e volta ao rolar para cima', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const header = page.locator('.header');
  await page.mouse.wheel(0, 1200);
  await expect(header).toHaveClass(/is-hidden/);
  await expect(header).toHaveClass(/is-stuck/);
  await page.mouse.wheel(0, -300);
  await expect(header).not.toHaveClass(/is-hidden/);
  await expect(header).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test('rodapé traz a identificação da OAB e o link de privacidade', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('footer')).toContainText('inscrita na OAB');
  await expect(page.locator('footer').getByText('Layout demonstrativo')).toBeVisible();
  await page.locator('footer').getByRole('link', { name: 'Política de privacidade' }).click();
  await expect(page).toHaveURL(/\/privacidade\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Política de');
});

for (const width of [390, 1440]) {
  test(`página de privacidade em ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/privacidade.html');
    await expect(page.getByRole('heading', { name: 'O que este site coleta' })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'])
      .analyze();
    expect(violations.map((v) => v.id)).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('formulário vazio mostra erros em português junto de cada campo', async ({ page }) => {
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url) => {
      window.__opened.push(url);
      return {};
    };
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'Continuar no WhatsApp' }).click();
  const name = page.getByLabel('Como podemos chamar você?');
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription('Atenção: Informe como podemos chamar você.');
  await expect(page.getByLabel('Sobre qual assunto')).toHaveAccessibleDescription(
    /Escolha um assunto/,
  );
  expect(await page.evaluate(() => window.__opened.length)).toBe(0);
  await name.fill('Ana');
  await expect(name).not.toHaveAttribute('aria-invalid');
  await expect(page.locator('#name-error')).toBeHidden();
  await expect(page.getByLabel('Uma breve descrição')).toHaveAccessibleDescription(
    /Evite dados confidenciais/,
  );
});

test('pop-up bloqueado transforma o link no botão principal', async ({ page }) => {
  await page.addInitScript(() => {
    window.open = () => null;
  });
  await page.goto('/');
  await useRealNumber(page);
  await page.getByLabel('Como podemos chamar você?').fill('Ana');
  await page.getByLabel('Sobre qual assunto').selectOption('Direito Civil');
  await page.getByRole('button', { name: 'Continuar no WhatsApp' }).click();
  await expect(page.getByRole('link', { name: 'Abrir conversa no WhatsApp' })).toHaveClass(
    /button/,
  );
  await expect(page.getByRole('button', { name: 'Continuar no WhatsApp' })).toHaveClass(
    /button-outline/,
  );
});

for (const width of [768, 834, 960]) {
  test(`cabeçalho usa o menu sanduíche no tablet (${width}px)`, async ({ page }) => {
    await page.setViewportSize({ width, height: 1024 });
    await page.goto('/');
    await expect(page.locator('.menu-toggle')).toBeVisible();
    await expect(page.getByRole('navigation')).toBeHidden();
    const header = await page.locator('.header').boundingBox();
    expect(header.height).toBeLessThanOrEqual(111);
  });
}

test('seção do responsável traz só campos a preencher, sem dados inventados', async ({ page }) => {
  await page.goto('/');
  const section = page.locator('#responsavel');
  await expect(section.getByRole('heading', { level: 2 })).toContainText('Quem conduz o seu caso');
  await expect(section).toContainText('[Nome do advogado responsável]');
  await expect(section).toContainText('OAB/[UF] nº [número]');
});

test('modo demonstração mostra a mensagem em vez de abrir um número inexistente', async ({
  page,
}) => {
  await page.addInitScript(() => {
    window.__opened = [];
    window.open = (url) => {
      window.__opened.push(url);
      return {};
    };
  });
  await page.goto('/');
  const preview = page.locator('#message-preview-text');
  await expect(preview).toContainText('Olá! Meu nome é [seu nome].');
  await page.getByLabel('Como podemos chamar você?').fill('Maria');
  await page.getByLabel('Sobre qual assunto').selectOption('Família e Sucessões');
  await expect(preview).toHaveText(
    'Olá! Meu nome é Maria. Gostaria de orientação sobre Família e Sucessões.',
  );
  await page.getByRole('button', { name: 'Continuar no WhatsApp' }).click();
  await expect(page.getByRole('status')).toContainText('Modo demonstração');
  expect(await page.evaluate(() => window.__opened.length)).toBe(0);
});

test('barra de contato aparece no meio da página no celular e some no contato', async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const bar = page.locator('.mobile-cta');
  await expect(bar).not.toHaveClass(/is-visible/);
  await page.locator('#atuacao').scrollIntoViewIfNeeded();
  await expect(bar).toHaveClass(/is-visible/);
  await page.locator('#contact-form').scrollIntoViewIfNeeded();
  await expect(bar).not.toHaveClass(/is-visible/);
});

test('menu destaca a seção em vista e fecha ao tocar fora', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.locator('#duvidas').scrollIntoViewIfNeeded();
  await expect(page.getByRole('navigation').getByRole('link', { name: 'Dúvidas' })).toHaveAttribute(
    'aria-current',
    'true',
  );
  await page.setViewportSize({ width: 390, height: 844 });
  const toggle = page.locator('.menu-toggle');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await page.mouse.click(200, 700);
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
});

test('cabeçalho compacta ao fixar sem mover a página', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const top = () => page.locator('#inicio').evaluate((el) => el.offsetTop);
  const before = await top();
  await page.mouse.wheel(0, 400);
  await expect(page.locator('.header')).toHaveClass(/is-stuck/);
  expect(await top()).toBe(before);
  await page.mouse.wheel(0, -100);
  await expect.poll(async () => (await page.locator('.header').boundingBox()).height).toBe(76);
});

test('marca do hero anima a entrada e fica parada com movimento reduzido', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  const animations = () =>
    page.locator('.hero-art').evaluate((el) => el.getAnimations({ subtree: true }).length);
  await expect.poll(animations).toBeGreaterThan(0);
  await page.mouse.move(1200, 300);
  await expect(page.locator('.hero-art')).toHaveClass(/is-tilting/);

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.reload();
  await expect(page.locator('.hero-art')).toHaveClass(/is-visible/);
  expect(await animations()).toBe(0);
  await page.mouse.move(1200, 300);
  await page.mouse.move(1100, 350);
  await expect(page.locator('.hero-art')).not.toHaveClass(/is-tilting/);
});

test('escultura 3D substitui a marca SVG e some com movimento reduzido', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 1440, height: 900 });

  // Sem GPU (o Chromium headless renderiza por software), o 3D não carrega e a marca SVG fica.
  await page.goto('/');
  await expect(page.locator('.hero-art')).toHaveClass(/is-visible/);
  await expect(page.locator('.hero-canvas')).toHaveCount(0);
  await expect(page.locator('.vertex-mark')).toHaveCSS('opacity', '1');

  // ?hero3d força o carregamento: a escultura monta e a marca SVG sai de cena.
  await page.goto('/?hero3d');
  await expect(page.locator('.hero-art')).toHaveClass(/is-3d-ready/, { timeout: 30000 });
  await expect(page.locator('.hero-canvas')).toHaveCount(1);
  await expect(page.locator('.vertex-mark')).toHaveCSS('opacity', '0');
  expect(errors).toEqual([]);

  // Movimento reduzido: nada de 3D.
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero-canvas')).toHaveCount(0);
  await expect(page.locator('.vertex-mark')).toHaveCSS('opacity', '1');
});
