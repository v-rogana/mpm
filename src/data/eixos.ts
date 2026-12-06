/**
 * Os quatro eixos de atuação, como o MPM publicou no Instagram em 1º de junho de 2025
 * (https://www.instagram.com/p/DKYJEB1tw40/), com os ajustes da revisão do MPM.
 */

export type Acao = {
  texto: string;
  /** Complemento mostrado logo abaixo da ação. */
  extra?: 'pix-fundo' | 'encontros';
};

export type Eixo = {
  id: string;
  titulo: string;
  acoes: Acao[];
};

export const eixos: Eixo[] = [
  {
    id: 'violencia',
    titulo: 'Combate à violência contra a mulher',
    acoes: [
      { texto: 'Atendimento jurídico e psicológico' },
      { texto: 'Articulação com redes de proteção de mulheres' },
      // Por último, para o convite com o Pix fechar o cartão sem quebrar a lista.
      { texto: 'Criação de um fundo de amparo a mulheres vítimas de violência', extra: 'pix-fundo' },
    ],
  },
  {
    id: 'escolas',
    titulo: 'Cuidado com meninas e jovens em escolas e universidades',
    acoes: [
      { texto: 'Projeto Pé na Escola, com foco na comunidade escolar' },
      { texto: 'Oficinas e palestras diversas em escolas' },
      { texto: 'Palestras diversas em universidades' },
    ],
  },
  {
    id: 'renda',
    titulo: 'Geração de emprego e renda',
    acoes: [
      { texto: 'Execução do projeto Elas Fazem Acontecer' },
      { texto: 'Criação de um banco de currículos' },
      { texto: 'Parcerias com empresas, sindicatos e Sistema S' },
      { texto: 'Capacitação para montagem de currículo' },
    ],
  },
  {
    id: 'cultura',
    titulo: 'Empoderamento cultural de mulheres',
    acoes: [
      {
        texto: 'Desenvolvimento de atividades artísticas e teatrais para mulheres em situação de vulnerabilidade',
        extra: 'encontros',
      },
    ],
  },
];
