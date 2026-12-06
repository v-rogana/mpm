# Site do MPM: regras do projeto

Site institucional do Movimento Popular da Mulher (Belo Horizonte). Astro 7 + Tailwind CSS 4, estático, publicado no GitHub Pages em `/mpm/`.

## Idioma e voz

- Todo texto do site, código, comentários e commits em **português brasileiro**.
- Escreva com a voz do MPM: primeira pessoa do plural, “meninas e mulheres”, “feminismo popular”, “Vamos juntas!”, “Contem conosco”. Use frases que o movimento já publicou sempre que possível.
- Botões dizem o que acontece (“Assinar o abaixo-assinado”, “Copiar chave Pix”), nunca “Clique aqui” ou “Saiba mais”.

## Origem das informações (regra mais importante)

- Só o Instagram @mpm_bh e os materiais do link da bio contam como informação **do MPM**.
- Qualquer outra fonte é **externa** e precisa aparecer com o componente `<Fonte>` usando uma fonte `tipo: 'externa'` de `src/data/fontes.ts`.
- Nunca invente dados, números, datas, nomes ou cargos. Quando faltar algo, registre em `src/data/pendencias.ts`, marque com `<Confirmar id="...">` e atualize `REVISAO.md`.
- Dados de atendimento (telefones, endereços) só de fonte oficial, com link.

## Visual

- Cores e fontes estão em `src/styles/global.css` (`@theme`). Não crie cores fora dessa paleta.
- O título de cartaz (`.cartaz`) é o elemento de destaque. Use com moderação: hoje só na abertura, no bloco “Contribua” e no título da página “Nossa história”.
- Na história, os anos dos capítulos são grandes e cheios (classe `ano-grande`); os anos sem registro aparecem só no contorno (`ano-vazado`). Mantenha esse código: cheio = tem registro, vazado = falta reunir.
- A página “Preciso de ajuda” mostra primeiro o 190 e os serviços públicos, e só depois o contato com o MPM. Não crie formulário para relatos de violência.
- Fontes hospedadas no próprio site via Fontsource. Não use Google Fonts por CDN nem embeds de terceiros (YouTube, Google Agenda) sem consentimento.

## Qualidade

- `npm run build` precisa passar sem erros (inclui `astro check`).
- `npm test` precisa passar: acessibilidade WCAG 2.2 AA (axe) no celular e no desktop, sem rolagem horizontal.
- Ao mudar o visual, confira no navegador em 375 px e 1366 px.
- Revise interfaces com as Web Interface Guidelines da Vercel (skill `web-design-guidelines`).

## Onde editar

- Contatos, Pix, modo revisão: `src/config.ts`
- Eixos: `src/data/eixos.ts` · História (capítulos e marcos): `src/data/trajetoria.ts` · Ajuda: `src/data/ajuda.ts`
- Páginas: `src/pages/` (início, `historia`, `preciso-de-ajuda`, 404)
- Fontes: `src/data/fontes.ts` · Pendências: `src/data/pendencias.ts`
