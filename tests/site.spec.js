import { test, expect } from '@playwright/test';

for (const width of [360, 390, 768, 1440]) {
  test(`layout e React Bits em ${width}px`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('Seus direitos.');
    await expect(page.locator('.hero-art')).toHaveCSS('visibility', 'visible');
    await expect(page.locator('.justice')).toBeVisible();
    await expect.poll(() => page.locator('.hero-art').evaluate(el => Number(getComputedStyle(el).opacity))).toBe(1);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    for (const href of await page.locator('a[href^="#"]').evaluateAll(links => links.map(link => link.hash))) {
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

test('FAQ, formulário e cópia sem envio', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  await page.getByText('Como funciona o primeiro atendimento?').click();
  await expect(page.getByText('A conversa inicial permite', { exact: false })).toBeVisible();
  await page.getByLabel('Como podemos chamar você?').fill('Maria Teste');
  await page.getByLabel('Sobre qual assunto').selectOption('Direito Civil');
  await page.getByLabel('Uma breve descrição').fill('Preciso revisar um contrato.');
  await page.getByRole('button', { name: 'Copiar solicitação' }).click();
  await expect(page.getByRole('status')).toContainText('Solicitação copiada');
  expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('Maria Teste');
});

test('cópia indisponível mostra texto selecionável', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => Object.defineProperty(navigator.clipboard, 'writeText', { value: () => Promise.reject(new Error('denied')) }));
  await page.getByLabel('Como podemos chamar você?').fill('Ana');
  await page.getByLabel('Sobre qual assunto').selectOption('Outro assunto');
  await page.getByRole('button', { name: 'Copiar solicitação' }).click();
  await expect(page.getByRole('status')).toContainText('cópia automática não está disponível');
  await expect(page.getByLabel('Solicitação preparada para copiar')).toHaveValue('Olá! Meu nome é Ana. Gostaria de orientação sobre Outro assunto.');
});

test('movimento reduzido preserva conteúdo', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.hero-art')).toBeVisible();
  await expect(page.locator('.hero-art')).toHaveCSS('opacity', '1');
});
