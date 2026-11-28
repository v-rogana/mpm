import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const telas = [
  { nome: 'celular', viewport: { width: 375, height: 812 } },
  { nome: 'desktop', viewport: { width: 1366, height: 860 } },
];

for (const tela of telas) {
  test.describe(`no ${tela.nome}`, () => {
    test.use({ viewport: tela.viewport });

    test('passa na checagem automática de acessibilidade (WCAG 2.2 AA)', async ({ page }) => {
      await page.goto('./');
      const resultado = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      const problemas = resultado.violations.map(
        (v) => `${v.id} (${v.nodes.length}x): ${v.help} → ${v.nodes[0]?.target.join(' ')}`,
      );
      expect(problemas).toEqual([]);
    });

    test('não cria rolagem horizontal', async ({ page }) => {
      await page.goto('./');
      const sobra = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(sobra).toBeLessThanOrEqual(0);
    });
  });
}

test('mostra os quatro eixos de atuação publicados pelo MPM', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#eixos h3')).toHaveText([
    'Combate à violência contra a mulher',
    'Cuidado com meninas e jovens em escolas e universidades',
    'Geração de emprego e renda',
    'Empoderamento cultural de mulheres',
  ]);
});

test('todo registro de fonte externa vem sinalizado', async ({ page }) => {
  await page.goto('./');
  const externos = page.locator('[data-origem="externa"]');
  const total = await externos.count();
  expect(total).toBeGreaterThan(0);
  for (let i = 0; i < total; i++) {
    await expect(externos.nth(i).locator('.selo-externa')).toHaveText('Fonte externa');
  }
});

test('filtro da trajetória separa o que o MPM publicou das fontes externas', async ({ page }) => {
  await page.goto('./');
  const botao = page.getByRole('button', { name: 'Fontes externas' });
  await botao.click();
  await expect(botao).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('[data-origem="mpm"]:visible')).toHaveCount(0);
  await expect(page.locator('[data-origem="externa"]:visible').first()).toBeVisible();

  await page.getByRole('button', { name: 'Publicados pelo MPM' }).click();
  await expect(page.locator('[data-origem="externa"]:visible')).toHaveCount(0);
});

test.describe('menu no celular', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('abre, fecha com Esc e devolve o foco ao botão', async ({ page }) => {
    await page.goto('./');
    const botao = page.getByRole('button', { name: 'Menu' });
    const menu = page.getByRole('navigation', { name: 'Navegação principal' });

    await expect(menu).toBeHidden();
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    await expect(menu.getByRole('link', { name: 'Eixos de atuação' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(botao).toBeFocused();
  });
});

test('copia a chave Pix', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('./');
  await page.getByRole('button', { name: 'Copiar chave Pix' }).click();
  await expect(page.getByText('Chave Pix copiada')).toBeVisible();
  const copiado = await page.evaluate(() => navigator.clipboard.readText());
  expect(copiado).toBe('movimentopopulardamulher@gmail.com');
});

test('saída rápida troca a página sem deixar o site no histórico', async ({ page }) => {
  await page.route('https://www.google.com/**', (rota) =>
    rota.fulfill({ contentType: 'text/html', body: '<title>Previsão do tempo</title>' }),
  );
  await page.goto('./');
  const historicoAntes = await page.evaluate(() => history.length);
  await page.getByRole('link', { name: 'Sair rápido desta página' }).click();
  await page.waitForURL(/google\.com/);
  expect(await page.evaluate(() => history.length)).toBe(historicoAntes);
});

test('links internos levam a seções que existem', async ({ page }) => {
  await page.goto('./');
  const alvos = await page.$$eval('a[href^="#"]', (links) =>
    links.map((link) => link.getAttribute('href')!.slice(1)).filter(Boolean),
  );
  const faltando = await page.evaluate(
    (ids) => [...new Set(ids)].filter((id) => !document.getElementById(id)),
    alvos,
  );
  expect(faltando).toEqual([]);
});

test('página não encontrada leva de volta ao início', async ({ page }) => {
  await page.goto('./pagina-que-nao-existe');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
  await page.getByRole('link', { name: 'Ir para o início' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Por um');
});
