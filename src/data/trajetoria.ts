/**
 * GUARDADO PARA DEPOIS: a linha do tempo saiu do site a pedido do MPM até que as
 * informações históricas sejam levantadas e confirmadas com outras integrantes.
 * A página pronta está em src/pages/_historia.astro (o "_" faz o Astro não publicá-la).
 *
 * A história do MPM, em capítulos, do mais antigo ao mais recente.
 *
 * Cada marco aponta a fonte. Marcos com fonte externa aparecem marcados no site.
 * Os anos sem nenhum registro viram "lacunas": a página mostra esses períodos como
 * registros a reunir e convida quem tiver fotos, documentos ou lembranças a enviar.
 *
 * Para incluir um marco: cadastre a fonte em fontes.ts e coloque o marco no capítulo
 * certo, em ordem de data. Se o ano não couber em nenhum capítulo, crie um novo.
 */
import type { FonteId } from './fontes';

export type Marco = {
  quando: string;
  /** Data em formato ISO (aaaa, aaaa-mm ou aaaa-mm-dd) para o elemento <time>. */
  iso: string;
  titulo: string;
  texto: string;
  fonte: FonteId;
};

export type Capitulo = {
  /** Âncora na página (id do elemento). */
  id: string;
  /** Ano em destaque no início do capítulo. */
  rotulo: string;
  /** Período coberto, por extenso. */
  periodo: string;
  inicio: number;
  fim: number;
  titulo: string;
  marcos: Marco[];
};

