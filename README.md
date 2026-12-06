# Site do Movimento Popular da Mulher (MPM)

Site do Movimento Popular da Mulher de Belo Horizonte. Há mais de 40 anos por um feminismo popular.

> **Situação:** versão para revisão do MPM. Veja o que falta confirmar em [`REVISAO.md`](REVISAO.md).

## O que tem no site

| Seção | Conteúdo | Arquivo |
| --- | --- | --- |
| Abertura | Apresentação e chamadas para participar e contribuir | `src/components/Abertura.astro` |
| Quem somos | Texto do MPM, conselhos onde atua, diretoria | `src/components/QuemSomos.astro` |
| Nossa história (chamada) | Régua dos anos com atalhos para os capítulos | `src/components/HistoriaResumo.astro` |
| Eixos de atuação | Os 4 eixos e as ações de cada um, como publicados no Instagram | `src/data/eixos.ts` |
| Campanha | “Em BH, Secretaria da Mulher já!” e abaixo-assinado | `src/components/Campanha.astro` |
| Projetos | Elas Fazem Acontecer, Pé na Escola e materiais do MPM | `src/components/Projetos.astro` |
| Faça parte | Como se juntar ao movimento, propor parceria e doar pelo Pix | `src/components/Participe.astro` |
| Buscar ajuda (chamada) | 190, 180 e link para a página de ajuda | `src/components/Ajuda.astro` |
| Rodapé | Contatos e transparência | `src/components/Rodape.astro` |

Outras páginas:

| Página | Conteúdo | Arquivo |
| --- | --- | --- |
| Nossa história (`/historia/`) | Linha do tempo em capítulos, anos sem registro e convite para enviar memórias | `src/pages/historia.astro`, dados em `src/data/trajetoria.ts` |
| Preciso de ajuda (`/preciso-de-ajuda/`) | 190, serviços públicos, contato com o MPM e dicas de segurança, com saída rápida | `src/pages/preciso-de-ajuda.astro`, dados em `src/data/ajuda.ts` |

Contatos, chave Pix e o **modo revisão** ficam em `src/config.ts`.

### De onde vem cada informação

O site separa o que o MPM publicou do que veio de outras fontes:

- **“Do MPM”**: Instagram [@mpm_bh](https://www.instagram.com/mpm_bh/) e materiais do link da bio.
- **“Fonte externa”**: Câmara, Prefeitura, Assembleia, Senado, PUC-SP, imprensa.
- **“A confirmar”**: o que ainda precisa da validação do MPM (só aparece no modo revisão).

Toda fonte está listada em `src/data/fontes.ts`. Para adicionar uma informação nova, cadastre a fonte lá primeiro.

## Como rodar no computador

Precisa do [Node.js](https://nodejs.org/) 22.23 ou mais novo.

```bash
npm install
npm run dev        # abre em http://localhost:4321/mpm/
```

Outros comandos:

```bash
npm run build          # checa os tipos e gera o site em dist/
npm run preview        # serve o site gerado
npm run test:instalar  # baixa o navegador dos testes (uma vez só)
npm test               # roda os testes (precisa do build antes)
```

## Testes

Os testes ficam em `tests/site.spec.ts` e usam [Playwright](https://playwright.dev/) com [axe-core](https://github.com/dequelabs/axe-core). Eles verificam:

- acessibilidade automática (WCAG 2.2 nível AA) no celular e no desktop;
- ausência de rolagem horizontal;
- as três páginas no celular e no desktop, e o cabeçalho numa linha só a partir de 1280 px;
- os quatro eixos de atuação publicados pelo MPM;
- selo em toda informação de fonte externa, ordem cronológica da história e atalhos da régua dos anos;
- canais públicos antes do contato com o MPM na página de ajuda;
- menu do celular (abre, fecha com Esc, devolve o foco);
- botão de copiar a chave Pix e saída rápida (botão e Shift três vezes);
- links internos e a página 404.

A checagem automática encontra parte dos problemas de acessibilidade, não todos. Teste também com teclado e leitor de tela antes de publicar mudanças grandes.

## Publicação

O workflow `.github/workflows/site.yml` roda os testes em todo push e pull request. Quando o GitHub Pages estiver ativado (**Settings > Pages > Source: GitHub Actions**), ele publica duas versões lado a lado:

| Versão | Branch | Endereço |
| --- | --- | --- |
| Atual | `main` | https://v-rogana.github.io/mpm/ |
| Nova, em construção | `nova-versao` | https://v-rogana.github.io/mpm/nova/ |

Um push em qualquer uma das duas branches que passe nos testes atualiza o site. Quando a nova versão for aprovada, junte a `nova-versao` na `main` e apague a branch: a main volta a publicar só uma versão.

Para usar um domínio próprio, troque `site` e apague `base` em `astro.config.mjs`.

## Tecnologia e referências

- [Astro](https://astro.build/) 7: gera HTML estático, rápido e sem JavaScript desnecessário.
- [Tailwind CSS](https://tailwindcss.com/) 4: estilos com as cores do MPM definidas em `src/styles/global.css`.
- Fontes [Rubik](https://fonts.google.com/specimen/Rubik) (títulos) e [Atkinson Hyperlegible Next](https://www.brailleinstitute.org/freefont/) (texto, feita para leitura fácil), hospedadas no próprio site.
- Ícones [Lucide](https://lucide.dev/).

Boas práticas seguidas, para quem for continuar o site com o Claude Code:

- Skill [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) da Anthropic: direção visual a partir do assunto (aqui, as artes do próprio MPM) em vez de modelos genéricos.
- [Web Interface Guidelines](https://vercel.com/design/guidelines) da Vercel (skill `web-design-guidelines`): revisão de acessibilidade, foco, formulários, movimento e tipografia.
- Testes em navegador real com Playwright e axe, rodando no CI antes de publicar.

O arquivo [`CLAUDE.md`](CLAUDE.md) explica as regras do projeto para quem usar o Claude Code.
