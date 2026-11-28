/**
 * Trajetória e memória do MPM, do registro mais recente ao mais antigo.
 * Cada item aponta a fonte. Itens com fonte externa aparecem marcados no site.
 */
import type { FonteId } from './fontes';
import type { PendenciaId } from './pendencias';

export type Marco = {
  quando: string;
  /** Data em formato ISO (aaaa ou aaaa-mm) para o elemento <time>. */
  iso: string;
  titulo: string;
  texto: string;
  fonte: FonteId;
  confirmar?: PendenciaId;
};

export const trajetoria: Marco[] = [
  {
    quando: 'nov. 2026',
    iso: '2026-11',
    titulo: 'Novembro Negro e igualdade racial',
    texto:
      'Nossa conselheira participou do lançamento da campanha Novembro Negro 2026 em BH. O MPM é representado no COMPIR-BH, em defesa de uma cidade mais atenta às desigualdades raciais.',
    fonte: 'ig-novembro-negro',
  },
  {
    quando: 'out. 2026',
    iso: '2026-10',
    titulo: 'Dia das Crianças no Jardim Montanhês',
    texto:
      'Na Igreja Abraçando Vidas, levamos brinquedos e roupas, contribuímos com o lanche, fizemos pinturas faciais e oferecemos duas palestras de combate ao abuso sexual infantojuvenil.',
    fonte: 'ig-criancas',
  },
  {
    quando: 'maio 2026',
    iso: '2026-05',
    titulo: 'A campanha na imprensa',
    texto:
      'A Revista Fórum noticiou a campanha pela Secretaria da Mulher e as sugestões do MPM ao planejamento orçamentário da cidade (PPAG), parte delas incorporada.',
    fonte: 'forum-2026-05',
  },
  {
    quando: '23 abr. 2026',
    iso: '2026-04-23',
    titulo: 'Abaixo-assinado apresentado na Câmara',
    texto:
      'Em audiência da Comissão de Mulheres da Câmara Municipal, o MPM apresentou o abaixo-assinado pela criação de uma Secretaria de Políticas para as Mulheres em BH.',
    fonte: 'cmbh-2026-04',
  },
  {
    quando: 'dez. 2025',
    iso: '2025-12',
    titulo: 'Sempre Vivas na Assembleia',
    texto:
      'O MPM esteve na reunião preparatória do ciclo de debates Sempre Vivas 2026, sobre o enfrentamento à violência contra a mulher, na Assembleia Legislativa de Minas Gerais.',
    fonte: 'almg-sempre-vivas',
  },
  {
    quando: 'nov. 2025',
    iso: '2025-11',
    titulo: 'Orçamento para as mulheres em debate na Câmara',
    texto:
      'No encerramento do ciclo de debates sobre violência de gênero, Laura Farias, presidenta do MPM, apontou que o orçamento previsto para 2026 equivale a cerca de R$ 4,80 por mulher em BH.',
    fonte: 'cmbh-2025-11',
  },
  {
    quando: 'out. 2025',
    iso: '2025-10',
    titulo: 'Reunião do Conselho Municipal da Mulher',
    texto:
      'Pautas: orçamento para mulheres, agenda dos 21 Dias de Ativismo pelo fim da violência contra a mulher e agendas para 2026.',
    fonte: 'ig-conselho',
  },
  {
    quando: 'ago. 2025',
    iso: '2025-08',
    titulo: 'Conferência Livre “Meninas e mulheres por uma escola saudável”',
    texto:
      'Em parceria com a Secretaria Municipal de Educação, o MPM mobilizou estudantes para debater ambientes escolares mais seguros para meninas e mulheres.',
    fonte: 'pbh-conferencia-livre',
  },
  {
    quando: 'jul. 2025',
    iso: '2025-07',
    titulo: 'Moção contra a violência nas escolas',
    texto:
      'Na V Conferência Municipal de Políticas para as Mulheres, o MPM propôs uma política municipal de combate às violências escolares contra meninas e mulheres, com capacitação docente e atividades mensais de conscientização.',
    fonte: 'pbh-v-conferencia',
  },
  {
    quando: '2025',
    iso: '2025',
    titulo: 'Cartilha “Escola, não deixe que o machismo comece aqui!”',
    texto: 'Material do MPM para a comunidade escolar, com 28 páginas.',
    fonte: 'cartilha',
  },
  {
    quando: 'abr. 2012',
    iso: '2012-04',
    titulo: 'Propostas à CPMI da Violência contra a Mulher',
    texto:
      'O MPM e a União Brasileira de Mulheres (UBM/MG) entregaram propostas à comissão especial da Assembleia mineira, para envio à CPMI do Congresso Nacional.',
    fonte: 'senado-2012',
  },
  {
    quando: 'Anos 1980',
    iso: '1980',
    titulo: 'Na luta pelas delegacias e conselhos da mulher',
    texto:
      'Desde a década de 1980, o MPM esteve na luta pela criação das delegacias e dos conselhos da mulher, de centros de referência e de casas-abrigo, segundo documento assinado com a UBM/MG.',
    fonte: 'senado-2012',
  },
  {
    quando: '1983',
    iso: '1983-06-10',
    titulo: 'Fundação em Belo Horizonte',
    texto:
      'Documento histórico registra a fundação do MPM em 10 de junho de 1983, como entidade de mulheres de caráter civil, apartidário e sem fins lucrativos.',
    fonte: 'puc-sp',
    confirmar: 'fundacao',
  },
];