export const capitulos: Capitulo[] = [
  {
    id: 'capitulo-1983',
    rotulo: '1983',
    periodo: '1983 a 1989',
    inicio: 1983,
    fim: 1989,
    titulo: 'O começo e a luta por delegacias e conselhos da mulher',
    marcos: [
      {
        quando: '10 jun. 1983',
        iso: '1983-06-10',
        titulo: 'Fundação em Belo Horizonte',
        texto:
          'Documento histórico registra a fundação do MPM em 10 de junho de 1983, como entidade de mulheres de caráter civil, apartidário e sem fins lucrativos.',
        fonte: 'puc-sp',
      },
      {
        quando: 'Anos 1980',
        iso: '1983',
        titulo: 'Delegacias, conselhos, centros de referência e casas-abrigo',
        texto:
          'Desde a década de 1980, o MPM esteve na luta pela criação das delegacias e dos conselhos da mulher, de centros de referência e de casas-abrigo, segundo documento assinado com a UBM/MG.',
        fonte: 'senado-2012',
      },
    ],
  },
  {
    id: 'capitulo-2008',
    rotulo: '2008',
    periodo: '2008 a 2014',
    inicio: 2008,
    fim: 2014,
    titulo: 'Por espaços, leis e direitos, nas comissões e nas ruas',
    marcos: [
      {
        quando: 'nov. 2008',
        iso: '2008-11',
        titulo: 'Em defesa do Espaço Mulher',
        texto:
          'O MPM, a União Brasileira de Mulheres e outras entidades convocaram ato público pela preservação do Espaço Mulher, imóvel cedido pela Prefeitura para o trabalho de apoio a mulheres em situação de violência.',
        fonte: 'vermelho-2008',
      },
      {
        quando: '17 abr. 2012',
        iso: '2012-04-17',
        titulo: 'Lei Maria da Penha em todo o estado',
        texto:
          'Na Comissão Especial da Violência contra a Mulher da Assembleia mineira, a presidenta do MPM defendeu a implantação da Lei Maria da Penha em todo o estado e um juizado da violência contra a mulher com estrutura compatível com a demanda.',
        fonte: 'almg-2012-04',
      },
      {
        quando: 'abr. 2012',
        iso: '2012-04',
        titulo: 'Propostas à CPMI da Violência contra a Mulher',
        texto:
          'O MPM e a União Brasileira de Mulheres (UBM/MG) entregaram propostas à comissão especial da Assembleia, para envio à CPMI do Congresso Nacional.',
        fonte: 'senado-2012',
      },
      {
        quando: '18 maio 2013',
        iso: '2013-05-18',
        titulo: 'Encontro de Mulheres de Belo Horizonte',
        texto:
          'Com mais de 60 pessoas, o encontro fez o balanço de quatro anos de gestão, que incluiu a participação no VIII Congresso Nacional da UBM, em 2011, e elegeu por unanimidade a direção do MPM para 2013 a 2015.',
        fonte: 'vermelho-2013',
      },
      {
        quando: '8 mar. 2014',
        iso: '2014-03-08',
        titulo: 'Dia Internacional da Mulher na Praça Sete',
        texto:
          'O MPM e a UBM convocaram atividades no centro de BH: conversa com a população, apresentação teatral e caminhada até o Mercado Central.',
        fonte: 'sinpro-2014',
      },
    ],
  },
  {
    id: 'capitulo-2025',
    rotulo: '2025',
    periodo: '2025',
    inicio: 2025,
    fim: 2025,
    titulo: 'Escola sem machismo e orçamento para as mulheres',
    marcos: [
      {
        quando: '2025',
        iso: '2025',
        titulo: 'Cartilha “Escola, não deixe que o machismo comece aqui!”',
        texto: 'Material do MPM para a comunidade escolar, com 28 páginas.',
        fonte: 'cartilha',
      },
      {
        quando: '27 maio 2025',
        iso: '2025-05-27',
        titulo: 'Dignidade menstrual na Assembleia',
        texto:
          'Em audiência sobre a lei de combate à pobreza menstrual, a presidenta do MPM lembrou que 76% das escolas estaduais de Minas não têm banheiros dignos, com água e sabão.',
        fonte: 'almg-2025-05',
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
        quando: 'ago. 2025',
        iso: '2025-08',
        titulo: 'Conferência Livre “Meninas e mulheres por uma escola saudável”',
        texto:
          'Em parceria com a Secretaria Municipal de Educação, o MPM mobilizou estudantes para debater ambientes escolares mais seguros para meninas e mulheres.',
        fonte: 'pbh-conferencia-livre',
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
        quando: 'nov. 2025',
        iso: '2025-11',
        titulo: 'R$ 4,80 por mulher',
        texto:
          'No encerramento do ciclo de debates sobre violência de gênero na Câmara Municipal, Laura Farias, presidenta do MPM, apontou que o orçamento previsto para 2026 equivale a cerca de R$ 4,80 por mulher em BH.',
        fonte: 'cmbh-2025-11',
      },
      {
        quando: 'dez. 2025',
        iso: '2025-12',
        titulo: 'Sempre Vivas na Assembleia',
        texto:
          'O MPM esteve na reunião preparatória do ciclo de debates Sempre Vivas 2026, sobre o enfrentamento à violência contra a mulher, na Assembleia Legislativa de Minas Gerais.',
        fonte: 'almg-sempre-vivas',
      },
    ],
  },
  {
    id: 'capitulo-2026',
    rotulo: '2026',
    periodo: '2026',
    inicio: 2026,
    fim: 2026,
    titulo: 'Em BH, Secretaria da Mulher já!',
    marcos: [
      {
        quando: '23 abr. 2026',
        iso: '2026-04-23',
        titulo: 'Abaixo-assinado apresentado na Câmara',
        texto:
          'Em audiência da Comissão de Mulheres da Câmara Municipal, o MPM apresentou o abaixo-assinado pela criação de uma Secretaria de Políticas para as Mulheres em BH.',
        fonte: 'cmbh-2026-04',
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
        quando: 'out. 2026',
        iso: '2026-10',
        titulo: 'Dia das Crianças no Jardim Montanhês',
        texto:
          'Na Igreja Abraçando Vidas, levamos brinquedos e roupas, contribuímos com o lanche, fizemos pinturas faciais e oferecemos duas palestras de combate ao abuso sexual infantojuvenil.',
        fonte: 'ig-criancas',
      },
      {
        quando: 'nov. 2026',
        iso: '2026-11',
        titulo: 'Novembro Negro e igualdade racial',
        texto:
          'Nossa conselheira participou do lançamento da campanha Novembro Negro 2026 em BH. O MPM é representado no COMPIR-BH, em defesa de uma cidade mais atenta às desigualdades raciais.',
        fonte: 'ig-novembro-negro',
      },
    ],
  },
];

/** Todos os marcos, em ordem cronológica. */
export const trajetoria: Marco[] = capitulos.flatMap((capitulo) => capitulo.marcos);

export const primeiroAno = capitulos[0].inicio;
/** A régua vai até o ano em que o site foi gerado, mesmo que ele ainda não tenha registros. */
export const ultimoAno = Math.max(new Date().getFullYear(), ...capitulos.map((capitulo) => capitulo.fim));

export type Lacuna = { inicio: number; fim: number };

/** Períodos sem nenhum registro no site, entre um capítulo e outro. */
export const lacunas: Lacuna[] = capitulos.flatMap((capitulo, i) => {
  const proximo = capitulos[i + 1];
  if (!proximo || proximo.inicio - capitulo.fim <= 1) return [];
  return [{ inicio: capitulo.fim + 1, fim: proximo.inicio - 1 }];
});
