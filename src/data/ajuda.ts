/**
 * Canais públicos de atendimento a mulheres em situação de violência.
 * Todos vêm de fontes externas oficiais. Revise os dados a cada seis meses.
 */
import type { FonteId } from './fontes';

export type Canal = {
  titulo: string;
  texto: string;
  telefones: { numero: string; exibicao: string }[];
  detalhes?: string[];
  fonte?: FonteId;
  urgente?: boolean;
};

export const canais: Canal[] = [
  {
    titulo: 'Emergência ou risco imediato',
    texto: 'Chame a Polícia Militar para pedir ajuda no local.',
    telefones: [{ numero: '190', exibicao: 'Ligar 190' }],
    urgente: true,
  },
  {
    titulo: 'Orientação e denúncia',
    texto:
      'O Ligue 180 atende de graça, 24 horas por dia, em todo o Brasil. Orienta sobre direitos, indica serviços próximos e encaminha denúncias.',
    telefones: [{ numero: '180', exibicao: 'Ligar 180' }],
    fonte: 'ligue180',
  },
  {
    titulo: 'Acompanhamento em Belo Horizonte',
    texto:
      'O Benvinda, da Prefeitura, oferece orientação e acompanhamento psicossocial a mulheres de 18 anos ou mais que moram em BH e vivem ou viveram violência doméstica e familiar.',
    telefones: [
      { numero: '+5531988732036', exibicao: '(31) 98873-2036' },
      { numero: '+553132774380', exibicao: '(31) 3277-4380' },
    ],
    detalhes: [
      'Rua Hermilo Alves, 34, Santa Tereza (perto da Avenida do Contorno)',
      'Segunda a sexta, das 8h às 17h',
      'ceambenvinda@pbh.gov.br',
    ],
    fonte: 'benvinda',
  },
  {
    titulo: 'Denúncia anônima em Minas Gerais',
    texto: 'O Disque Denúncia Unificado recebe informações para investigação, 24 horas por dia, sem precisar se identificar.',
    telefones: [{ numero: '181', exibicao: 'Ligar 181' }],
    fonte: 'pcmg',
  },
];
