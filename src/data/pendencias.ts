/**
 * O que ainda precisa ser confirmado com o MPM antes de o site sair do modo revisão.
 * Os itens aparecem na lista do fim da página (modo revisão) e, se `pendenciasNoTexto` estiver ligado
 * em src/config.ts, também no ponto marcado com <Confirmar id="...">.
 * Ao resolver um item, atualize o conteúdo e apague a linha daqui (e o <Confirmar>, se houver).
 */

export type Pendencia = {
  secao: string;
  /** id da seção da página onde o item aparece */
  ancora: string;
  /** Página onde o item aparece, a partir da raiz do site (ex.: 'historia/'). Sem ela, é a página inicial. */
  pagina?: string;
  texto: string;
};

export const pendencias = {
  curriculos: {
    secao: 'Eixos de atuação',
    ancora: 'eixos',
    texto: 'Banco de currículos: qual a situação atual da iniciativa? O texto segue a publicação dos eixos no Instagram.',
  },
  agenda: {
    secao: 'Agenda',
    ancora: 'agenda',
    texto: 'Próximas datas de encontros, ou o link de uma agenda pública, para mostrar na seção Agenda.',
  },
  logo: {
    secao: 'Imagens',
    ancora: 'inicio',
    texto: 'Arquivo do logo em alta resolução (SVG ou PNG grande). O site usa uma versão pequena tirada do modelo anterior.',
  },
  'nome-oficial': {
    secao: 'Contato',
    ancora: 'contato',
    texto:
      'A ata registrada traz o nome Movimento Emancipacionista Popular da Mulher (nome fantasia MPM). O site deve mencionar esse nome, por exemplo no rodapé?',
  },
} satisfies Record<string, Pendencia>;

export type PendenciaId = keyof typeof pendencias;
