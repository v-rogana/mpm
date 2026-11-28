/**
 * Os quatro eixos de atuação, como o MPM publicou no Instagram em 1º de junho de 2025
 * (https://www.instagram.com/p/DKYJEB1tw40/). O texto segue as artes da publicação.
 */
import {
  Backpack,
  Brain,
  Briefcase,
  Clapperboard,
  FileUser,
  GraduationCap,
  HandCoins,
  HandHeart,
  Handshake,
  Presentation,
  Scale,
  School,
  ShieldCheck,
  Drama,
  BookOpen,
} from '@lucide/astro';
import type { PendenciaId } from './pendencias';

export type Acao = {
  texto: string;
  icone: typeof Scale;
  confirmar?: PendenciaId;
};

export type Eixo = {
  id: string;
  titulo: string;
  icone: typeof Scale;
  acoes: Acao[];
};

export const eixos: Eixo[] = [
  {
    id: 'violencia',
    titulo: 'Combate à violência contra a mulher',
    icone: ShieldCheck,
    acoes: [
      { texto: 'Atendimento jurídico', icone: Scale, confirmar: 'atendimento' },
      { texto: 'Atendimento psicológico', icone: Brain },
      { texto: 'Criação de um fundo de amparo a mulheres vítimas de violência', icone: HandCoins, confirmar: 'fundo' },
      { texto: 'Articulação com redes de proteção de mulheres', icone: HandHeart },
    ],
  },
  {
    id: 'escolas',
    titulo: 'Cuidado com meninas e jovens em escolas e universidades',
    icone: BookOpen,
    acoes: [
      { texto: 'Projeto Pé na Escola, com foco na comunidade escolar', icone: Backpack },
      { texto: 'Oficinas e palestras diversas em escolas', icone: School },
      { texto: 'Palestras diversas em universidades', icone: GraduationCap },
    ],
  },
  {
    id: 'renda',
    titulo: 'Geração de emprego e renda',
    icone: Briefcase,
    acoes: [
      { texto: 'Execução do projeto Elas Fazem Acontecer', icone: Presentation },
      { texto: 'Criação de um banco de currículos', icone: FileUser, confirmar: 'curriculos' },
      { texto: 'Parcerias com empresas, sindicatos e Sistema S', icone: Handshake },
      { texto: 'Capacitação para montagem de currículo', icone: Briefcase },
    ],
  },
  {
    id: 'cultura',
    titulo: 'Empoderamento cultural de mulheres',
    icone: Drama,
    acoes: [
      {
        texto: 'Desenvolvimento de atividades artísticas e teatrais para mulheres em situação de vulnerabilidade',
        icone: Clapperboard,
        confirmar: 'cultura',
      },
    ],
  },
];
