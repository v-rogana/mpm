import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const telas = [
  { nome: 'celular', viewport: { width: 375, height: 812 } },
  { nome: 'desktop', viewport: { width: 1366, height: 860 } },
];

const paginas = [
  { nome: 'início', caminho: './' },
  { nome: 'nossa história', caminho: './historia/' },
  { nome: 'preciso de ajuda', caminho: './preciso-de-ajuda/' },
];

for (const tela of telas) {
  for (const pagina of paginas) {
    test.describe(`${pagina.nome}, no ${tela.nome}`, () => {
      test.use({ viewport: tela.viewport });

      test('passa na checagem automática de acessibilidade (WCAG 2.2 AA)', async ({ page }) => {
        await page.goto(pagina.caminho);
        const resultado = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        const problemas = resultado.violations.map(
          (v) => `${v.id} (${v.nodes.length}x): ${v.help} → ${v.nodes[0]?.target.join(' ')}`,
        );
        expect(problemas).toEqual([]);
      });

      test('não cria rolagem horizontal', async ({ page }) => {
        await page.goto(pagina.caminho);
        const sobra = await page.evaluate(
          () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
        );
        expect(sobra).toBeLessThanOrEqual(0);
      });
    });
  }
}

test.describe('cabeçalho no desktop', () => {
  test.use({ viewport: { width: 1280, height: 800 } });

  test('cabe numa linha só a partir de 1280 px', async ({ page }) => {
    await page.goto('./');
    const alturas = await page.evaluate(() => {
      const logo = document.querySelector('header .moldura > a')!.getBoundingClientRect();
      const menu = document.getElementById('menu-principal')!.getBoundingClientRect();
      return { logo: logo.top, menu: menu.top, alturaMenu: menu.height };
    });
    expect(alturas.alturaMenu).toBeLessThan(60);
    expect(Math.abs(alturas.menu - alturas.logo)).toBeLessThan(20);
  });
});

test('mostra os quatro eixos de atuação publicados pelo MPM', async ({ page }) => {
  await page.goto('./');
  await expect(page.locator('#eixos h3')).toHaveText([
    'Combate à violência contra a mulher',
    'Cuidado com meninas e jovens em escolas e universidades',
    'Geração de emprego e renda',
    'Empoderamento cultural de mulheres',
  ]);
});

test('todo registro de fonte externa vem sinalizado na história', async ({ page }) => {
  await page.goto('./historia/');
  const externos = page.locator('[data-origem="externa"]');
  const total = await externos.count();
  expect(total).toBeGreaterThan(0);
  for (let i = 0; i < total; i++) {
    await expect(externos.nth(i).locator('.selo-externa')).toHaveText('Fonte externa');
  }
});

test('a régua da página inicial leva ao capítulo da história', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('navigation', { name: 'Capítulos da nossa história' }).getByRole('link', { name: /2008/ }).click();
  await page.waitForURL(/historia\/#capitulo-2008$/);
  await expect(page.getByRole('heading', { level: 2, name: /Por espaços, leis e direitos/ })).toBeInViewport();
});

test('a história segue a ordem do tempo e mostra os anos sem registro', async ({ page }) => {
  await page.goto('./historia/');
  const anos = await page
    .locator('.marco time')
    .evaluateAll((els) => els.map((el) => Number(el.getAttribute('datetime')!.slice(0, 4))));
  expect(anos.length).toBeGreaterThan(10);
  expect([...anos].sort((a, b) => a - b)).toEqual(anos);
  await expect(page.getByText(/registros a reunir/).first()).toBeVisible();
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
  await page.goto('./preciso-de-ajuda/');
  const historicoAntes = await page.evaluate(() => history.length);
  await page.getByRole('link', { name: 'Sair rápido desta página' }).click();
  await page.waitForURL(/google\.com/);
  expect(await page.evaluate(() => history.length)).toBe(historicoAntes);
});

test('saída rápida também funciona com Shift três vezes', async ({ page }) => {
  await page.route('https://www.google.com/**', (rota) =>
    rota.fulfill({ contentType: 'text/html', body: '<title>Previsão do tempo</title>' }),
  );
  await page.goto('./preciso-de-ajuda/');
  for (let i = 0; i < 3; i++) await page.keyboard.press('Shift');
  await page.waitForURL(/google\.com/);
});

test('a página de ajuda mostra os canais públicos antes do contato com o MPM', async ({ page }) => {
  await page.goto('./preciso-de-ajuda/');
  const titulos = await page.locator('main h2').allTextContents();
  const servicos = titulos.findIndex((t) => t.includes('Serviços públicos'));
  const mpm = titulos.findIndex((t) => t.includes('Falar com o MPM'));
  expect(servicos).toBeGreaterThanOrEqual(0);
  expect(mpm).toBeGreaterThan(servicos);
  await expect(page.getByRole('link', { name: 'Ligar 190' })).toBeVisible();
});

test('links internos levam a páginas e seções que existem', async ({ page, request }) => {
  const faltando: string[] = [];
  const conteudo = new Map<string, string>();

  for (const { caminho } of paginas) {
    await page.goto(caminho);
    const links = await page.$$eval('a[href]', (as) => as.map((a) => (a as HTMLAnchorElement).href));
    for (const link of links) {
      const url = new URL(link);
      if (url.origin !== new URL(page.url()).origin || !url.pathname.startsWith('/mpm/')) continue;
      const endereco = url.origin + url.pathname;
      if (!conteudo.has(endereco)) {
        const resposta = await request.get(endereco);
        conteudo.set(endereco, resposta.ok() ? await resposta.text() : '');
      }
      const html = conteudo.get(endereco)!;
      const id = decodeURIComponent(url.hash.slice(1));
      if (!html || (id && !html.includes(`id="${id}"`))) faltando.push(`${caminho} → ${url.pathname}${url.hash}`);
    }
  }
  expect([...new Set(faltando)]).toEqual([]);
});

test('página não encontrada leva de volta ao início', async ({ page }) => {
  await page.goto('./pagina-que-nao-existe');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Página não encontrada');
  await page.getByRole('link', { name: 'Ir para o início' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Por um');
});
