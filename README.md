# Site do Movimento Popular da Mulher (MPM)

Site do Movimento Popular da Mulher de Belo Horizonte. Há mais de 40 anos por um feminismo popular.

> **Situação:** versão para revisão do MPM. Veja o que falta confirmar em [`REVISAO.md`](REVISAO.md).

## O que tem no site

O site é uma página só, nesta ordem:

| Seção | Conteúdo | Arquivo |
| --- | --- | --- |
| Abertura | Apresentação e chamadas para participar e contribuir | `src/components/Abertura.astro` |
| Quem somos | Texto do MPM, conselhos onde atua, diretoria e conselho fiscal | `src/components/QuemSomos.astro`, dados em `src/data/diretoria.ts` |
| Eixos de atuação | Os 4 eixos e as ações de cada um, com o Pix do fundo de amparo | `src/data/eixos.ts` |
| Campanha | “Em BH, Secretaria da Mulher já!” e a apresentação completa | `src/components/Campanha.astro` |
| Projetos | Elas Fazem Acontecer, Pé na Escola e materiais do MPM | `src/components/Projetos.astro` |
| Participe | Como entrar em contato, levar o Pé na Escola, propor parceria e doar pelo Pix | `src/components/Participe.astro` |
| Agenda | Próximos encontros (por enquanto, aviso e link para o Instagram) | `src/components/Agenda.astro` |
| Onde buscar ajuda | Saída rápida, 190 e serviços públicos | `src/components/Ajuda.astro`, dados em `src/data/ajuda.ts` |
| Contato | E-mail, Instagram e WhatsApp | `src/components/Contato.astro` |
| Rodapé | Transparência e voltar ao topo | `src/components/Rodape.astro` |

Contatos, chave Pix e o **modo revisão** ficam em `src/config.ts`.

A linha do tempo da história está guardada para depois, sem publicar: veja “História guardada para depois” em [`REVISAO.md`](REVISAO.md).

### De onde vem cada informação

- **Do MPM:** Instagram [@mpm_bh](https://www.instagram.com/mpm_bh/), materiais do link da bio e o que o movimento confirmou diretamente (revisões e documentos).
- **De outras instituições:** o texto nomeia a instituição (“De acordo com a Prefeitura de Belo Horizonte”). Não há selo de fonte na página, a pedido do MPM.
- **A confirmar:** fica fora da página e aparece só na lista do fim, no modo revisão.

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
- cabeçalho numa linha só a partir de 1280 px e botões da abertura fora da foto (de 1024 a 1920 px);
- a ordem das seções, os quatro eixos de atuação e a diretoria;
- nenhum selo de fonte nem caixa “A confirmar” na página;
- 190 antes dos outros serviços na seção de ajuda e os três contatos do MPM;
- menu do celular (abre, fecha com Esc, devolve o foco);
- botões de copiar a chave Pix e saída rápida (botão e Shift três vezes);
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
- Ícones [Lucide](https://lucide.dev/), só onde indicam uma ação (ligar, copiar, sair, menu).

Boas práticas seguidas, para quem for continuar o site com o Claude Code:

- Skill [`frontend-design`](https://github.com/anthropics/skills/tree/main/skills/frontend-design) da Anthropic: direção visual a partir do assunto (aqui, as artes do próprio MPM) em vez de modelos genéricos.
- [Web Interface Guidelines](https://vercel.com/design/guidelines) da Vercel (skill `web-design-guidelines`): revisão de acessibilidade, foco, formulários, movimento e tipografia.
- Testes em navegador real com Playwright e axe, rodando no CI antes de publicar.

O arquivo [`CLAUDE.md`](CLAUDE.md) explica as regras do projeto para quem usar o Claude Code.
