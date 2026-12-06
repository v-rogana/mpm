// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// O site é publicado no GitHub Pages em https://v-rogana.github.io/mpm/.
// Se o MPM passar a usar um domínio próprio, troque `site` pelo domínio e apague `base`.
// BASE_PATH permite publicar em outro endereço: a nova versão sai em /mpm/nova (ver o workflow).
export default defineConfig({
  site: 'https://v-rogana.github.io',
  base: process.env.BASE_PATH ?? '/mpm',
  trailingSlash: 'ignore',
  vite: {
    plugins: [tailwindcss()],
  },
});
